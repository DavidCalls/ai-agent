"""Local state and transport. No dependency on the server package."""

import hashlib
import json
import os
import re
import tempfile
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener

HOME = Path(os.environ.get("KG_HOME", Path.home() / ".kaigong-cloud")).resolve()
DOMAIN = r"(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}"
WINDOWS = os.name == "nt"


class Fault(Exception):
    pass


def ensure(ok, reason):
    if not ok:
        raise Fault(reason)


def save(name, obj):
    path = HOME / name
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, mode="w", delete=False) as f:
        json.dump(obj, f)
        f.flush()
        os.fsync(f.fileno())
    os.replace(f.name, path)
    if not WINDOWS:
        os.chmod(path, 0o600)


def read(name, default=None):
    path = HOME / name
    if not path.exists():
        return default
    if not WINDOWS:
        ensure(not path.is_symlink() and not path.stat().st_mode & 0o077, "PRIVATE_STATE_REQUIRED")
    return json.loads(path.read_text())


def sha(data):
    return hashlib.sha256(data).hexdigest()


def fingerprint(obj):
    return sha(json.dumps(obj, sort_keys=True, separators=(",", ":")).encode())


def origin(url):
    parsed = urlsplit(url)
    ensure(
        parsed.hostname
        and not parsed.username
        and not parsed.password
        and not parsed.query
        and not parsed.fragment
        and parsed.path in ("", "/")
        and (parsed.scheme == "https" or (parsed.scheme == "http" and parsed.hostname == "127.0.0.1")),
        "HTTPS_OR_LOOPBACK_REQUIRED",
    )
    return url.rstrip("/")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def request(url, data=None, headers=None, binary=False, limit=16 * 1024 * 1024, timeout=35):
    headers = dict(headers or {})
    if data is not None and not isinstance(data, bytes):
        data = json.dumps(data).encode()
        headers["Content-Type"] = "application/json"
    try:
        with build_opener(ProxyHandler({}), NoRedirect).open(
            Request(url, data, headers), timeout=timeout
        ) as res:
            content = res.read(limit + 1)
            ensure(len(content) <= limit, "RESPONSE_TOO_LARGE")
            return content if binary else json.loads(content)
    except HTTPError as err:
        try:
            code = json.loads(err.read(1024)).get("error", "")
        except (ValueError, AttributeError):
            code = ""
        raise Fault(
            code
            if isinstance(code, str) and re.fullmatch("[A-Z_]{2,64}", code)
            else "HTTP_" + str(err.code)
        ) from None
    except (URLError, TimeoutError, OSError, ValueError):
        raise Fault("TRANSPORT_ERROR") from None


def api(path, data=None, auth=True, timeout=35):
    host = read("api.json", "https://kaigong.mrtecn.com")
    ensure(host, "RUN_KAIGONG_INIT")
    headers = {}
    if auth:
        ensure(not read("pending.json") or path == "/v1/logout", "LOGIN_PENDING")
        token = read("token.json")
        ensure(token, "LOGIN_REQUIRED")
        headers["Authorization"] = "Bearer " + token
    return request(origin(host) + path, data, headers, timeout=timeout)


def project(name):
    ensure(re.fullmatch(r"[a-zA-Z0-9_-]{1,40}", name), "INVALID_PROJECT")
    p = read("projects/" + name + ".json")
    ensure(p, "REGISTER_PROJECT_FIRST")
    return p


def mcp_agents():
    """Which editors already know this MCP."""
    found = {}
    config = Path(os.environ.get("XDG_CONFIG_HOME", Path.home() / ".config"))
    targets = {
        "codex": Path.home() / ".codex" / "config.toml",
        "cursor": Path.home() / ".cursor" / "mcp.json",
        "opencode": config / "opencode" / "opencode.json",
    }
    for name, path in targets.items():
        try:
            found[name] = "kaigong-cloud" in path.read_text(encoding="utf-8")
        except OSError:
            found[name] = False
    return found


def projects():
    folder = HOME / "projects"
    if not folder.is_dir():
        return []
    return [read("projects/" + p.name) for p in sorted(folder.glob("*.json"))]


def project_for_directory(directory):
    """The registered project that owns this build directory."""
    root = str(Path(directory).resolve())
    for item in projects():
        if item.get("root") == root:
            return item
    return None


STATIC = {
    ".html",
    ".css",
    ".js",
    ".mjs",
    ".png",
    ".jpg",
    ".jpeg",
    ".svg",
    ".webp",
    ".avif",
    ".ico",
    ".gif",
    ".woff",
    ".woff2",
    ".ttf",
    ".json",
    ".wasm",
    ".webmanifest",
    ".txt",
    ".xml",
    ".mp4",
}


def bundle(p):
    root = Path(p["root"])
    ensure(root.is_dir() and root.resolve() == root, "DIRECTORY_CHANGED")
    files = {}
    size = 0
    for f in sorted(root.rglob("*")):
        rel = f.relative_to(root).as_posix()
        ensure(
            not f.is_symlink()
            and all(re.fullmatch(r"[A-Za-z0-9_@-][A-Za-z0-9_.@-]*", s) for s in Path(rel).parts),
            "UNSAFE_PATH",
        )
        if f.is_dir():
            continue
        ensure(
            f.is_file()
            and f.suffix.lower() in STATIC
            and f.name.lower()
            not in ("credentials.json", "secrets.json", "package.json", "package-lock.json"),
            "UNSUPPORTED_FILE",
        )
        size += f.stat().st_size
        ensure(
            len(files) < 500 and size <= 50 * 1024 * 1024 and f.stat().st_size <= 16 * 1024 * 1024,
            "BUNDLE_TOO_LARGE",
        )
        files[rel] = f.read_bytes()
    ensure(files.get("index.html"), "INDEX_HTML_REQUIRED")
    return files


def summary(p, files):
    return {
        "domain": p["domain"],
        "files": len(files),
        "digest": fingerprint({k: sha(v) for k, v in files.items()}),
        "target": fingerprint(p),
    }
