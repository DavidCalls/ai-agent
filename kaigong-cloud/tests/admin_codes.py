"""Admin is built in, can issue pairing codes, and can see who used them."""

import json
import tempfile
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from fixtures import Stack


def call(url, body=None, cookie="", origin="", form=False, auth=""):
    data = None if body is None else (urlencode(body).encode() if form else json.dumps(body).encode())
    headers = {}
    if auth:
        headers["Authorization"] = "Bearer " + auth
    if origin:
        headers["Origin"] = origin
    if data is not None:
        headers["Content-Type"] = "application/x-www-form-urlencoded" if form else "application/json"
    if cookie:
        headers["Cookie"] = cookie
    request = Request(url, data=data, headers=headers)
    try:
        with urlopen(request) as response:
            raw = response.read()
            payload = json.loads(raw) if raw[:1] in (b"{", b"[") else raw
            return response.status, payload, response.headers.get("Set-Cookie", "")
    except HTTPError as error:
        payload = json.loads(error.read())
        error.close()
        return error.code, payload, ""


class AdminCodes(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.s = Stack(Path(self.tmp.name))
        self.addCleanup(self.s.close)

    def test_issue_track_and_block_registration(self):
        status, body, _ = call(
            self.s.origin + "/portal/session",
            {"name": "admin", "password": "1qaz@WSX#EDC", "action": "register"},
            origin=self.s.origin,
        )
        self.assertEqual((status, body["error"]), (403, "ADMIN_RESERVED"))
        status, _, cookie = call(
            self.s.origin + "/portal/session",
            {"name": "admin", "password": "1qaz@WSX#EDC", "action": "login"},
            origin=self.s.origin,
        )
        self.assertEqual(status, 200)
        token = cookie.split(";", 1)[0]
        status, issued, _ = call(
            self.s.origin + "/portal/codes", {"count": 2}, cookie=token, origin=self.s.origin
        )
        self.assertEqual(status, 200)
        self.assertEqual(len(issued["codes"]), 2)
        first = issued["codes"][0]
        status, me, _ = call(self.s.origin + "/portal/me", cookie=token)
        self.assertEqual(me["name"], "admin")
        self.assertEqual(me["role"], "admin")
        self.assertEqual(me["plan"], "Pro")
        status, created, _ = call(
            self.s.origin + "/portal/keys", {"label": "ops"}, cookie=token, origin=self.s.origin
        )
        self.assertEqual(status, 200)
        status, account, _ = call(self.s.origin + "/v1/me", auth=created["key"])
        self.assertEqual((status, account["plan"]), (200, "pro"))
        self.assertGreater(account["until"], 4_000_000_000)
        status, planned, _ = call(
            self.s.origin + "/v1/jobs/plan",
            {"domain": "demo.test", "digest": "a" * 64, "target": "b" * 64, "files": 1},
            auth=created["key"],
        )
        self.assertEqual(status, 200)
        self.assertEqual(len(planned["jobId"]), 32)
        self.assertEqual({row["code"]: row["user"] for row in me["codes"]}, {item["code"]: None for item in issued["codes"]})
        status, page, _ = call(
            self.s.origin + "/activate",
            {"code": first["code"], "name": "shop", "password": "shop-password-1", "action": "register"},
            origin=self.s.origin,
            form=True,
        )
        self.assertEqual(status, 200)
        self.assertIn("授权成功".encode(), page)
        status, again, _ = call(
            self.s.origin + "/activate",
            {"code": first["code"], "name": "other", "password": "shop-password-1", "action": "register"},
            origin=self.s.origin,
            form=True,
        )
        self.assertEqual(again["error"], "CODE_INVALID_OR_USED")
        _, me, _ = call(self.s.origin + "/portal/me", cookie=token)
        used = next(row for row in me["codes"] if row["code"] == first["code"])
        waiting = next(row for row in me["codes"] if row["code"] != first["code"])
        self.assertEqual(used["user"], "shop")
        self.assertGreater(used["used"], 0)
        self.assertIsNone(waiting["user"])
        self.assertIsNone(waiting["used"])


if __name__ == "__main__":
    unittest.main()
