import io, json, math, tempfile, threading, time, unittest, wave, struct
from pathlib import Path
from http.server import BaseHTTPRequestHandler, HTTPServer
from fastapi.testclient import TestClient
from studio.app import create_app


def wav(silent=False, seconds=3):
    out = io.BytesIO()
    with wave.open(out, "wb") as w:
        w.setparams((1, 2, 16000, 0, "NONE", "none"))
        w.writeframes(
            b"".join(
                struct.pack("<h", 0 if silent else int(5000 * math.sin(i * 0.1)))
                for i in range(16000 * seconds)
            )
        )
    return out.getvalue()


class StudioTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.gate = threading.Event()
        self.gate.set()
        self.seen = []

        def runner(job, progress):
            self.seen.append(job)
            self.gate.wait(5)
            progress(1, 2)
            p = Path(self.tmp.name) / "outputs" / (job["id"] + ".wav")
            p.write_bytes(wav())
            return p

        self.runner = runner
        self.client = TestClient(create_app(self.tmp.name, runner))
        self.client.__enter__()

    def tearDown(self):
        self.gate.set()
        self.client.__exit__(None, None, None)
        self.tmp.cleanup()

    def upload(self, data=None):
        return self.client.post(
            "/api/voices",
            files={"file": ("voice.webm", wav() if data is None else data)},
            data={"name": "主播", "transcript": "参考文本"},
        )

    def payload(self):
        return {
            "title": "测试",
            "voice_ids": [self.upload().json()["id"] for _ in range(2)],
            "accents": ["mandarin"] * 2,
            "dialogue": [
                {"speaker": "S1", "text": "你好"},
                {"speaker": "S2", "text": "您好"},
            ],
            "seed": 42,
        }

    def test_voice_persistence(self):
        v = self.upload().json()
        self.assertEqual(v["name"], "主播")
        self.assertAlmostEqual(v["duration"], 3, delta=0.1)
        self.assertEqual(self.client.get(v["audio_url"]).status_code, 200)
        with TestClient(create_app(self.tmp.name, self.runner)) as c:
            self.assertEqual(c.get("/api/bootstrap").json()["voices"][0]["id"], v["id"])

    def test_invalid_audio(self):
        for b in (wav(True), b"invalid", wav(seconds=1), b"x" * (25 * 1024 * 1024 + 1)):
            self.assertIn(self.upload(b).status_code, (400, 413, 422))

    def test_key_private_and_origin_protected(self):
        self.assertEqual(
            self.client.post(
                "/api/settings",
                json={"api_key": "secret"},
                headers={"origin": "https://evil.example"},
            ).status_code,
            403,
        )
        r = self.client.post(
            "/api/settings",
            json={
                "api_key": "secret",
                "base_url": "http://127.0.0.1:8888/v1",
                "model": "test",
            },
        )
        self.assertEqual(r.status_code, 200)
        self.assertTrue(r.json()["has_key"])
        self.assertNotIn("secret", self.client.get("/api/bootstrap").text)
        self.assertTrue(
            self.client.post("/api/settings", json={"api_key": ""}).json()["has_key"]
        )
        self.assertFalse(
            self.client.post("/api/settings", json={"clear_key": True}).json()[
                "has_key"
            ]
        )
        self.assertEqual(
            (Path(self.tmp.name) / "studio.sqlite3").stat().st_mode & 0o777, 0o600
        )
        self.assertEqual(
            self.client.post(
                "/api/settings", json={"base_url": "file:///tmp/x"}
            ).status_code,
            422,
        )

    def test_missing_key_and_bad_dialogue(self):
        self.assertEqual(
            self.client.post("/api/script", json={"topic": "test"}).status_code, 400
        )
        p = self.payload()
        p["dialogue"][0]["speaker"] = "S3"
        self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 422)
        p["dialogue"][0]["speaker"] = "S1"
        p["accents"][0] = "unknown"
        self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 422)

    def test_completed_job_and_stats(self):
        r = self.client.post("/api/jobs", json=self.payload())
        self.assertEqual(r.status_code, 200, r.text)
        j = r.json()
        for _ in range(100):
            j = self.client.get("/api/jobs/" + j["id"]).json()
            if j["status"] in ("completed", "failed"):
                break
            time.sleep(0.02)
        self.assertEqual(j["status"], "completed", j)
        self.assertEqual(self.client.get(j["audio_url"]).status_code, 200)
        s = self.client.get("/api/bootstrap").json()["stats"]
        self.assertEqual(s["completed"], 1)
        self.assertAlmostEqual(s["seconds"], 3, delta=0.1)

    def test_serial_queue_and_delete_block(self):
        self.gate.clear()
        p = self.payload()
        self.client.post("/api/jobs", json=p)
        j = self.client.post("/api/jobs", json=p).json()
        self.assertEqual(
            self.client.delete("/api/voices/" + p["voice_ids"][0]).status_code, 409
        )
        time.sleep(0.05)
        self.assertEqual(len(self.seen), 1)
        self.assertEqual(self.seen[0]["voices"][0]["transcript"], "参考文本")
        self.assertEqual(
            self.client.get("/api/jobs/" + j["id"]).json()["status"], "queued"
        )

    def test_local_openai_validation(self):
        captured = []

        class Handler(BaseHTTPRequestHandler):
            content = '{"title":"标题","dialogue":[{"speaker":"S1","text":"你好"}]}'

            def log_message(self, *a):
                pass

            def do_POST(self):
                captured.append(
                    json.loads(self.rfile.read(int(self.headers["Content-Length"])))
                )
                body = json.dumps(
                    {"choices": [{"message": {"content": self.content}}]}
                ).encode()
                self.send_response(200)
                self.end_headers()
                self.wfile.write(body)

        s = HTTPServer(("127.0.0.1", 0), Handler)
        t = threading.Thread(target=s.serve_forever, daemon=True)
        t.start()
        try:
            self.client.post(
                "/api/settings",
                json={
                    "api_key": "secret",
                    "base_url": f"http://127.0.0.1:{s.server_port}/v1",
                    "model": "test",
                },
            )
            r = self.client.post("/api/script", json={"topic": "人工智能"})
            self.assertEqual(r.status_code, 200, r.text)
            self.assertEqual(r.json()["title"], "标题")
            self.assertNotIn("audio", json.dumps(captured))
            Handler.content = '{"dialogue":[{"speaker":"S3","text":"bad"}]}'
            self.assertEqual(
                self.client.post("/api/script", json={"topic": "test"}).status_code, 502
            )
        finally:
            s.shutdown()
            s.server_close()
            t.join()

    def test_no_key_echo_on_validation_error(self):
        secret = "SUPERSECRET" * 500
        response = self.client.post("/api/settings", json={"api_key": secret})
        self.assertEqual(response.status_code, 422)
        self.assertNotIn("SUPERSECRET", response.text)

    def test_host_rebinding_is_denied(self):
        self.assertEqual(
            self.client.get(
                "/api/bootstrap", headers={"host": "evil.example:7861"}
            ).status_code,
            403,
        )

    def test_restart_fails_interrupted_tasks(self):
        store = self.client.app.state.store
        for status in ("queued", "running"):
            store.put(
                "jobs", {"id": status, "status": status, "stage": "old", "error": None}
            )
        with TestClient(create_app(self.tmp.name, self.runner)) as client:
            self.assertTrue(
                all(j["status"] == "failed" for j in client.get("/api/jobs").json())
            )

    def test_queue_has_bounded_capacity(self):
        self.gate.clear()
        p = self.payload()
        self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 200)
        for _ in range(100):
            if self.seen:
                break
            time.sleep(0.01)
        for _ in range(8):
            self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 200)
        self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 429)

    def test_missing_dialect_model_is_rejected(self):
        from unittest.mock import patch

        p = self.payload()
        p["accents"][1] = "sichuan"
        with patch("studio.app.models", return_value={"base": True, "dialect": False}):
            self.assertEqual(self.client.post("/api/jobs", json=p).status_code, 409)

    def test_frontend_assets_resolve(self):
        for path in ("/", "/static/style.css", "/static/app.js"):
            self.assertEqual(self.client.get(path).status_code, 200, path)

    def test_multiline_dialogue_is_not_silently_truncated(self):
        p = self.payload()
        p["dialogue"][0]["text"] = "第一行\n第二行\t最后一句。"
        result = self.client.post("/api/jobs", json=p)
        self.assertEqual(result.status_code, 200)
        self.assertEqual(
            result.json()["dialogue"][0]["text"], "第一行 第二行 最后一句。"
        )

    def test_model_config_and_marker_alone_are_not_ready(self):
        from unittest.mock import patch
        from studio.engine import models

        directory = Path(self.tmp.name) / "incomplete-model"
        directory.mkdir()
        (directory / "soulxpodcast_config.json").write_text("{}")
        (directory / ".studio-verified").write_text("yes")
        with patch(
            "studio.engine.MODEL_PATHS", {"base": directory, "dialect": directory}
        ):
            self.assertEqual(models(), {"base": False, "dialect": False})

    def test_local_anthropic_minimax_protocol_and_thinking_filter(self):
        captured = []

        class Handler(BaseHTTPRequestHandler):
            content = [
                {"type": "thinking", "thinking": "Do not parse this as a script."},
                {
                    "type": "text",
                    "text": '```json\n{"title":"MiniMax测试","dialogue":[{"speaker":"S1","text":"你好"},{"speaker":"S2","text":"欢迎"}]}\n```',
                },
            ]

            def log_message(self, *args):
                pass

            def do_POST(self):
                body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
                captured.append((self.path, dict(self.headers), body))
                self.send_response(200)
                self.end_headers()
                self.wfile.write(json.dumps({"content": self.content}).encode())

        server = HTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            for suffix in ("/anthropic", "/anthropic/v1"):
                self.client.post(
                    "/api/settings",
                    json={
                        "base_url": f"http://127.0.0.1:{server.server_port}" + suffix,
                        "model": "MiniMax-M3.1-Flash",
                        "api_key": "local-fake-key",
                    },
                )
                response = self.client.post("/api/script", json={"topic": "人工智能"})
                self.assertEqual(response.status_code, 200, response.text)
                self.assertEqual(response.json()["title"], "MiniMax测试")
                path, headers, body = captured[-1]
                self.assertEqual(path, "/anthropic/v1/messages")
                self.assertEqual(headers["x-api-key"], "local-fake-key")
                self.assertEqual(headers["anthropic-version"], "2023-06-01")
                self.assertNotIn("Authorization", headers)
                self.assertEqual(body["model"], "MiniMax-M3.1-Flash")
                # 思考模型（adaptive thinking）会先吃掉两千多 token，
                # 预算给少了正文会被截断成半截 JSON。
                self.assertGreaterEqual(body["max_tokens"], 6000)
                self.assertIsInstance(body["system"], str)
                self.assertEqual(
                    [message["role"] for message in body["messages"]], ["user"]
                )
                self.assertNotIn("audio", json.dumps(body))
                self.assertNotIn("local-fake-key", response.text)
            Handler.content = [
                {
                    "type": "thinking",
                    "thinking": '{"title":"Do not accept","dialogue":[{"speaker":"S1","text":"hidden"}]}',
                }
            ]
            self.assertEqual(
                self.client.post("/api/script", json={"topic": "test"}).status_code, 502
            )
        finally:
            server.shutdown()
            server.server_close()
            thread.join()
