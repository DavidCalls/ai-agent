"""Loopback-only signed payment and 1Panel v2 fixtures, never shipped with the client."""

import base64
import email.policy
import hmac
import json
import os
import socket
import subprocess
import threading
import time
from email.parser import BytesParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "demo.test"
SITE = "/opt/1panel/www/sites/demo.test"
PANEL_KEY = "fixture-only"
DOMAIN_ROOT = SITE + "/index"


def encoded(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":")).encode()


def canonical(fields):
    return "&".join(
        k + "=" + v for k, v in sorted(fields.items()) if k not in ("sign", "sign_type") and v
    ).encode()


class Fixture(BaseHTTPRequestHandler):
    def log_message(self, *unused):
        pass

    def send(self, content, kind="application/json", status=200):
        data = content if isinstance(content, bytes) else encoded(content)
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path.startswith("/public/"):
            name = path[len("/public/") :] or "index.html"
            result = self.server.files.get(DOMAIN_ROOT + "/" + name)
            if self.server.broken and name == "index.html":
                result = b"bad verification"
            if result is not None:
                return self.send(result, "text/html" if name.endswith(".html") else "text/css")
        if path.startswith("/demo/"):
            oid = path.split("/")[-1]
            if oid in self.server.orders:
                msg = f'<h2>Local fixture only</h2><form method="post"><button>Simulate payment {oid}</button></form>'
                return self.send(msg.encode(), "text/html")
        self.send({}, status=404)

    def do_POST(self):
        raw = self.rfile.read(int(self.headers["Content-Length"]))
        s = self.server
        if self.path.startswith("/demo/"):
            oid = self.path.split("/")[-1]
            if oid in s.orders:
                s.paid.add(oid)
                return self.send(s.notify(oid), "text/plain")
        if self.path == "/api/pay/100":
            fields = dict(parse_qsl(raw.decode()))
            assert fields["pay_type"] == "alipay" and fields["price"] == "49.00"
            return self.send(
                {
                    "status": "ok",
                    "aoid": "x-" + fields["order_id"],
                    "info": {"qr": s.panel + "/demo/" + fields["order_id"]},
                }
            )
        if self.path == "/gateway.do":
            form = dict(parse_qsl(raw.decode()))
            sig = base64.b64decode(form.pop("sign"))
            (s.tmp / "request.sig").write_bytes(sig)
            signed = "&".join(k + "=" + v for k, v in sorted(form.items()) if v).encode()
            subprocess.run(
                [
                    "openssl",
                    "dgst",
                    "-sha256",
                    "-verify",
                    str(s.tmp / "app.pub"),
                    "-signature",
                    str(s.tmp / "request.sig"),
                ],
                input=signed,
                check=True,
                stdout=subprocess.DEVNULL,
            )
            data = json.loads(form["biz_content"])
            oid = data["out_trade_no"]
            res = {"code": "10000", "out_trade_no": oid}
            if form["method"] == "alipay.trade.precreate":
                assert data["total_amount"] == "49.00" and data["seller_id"] == "merchant"
                s.orders[oid] = data
                res["qr_code"] = s.panel + "/demo/" + oid
            else:
                assert form["method"] == "alipay.trade.query" and oid in s.orders
                res.update(
                    trade_no="receipt" + oid,
                    total_amount="49.00",
                    trade_status="TRADE_SUCCESS" if oid in s.paid else "WAIT_BUYER_PAY",
                )
            self.send(
                {form["method"].replace(".", "_") + "_response": res, "sign": s.sign(encoded(res))}
            )
            return
        stamp = self.headers["1Panel-Timestamp"]
        assert abs(int(stamp) - time.time()) < 60
        assert (
            self.headers["1Panel-Token"]
            == hmac.new(PANEL_KEY.encode(), ("1panel:" + stamp).encode(), "sha256").hexdigest()
        )

        def ok(data):
            self.send({"code": 200, "data": data})

        if self.path == "/api/v2/files/upload":
            msg = BytesParser(policy=email.policy.default).parsebytes(
                ("Content-Type: " + self.headers["Content-Type"] + "\r\n\r\n").encode() + raw
            )
            parts = {p.get_param("name", header="Content-Disposition"): p for p in msg.iter_parts()}
            path = parts["path"].get_payload(decode=True).decode() + "/" + parts["file"].get_filename()
            assert path.startswith(DOMAIN_ROOT + "/")
            if path in s.files:
                assert parts["overwrite"].get_payload() == "true"
            s.files[path] = parts["file"].get_payload(decode=True)
            s.writes.append(path)
            return ok(None)
        obj = json.loads(raw)
        if self.path == "/api/v2/websites/search":
            return ok(
                {"items": [{"id": 1, "type": "static", "primaryDomain": DOMAIN, "sitePath": SITE}]}
            )
        if self.path == "/api/v2/files/search":
            prefix = obj["path"] + "/"
            entries = {}
            for path, b in s.files.items():
                if path.startswith(prefix):
                    child = prefix + path[len(prefix) :].split("/")[0]
                    entries[child] = {"path": child, "isDir": child != path, "size": len(b)}
            return ok({"items": list(entries.values()), "total": len(entries)})
        if self.path == "/api/v2/files/chunkdownload":
            return self.send(s.files[obj["path"]], "application/octet-stream")
        self.send({}, status=404)


class Stack(ThreadingHTTPServer):
    def __init__(self, tmp):
        super().__init__(("127.0.0.1", 0), Fixture)
        self.panel = "http://127.0.0.1:" + str(self.server_port)
        self.tmp = tmp
        self.orders = {}
        self.paid = set()
        self.writes = []
        self.broken = False
        self.files = {DOMAIN_ROOT + "/index.html": b"previous"}
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        self.origin = "http://127.0.0.1:" + str(port)
        for name in ("app", "provider"):
            key = str(tmp / (name + ".pem"))
            subprocess.run(
                ["openssl", "genrsa", "-out", key, "2048"], check=True, stderr=subprocess.DEVNULL
            )
            subprocess.run(
                ["openssl", "rsa", "-in", key, "-pubout", "-out", str(tmp / (name + ".pub"))],
                check=True,
                stderr=subprocess.DEVNULL,
            )
        self.env = {k: v for k, v in os.environ.items() if k in ("PATH", "LANG", "LC_ALL", "TMPDIR")}
        self.env.update(
            HOME=str(tmp),
            KG_PROVIDER="alipay",
            KG_ORIGIN=self.origin,
            KG_PORT=str(port),
            KG_DB=str(tmp / "orders.db"),
            ALIPAY_APP_ID="fixture",
            ALIPAY_SELLER_ID="merchant",
            ALIPAY_NOTIFY_URL=self.origin + "/v1/pay/notify",
            ALIPAY_GATEWAY=self.panel + "/gateway.do",
            ALIPAY_PRIVATE_KEY_FILE=str(tmp / "app.pem"),
            ALIPAY_PUBLIC_KEY_FILE=str(tmp / "provider.pub"),
        )
        threading.Thread(target=self.serve_forever, daemon=True).start()
        self.start_api()

    def start_api(self):
        self.proc = subprocess.Popen(
            ["bash", "api/run.sh"], cwd=ROOT, env=self.env, stdout=subprocess.DEVNULL
        )
        for _ in range(80):
            if self.proc.poll() is not None:
                raise RuntimeError("Cloud failed to start")
            try:
                with urlopen(self.origin + "/healthz", timeout=1):
                    return
            except OSError:
                time.sleep(0.1)
        raise RuntimeError("Cloud timeout")

    def sign(self, data):
        raw = subprocess.check_output(
            ["openssl", "dgst", "-sha256", "-sign", str(self.tmp / "provider.pem")], input=data
        )
        return base64.b64encode(raw).decode()

    def notify(self, oid, amount="49.00", bad=False):
        fields = {
            "app_id": "fixture",
            "seller_id": "merchant",
            "out_trade_no": oid,
            "trade_no": "receipt" + oid,
            "trade_status": "TRADE_SUCCESS",
            "total_amount": amount,
            "sign_type": "RSA2",
        }
        fields["sign"] = self.sign(canonical(fields))
        if bad:
            fields["trade_no"] = "altered"
        with urlopen(
            Request(self.origin + "/v1/pay/notify", data=urlencode(fields).encode())
        ) as response:
            return response.read()

    def close(self):
        self.proc.terminate()
        self.proc.wait(timeout=5)
        self.shutdown()
        self.server_close()
