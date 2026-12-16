"""A restricted 1Panel v2 static-site publisher. No shell or generic remote tool."""

import base64
import getpass
import hashlib
import hmac
import os
import posixpath
import re
import secrets
import time
from pathlib import PurePosixPath

from core import Fault, ensure, origin, request, save, sha


class Panel:
    def __init__(self, p):
        self.p = p
        self.url = origin(p["panel"]) + "/api/v2"
        self.key = os.environ.get("KG_PANEL_KEY") or getpass.getpass("1Panel API Key > ")
        ensure(self.key, "SET_KG_PANEL_KEY_IN_TERMINAL")
        self.root = None

    def call(self, path, body, kind=None, raw=False):
        t = str(int(time.time()))
        if self.p["legacy"]:
            token = hashlib.md5(("1panel" + self.key + t).encode()).hexdigest()
        else:
            token = hmac.new(self.key.encode(), ("1panel:" + t).encode(), "sha256").hexdigest()
        headers = {"1Panel-Token": token, "1Panel-Timestamp": t}
        if kind:
            headers["Content-Type"] = kind
        payload = request(self.url + path, body, headers, raw)
        if raw:
            return payload
        ensure(isinstance(payload, dict) and payload.get("code") == 200, "PANEL_REQUEST_FAILED")
        return payload.get("data")

    def locate(self):
        for page in range(1, 101):
            result = self.call(
                "/websites/search",
                {"page": page, "pageSize": 50, "orderBy": "created_at", "order": "descending"},
            )
            sites = result.get("items") or []
            for site in sites:
                if site.get("primaryDomain") == self.p["domain"]:
                    base = site.get("sitePath", "").rstrip("/")
                    ensure(
                        site.get("type") == "static"
                        and base.startswith("/")
                        and ".." not in PurePosixPath(base).parts
                        and base.endswith("/" + self.p["domain"])
                        and re.fullmatch("[A-Za-z0-9_./-]+", base),
                        "SITE_LAYOUT_UNSUPPORTED",
                    )
                    self.root = base + "/index"
                    return
            if len(sites) < 50:
                break
        raise Fault("EXISTING_STATIC_SITE_REQUIRED")

    def remote(self, name):
        path = self.root + "/" + name
        ensure(
            posixpath.normpath(path) == path and path.startswith(self.root + "/"), "INVALID_REMOTE_PATH"
        )
        return path

    def download(self, name):
        return self.call(
            "/files/chunkdownload",
            {"path": self.remote(name), "name": posixpath.basename(name)},
            raw=True,
        )

    def upload(self, name, data, overwrite):
        boundary = secrets.token_hex(24)
        path = self.remote(name)
        fields = {"path": posixpath.dirname(path), "overwrite": "true" if overwrite else "false"}
        prefix = "".join(
            f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'
            for k, v in fields.items()
        )
        prefix += f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="{posixpath.basename(path)}"\r\n'
        prefix += "Content-Type: application/octet-stream\r\n\r\n"
        body = prefix.encode() + data + f"\r\n--{boundary}--\r\n".encode()
        self.call("/files/upload", body, "multipart/form-data; boundary=" + boundary)

    def snapshot(self, files):
        dirs = {}
        old = {}
        size = 0
        for name in files:
            parent = self.root
            for part in name.split("/"):
                if parent not in dirs:
                    listing = self.call(
                        "/files/search",
                        {
                            "path": parent,
                            "page": 1,
                            "pageSize": 500,
                            "expand": True,
                            "showHidden": True,
                            "sortBy": "name",
                            "sortOrder": "ascending",
                            "isDetail": True,
                        },
                    )
                    entries = listing.get("items") or []
                    ensure(
                        len(entries) < 500 and (listing.get("total") or 0) <= len(entries),
                        "DIRECTORY_TOO_LARGE",
                    )
                    dirs[parent] = {posixpath.basename(x["path"]): x for x in entries}
                item = dirs[parent].get(part)
                if not item:
                    break
                parent += "/" + part
                ensure(
                    not item.get("isSymlink") and not item.get("linkPath") and item["path"] == parent,
                    "REMOTE_LINK_OR_PATH_MISMATCH",
                )
                if parent == self.remote(name):
                    ensure(not item.get("isDir"), "REMOTE_TYPE_MISMATCH")
                    data = self.download(name)
                    size += len(data)
                    ensure(size <= 50 * 1024 * 1024 and len(data) == item["size"], "BACKUP_FAILED")
                    old[name] = data
                else:
                    ensure(item.get("isDir"), "REMOTE_TYPE_MISMATCH")
        return old


def verify(p, files):
    # HTTP is allowed only for an explicit local fixture on the same loopback panel.
    public = "https://" + p["domain"]
    if p["panel"].startswith("http://127.0.0.1:") and p["domain"].endswith(".test"):
        public = p["panel"] + "/public"
    for name, data in files.items():
        path = "/" if name == "index.html" else "/" + name
        ensure(
            request(public + path + "?kg=" + sha(data)[:12], binary=True) == data, "PUBLIC_VERIFY_FAILED"
        )


def restore(panel, record):
    # Never remove files or overwrite a third party's newer revision.
    for name in reversed(record["touched"]):
        if name not in record["backups"]:
            continue
        old = base64.b64decode(record["backups"][name])
        current = panel.download(name)
        if current != old:
            ensure(sha(current) == record["hashes"][name], "RESTORE_TARGET_CHANGED")
            panel.upload(name, old, True)
            ensure(panel.download(name) == old, "RESTORE_FAILED")
    return {
        "restored": True,
        "newFilesRetained": [n for n in record["touched"] if n not in record["backups"]],
    }


def classify(files, old):
    changes = []
    for name, content in files.items():
        if old.get(name) == content:
            changes.append("same")
        elif name == "index.html":
            changes.append("entry")
        else:
            changes.append(
                ("replace_" if name in old else "new_") + ("page" if name.endswith(".html") else "asset")
            )
    return changes


def publish(panel, files, old, jid, deadline, sequence):
    names = list(files)
    expected = {i for i, n in enumerate(names) if old.get(n) != files[n]}
    ensure(
        isinstance(sequence, list)
        and all(type(i) == int for i in sequence)
        and set(sequence) == expected
        and len(sequence) == len(expected),
        "INVALID_EXECUTION_PLAN",
    )
    ordered = [names[i] for i in sequence]
    ensure("index.html" not in ordered[:-1], "UNSAFE_EXECUTION_ORDER")
    record = {
        "root": panel.root,
        "project": panel.p,
        "backups": {k: base64.b64encode(v).decode() for k, v in old.items()},
        "hashes": {k: sha(v) for k, v in files.items()},
        "touched": [],
    }
    log = "recovery/" + jid + ".json"
    save(log, record)
    try:
        for name in ordered:
            if name in old:
                ensure(panel.download(name) == old[name], "REMOTE_CHANGED")
            ensure(time.monotonic() + 40 < deadline, "LEASE_EXPIRED")
            record["touched"].append(name)
            save(log, record)
            panel.upload(name, files[name], name in old)
            ensure(panel.download(name) == files[name], "UPLOAD_MISMATCH")
        verify(panel.p, files)
    except (Exception, KeyboardInterrupt) as err:  # noqa: BLE001 - recover after any partial write
        try:
            result = restore(panel, record)
        except Exception:  # noqa: BLE001 - retain the recovery journal for inspection
            raise Fault("RECOVERY_REQUIRED") from err
        return dict(
            state="RESTORED", error=str(err) if isinstance(err, Fault) else "APPLY_FAILED", **result
        )
    return {"state": "SUCCEEDED", "verified": len(files), "changed": len(record["touched"])}
