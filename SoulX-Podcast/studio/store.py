"""Small durable local store. Private fields never leave this module's consumers."""

import json
import os
import sqlite3
import threading
from pathlib import Path


class Store:
    def __init__(self, root):
        self.root = Path(root)
        self.root.mkdir(parents=True, exist_ok=True, mode=0o700)
        for name in ("voices", "outputs", "uploads"):
            (self.root / name).mkdir(exist_ok=True, mode=0o700)
        path = self.root / "studio.sqlite3"
        fd = os.open(path, os.O_CREAT | os.O_RDWR, 0o600)
        os.close(fd)
        os.chmod(path, 0o600)
        self.lock = threading.RLock()
        self.db = sqlite3.connect(path, check_same_thread=False)
        with self.db:
            for table in ("voices", "jobs", "settings"):
                self.db.execute(
                    f"CREATE TABLE IF NOT EXISTS {table} (id TEXT PRIMARY KEY, data TEXT NOT NULL)"
                )

    def put(self, table, item):
        with self.lock, self.db:
            self.db.execute(
                f"INSERT OR REPLACE INTO {table} VALUES (?,?)",
                (item["id"], json.dumps(item, ensure_ascii=False)),
            )

    def get(self, table, ident):
        with self.lock:
            row = self.db.execute(
                f"SELECT data FROM {table} WHERE id=?", (ident,)
            ).fetchone()
        return json.loads(row[0]) if row else None

    def all(self, table):
        with self.lock:
            rows = self.db.execute(
                f"SELECT data FROM {table} ORDER BY rowid DESC"
            ).fetchall()
        return [json.loads(row[0]) for row in rows]

    def delete(self, table, ident):
        with self.lock, self.db:
            self.db.execute(f"DELETE FROM {table} WHERE id=?", (ident,))

    def settings(self):
        return self.get("settings", "llm") or {
            "id": "llm",
            "base_url": "https://api.openai.com/v1",
            "model": "gpt-4o-mini",
            "api_key": "",
        }

    def public_settings(self):
        s = self.settings()
        return {
            "base_url": s["base_url"],
            "model": s["model"],
            "has_key": bool(s["api_key"]),
        }

    def recover(self):
        for job in self.all("jobs"):
            if job["status"] in ("running", "queued"):
                job.update(
                    status="failed",
                    stage="任务因服务重启而中断",
                    error="服务重启中断了任务，请重新提交。",
                )
                self.put("jobs", job)

    def close(self):
        self.db.close()


def public_voice(voice):
    return {
        k: voice[k]
        for k in ("id", "name", "transcript", "duration", "audio_url", "builtin")
    }


def public_job(job):
    return {k: v for k, v in job.items() if k not in ("voices", "output_path")}
