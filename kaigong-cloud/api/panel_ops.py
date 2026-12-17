"""Panel operations that run inside the customer's server. No panel credential leaves the machine.

The client reaches the node through the cloud vendor's command channel, so the panel is
only reachable from inside the host. Each script reads the panel port, entrance and key
from the panel's own database on the machine, then signs the call there.
"""

import re

DOMAIN = r"[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+"
JOB = r"[a-f0-9]{32}"

LIB = r'''
import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import shutil
import sqlite3
import subprocess
import sys
import time
import urllib.request

DOMAIN = os.environ["KG_DOMAIN"]
JOB = os.environ["KG_JOB"]
DB = "/opt/1panel/db/core.db"
AGENT_DB = "/opt/1panel/db/agent.db"
ENVFILE = "/root/.kaigong/panel.env"
MIRRORS = ("hub.rat.dev", "dockerproxy.net", "docker.1panel.live", "docker.1ms.run")
PANEL_TARBALL = "https://resource.1panel.pro/v2/stable/v2.6.1/release/1panel-v2.6.1-linux-amd64.tar.gz"
PANEL_SHA256 = "15e6c31dabd54cebc5aea67dfe7f207789aa25f79744af48ad27af364f56b276"


def install_panel():
    """Install the panel from the official package. No public port is ever opened."""
    import tarfile
    import tempfile

    work = tempfile.mkdtemp(prefix="kaigong-panel-")
    package = os.path.join(work, "panel.tgz")
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(urllib.request.Request(PANEL_TARBALL), timeout=300) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != PANEL_SHA256:
        raise RuntimeError("panel package checksum mismatch")
    with open(package, "wb") as handle:
        handle.write(data)
    tarfile.open(package).extractall(work)
    installer = ""
    for entry in sorted(os.listdir(work)):
        candidate = os.path.join(work, entry, "install.sh")
        if os.path.isfile(candidate):
            installer = candidate
    if not installer:
        raise RuntimeError("panel installer missing")
    with open(installer, encoding="utf-8") as handle:
        content = handle.read()
    content = re.sub(r"(?m)^\s*Set_Firewall\s*$", "", content)
    with open(installer, "w", encoding="utf-8") as handle:
        handle.write(content)
    environment = dict(os.environ)
    environment["PANEL_PASSWORD"] = "Kg" + secrets.token_hex(10)
    done = subprocess.run(
        [
            "bash",
            installer,
            "-y",
            "--lang",
            "zh",
            "--install-dir",
            "/opt",
            "--install-docker",
            "n",
            "--configure-accelerator",
            "n",
            "--replace-daemon-json",
            "n",
        ],
        cwd=os.path.dirname(installer),
        env=environment,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True,
        timeout=1800,
    )
    if done.returncode != 0:
        raise RuntimeError("panel install failed")
    for _ in range(60):
        time.sleep(5)
        if (
            subprocess.run(["systemctl", "is-active", "--quiet", "1panel-core"]).returncode == 0
            and subprocess.run(["systemctl", "is-active", "--quiet", "1panel-agent"]).returncode == 0
        ):
            with open("/opt/1panel/.kaigong-managed", "w", encoding="utf-8") as handle:
                handle.write("kaigong\n")
            return True
    raise RuntimeError("panel services not active")


def setting(name, db=DB):
    try:
        conn = sqlite3.connect("file:" + db + "?mode=ro", uri=True)
        row = conn.execute("select value from settings where key=?", (name,)).fetchone()
        conn.close()
        return row[0] if row else ""
    except Exception:
        return ""


def write_settings(values):
    conn = sqlite3.connect(DB, timeout=30)
    with conn:
        for name, value in values.items():
            cur = conn.execute("UPDATE settings SET value=? WHERE key=?", (value, name))
            if cur.rowcount == 0:
                conn.execute("INSERT INTO settings(key,value,about) VALUES(?,?,'')", (name, value))
    conn.close()


def panel_env():
    """The panel's own address and key. Read from the machine, never from the caller."""
    values = {}
    if os.path.exists(ENVFILE):
        with open(ENVFILE, encoding="utf-8") as handle:
            for line in handle:
                line = line.strip()
                if "=" in line and not line.startswith("#"):
                    key, _, value = line.partition("=")
                    values[key] = value.strip().strip('"')
    if not values.get("KG_PANEL_KEY"):
        key = setting("ApiKey")
        if key:
            values["KG_PANEL_KEY"] = key
            values["KG_PANEL_PORT"] = values.get("KG_PANEL_PORT") or setting("ServerPort") or "10086"
            values["KG_PANEL_COOKIE"] = values.get("KG_PANEL_COOKIE") or base64.b64encode(
                (setting("SecurityEntrance") or "").encode()
            ).decode()
    if not values.get("KG_PANEL_KEY"):
        raise RuntimeError("panel key missing")
    return values


def call(path, body=None, timeout=180):
    env = panel_env()
    ts = str(int(time.time()))
    token = hmac.new(env["KG_PANEL_KEY"].encode(), ("1panel:" + ts).encode(), hashlib.sha256).hexdigest()
    headers = {
        "1Panel-Timestamp": ts,
        "1Panel-Token": token,
        "Accept": "application/json",
        "Cookie": "SecurityEntrance=" + env["KG_PANEL_COOKIE"],
    }
    data = None
    method = "GET"
    if body is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(body, separators=(",", ":")).encode()
        method = "POST"
    request = urllib.request.Request(
        "http://127.0.0.1:" + env["KG_PANEL_PORT"] + "/api/v2" + path,
        data=data,
        headers=headers,
        method=method,
    )
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(request, timeout=timeout) as response:
        return json.loads(response.read())


def emit(payload):
    print(json.dumps(payload, separators=(",", ":")))


def os_info():
    release = {}
    try:
        with open("/etc/os-release", encoding="utf-8") as handle:
            for line in handle:
                if "=" in line:
                    key, _, value = line.strip().partition("=")
                    release[key] = value.strip('"')
    except Exception:
        pass
    return release.get("ID", ""), release.get("VERSION_ID", "")


def missing_tools():
    names = ("bash", "curl", "ss", "openssl", "tar", "python3")
    return [name for name in names if not shutil.which(name)]


def package_manager():
    if shutil.which("apt-get"):
        return "apt"
    if shutil.which("yum") or shutil.which("dnf"):
        return "yum"
    return ""


def busy_ports():
    out = subprocess.run(
        ["ss", "-ltnH"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True
    ).stdout
    ports = set()
    for line in out.splitlines():
        for part in line.split():
            if ":" in part:
                tail = part.rsplit(":", 1)[-1]
                if tail.isdigit():
                    ports.add(int(tail))
    return ports


def runtime_rows():
    """The openresty install with its status and ports."""
    listed = call("/apps/installed/list").get("data") or []
    ids = [row.get("id") for row in listed if row.get("key") == "openresty"]
    if not ids:
        return []
    reply = call("/apps/installed/search", {"page": 1, "pageSize": 50})
    rows = (reply.get("data") or {}).get("items") or []
    return [row for row in rows if row.get("id") in ids]


def runtime_ready():
    for row in runtime_rows():
        if row.get("status") in ("Normal", "Running"):
            return row
    return None


def group_id():
    reply = call("/core/groups/search", {"page": 1, "pageSize": 20, "type": "website"})
    for row in reply.get("data") or []:
        if row.get("isDefault"):
            return row.get("id")
    return 0


def acme_account():
    reply = call("/websites/acme/search", {"page": 1, "pageSize": 50})
    for row in (reply.get("data") or {}).get("items") or []:
        if row.get("type") == "letsencrypt":
            return row.get("id")
    return 0


def node_ids():
    reply = call("/core/nodes/list", {})
    rows = reply.get("data") or []
    if isinstance(rows, dict):
        rows = rows.get("items") or []
    return [str(r.get("id")) for r in rows][:20]


def registry_digest(repo, tag):
    """Ask the registry for the digest of a tag so the image can be pinned."""
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(
        urllib.request.Request(
            "https://auth.docker.io/token?service=registry.docker.io&scope=repository:" + repo + ":pull"
        ),
        timeout=30,
    ) as response:
        token = json.loads(response.read())["token"]
    request = urllib.request.Request(
        "https://registry-1.docker.io/v2/" + repo + "/manifests/" + tag,
        headers={
            "Authorization": "Bearer " + token,
            "Accept": "application/vnd.oci.image.index.v1+json,"
            "application/vnd.docker.distribution.manifest.list.v2+json,"
            "application/vnd.docker.distribution.manifest.v2+json",
        },
    )
    with opener.open(request, timeout=30) as response:
        return response.headers.get("Docker-Content-Digest")


def pull_image(repo, tag, version):
    """Fetch the official image by digest from a mirror and tag it locally."""
    digest = registry_digest(repo, tag)
    if not digest:
        return None
    for mirror in MIRRORS:
        reference = mirror + "/" + repo + "@" + digest
        done = subprocess.run(
            ["docker", "pull", reference],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            universal_newlines=True,
            timeout=900,
        )
        if done.returncode != 0:
            continue
        local = repo + ":" + version
        tagged = subprocess.run(
            ["docker", "tag", reference, local],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            universal_newlines=True,
        )
        if tagged.returncode == 0:
            return local
    return None


def app_detail():
    """The newest openresty detail that carries a compose file."""
    conn = sqlite3.connect("file:" + AGENT_DB + "?mode=ro", uri=True)
    rows = conn.execute(
        "select id, version from app_details where app_id=124 order by id desc"
    ).fetchall()
    conn.close()
    for detail_id, version in rows:
        reply = call("/apps/detail/124/" + version + "/app")
        data = reply.get("data") or {}
        compose = data.get("dockerCompose") or ""
        if compose.strip():
            return detail_id, version, compose
    return 0, "", ""


def install_runtime(http_port, https_port):
    """Install the panel's web runtime with the official image, pinned by digest."""
    detail_id, version, compose = app_detail()
    if not detail_id:
        return None
    image = pull_image("1panel/openresty", version, version)
    if not image:
        return None
    compose = re.sub(r"(?ms)^    build:\n.*?(?=^    image:)", "", compose, count=1)
    compose = re.sub(r"(?m)^    image: .*$", "    image: " + image, compose, count=1)
    payload = {
        "appDetailId": detail_id,
        "name": "kaigong-managed-openresty",
        "params": {
            "PANEL_APP_PORT_HTTP": http_port,
            "PANEL_APP_PORT_HTTPS": https_port,
            "WEBSITE_DIR": "kaigong-www",
        },
        "taskID": secrets.token_hex(16),
        "advanced": True,
        "allowPort": False,
        "editCompose": True,
        "dockerCompose": compose,
        "hostMode": True,
        "pullImage": False,
        "containerName": "kaigong-managed-openresty",
    }
    call("/apps/install", payload)
    for _ in range(60):
        time.sleep(5)
        row = runtime_ready()
        if row:
            return row
    return None
'''


def script(body, domain=None, job=None, extra=None):
    """Compose one in-machine script. Bodies are fixed templates, never user text."""
    text = LIB + "\n" + body
    if domain is not None:
        require_domain(domain)
        text = text.replace("@DOMAIN@", domain)
    if job is not None:
        if not re.fullmatch(JOB, job):
            raise ValueError("invalid job")
        text = text.replace("@JOB@", job)
    for key, value in (extra or {}).items():
        text = text.replace("@" + key + "@", str(value))
    return (
        "set -euo pipefail\n"
        "umask 077\n"
        'export KG_DOMAIN="%s"\n' % (domain or "")
        + 'export KG_JOB="%s"\n' % (job or "")
        + "python3 - <<'PY'\n"
        + text
        + "\nPY\n"
    )


def require_domain(domain):
    if not re.fullmatch(DOMAIN, domain) or len(domain) > 253:
        raise ValueError("invalid domain")


def inventory(job):
    """Facts the model needs: panel presence, node list, site runtime, panel identifiers."""
    return script(
        r"""
installed = 0
core = 0
agent = 0
docker_ready = 0
runtime = 0
nodes = -1
http_port = 0
https_port = 0
runtime_id = 0
group = 0
acme = 0
ids = []
os_id, os_version = os_info()
python_version = "%d.%d.%d" % sys.version_info[:3]
if os.path.isdir("/opt/1panel"):
    installed = 1
if subprocess.run(["systemctl", "is-active", "--quiet", "1panel-core"]).returncode == 0:
    core = 1
if subprocess.run(["systemctl", "is-active", "--quiet", "1panel-agent"]).returncode == 0:
    agent = 1
if subprocess.run(
    ["docker", "info"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True
).returncode == 0:
    docker_ready = 1
if os.path.exists(ENVFILE) or setting("ApiKey"):
    installed = 1
    try:
        ids = node_ids()
        nodes = len(ids)
        row = runtime_ready()
        if row:
            runtime = 1
            runtime_id = row.get("id")
            http_port = row.get("httpPort")
            https_port = row.get("httpsPort")
        group = group_id()
        acme = acme_account()
    except Exception:
        ids = []
        nodes = -1
emit({
    "installed": installed,
    "core": core,
    "agent": agent,
    "docker": docker_ready,
    "runtime": runtime,
    "nodes": nodes,
    "http_port": http_port,
    "https_port": https_port,
    "runtime_id": runtime_id,
    "group_id": group,
    "acme_account": acme,
    "node_ids": ids,
    "os": os_id,
    "os_version": os_version,
    "python": python_version,
    "manager": package_manager(),
    "missing_tools": missing_tools(),
})
""",
        domain=job["domain"],
        job=job["id"],
    )


def prepare(job):
    """Make the node usable: managed key, loopback only panel, site runtime."""
    return script(
        r"""
if not os.path.isdir("/opt/1panel"):
    emit({"prepared": False, "reason": "PANEL_MISSING"})
    raise SystemExit(21)
if subprocess.run(["systemctl", "is-active", "--quiet", "1panel-core"]).returncode != 0:
    subprocess.run(["systemctl", "start", "1panel-core"], check=True)
    time.sleep(6)
key = setting("ApiKey")
if not key:
    key = secrets.token_hex(16)
write_settings({"ApiKey": key, "ApiInterfaceStatus": "Enable", "IpWhiteList": "127.0.0.1"})
subprocess.run(["systemctl", "restart", "1panel-core"], check=True)
time.sleep(6)
port = setting("ServerPort") or "10086"
entrance = setting("SecurityEntrance") or ""
cookie = base64.b64encode(entrance.encode()).decode()
os.makedirs("/root/.kaigong", mode=0o700, exist_ok=True)
os.chmod("/root/.kaigong", 0o700)
with open(ENVFILE, "w", encoding="utf-8") as handle:
    handle.write("KG_PANEL_PORT=%s\nKG_PANEL_KEY=%s\nKG_PANEL_COOKIE=%s\n" % (port, key, cookie))
os.chmod(ENVFILE, 0o600)
row = runtime_ready()
if not row:
    used = busy_ports()
    https_port = 443
    if https_port in used:
        emit({"prepared": False, "reason": "HTTPS_PORT_BUSY"})
        raise SystemExit(22)
    http_port = next((p for p in range(18883, 18920) if p not in used), 0)
    if not http_port:
        emit({"prepared": False, "reason": "HTTP_PORT_BUSY"})
        raise SystemExit(23)
    row = install_runtime(http_port, https_port)
    if not row:
        emit({"prepared": False, "reason": "SITE_RUNTIME_MISSING"})
        raise SystemExit(24)
emit({
    "prepared": True,
    "http_port": row.get("httpPort"),
    "https_port": row.get("httpsPort"),
    "runtime_id": row.get("id"),
    "group_id": group_id(),
    "acme_account": acme_account(),
})
""",
        domain=job["domain"],
        job=job["id"],
    )


def create_site(job, http_port, runtime_id, group_id_value, reset=False):
    """Let the panel own the site. The body is a fixed template."""
    return script(
        r"""
if @RESET@:
    found = call("/websites/search", {"page": 1, "pageSize": 20, "name": DOMAIN, "orderBy": "createdAt", "order": "descending"})
    for row in (found.get("data") or {}).get("items") or []:
        if row.get("primaryDomain") == DOMAIN and str(row.get("remark") or "").startswith("kaigong-"):
            call("/websites/del", {"id": row.get("id"), "deleteApp": False, "deleteBackup": False, "deleteDB": False, "forceDelete": False})
    certs = call("/websites/ssl/search", {"page": 1, "pageSize": 50, "domain": DOMAIN})
    for row in (certs.get("data") or {}).get("items") or []:
        if str(row.get("description") or "").startswith("kaigong-"):
            call("/websites/ssl/del", {"ids": [row.get("id")]})
body = {
    "type": "static",
    "alias": DOMAIN,
    "remark": "kaigong-" + JOB,
    "websiteGroupId": @GROUP@,
    "ipv6": False,
    "enableSSL": False,
    "createDb": False,
    "runtimeId": @RUNTIME@,
    "appType": "installed",
    "domains": [{"domain": DOMAIN, "port": @HTTP@, "ssl": False}],
    "port": @HTTP@,
}
reply = call("/websites", body)
found = call("/websites/search", {"page": 1, "pageSize": 20, "name": DOMAIN, "orderBy": "createdAt", "order": "descending"})
rows = (found.get("data") or {}).get("items") or []
site = next((row for row in rows if row.get("primaryDomain") == DOMAIN), None)
emit({
    "code": reply.get("code"),
    "message": str(reply.get("message") or "")[:120],
    "site": {
        "id": site.get("id") if site else None,
        "path": site.get("sitePath") if site else None,
    },
})
""",
        domain=job["domain"],
        job=job["id"],
        extra={
            "GROUP": group_id_value,
            "RUNTIME": runtime_id,
            "HTTP": http_port,
            "RESET": 1 if reset else 0,
        },
    )


def issue_cert(job, site_id, acme_account_value, nameservers):
    """Create the certificate record and read the DNS challenge the panel expects."""
    return script(
        r"""
body = {
    "primaryDomain": DOMAIN,
    "provider": "dnsManual",
    "acmeAccountId": @ACME@,
    "keyType": "EC256",
    "autoRenew": False,
    "apply": False,
    "id": @SITE@,
    "description": "kaigong-" + JOB,
    "disableCNAME": True,
    "nameserver1": "@NS1@",
    "nameserver2": "@NS2@",
}
reply = call("/websites/ssl", body)
data = reply.get("data") or {}
cert_id = data.get("id")
if not cert_id:
    emit({"code": reply.get("code"), "cert": None})
    raise SystemExit(25)
resolve = call("/websites/ssl/resolve", {"websiteSSLId": cert_id, "acmeAccountId": @ACME@})
rows = resolve.get("data") or []
row = rows[0] if rows else {}
emit({
    "code": resolve.get("code"),
    "cert": {"id": cert_id},
    "challenge": {"name": row.get("resolve"), "value": row.get("value"), "domain": row.get("domain")},
})
""",
        domain=job["domain"],
        job=job["id"],
        extra={
            "SITE": site_id,
            "ACME": acme_account_value,
            "NS1": nameservers[0],
            "NS2": nameservers[1],
        },
    )


def obtain_cert(job, cert_id, site_id, https_port):
    """Let the panel issue the certificate, then open HTTPS on the site."""
    return script(
        r"""
call("/websites/ssl/obtain", {"ID": @CERT@})
status = ""
for _ in range(60):
    time.sleep(5)
    reply = call("/websites/ssl/@CERT@")
    data = reply.get("data") or {}
    status = data.get("status") or ""
    if status in ("ready", "applyError", "error"):
        break
if status != "ready":
    emit({"status": status, "enabled": False})
    raise SystemExit(26)
https = call(
    "/websites/@SITE@/https",
    {
        "websiteId": @SITE@,
        "enable": True,
        "websiteSSLId": @CERT@,
        "type": "existed",
        "httpConfig": "HTTPAlso",
        "SSLProtocol": ["TLSv1.2", "TLSv1.3"],
        "hsts": False,
        "http3": False,
        "httpsPorts": [@HTTPS@],
    },
)
emit({"status": "ready", "enabled": https.get("code") == 200})
""",
        domain=job["domain"],
        job=job["id"],
        extra={"CERT": cert_id, "SITE": site_id, "HTTPS": https_port},
    )


def cleanup(job, site_id, cert_id):
    """Remove the site and the certificate this run created."""
    return script(
        r"""
if @SITE@:
    call("/websites/del", {"id": @SITE@, "deleteApp": False, "deleteBackup": False, "deleteDB": False, "forceDelete": False})
if @CERT@:
    call("/websites/ssl/del", {"ids": [@CERT@]})
left = call("/websites/search", {"page": 1, "pageSize": 20, "name": DOMAIN, "orderBy": "createdAt", "order": "descending"})
rows = ((left.get("data") or {}).get("items")) or []
emit({"removed": len(rows) == 0})
""",
        domain=job["domain"],
        job=job["id"],
        extra={"SITE": site_id or 0, "CERT": cert_id or 0},
    )
