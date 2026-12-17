"""Install into an empty HOME and exercise the real transports and payment bridge."""

import hashlib
import json
import os
import pty
import shutil
import sqlite3
import subprocess
import tempfile
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from loopback import attach
from fixtures import DOMAIN, DOMAIN_ROOT, PANEL_KEY, ROOT, Stack


class Flow(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        subprocess.run(["bash", "api/build.sh"], cwd=ROOT, check=True)

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.tmp = Path(temp.name)
        self.s = Stack(self.tmp)
        self.addCleanup(self.s.close)
        self.env = {
            "PATH": os.environ["PATH"],
            "HOME": str(self.tmp / "client"),
            "KG_PANEL_KEY": PANEL_KEY,
        }
        self.bin = Path(self.env["HOME"]) / ".local/bin/kaigong"
        self.dist = self.tmp / "site"
        shutil.copytree(ROOT / "examples/site", self.dist)
        subprocess.run(
            ["bash", "install.sh"], cwd=ROOT, env=self.env, check=True, stdout=subprocess.DEVNULL
        )
        self.cli("init", self.s.origin)
        self.cli("register", "test", str(self.dist), "--domain", DOMAIN, "--cloud", "aliyun","--region","cn-beijing","--instance","i-fixture")

    def cli(self, *args, fail=False, confirm=False):
        master, slave = pty.openpty()
        try:
            if confirm:
                os.write(master, (DOMAIN + "\n").encode())
            p = subprocess.run(
                [str(self.bin), *args],
                check=False,
                stdin=slave if confirm else subprocess.DEVNULL,
                env=self.env,
                capture_output=True,
                timeout=520 if confirm else 45,
            )
        finally:
            os.close(master)
            os.close(slave)
        self.assertEqual(p.returncode, 1 if fail else 0, (args, p.stdout, p.stderr))
        return json.loads(p.stdout or p.stderr[p.stderr.rfind(b'{"error"') :])

    def mcp(self, name, **args):
        msgs = [
            {"id": 1, "method": "initialize", "params": {"protocolVersion": "2025-11-25"}},
            {"method": "notifications/initialized"},
            {"id": 2, "method": "tools/list"},
            {"id": 3, "method": "tools/call", "params": {"name": name, "arguments": args}},
        ]
        stream = "".join(json.dumps(dict(msg, jsonrpc="2.0")) + "\n" for msg in msgs)
        out = subprocess.check_output(
            [str(self.bin), "mcp"], env=self.env, input=stream.encode(), timeout=180
        )
        self.assertNotIn(PANEL_KEY.encode(), out)
        init, tools, call = map(json.loads, out.splitlines())
        self.assertEqual(init["result"]["protocolVersion"], "2025-11-25")
        self.assertEqual(len(tools["result"]["tools"]), 9)
        return json.loads(call["result"]["content"][0]["text"])

    def login(self, name="user", action="register"):
        pair = self.mcp("account_login")
        self.assertNotIn("secret", pair)
        self.assertTrue(self.cli("status")["pending"])
        form = urlencode(
            {"code": pair["code"], "name": name, "password": "test-only-12345", "action": action}
        ).encode()
        req = Request(
            self.s.origin + "/activate", data=form, headers={"Origin": self.s.env["KG_ORIGIN"]}
        )
        with urlopen(req) as res:
            self.assertIn("授权成功", res.read().decode())
        with self.assertRaises(HTTPError) as error:
            urlopen(req)
        error.exception.close()
        return self.mcp("cloud_status")

    def test_checkout_publish_and_recovery(self):
        attach(self.env["HOME"],self.s.panel)
        self.assertEqual(self.login()["plan"], "free")
        self.assertEqual(self.mcp("deploy_create", project="test")["error"], "PLAN_REQUIRED")
        self.assertEqual(self.mcp("project_inspect", project="test")["files"], 2)
        order = self.mcp("subscription_checkout")
        oid = order["orderId"]
        self.assertEqual(self.cli("buy")["orderId"], oid)
        with urlopen(order["checkout"]) as response:
            self.assertIn(b"/qr.js", response.read())
        for kw in ({"bad": True}, {"amount": "0.10"}):
            with self.assertRaises(HTTPError) as err:
                self.s.notify(oid, **kw)
            err.exception.close()
            self.assertIn(err.exception.code, (403, 409))
        self.assertEqual(self.cli("status")["plan"], "free")
        self.assertEqual(self.s.notify(oid), b"success")
        expiry = self.cli("status")["until"]
        self.assertEqual(self.s.notify(oid), b"success")
        self.assertEqual(self.mcp("cloud_status")["until"], expiry)
        self.s.proc.terminate()
        self.s.proc.wait()
        self.s.start_api()
        self.assertEqual(self.cli("status")["plan"], "pro")
        job = self.mcp("deploy_create", project="test")["jobId"]
        self.assertEqual(self.cli("apply", job, fail=True)["error"], "INTERACTIVE_TERMINAL_REQUIRED")
        self.assertEqual(self.s.writes, [])
        result = self.cli("apply", job, confirm=True)
        self.assertEqual(result["verified"], 2)
        self.assertEqual(self.s.writes, [DOMAIN_ROOT + "/assets/site.css", DOMAIN_ROOT + "/index.html"])
        self.assertEqual(self.mcp("deploy_status", job=job)["state"], "SUCCEEDED")
        self.assertEqual(self.cli("check", "test")["verified"], 2)
        before = self.s.files.copy()
        verify_only = self.cli("plan", "test")["jobId"]
        self.assertEqual(self.cli("apply", verify_only, confirm=True)["changed"], 0)
        self.assertEqual(len(self.s.writes), 2)
        second = self.cli("plan", "test")["jobId"]
        (self.dist / "index.html").write_text("next")
        self.assertEqual(self.cli("apply", second, fail=True)["error"], "PLAN_CHANGED")
        self.s.broken = True
        third = self.cli("plan", "test")["jobId"]
        self.assertEqual(self.cli("apply", third, fail=True, confirm=True)["state"], "RESTORED")
        self.assertEqual(self.s.files, before)
        self.s.broken = False
        self.cli("restore", job, confirm=True)
        self.assertEqual(self.s.files[DOMAIN_ROOT + "/index.html"], b"previous")
        self.cli("logout")
        self.login("someone")
        self.assertEqual(self.cli("job", job, fail=True)["error"], "JOB_NOT_FOUND")
        self.assertEqual(self.cli("order", oid, fail=True)["error"], "ORDER_NOT_FOUND")

    def test_xorpay_signed_callback_and_new_session(self):
        self.s.proc.terminate()
        self.s.proc.wait()
        self.s.env.update(
            KG_PROVIDER="xorpay",
            KG_ORIGIN="https://fixture.invalid",
            XORPAY_AID="100",
            XORPAY_SECRET="fixture-shop",
            XORPAY_BASE_URL=self.s.panel,
            XORPAY_NOTIFY_URL="https://fixture.invalid/v1/pay/notify",
        )
        self.s.start_api()
        # Route the browser only to our loopback server, keeping public URLs as data.
        self.login()
        oid = self.cli("buy")["orderId"]
        fields = {"aoid": "x-" + oid, "order_id": oid, "pay_price": "49.00", "pay_time": "2026-01-01"}
        fields["sign"] = hashlib.md5(("".join(fields.values()) + "fixture-shop").encode()).hexdigest()
        for _ in range(2):
            with urlopen(self.s.origin + "/v1/pay/notify", data=urlencode(fields).encode()) as response:
                self.assertEqual(response.read(), b"ok")
        expiry = self.cli("status")["until"]
        self.assertGreater(expiry, 0)
        self.cli("logout")
        self.assertEqual(self.login(action="login")["until"], expiry)

    def test_query_then_callback_renewal_and_expiry(self):
        self.login()
        for i in (1, 2):
            oid = self.cli("buy")["orderId"]
            self.s.paid.add(oid)
            result = self.cli("order")
            self.assertTrue(result["paid"])
            self.assertEqual(self.s.notify(oid), b"success")
            if i == 1:
                expiry = result["until"]
            self.assertEqual(self.cli("status")["until"], expiry + (i - 1) * 30 * 86400)
        job = self.cli("plan", "test")["jobId"]
        with sqlite3.connect(self.tmp / "orders.db") as db:
            db.execute("UPDATE orders SET until=0")
        self.assertEqual(self.cli("apply", job, fail=True, confirm=True)["error"], "PLAN_REQUIRED")
        self.assertFalse(self.s.writes)
        (self.dist / ".env").write_text("private")
        self.assertEqual(self.cli("inspect", "test", fail=True)["error"], "UNSAFE_PATH")


if __name__ == "__main__":
    unittest.main(verbosity=2)
