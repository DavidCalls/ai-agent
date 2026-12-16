"""Same-origin web session, personal access keys and allowlisted release artifacts."""

import hashlib
import hmac
import os
import re
import secrets
from http.cookies import SimpleCookie
from pathlib import Path

from payments import ROOT, Error, now, require

PUBLIC = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/app.css": ("app.css", "text/css"),
    "/app.js": ("app.js", "application/javascript"),
}
DOWNLOADS = Path(os.getenv("KG_DOWNLOADS", ROOT / ".build/release"))
COOKIE = "__Host-kg"


def digest(s):
    return hashlib.sha256(s.encode()).hexdigest()


def asset(path, env):
    if path in PUBLIC:
        name, mime = PUBLIC[path]
        return mime, (ROOT / "portal" / name).read_bytes()
    if path.startswith("/downloads/"):
        name = path.removeprefix("/downloads/")
        require(
            re.fullmatch(
                r"latest\.json|kaigong-cloud-client-\d+\.\d+\.\d+\.tar\.gz(?:\.sha256|\.sig)?", name
            ),
            "NOT_FOUND",
            404,
        )
        file = DOWNLOADS / name
        require(file.is_file() and not file.is_symlink(), "RELEASE_NOT_FOUND", 404)
        mime = "application/json" if name == "latest.json" else "application/octet-stream"
        if name.endswith(".tar.gz"):
            env["kg.headers"] = [("Content-Disposition", 'attachment; filename="' + name + '"')]
        return mime, file.read_bytes()
    raise Error("NOT_FOUND", 404)


def limit(db, bucket, count, seconds):
    key = digest(bucket)
    with db:
        db.execute("BEGIN IMMEDIATE")
        db.execute("DELETE FROM attempts WHERE until<=?", (now(),))
        db.execute(
            """INSERT INTO attempts VALUES(?,1,?)
            ON CONFLICT(bucket) DO UPDATE SET count=count+1""",
            (key, now() + seconds),
        )
        n = db.execute("SELECT count FROM attempts WHERE bucket=?", (key,)).fetchone()[0]
    require(n <= count, "RATE_LIMITED", 429)


def account(db, body):
    name = body["name"].lower().strip()
    password = body["password"].encode()
    require(
        re.fullmatch(r"[a-z0-9_.-]{3,40}", name) and 12 <= len(password) <= 256,
        "INVALID_ACCOUNT_OR_PASSWORD",
    )
    limit(db, "auth/" + name, 12, 300)
    user = db.execute("SELECT * FROM users WHERE name=?", (name,)).fetchone()
    salt = user["salt"] if user else secrets.token_bytes(16)
    hashed = hashlib.scrypt(password, salt=salt, n=2**15, r=8, p=2, maxmem=64 * 1024 * 1024)
    if body["action"] == "register":
        require(not user, "NAME_TAKEN", 409)
        with db:
            return db.execute(
                "INSERT INTO users(name,salt,password) VALUES(?,?,?)", (name, salt, hashed)
            ).lastrowid
    require(
        body["action"] == "login" and user and hmac.compare_digest(user["password"], hashed),
        "LOGIN_FAILED",
        403,
    )
    return user["id"]


def portal(cloud, db, env, body):
    path = env["PATH_INFO"]
    method = env["REQUEST_METHOD"]
    require(method in ("POST", "GET"), "METHOD", 405)
    if method == "POST":
        require(
            env.get("HTTP_ORIGIN") == cloud.origin
            and env.get("CONTENT_TYPE", "").startswith("application/json"),
            "BAD_ORIGIN",
            403,
        )
    jar = SimpleCookie(env.get("HTTP_COOKIE", ""))
    session = digest(jar[COOKIE].value) if COOKIE in jar else ""
    if path == "/portal/session" and method == "POST":
        uid = account(db, body)
        token = secrets.token_urlsafe(32)
        with db:
            db.execute("DELETE FROM portal_sessions WHERE expires<=? OR hash=?", (now(), session))
            db.execute("INSERT INTO portal_sessions VALUES(?,?,?)", (digest(token), uid, now() + 43200))
        env["kg.headers"] = [
            ("Set-Cookie", f"{COOKIE}={token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200")
        ]
        return {"ok": True}
    user = db.execute(
        """SELECT users.* FROM users JOIN portal_sessions p ON users.id=p.user
                       WHERE p.hash=? AND p.expires>?""",
        (session, now()),
    ).fetchone()
    require(user, "LOGIN_REQUIRED", 401)
    uid = user["id"]
    if path == "/portal/me" and method == "GET":
        expiry = db.execute("SELECT max(until) FROM orders WHERE user=?", (uid,)).fetchone()[0] or 0

        def rows(query):
            return [dict(r) for r in db.execute(query, (uid,))]

        return {
            "name": user["name"],
            "plan": "Pro" if expiry > now() else "Free",
            "until": expiry,
            "keys": rows(
                "SELECT id,label,created,expires FROM api_keys WHERE user=? AND revoked IS NULL ORDER BY created DESC"
            ),
            "orders": rows(
                "SELECT id,price,created,paid,until FROM orders WHERE user=? ORDER BY created DESC LIMIT 10"
            ),
            "jobs": rows(
                "SELECT id,domain,state,created FROM jobs WHERE user=? ORDER BY created DESC LIMIT 8"
            ),
        }
    require(method == "POST", "METHOD", 405)
    if path == "/portal/logout":
        with db:
            db.execute("DELETE FROM portal_sessions WHERE hash=?", (session,))
        env["kg.headers"] = [
            ("Set-Cookie", f"{COOKIE}=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0")
        ]
        return {"ok": True}
    if path == "/portal/keys":
        label = body["label"].strip()
        require(1 <= len(label) <= 40, "BAD_LABEL")
        kid = secrets.token_hex(6)
        key = "kg_" + kid + "_" + secrets.token_urlsafe(32)
        with db:
            db.execute("BEGIN IMMEDIATE")
            require(
                db.execute(
                    "SELECT count(*) FROM api_keys WHERE user=? AND revoked IS NULL AND expires>?",
                    (uid, now()),
                ).fetchone()[0]
                < 5,
                "KEY_LIMIT",
                409,
            )
            db.execute(
                "INSERT INTO api_keys VALUES(?,?,?,?,?,?,NULL)",
                (kid, uid, digest(key), label, now(), now() + 90 * 86400),
            )
        return {"id": kid, "key": key}
    if path == "/portal/revoke":
        with db:
            result = db.execute(
                "UPDATE api_keys SET revoked=? WHERE id=? AND user=? AND revoked IS NULL",
                (now(), body["id"], uid),
            )
            require(result.rowcount, "KEY_NOT_FOUND", 404)
        return {"ok": True}
    if path == "/portal/checkout":
        return cloud.pay.checkout(db, uid, body)
    if path == "/portal/order":
        return cloud.pay.query(db, uid, body["id"])
    raise Error("NOT_FOUND", 404)
