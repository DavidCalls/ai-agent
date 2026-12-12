"""One model and one inference at a time; no model imports during app startup."""

import gc
import json
import logging
import os
import queue
import threading
from pathlib import Path
import numpy as np
from .media import inspect_audio

logger = logging.getLogger(__name__)

ROOT = Path(__file__).resolve().parents[1]
MODEL_PATHS = {
    "base": ROOT / "pretrained_models" / "SoulX-Podcast-1.7B",
    "dialect": ROOT / "pretrained_models" / "SoulX-Podcast-1.7B-dialect",
}

SAMPLE_RATE = 24000
GAP_SAMPLES = int(0.16 * SAMPLE_RATE)    # 统一的换气间隔 160ms
FADE_SAMPLES = int(0.005 * SAMPLE_RATE)  # 首尾 5ms 淡入淡出，去拼接爆音


def model_ready(path):
    required = (
        "soulxpodcast_config.json",
        "config.json",
        "flow.pt",
        "hift.pt",
        "campplus.onnx",
        "tokenizer.json",
        "tokenizer_config.json",
        "model.safetensors.index.json",
    )
    if not all(
        (path / name).is_file() and (path / name).stat().st_size > 0
        for name in required
    ):
        return False
    try:
        index = json.loads((path / "model.safetensors.index.json").read_text())
        shards = set(index["weight_map"].values())
        if not shards or any(Path(name).name != name for name in shards):
            return False
        if not all(
            (path / name).is_file() and (path / name).stat().st_size > 8
            for name in shards
        ):
            return False
        # Upstream total_size can retain pre-conversion byte counts.
        # Validate actual tensor offsets against every shard's file length.
        for name in shards:
            file = path / name
            with file.open("rb") as handle:
                header_size = int.from_bytes(handle.read(8), "little")
                if not 0 < header_size <= 16 * 1024 * 1024:
                    return False
                header = json.loads(handle.read(header_size))
            offsets = [
                tensor["data_offsets"][1]
                for key, tensor in header.items()
                if key != "__metadata__"
            ]
            if not offsets or file.stat().st_size != 8 + header_size + max(offsets):
                return False
        return True
    except (OSError, ValueError, KeyError, TypeError):
        return False


def models():
    return {
        "base": model_ready(MODEL_PATHS["base"]),
        "dialect": (MODEL_PATHS["dialect"] / ".studio-verified").is_file()
        and model_ready(MODEL_PATHS["dialect"]),
    }


class NativeRunner:
    def __init__(self, root):
        self.root = root
        self.model = self.dataset = self.loaded = None
        # 扩散步数：默认 8（MPS 上的拐点）。设 SOULX_FLOW_TIMESTEPS=15 可回到上游默认值。
        self.flow_timesteps = int(os.environ.get("SOULX_FLOW_TIMESTEPS", "8"))

    def __call__(self, job, progress):
        import torch
        import soundfile as sf
        from soulxpodcast.utils.infer_utils import initiate_model, process_single_input
        from soulxpodcast.utils.commons import set_all_random_seed
        from soulxpodcast.config import SamplingParams

        dialect = any(a != "mandarin" for a in job["accents"])
        name = "dialect" if dialect else "base"
        if self.loaded != name:
            self.model = self.dataset = self.loaded = None
            gc.collect()
            if torch.backends.mps.is_available():
                torch.mps.empty_cache()
            self.model, self.dataset = initiate_model(
                job["seed"], str(MODEL_PATHS[name]), "hf", False,
                self.flow_timesteps,
            )
            self.loaded = name
        set_all_random_seed(job["seed"])
        prefixes = {
            "mandarin": "",
            "sichuan": "<|Sichuan|>",
            "henan": "<|Henan|>",
            "cantonese": "<|Yue|>",
        }
        files = {"sichuan": "sichuan", "henan": "henan", "cantonese": "yue"}
        prompts = []
        for i, accent in enumerate(job["accents"]):
            if accent == "mandarin":
                prompts.append("")
            else:
                template = json.loads(
                    (
                        ROOT
                        / "example"
                        / "podcast_script"
                        / ("script_" + files[accent] + ".json")
                    ).read_text()
                )
                prompts.append(template["speakers"]["S" + str(i + 1)]["dialect_prompt"])
        texts = [
            "["
            + t["speaker"]
            + "]"
            + prefixes[job["accents"][int(t["speaker"][1]) - 1]]
            + t["text"]
            for t in job["dialogue"]
        ]
        progress(0, len(texts))
        sampling_params = SamplingParams(
            temperature=job.get("temperature", 0.75),
            repetition_penalty=job.get("repetition_penalty", 1.25),
            top_k=job.get("top_k", 100),
            top_p=job.get("top_p", 0.9),
            use_ras=True,
            win_size=25,
            tau_r=0.2,
        )
        data = process_single_input(
            self.dataset,
            texts,
            [v["path"] for v in job["voices"]],
            [v["transcript"] for v in job["voices"]],
            dialect,
            prompts,
            sampling_params=sampling_params,
        )
        if dialect:
            for index, accent in enumerate(job["accents"]):
                if accent == "mandarin":
                    data["dialect_prompt_text_tokens_for_llm"][index] = []
        result = self.model.forward_longform(**data, progress_callback=progress)
        audio = self._join_turns(result["generated_wavs"])
        path = self.root / "outputs" / (job["id"] + ".wav")
        sf.write(str(path), audio, 24000, subtype="PCM_16")
        # 每段耗时随任务一起存下来，便于回看哪一段最慢。
        job["turn_timings"] = result.get("turn_timings", [])
        job["synthesis_seconds"] = result.get("total_seconds")
        return path

    @staticmethod
    def _trim_silence(wav, keep_head=0.06, keep_tail=0.08, threshold_ratio=0.02):
        """裁掉一段话首尾多余的静音，但保留起音和收尾。

        模型自己会在每段末尾留一段静音，长短不一（实测 100–620ms），
        直接拼起来节奏忽长忽短，听着又赶又顿。
        """
        frame = int(0.02 * SAMPLE_RATE)
        count = wav.size // frame
        if count < 2:
            return wav
        energy = np.sqrt((wav[: count * frame].reshape(count, frame) ** 2).mean(axis=1))
        peak = energy.max()
        if peak <= 0:
            return wav
        voiced = np.flatnonzero(energy > peak * threshold_ratio)
        if voiced.size == 0:
            return wav
        start = max(0, int(voiced[0]) * frame - int(keep_head * SAMPLE_RATE))
        end = min(
            wav.size,
            (int(voiced[-1]) + 1) * frame + int(keep_tail * SAMPLE_RATE),
        )
        return wav[start:end]

    @classmethod
    def _join_turns(cls, segments):
        """把每一段拼成一条完整、节奏一致的音频。

        每段先裁掉多余的首尾静音，再统一补上固定间隔——真人对话的换气
        节奏是稳定的，忽长忽短反而显得假。每段首尾做几毫秒淡入淡出，
        去掉拼接爆音。
        """
        wavs = []
        for segment in segments:
            wav = segment.detach().cpu().squeeze(0).float().numpy()
            wav = cls._trim_silence(wav)
            if wav.size > 2 * FADE_SAMPLES:
                wav[:FADE_SAMPLES] *= np.linspace(0.0, 1.0, FADE_SAMPLES)
                wav[-FADE_SAMPLES:] *= np.linspace(1.0, 0.0, FADE_SAMPLES)
            wavs.append(wav)
        if not wavs:
            return np.zeros(0, dtype=np.float32)
        gap = np.zeros(GAP_SAMPLES, dtype=np.float32)
        parts = []
        for index, wav in enumerate(wavs):
            if index:
                parts.append(gap)
            parts.append(wav)
        return np.concatenate(parts)


class Executor:
    def __init__(self, store, runner):
        self.store, self.runner = store, runner
        self.pending = queue.Queue(maxsize=8)
        self.lock = threading.RLock()
        self.thread = threading.Thread(
            target=self.work, daemon=True, name="studio-inference"
        )
        self.started = False
        self.stopping = threading.Event()

    def start(self):
        if not self.started:
            self.store.recover()
            self.started = True
            self.thread.start()

    def submit(self, job):
        with self.lock:
            if self.pending.full():
                raise queue.Full()
            self.store.put("jobs", job)
            self.pending.put_nowait(job["id"])

    def work(self):
        while not self.stopping.is_set():
            ident = self.pending.get()
            if ident is None:
                self.pending.task_done()
                return
            job = self.store.get("jobs", ident)
            try:
                job.update(status="running", stage="加载模型与准备音色", progress=None)
                job["turn_timings"] = []
                self.store.put("jobs", job)

                def progress(done, total, timing=None):
                    job.update(
                        stage=f"合成对话 {done}/{total}",
                        progress=round(done / total * 100, 1) if total else None,
                    )
                    if timing:
                        job.setdefault("turn_timings", []).append(timing)
                    self.store.put("jobs", job)

                output = Path(self.runner(job, progress)).resolve()
                expected = (self.store.root / "outputs" / (ident + ".wav")).resolve()
                if output != expected:
                    raise ValueError("Unexpected output path")
                duration = inspect_audio(output)
                job.update(
                    status="completed",
                    stage="已完成",
                    progress=100,
                    duration=duration,
                    audio_url=f"/api/jobs/{ident}/audio",
                    output_path=str(output),
                    error=None,
                )
            except Exception:
                logger.exception("Local inference failed for job %s", ident)
                job.update(
                    status="failed",
                    stage="合成失败",
                    error="本地合成失败，请检查模型文件、参考录音和可用内存后重试。",
                    progress=None,
                )
            self.store.put("jobs", job)
            self.pending.task_done()

    def close(self):
        if self.started:
            self.stopping.set()
            try:
                self.pending.put_nowait(None)
            except queue.Full:
                pass
            self.thread.join(timeout=2)
