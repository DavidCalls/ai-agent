"""Nickname, avatar and the image host the portal is allowed to show."""

import sqlite3
import sys
import unittest
from pathlib import Path
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "api"))

from admin_codes import call  # noqa: E402
from fixtures import Stack  # noqa: E402
from payments import Error  # noqa: E402
from portal import migrate, save_profile  # noqa: E402
import community  # noqa: E402
SCHEMA = ROOT / "api" / "schema.sql"
SHOT = "https://img.mrtecn.com/kaigong/20261217/e041f51dd52a1ed4.jpg"


class Profile(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.row_factory = sqlite3.Row
        self.db.executescript(SCHEMA.read_text())
        self.db.execute(
            "INSERT INTO users(name,salt,password) VALUES(?,?,?)",
            ("ada", b"salt-salt-salt-s", b"x" * 16),
        )
        self.uid = self.db.execute("SELECT id FROM users WHERE name='ada'").fetchone()[0]
        self.db.commit()

    def tearDown(self):
        self.db.close()

    def test_nickname_avatar_and_feed(self):
        save_profile(self.db, self.uid, {"nickname": "阿达", "avatar": SHOT})
        created = community.create_post(
            self.db,
            self.uid,
            {"title": "证书一直转圈", "body": "TXT 已经加好了。", "kind": "issue", "image": SHOT},
        )
        community.create_comment(self.db, self.uid, created["id"], {"body": "我也遇到了"})
        post = community.post_rows(self.db, self.uid)[0]
        self.assertEqual(post["author"], "ada")
        self.assertEqual(post["display"], "阿达")
        self.assertEqual(post["avatar"], SHOT)
        self.assertNotIn("password", post)
        comment = community.comment_rows(self.db, created["id"])[0]
        self.assertEqual(comment["display"], "阿达")
        save_profile(self.db, self.uid, {"avatar": ""})
        row = self.db.execute("SELECT nickname,avatar FROM users WHERE id=?", (self.uid,)).fetchone()
        self.assertEqual(row["nickname"], "阿达")
        self.assertIsNone(row["avatar"])
        self.assertEqual(community.post_rows(self.db, self.uid)[0]["display"], "阿达")
        self.assertIsNone(community.post_rows(self.db, self.uid)[0]["avatar"])
        save_profile(self.db, self.uid, {"nickname": "  "})
        self.assertEqual(community.post_rows(self.db, self.uid)[0]["display"], "ada")

    def test_rejects_bad_nickname_and_foreign_image(self):
        for nickname in ("<b>阿达</b>", "admin", "阿" * 25, "....", "Admin"):
            with self.assertRaises(Error) as caught:
                save_profile(self.db, self.uid, {"nickname": nickname})
            self.assertEqual(caught.exception.code, "NICKNAME_INVALID")
        with self.assertRaises(Error) as caught:
            save_profile(self.db, self.uid, {"avatar": "https://evil.example/a.jpg"})
        self.assertEqual(caught.exception.code, "IMAGE_HOST_NOT_ALLOWED")
        save_profile(self.db, self.uid, {"nickname": "阿" * 24})

    def test_old_database_gains_profile_columns(self):
        old = sqlite3.connect(":memory:")
        old.executescript(
            """CREATE TABLE devices (
                secret_hash TEXT PRIMARY KEY, code TEXT UNIQUE, expires INTEGER NOT NULL, user INTEGER);
            CREATE TABLE users (
                id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, salt BLOB NOT NULL, password BLOB NOT NULL);"""
        )
        migrate(old)
        cols = {row[1] for row in old.execute("PRAGMA table_info(users)")}
        self.assertTrue({"nickname", "avatar"} <= cols)
        devices = {row[1] for row in old.execute("PRAGMA table_info(devices)")}
        self.assertTrue({"created", "used", "issuer"} <= devices)
        old.close()


class ProfileHttp(unittest.TestCase):
    def setUp(self):
        self.tmp = __import__("tempfile").TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.s = Stack(Path(self.tmp.name))
        self.addCleanup(self.s.close)

    def test_pages_allow_the_image_host_and_profile_roundtrip(self):
        with urlopen(self.s.origin + "/ecosystem") as response:
            policy = response.headers["Content-Security-Policy"]
            page = response.read().decode()
            eco_type = response.headers["Content-Type"]
        self.assertIn("https://img.mrtecn.com", policy)
        self.assertIn("装到本机", page)
        self.assertIn("charset=utf-8", eco_type)
        with urlopen(self.s.origin + "/eco.js") as response:
            self.assertIn("charset=utf-8", response.headers["Content-Type"])
        status, _, cookie = call(
            self.s.origin + "/portal/session",
            {"name": "ada", "password": "profile-test-12345", "action": "register"},
            origin=self.s.origin,
        )
        self.assertEqual(status, 200)
        token = cookie.split(";", 1)[0]
        status, denied, _ = call(
            self.s.origin + "/portal/profile",
            {"nickname": "阿达", "avatar": "https://evil.example/a.jpg"},
            cookie=token,
            origin=self.s.origin,
        )
        self.assertEqual((status, denied["error"]), (400, "IMAGE_HOST_NOT_ALLOWED"))
        status, saved, _ = call(
            self.s.origin + "/portal/profile",
            {"nickname": "阿达", "avatar": SHOT},
            cookie=token,
            origin=self.s.origin,
        )
        self.assertEqual((status, saved), (200, {"ok": True}))
        _, me, _ = call(self.s.origin + "/portal/me", cookie=token)
        self.assertEqual(me["name"], "ada")
        self.assertEqual(me["display"], "阿达")
        self.assertEqual(me["avatar"], SHOT)
        status, created, _ = call(
            self.s.origin + "/portal/community/post",
            {"title": "截图打不开", "body": "图片位置是一截乱码。", "kind": "issue", "image": SHOT},
            cookie=token,
            origin=self.s.origin,
        )
        self.assertEqual(status, 200)
        _, feed, _ = call(self.s.origin + "/portal/community", cookie=token)
        self.assertEqual(feed["posts"][0]["display"], "阿达")
        self.assertEqual(feed["posts"][0]["image"], SHOT)
        status, public, _ = call(self.s.origin + "/portal/community")
        self.assertEqual(status, 200)
        self.assertEqual(public["posts"][0]["display"], "阿达")


if __name__ == "__main__":
    unittest.main()
