"""Kaigong Cloud WSGI app. The development listener is loopback-only."""

import hashlib
import html
import json
import os
import re
import secrets
import sqlite3
import sys
from contextlib import closing
from http import HTTPStatus
from pathlib import Path
from urllib.parse import parse_qsl
from wsgiref.simple_server import WSGIRequestHandler, make_server

from payments import PRICE, ROOT, Error, Payments, now, require

from agent_flow import report as agent_report, start as agent_start

from portal import ADMIN_UNTIL, account, asset, ensure_admin, is_admin, limit, portal

DOMAIN = r"(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}"
HTML = "text/html; charset=utf-8"


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()


def form(raw):
    pairs = parse_qsl(raw, keep_blank_values=True, strict_parsing=True, max_num_fields=100)
    require(len(pairs) == len(dict(pairs)), "DUPLICATE_FIELD")
    return dict(pairs)


def page(title, content):
    return (
        HTML,
        f"""<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · 开工云</title><style>
*{{box-sizing:border-box}}body{{margin:0;background:#f3f5f1;color:#15362f;font:16px/1.6 system-ui}}
main{{max-width:430px;margin:9vh auto;padding:32px}}small{{font-weight:700;letter-spacing:2px}}
h1{{font-size:30px;line-height:1.3}}p{{color:#47645b}}input,button{{width:100%;border-radius:9px;
border:1px solid #c6d6ce;padding:13px 14px;margin:4px 0 15px;font:inherit}}button{{background:#125743;color:white;
cursor:pointer}}button+button{{background:transparent;color:#125743}}svg{{width:100%;height:auto}}
#qr{{max-width:275px;background:white;border-radius:12px;padding:10px}}code{{overflow-wrap:anywhere}}</style>
<main><small>KAIGONG　/　开工云</small><h1>{title}</h1>{content}</main></html>""",
    )


def login(db, body):
    if body.get("action") == "register" and body.get("name", "").lower().strip() == "admin":
        require(False, "ADMIN_RESERVED", 403)
    code = body["code"].strip().upper()

    def valid():
        return db.execute(
            "SELECT 1 FROM devices WHERE code=? AND expires>? AND user IS NULL", (code, now())
        ).fetchone()

    require(valid(), "CODE_INVALID_OR_USED")
    uid = account(db, body)
    with db:
        db.execute("BEGIN IMMEDIATE")
        require(valid(), "CODE_INVALID_OR_USED")
        db.execute("UPDATE devices SET user=?,used=? WHERE code=? AND user IS NULL", (uid, now(), code))


def until(db, uid):
    return db.execute("SELECT max(until) FROM orders WHERE user=?", (uid,)).fetchone()[0] or 0


def authorize(db, uid):
    if is_admin(db, uid):
        return ADMIN_UNTIL
    expiry = until(db, uid)
    require(expiry > now(), "PLAN_REQUIRED", 403)
    return expiry


def rollout(changes, count):
    # Only operation classes cross the boundary. No filesystem names or site content.
    priority = ("new_asset", "replace_asset", "new_page", "replace_page", "entry")
    require(
        isinstance(changes, list)
        and len(changes) == count
        and all(c in (*priority, "same") for c in changes)
        and changes.count("entry") <= 1,
        "INVALID_CHANGES",
    )
    sequence = [i for phase in priority for i, c in enumerate(changes) if c == phase]
    return {"mode": "incremental" if sequence else "verify_only", "sequence": sequence}


def jobs(db, path, method, uid, session, body):
    if path == "/v1/jobs/plan" and method == "POST":
        authorize(db, uid)
        require(re.fullmatch(DOMAIN, body["domain"]), "INVALID_DOMAIN")
        require(all(re.fullmatch("[a-f0-9]{64}", body[k]) for k in ("digest", "target")), "BAD_DIGEST")
        count = body["files"]
        require(type(count) == int and 1 <= count <= 500, "BAD_COUNT")
        jid = secrets.token_hex(16)
        with db:
            db.execute(
                """INSERT INTO jobs(id,user,session,domain,digest,target,files,created,state)
                    VALUES(?,?,?,?,?,?,?,?,'PLANNED')""",
                (jid, uid, session, body["domain"], body["digest"], body["target"], count, now()),
            )
        return {
            "jobId": jid,
            "steps": ["check_target", "backup", "assets_first", "index_last", "verify_https"],
            "domain": body["domain"],
            "files": count,
            "digest": body["digest"],
            "target": body["target"],
        }
    match = re.fullmatch(r"/v1/jobs/([a-f0-9]{32})(?:/(start|finish))?", path)
    require(match, "NOT_FOUND", 404)
    jid, action = match.groups()
    with db:
        db.execute("BEGIN IMMEDIATE")
        row = db.execute("SELECT * FROM jobs WHERE id=? AND user=?", (jid, uid)).fetchone()
        require(row, "JOB_NOT_FOUND", 404)
        if not action and method == "GET":
            return {
                k: row[k] for k in ("id", "domain", "state", "files", "created", "finished", "lease")
            }
        require(method == "POST" and row["session"] == session, "WRONG_SESSION", 403)
        if action == "start":
            expiry = authorize(db, uid)
            require(
                row["state"] == "PLANNED"
                and row["created"] + 600 > now()
                and all(row[k] == body[k] for k in ("digest", "target", "domain")),
                "PLAN_STALE",
                409,
            )
            db.execute(
                "UPDATE jobs SET state='REVIEW' WHERE user=? AND state='RUNNING' AND lease<=?",
                (uid, now()),
            )
            if not is_admin(db, uid):
                require(
                    not db.execute("SELECT 1 FROM jobs WHERE user=? AND state='RUNNING'", (uid,)).fetchone(),
                    "BUSY",
                    409,
                )
                sites = {
                    x[0]
                    for x in db.execute(
                        "SELECT DISTINCT domain FROM jobs WHERE user=? AND lease IS NOT NULL AND created>?",
                        (uid, now() - 30 * 86400),
                    )
                }
                require(len(sites) < 10 or row["domain"] in sites, "SITE_LIMIT", 403)
            instructions = rollout(body["changes"], row["files"])
            lease = min(now() + 900, expiry)
            db.execute("UPDATE jobs SET state='RUNNING',lease=? WHERE id=?", (lease, jid))
            return {"runtime": (ROOT / "api/runtime.sh").read_text(), "lease": lease, "seconds": lease - now(), **instructions}
        state = body["state"]
        require(
            action == "finish" and state in ("SUCCEEDED", "FAILED", "RESTORED", "REVIEW"),
            "INVALID_STATE",
        )
        if row["state"] != state:
            require(row["state"] == "RUNNING", "INVALID_TRANSITION", 409)
            db.execute("UPDATE jobs SET state=?,finished=? WHERE id=?", (state, now(), jid))
        return {"state": state}


class Cloud:
    def __init__(self):
        self.origin = os.environ["KG_ORIGIN"].rstrip("/")
        require(
            re.fullmatch(r"https://[a-zA-Z0-9.-]+(:[0-9]+)?|http://127\.0\.0\.1:[0-9]+", self.origin),
            "BAD_ORIGIN",
        )
        self.pay = Payments(self.origin)
        self.file = Path(os.getenv("KG_DB", ROOT / ".state/cloud.db"))
        self.file.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        with closing(sqlite3.connect(self.file)) as db:
            db.row_factory = sqlite3.Row
            db.executescript((ROOT / "api/schema.sql").read_text())
            present = {row[1] for row in db.execute("PRAGMA table_info(devices)")}
            for name, kind in (("created", "INTEGER"), ("used", "INTEGER"), ("issuer", "INTEGER")):
                if name not in present:
                    db.execute(f"ALTER TABLE devices ADD COLUMN {name} {kind}")
            ensure_admin(db)

    def route(self, db, env):
        method, path = env["REQUEST_METHOD"], env["PATH_INFO"]
        length = int(env.get("CONTENT_LENGTH") or 0)
        require(0 <= length <= 65536, "BODY_TOO_LARGE", 413)
        if method == "HEAD":
            method = "GET"
        if method == "GET" and (path in ("/", "/app.css", "/app.js") or path.startswith("/downloads/")):
            return asset(path, env)
        if path in ("/v1/login", "/activate", "/portal/session") and method == "POST":
            limit(db, "device/" + str(env.get("REMOTE_ADDR")), 100, 60)
        raw = env["wsgi.input"].read(length).decode()
        if path.startswith("/portal/"):
            body = json.loads(raw or "{}")
            require(isinstance(body, dict), "BAD_BODY")
            return portal(self, db, env, body)
        if path == "/healthz":
            return {"ok": True}
        if method == "GET" and path == "/activate":
            return page(
                "授权本机登录",
                """<p>输入管理员发放的配对码，或你刚在本机客户端看到的配对码。用户名 admin 不能注册。</p>
<form method="post"><label>配对码<input name="code" maxlength="10" required></label>
<label>用户名<input name="name" minlength="3" maxlength="40" autocomplete="username" required></label>
<label>密码<input name="password" type="password" minlength="12" maxlength="128" autocomplete="current-password" required></label>
<button name="action" value="login">登录并授权</button><button name="action" value="register">注册新账号并授权</button></form>""",
            )
        if method == "POST" and path == "/activate":
            require(env.get("HTTP_ORIGIN") == self.origin, "BAD_ORIGIN", 403)
            login(db, form(raw))
            return page("授权成功", "<p>回到终端或会话，查看账号状态即可完成登录。可以关闭本页。</p>")
        if method == "GET" and path == "/qr.js":
            return "application/javascript", (ROOT / ".build/qrcode.js").read_bytes()
        if method == "GET" and path == "/checkout.js":
            return (
                "application/javascript",
                b"""const el=document.querySelector('#qr');
const qr=qrcode(0,'M');qr.addData(el.dataset.value);qr.make();el.innerHTML=qr.createSvgTag(6,8);
setTimeout(()=>location.reload(),5000);""",
            )
        if method == "GET" and re.fullmatch("/pay/KG[0-9a-f]{32}", path):
            order = db.execute("SELECT * FROM orders WHERE id=?", (path.split("/")[-1],)).fetchone()
            require(order and order["qr"], "ORDER_NOT_FOUND", 404)
            if order["paid"]:
                return page("Pro 已开通", "<p>请返回客户端刷新会员状态。</p>")
            if now() - order["created"] >= 900:
                return page("请先确认订单", "<p>二维码已超时。若已支付请查询原订单，避免重复扣款。</p>")
            return page(
                "Pro · 30 天",
                f"""<h2>¥{order["price"] / 100:.2f}</h2><p>使用支付宝扫码，一次付款，到期手动续费。</p>
<div id="qr" data-value="{html.escape(order["qr"], quote=True)}"></div><p><code>{order["id"]}</code></p>
<script src="/qr.js"></script><script src="/checkout.js"></script>""",
            )
        if method == "POST" and path == "/v1/pay/notify":
            return "text/plain", self.pay.notify(db, form(raw))
        if method == "GET" and path == "/v1/catalog":
            return {"sku": "pro_30", "amountFen": PRICE, "days": 30, "siteLimit": 10, "concurrency": 1}
        body = json.loads(raw) if raw else {}
        require(isinstance(body, dict), "BAD_BODY")
        if method == "POST" and path == "/v1/login":
            secret, code = secrets.token_urlsafe(32), secrets.token_hex(5).upper()
            with db:
                db.execute("DELETE FROM devices WHERE expires<=? AND issuer IS NULL", (now(),))
                db.execute(
                    """INSERT INTO devices(secret_hash,code,expires,user,created,used,issuer)
                    VALUES(?,?,?,NULL,?,NULL,NULL)""",
                    (digest(secret), code, now() + 600, now()),
                )
            return {"url": self.origin + "/activate", "secret": secret, "code": code}
        if method == "POST" and path == "/v1/login/resume":
            key = digest(body["secret"])
            pair = db.execute(
                "SELECT * FROM devices WHERE secret_hash=? AND expires>? AND user IS NULL",
                (key, now()),
            ).fetchone()
            require(pair, "LOGIN_EXPIRED", 401)
            return {"url": self.origin + "/activate", "secret": body["secret"], "code": pair["code"]}
        if method == "POST" and path == "/v1/login/poll":
            key = digest(body["secret"])
            with db:
                db.execute("BEGIN IMMEDIATE")
                pair = db.execute(
                    "SELECT * FROM devices WHERE secret_hash=? AND expires>?", (key, now())
                ).fetchone()
                require(pair, "LOGIN_EXPIRED", 401)
                if not pair["user"]:
                    return {"pending": True}
                token = secrets.token_urlsafe(32)
                db.execute("DELETE FROM devices WHERE secret_hash=?", (key,))
                db.execute("DELETE FROM sessions WHERE expires<=?", (now(),))
                db.execute(
                    "DELETE FROM sessions WHERE user=? AND rowid NOT IN (SELECT rowid FROM sessions WHERE user=? ORDER BY rowid DESC LIMIT 1)",
                    (pair["user"], pair["user"]),
                )
                db.execute(
                    "INSERT INTO sessions VALUES(?,?,?)",
                    (digest(token), pair["user"], now() + 30 * 86400),
                )
                return {"token": token}
        auth = env.get("HTTP_AUTHORIZATION", "")
        require(auth.startswith("Bearer "), "LOGIN_REQUIRED", 401)
        session = digest(auth[7:])
        user = db.execute(
            """SELECT users.* FROM users JOIN sessions ON users.id=sessions.user
            WHERE token_hash=? AND expires>?""",
            (session, now()),
        ).fetchone()
        if not user and auth.startswith("Bearer kg_"):
            user = db.execute(
                """SELECT users.* FROM users JOIN api_keys k ON users.id=k.user
                WHERE k.hash=? AND k.revoked IS NULL AND k.expires>?""",
                (session, now()),
            ).fetchone()
            require(
                path not in ("/v1/orders", "/v1/logout") and not path.startswith("/v1/orders/"),
                "KEY_SCOPE",
                403,
            )
        require(user, "LOGIN_REQUIRED", 401)
        uid = user["id"]
        if path == "/v1/agent/run" and method == "POST":
            authorize(db, uid)
            return agent_start(db, uid, session, user["name"], body)
        agent_job = re.fullmatch(r"/v1/agent/run/([a-f0-9]{32})", path)
        if agent_job and method == "POST":
            authorize(db, uid)
            return agent_report(db, uid, session, agent_job[1], body)
        if path == "/v1/me" and method == "GET":
            expiry = ADMIN_UNTIL if user["name"] == "admin" else until(db, uid)
            return {"name": user["name"], "plan": "pro" if expiry > now() else "free", "until": expiry}
        if path == "/v1/logout" and method == "POST":
            with db:
                db.execute("DELETE FROM sessions WHERE token_hash=?", (session,))
            return {"signedOut": True}
        if path == "/v1/orders" and method == "POST":
            return self.pay.checkout(db, uid, body)
        if method == "GET" and re.fullmatch("/v1/orders/KG[a-f0-9]{32}", path):
            return self.pay.query(db, uid, path.split("/")[-1])
        return jobs(db, path, method, uid, session, body)

    def __call__(self, env, respond):
        status = 200
        try:
            with closing(sqlite3.connect(self.file, timeout=8)) as db:
                db.row_factory = sqlite3.Row
                db.execute("PRAGMA foreign_keys=ON")
                result = self.route(db, env)
        except Error as exc:
            status, result = exc.status, {"error": exc.code}
        except (ValueError, KeyError, TypeError, AttributeError):
            status, result = 400, {"error": "BAD_REQUEST"}
        except sqlite3.IntegrityError:
            status, result = 409, {"error": "CONFLICT"}
        except Exception as exc:  # noqa: BLE001 - protocol boundary must not disclose internals
            print("API error:", type(exc).__name__, file=sys.stderr)
            status, result = 503, {"error": "TEMPORARILY_UNAVAILABLE"}
        mime, value = result if isinstance(result, tuple) else ("application/json", json.dumps(result))
        raw = value if isinstance(value, bytes) else value.encode()
        respond(
            f"{status} {HTTPStatus(status).phrase}",
            [
                *env.get("kg.headers", []),
                ("Content-Type", mime),
                ("Content-Length", str(len(raw))),
                ("X-Frame-Options", "DENY"),
                ("Cache-Control", "no-store"),
                ("Referrer-Policy", "no-referrer"),
                ("X-Content-Type-Options", "nosniff"),
                (
                    "Content-Security-Policy",
                    "default-src 'none'; connect-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
                ),
            ],
        )
        return [b"" if env["REQUEST_METHOD"] == "HEAD" else raw]


class Quiet(WSGIRequestHandler):
    def log_message(self, *args):
        pass


if __name__ == "__main__":
    os.umask(0o077)
    app = Cloud()
    with make_server("127.0.0.1", int(os.getenv("KG_PORT", "8840")), app, handler_class=Quiet) as server:
        print("Kaigong API", app.origin, flush=True)
        server.serve_forever()
