"""Bounded uploads and FFmpeg normalization; client filenames are never paths."""

import shutil
import subprocess
from pathlib import Path
import numpy as np
import soundfile as sf

MAX_UPLOAD = 25 * 1024 * 1024


class MediaError(ValueError):
    pass


def inspect_audio(path, reference=False):
    try:
        info = sf.info(str(path))
        if info.frames <= 0 or info.samplerate <= 0:
            raise MediaError("音频内容为空。")
        duration = info.frames / info.samplerate
        if reference and not 2 <= duration <= 60:
            raise MediaError("参考音频需要为 2–60 秒。")
        peak = 0.0
        square, count = 0.0, 0
        with sf.SoundFile(str(path)) as audio:
            while True:
                block = audio.read(65536, dtype="float32")
                if not block.size:
                    break
                if not np.isfinite(block).all():
                    raise MediaError("音频数据无效。")
                peak = max(peak, float(np.max(np.abs(block))))
                square += float(np.sum(block.astype("float64") ** 2))
                count += block.size
        if peak < 0.001 or (square / max(count, 1)) ** 0.5 < 0.0001:
            raise MediaError("音频为静音，请重新录制。")
        return duration
    except MediaError:
        raise
    except Exception:
        raise MediaError("无法读取音频，请上传有效录音。") from None


def normalize(source, destination):
    ffmpeg = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
    try:
        result = subprocess.run(
            [
                ffmpeg,
                "-nostdin",
                "-v",
                "error",
                "-y",
                "-protocol_whitelist",
                "file,pipe",
                "-i",
                str(source),
                "-vn",
                "-t",
                "61",
                # 参考音频必须先归一化：浏览器录音往往电平很低、还带低频隆隆声，
                # 直接喂给克隆模型，出来的声音又会闷又没起伏。
                "-af",
                "highpass=f=70,loudnorm=I=-20:TP=-2:LRA=11",
                "-ac",
                "1",
                "-ar",
                "24000",
                "-c:a",
                "pcm_s16le",
                str(destination),
            ],
            capture_output=True,
            timeout=45,
        )
        if result.returncode:
            raise MediaError("无法解码录音，支持 WAV、WebM、MP3 和 M4A。")
        return inspect_audio(destination, reference=True)
    except (OSError, subprocess.TimeoutExpired):
        raise MediaError("音频转换失败，请确认 FFmpeg 已安装。") from None
    except Exception:
        Path(destination).unlink(missing_ok=True)
        raise
