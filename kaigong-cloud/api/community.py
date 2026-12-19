"""Community posts, comments and screenshot uploads for the Kaigong portal.

Screenshots go to the shared Qiniu space and are served from img.mrtecn.com.
"""

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, build_opener

from payments import Error, now, require

KINDS = {"issue": "问题", "idea": "建议", "experience": "体验"}
STATUS = {"open": "处理中", "done": "已解决", "hidden": "已隐藏"}
IMAGE_TYPES = {"image/png": "png", "image/jpeg": "jpg"}
MAX_IMAGE = 2_600_000
MAX_TITLE = 80
MAX_BODY = 4000
MAX_COMMENT = 1200


def qiniu_config():
    """Credentials come from the service environment or the mounted secret file."""
    values = {}
    path = os.getenv("KG_QINIU_FILE", "")
    if path:
        try:
            values = json.loads(Path(path).read_text(encoding="utf-8"))
        except (OSError, ValueError):
            raise Error("IMAGE_SERVICE_NOT_CONFIGURED", 503) from None
    key = values.get("QINIU_ACCESS_KEY") or os.environ.get("QINIU_ACCESS_KEY", "")
    secret = values.get("QINIU_SECRET_KEY") or os.environ.get("QINIU_SECRET_KEY", "")
    bucket = values.get("QINIU_BUCKET") or os.environ.get("QINIU_BUCKET", "imgmrtecncom")
    domain = (
        values.get("QINIU_CDN_DOMAIN")
        or os.environ.get("QINIU_CDN_DOMAIN", "https://img.mrtecn.com")
    ).rstrip("/")
    upload = (
        values.get("QINIU_UPLOAD_URL") or os.environ.get("QINIU_UPLOAD_URL", "https://upload.qiniup.com")
    ).rstrip("/")
    require(key and secret, "IMAGE_SERVICE_NOT_CONFIGURED", 503)
    return key, secret, bucket, domain, upload


def upload_token(bucket, key, mime, secret):
    policy = {
        "scope": bucket + ":" + key,
        "deadline": int(time.time()) + 600,
        "insertOnly": 1,
        "mimeType": mime,
    }
    encoded = base64.urlsafe_b64encode(json.dumps(policy, separators=(",", ":")).encode())
    sign = base64.urlsafe_b64encode(hmac.new(secret.encode(), encoded, hashlib.sha1).digest())
    return encoded.decode(), sign.decode()


def multipart(fields, files):
    boundary = "----kaigong" + secrets.token_hex(16)
    parts = []
    for name, value in fields.items():
        parts.append(
            ("--%s\r\nContent-Disposition: form-data; name=\"%s\"\r\n\r\n%s\r\n" % (boundary, name, value)).encode()
        )
    for name, filename, mime, data in files:
        parts.append(
            (
                "--%s\r\nContent-Disposition: form-data; name=\"%s\"; filename=\"%s\"\r\n"
                "Content-Type: %s\r\n\r\n" % (boundary, name, filename, mime)
            ).encode()
        )
        parts.append(data)
        parts.append(b"\r\n")
    parts.append(("--%s--\r\n" % boundary).encode())
    return b"".join(parts), "multipart/form-data; boundary=" + boundary


def store_image(payload):
    """Accept a data URL, verify the bytes and push the picture to the shared space."""
    require(isinstance(payload, str) and len(payload) <= MAX_IMAGE * 2, "IMAGE_TOO_LARGE", 413)
    head, _, data = payload.partition(",")
    match = re.fullmatch(r"data:(image/png|image/jpeg);base64", head)
    require(match, "IMAGE_TYPE_NOT_ALLOWED", 415)
    mime = match.group(1)
    try:
        raw = base64.b64decode(data, validate=True)
    except (ValueError, TypeError):
        raise Error("IMAGE_BROKEN", 415) from None
    require(len(raw) <= MAX_IMAGE, "IMAGE_TOO_LARGE", 413)
    require(
        raw.startswith(b"\x89PNG\r\n\x1a\n") if mime == "image/png" else raw.startswith(b"\xff\xd8\xff"),
        "IMAGE_TYPE_NOT_ALLOWED",
        415,
    )
    access, secret, bucket, domain, upload = qiniu_config()
    key = "kaigong/%s/%s.%s" % (time.strftime("%Y%m%d"), secrets.token_hex(8), IMAGE_TYPES[mime])
    scope, sign = upload_token(bucket, key, mime, secret)
    body, content_type = multipart(
        {"token": access + ":" + sign + ":" + scope, "key": key},
        [("file", key.rsplit("/", 1)[-1], mime, raw)],
    )
    request = Request(upload + "/", data=body, headers={"Content-Type": content_type})
    try:
        with build_opener().open(request, timeout=45) as response:
            reply = json.loads(response.read(256 * 1024))
    except (HTTPError, URLError, OSError, ValueError):
        raise Error("IMAGE_UPLOAD_FAILED", 502) from None
    require(reply.get("key") == key, "IMAGE_UPLOAD_FAILED", 502)
    return domain + "/" + key


def post_rows(db, uid):
    rows = db.execute(
        """SELECT p.id,p.title,p.body,p.kind,p.image,p.created,p.status,u.name AS author,
                  COALESCE(NULLIF(trim(u.nickname), ''), u.name) AS display, u.avatar AS avatar,
                  (SELECT count(*) FROM comments c WHERE c.post=p.id) AS comments
           FROM posts p JOIN users u ON u.id=p.user
           ORDER BY p.created DESC LIMIT 60"""
    ).fetchall()
    return [dict(row) for row in rows]


def comment_rows(db, post):
    rows = db.execute(
        """SELECT c.id,c.body,c.created,u.name AS author,
                  COALESCE(NULLIF(trim(u.nickname), ''), u.name) AS display, u.avatar AS avatar
           FROM comments c JOIN users u ON u.id=c.user WHERE c.post=? ORDER BY c.created ASC""",
        (post,),
    ).fetchall()
    return [dict(row) for row in rows]


def create_post(db, uid, body):
    title = str(body.get("title") or "").strip()
    text = str(body.get("body") or "").strip()
    kind = str(body.get("kind") or "issue")
    image = body.get("image")
    require(1 <= len(title) <= MAX_TITLE, "TITLE_TOO_LONG")
    require(1 <= len(text) <= MAX_BODY, "BODY_TOO_LONG")
    require(kind in KINDS, "UNKNOWN_KIND")
    require(not image or (isinstance(image, str) and image.startswith("https://img.mrtecn.com/")), "IMAGE_HOST_NOT_ALLOWED")
    pid = secrets.token_hex(8)
    with db:
        db.execute(
            "INSERT INTO posts(id,user,title,body,kind,image,created,status) VALUES(?,?,?,?,?,?,?,'open')",
            (pid, uid, title, text, kind, image or None, now()),
        )
    return {"id": pid}


def create_comment(db, uid, post, body):
    text = str(body.get("body") or "").strip()
    require(1 <= len(text) <= MAX_COMMENT, "BODY_TOO_LONG")
    require(
        db.execute("SELECT count(*) FROM posts WHERE id=?", (post,)).fetchone()[0],
        "POST_NOT_FOUND",
        404,
    )
    cid = secrets.token_hex(8)
    with db:
        db.execute(
            "INSERT INTO comments(id,post,user,body,created) VALUES(?,?,?,?,?)",
            (cid, post, uid, text, now()),
        )
    return {"id": cid}


def set_status(db, uid, post, status):
    require(status in ("open", "done", "hidden"), "UNKNOWN_STATUS")
    require(
        db.execute("SELECT count(*) FROM users WHERE id=? AND name='admin'", (uid,)).fetchone()[0],
        "FORBIDDEN",
        403,
    )
    with db:
        db.execute("UPDATE posts SET status=? WHERE id=?", (status, post))
    return {"ok": True}


def remove_post(db, uid, post):
    """Moderation: drop a post and its replies."""
    require(
        db.execute("SELECT count(*) FROM users WHERE id=? AND name='admin'", (uid,)).fetchone()[0],
        "FORBIDDEN",
        403,
    )
    with db:
        db.execute("DELETE FROM comments WHERE post=?", (post,))
        db.execute("DELETE FROM posts WHERE id=?", (post,))
    return {"ok": True}


def remove_account(db, uid, name):
    """Moderation: drop an account that has no payment history."""
    require(
        db.execute("SELECT count(*) FROM users WHERE id=? AND name='admin'", (uid,)).fetchone()[0],
        "FORBIDDEN",
        403,
    )
    row = db.execute("SELECT id FROM users WHERE name=?", (name,)).fetchone()
    require(row, "USER_NOT_FOUND", 404)
    target = row["id"]
    require(
        not db.execute("SELECT count(*) FROM orders WHERE user=?", (target,)).fetchone()[0],
        "ACCOUNT_HAS_ORDERS",
        409,
    )
    with db:
        for table in ("comments", "posts", "api_keys", "portal_sessions", "sessions", "agent_runs", "jobs", "devices"):
            db.execute("DELETE FROM %s WHERE %s=?" % (table, "user" if table != "comments" else "user"), (target,))
        db.execute("DELETE FROM users WHERE id=?", (target,))
    return {"ok": True}
