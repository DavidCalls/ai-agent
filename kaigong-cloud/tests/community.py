"""Exercise the community endpoints against a loopback API with the real image space."""
import json
import os
import sqlite3
import struct
import sys
import zlib
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

sys.path.insert(0, str(Path(__file__).resolve().parent))
from e2e import Flow  # noqa: E402


def png(width=64, height=40, color=(28, 122, 96)):
    raw = b"".join(
        b"\x00" + bytes(color) * width for _ in range(height)
    )

    def chunk(tag, data):
        return (
            struct.pack(">I", len(data))
            + tag
            + data
            + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
        )

    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(raw))
        + chunk(b"IEND", b"")
    )


def main():
    import base64

    flow = Flow()
    try:
        flow.setUp()
        env = dict(os.environ)
        for line in Path("/Users/longjianwei/Desktop/mrtecn/.env").read_text().splitlines():
            line = line.strip()
            if line.startswith("QINIU_") and "=" in line:
                key, _, value = line.partition("=")
                env[key] = value.strip().strip('"')
        flow.s.env.update(env)
        flow.s.proc.terminate()
        flow.s.proc.wait()
        flow.s.start_api()
        origin = flow.s.origin

        def post(path, payload, cookie=""):
            request = Request(
                origin + path,
                data=json.dumps(payload).encode(),
                headers={"Content-Type": "application/json", "Origin": origin, "Cookie": cookie},
            )
            try:
                with urlopen(request) as response:
                    return json.loads(response.read()), response.headers.get("Set-Cookie", "")
            except HTTPError as error:
                print("HTTP", error.code, error.read()[:300])
                raise

        session, cookie = post(
            "/portal/session",
            {"name": "tester", "password": "community-test-12345", "action": "register"},
        )
        print("session ->", session, cookie[:24])

        def get(path):
            with urlopen(Request(origin + path, headers={"Cookie": cookie})) as response:
                return json.loads(response.read())

        data = "data:image/png;base64," + base64.b64encode(png()).decode()
        uploaded, _ = post("/portal/community/upload", {"image": data}, cookie)
        print("upload ->", uploaded)
        created, _ = post(
            "/portal/community/post",
            {
                "title": "证书申请一直在等待",
                "body": "面板里的证书状态一直是 applying，TXT 已经按要求加好了。",
                "kind": "issue",
                "image": uploaded.get("url"),
            },
            cookie,
        )
        print("post ->", created)
        comment, _ = post(
            "/portal/community/comment", {"post": created["id"], "body": "我这边也遇到，过一会儿就好了。"}, cookie
        )
        print("comment ->", comment)
        feed = get("/portal/community")
        print("feed ->", json.dumps(feed, ensure_ascii=False)[:400])
        comments = get("/portal/community/%s/comments" % created["id"])
        print("comments ->", json.dumps(comments, ensure_ascii=False)[:300])
        with sqlite3.connect(flow.tmp / "orders.db") as db:
            print("tables ->", [r[0] for r in db.execute("select name from sqlite_master where type='table'")])
        print("UPLOAD_KEY", uploaded.get("url"))
    finally:
        flow.doCleanups()


if __name__ == "__main__":
    main()
