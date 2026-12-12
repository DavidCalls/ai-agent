"""Same-origin local HTTP API and static studio frontend."""

import json
import os
import queue
import random
import shutil
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal
from urllib.parse import urlsplit
from uuid import UUID, uuid4

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import FileResponse, JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, field_validator

from .engine import Executor, MODEL_PATHS, NativeRunner, ROOT, models
from .llm import ACCENTS, generate, valid_url, validate_dialogue
from .media import MAX_UPLOAD, MediaError, inspect_audio, normalize
from .store import Store, public_job, public_voice

Accent = Literal["mandarin", "sichuan", "henan", "cantonese"]


class SettingsInput(BaseModel):
    base_url: str | None = Field(default=None, max_length=2048)
    model: str | None = Field(default=None, max_length=160)
    api_key: str | None = Field(default=None, max_length=4096)
    clear_key: bool = False

    @field_validator("base_url")
    @classmethod
    def url(cls, value):
        return valid_url(value) if value is not None else value

    @field_validator("model")
    @classmethod
    def model_name(cls, value):
        if value is not None and not value.strip():
            raise ValueError("请输入模型名称。")
        return value.strip() if value else value


class ScriptInput(BaseModel):
    topic: str = Field(min_length=1, max_length=2000)
    minutes: float = Field(default=2, ge=0.1, le=20)
    style: str = Field(default="自然轻松", max_length=1000)
    speaker_names: list[str] = Field(
        default=["主播一", "主播二"], min_length=2, max_length=2
    )
    accents: list[Accent] = Field(
        default=["mandarin", "mandarin"], min_length=2, max_length=2
    )


class JobInput(BaseModel):
    title: str = Field(default="未命名播客", min_length=1, max_length=160)
    voice_ids: list[str] = Field(min_length=2, max_length=2)
    accents: list[Accent] = Field(min_length=2, max_length=2)
    dialogue: list[dict]
    seed: int | None = Field(default=None, ge=0, le=2147483647)
    temperature: float = Field(default=0.75, ge=0.1, le=2.0)
    top_k: int = Field(default=100, ge=1, le=500)
    top_p: float = Field(default=0.9, ge=0.0, le=1.0)
    repetition_penalty: float = Field(default=1.25, ge=1.0, le=2.0)

    @field_validator("dialogue")
    @classmethod
    def dialogue_valid(cls, value):
        cleaned = validate_dialogue(value)
        for turn in cleaned:
            # 单段太长，模型会赶着念完，语调会平掉。
            if len(turn["text"]) > 90:
                raise ValueError("单段台词请控制在 90 字以内，长句会让语气变平。")
        return cleaned


def identifier(value):
    try:
        return str(UUID(value))
    except (ValueError, TypeError):
        raise HTTPException(404, "找不到此资源。") from None


def create_app(data_dir=None, runner=None):
    root = Path(
        data_dir or os.environ.get("STUDIO_DATA_DIR", ROOT / "studio_data")
    ).resolve()
    store = Store(root)
    executor = Executor(store, runner if runner is not None else NativeRunner(root))

    @asynccontextmanager
    async def lifespan(app):
        executor.start()
        yield
        executor.close()
        if not executor.thread.is_alive():
            store.close()

    app = FastAPI(title="声间 Studio", lifespan=lifespan)
    app.state.store = store
    app.state.executor = executor

    @app.exception_handler(RequestValidationError)
    async def safe_validation(request, error):
        # FastAPI's default response echoes invalid input, including API keys.
        detail = [
            {"loc": item["loc"], "msg": item["msg"], "type": item["type"]}
            for item in error.errors()
        ]
        return JSONResponse({"detail": detail}, status_code=422)

    @app.middleware("http")
    async def local_only(request: Request, call_next):
        host = request.url.hostname
        if host not in ("localhost", "127.0.0.1", "::1", "testserver"):
            return JSONResponse({"detail": "仅允许本机访问。"}, status_code=403)
        if request.method in ("POST", "PUT", "PATCH", "DELETE"):
            origin = request.headers.get("origin")
            if origin:
                parsed = urlsplit(origin)
                if (
                    parsed.scheme != request.url.scheme
                    or parsed.netloc != request.url.netloc
                ):
                    return JSONResponse(
                        {"detail": "请从本地工作台提交请求。"}, status_code=403
                    )
        return await call_next(request)

    @app.middleware("http")
    async def no_stale_assets(request: Request, call_next):
        # The workbench is a local tool whose front end is edited in place.
        # Without this the browser applies heuristic caching and keeps
        # serving a previous app.js / style.css after a reload.
        response = await call_next(request)
        path = request.url.path
        if path.startswith("/static/") or path in ("/", "/index.html"):
            response.headers["Cache-Control"] = "no-cache"
        return response

    @app.get("/api/bootstrap")
    def bootstrap():
        jobs = store.all("jobs")
        completed = [j for j in jobs if j["status"] == "completed"]
        return {
            "voices": [public_voice(v) for v in store.all("voices")],
            "jobs": [public_job(j) for j in jobs],
            "models": models(),
            "settings": store.public_settings(),
            "stats": {
                "completed": len(completed),
                "seconds": sum(j["duration"] or 0 for j in completed),
            },
        }

    @app.get("/api/settings")
    def get_settings():
        return store.public_settings()

    @app.post("/api/settings")
    def settings(body: SettingsInput):
        value = store.settings()
        for field in ("base_url", "model"):
            if getattr(body, field) is not None:
                value[field] = getattr(body, field)
        if body.clear_key:
            value["api_key"] = ""
        elif body.api_key:
            value["api_key"] = body.api_key.strip()
        store.put("settings", value)
        return store.public_settings()

    @app.post("/api/script")
    def script(body: ScriptInput):
        settings = store.settings()
        if not settings["api_key"]:
            raise HTTPException(400, "请先在文案设置中填写 API Key。")
        try:
            return generate(settings, body.model_dump())
        except ValueError as error:
            raise HTTPException(502, str(error)) from None

    @app.post("/api/voices")
    async def upload_voice(
        file: UploadFile = File(...), name: str = Form(...), transcript: str = Form(...)
    ):
        if (
            not name.strip()
            or len(name) > 80
            or not transcript.strip()
            or len(transcript) > 2000
        ):
            raise HTTPException(422, "请填写音色名称和准确的参考逐字稿。")
        ident = str(uuid4())
        source = root / "uploads" / (ident + ".upload")
        target = root / "voices" / (ident + ".wav")
        try:
            size = 0
            with source.open("wb") as handle:
                while chunk := await file.read(65536):
                    size += len(chunk)
                    if size > MAX_UPLOAD:
                        raise HTTPException(413, "录音不能超过 25 MiB。")
                    handle.write(chunk)
            if not size:
                raise HTTPException(422, "请上传录音文件。")
            # Audio conversion is bounded; run off the event loop for responsive polling.
            from starlette.concurrency import run_in_threadpool

            duration = await run_in_threadpool(normalize, source, target)
            voice = {
                "id": ident,
                "name": name.strip(),
                "transcript": transcript.strip(),
                "duration": duration,
                "audio_url": f"/api/voices/{ident}/audio",
                "builtin": False,
                "path": str(target),
            }
            store.put("voices", voice)
            return public_voice(voice)
        except MediaError as error:
            raise HTTPException(422, str(error)) from None
        finally:
            source.unlink(missing_ok=True)
            await file.close()
            if not store.get("voices", ident):
                target.unlink(missing_ok=True)

    @app.post("/api/voices/demo")
    def demo_voices():
        with executor.lock:
            existing = {
                v.get("demo_index"): v for v in store.all("voices") if v["builtin"]
            }
            template = json.loads(
                (
                    ROOT / "example" / "podcast_script" / "script_mandarin.json"
                ).read_text()
            )
            result = []
            for i, speaker in enumerate(("S1", "S2")):
                if i in existing:
                    result.append(public_voice(existing[i]))
                    continue
                source = ROOT / template["speakers"][speaker]["prompt_audio"]
                ident = str(uuid4())
                target = root / "voices" / (ident + ".wav")
                shutil.copyfile(source, target)
                voice = {
                    "id": ident,
                    "name": ["示例女声", "示例男声"][i],
                    "transcript": template["speakers"][speaker]["prompt_text"],
                    "duration": inspect_audio(target),
                    "audio_url": f"/api/voices/{ident}/audio",
                    "builtin": True,
                    "demo_index": i,
                    "path": str(target),
                }
                store.put("voices", voice)
                result.append(public_voice(voice))
            return result

    @app.delete("/api/voices/{voice_id}")
    def delete_voice(voice_id: str):
        voice_id = identifier(voice_id)
        with executor.lock:
            voice = store.get("voices", voice_id)
            if not voice:
                raise HTTPException(404, "音色不存在。")
            if voice["builtin"]:
                raise HTTPException(409, "示例音色不能删除。")
            if any(
                voice_id in j["voice_ids"] and j["status"] in ("queued", "running")
                for j in store.all("jobs")
            ):
                raise HTTPException(409, "音色正在被任务使用，完成后再删除。")
            store.delete("voices", voice_id)
            Path(voice["path"]).unlink(missing_ok=True)
        return {"deleted": True}

    @app.get("/api/voices/{voice_id}/audio")
    def voice_audio(voice_id: str):
        voice = store.get("voices", identifier(voice_id))
        if not voice or not Path(voice["path"]).is_file():
            raise HTTPException(404, "录音不存在。")
        return FileResponse(voice["path"], media_type="audio/wav")

    @app.get("/api/jobs")
    def jobs():
        return [public_job(j) for j in store.all("jobs")]

    @app.post("/api/jobs")
    def submit_job(body: JobInput):
        availability = models()
        model = "dialect" if any(a != "mandarin" for a in body.accents) else "base"
        if not availability[model]:
            raise HTTPException(409, "对应模型尚未完整安装，请等待模型准备完成。")
        with executor.lock:
            voices = [store.get("voices", identifier(v)) for v in body.voice_ids]
            if not all(voices):
                raise HTTPException(422, "请选择两位已保存的音色。")
            ident = str(uuid4())
            job = body.model_dump()
            # 每次换一颗种子：固定 seed 会让每一期都用同一套语调，听几期就出戏。
            if job.get("seed") is None:
                job["seed"] = random.randint(1, 2147483647)
            job.update(
                id=ident,
                status="queued",
                progress=None,
                stage="等待合成",
                created_at=datetime.now(timezone.utc).isoformat(),
                audio_url=None,
                duration=None,
                error=None,
                voices=voices,
            )
            try:
                executor.submit(job)
            except queue.Full:
                raise HTTPException(429, "任务队列已满，请等待当前任务完成。") from None
        return public_job(job)

    @app.get("/api/jobs/{job_id}")
    def get_job(job_id: str):
        job = store.get("jobs", identifier(job_id))
        if not job:
            raise HTTPException(404, "作品不存在。")
        return public_job(job)

    @app.get("/api/jobs/{job_id}/audio")
    def job_audio(job_id: str):
        job = store.get("jobs", identifier(job_id))
        if (
            not job
            or job["status"] != "completed"
            or not Path(job["output_path"]).is_file()
        ):
            raise HTTPException(404, "作品尚未生成。")
        return FileResponse(
            job["output_path"],
            media_type="audio/wav",
            filename="podcast-" + job["id"] + ".wav",
        )

    static = Path(__file__).parent / "static"
    if static.is_dir():
        app.mount("/static", StaticFiles(directory=static), name="static")
        app.mount("/", StaticFiles(directory=static, html=True), name="studio")
    return app


app = create_app()
