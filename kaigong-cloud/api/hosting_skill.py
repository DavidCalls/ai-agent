"""Server-side hosting decisions and fixed actions. No user-supplied shell."""

PROBE = r"""
core=0
agent=0
installed=0
docker_ready=0
python_ready=0
ingress=0
runtime=0
nodes=-1
if command -v 1pctl >/dev/null || test -d /opt/1panel; then installed=1; fi
if systemctl is-active --quiet 1panel-core; then core=1; fi
if systemctl is-active --quiet 1panel-agent; then agent=1; fi
if command -v python3 >/dev/null; then python_ready=1; fi
if docker info >/dev/null 2>&1; then docker_ready=1; fi
if ss -ltnH | grep -E ':443[[:space:]]' >/dev/null; then ingress=1; fi
if [ "$runtime_port" != 0 ] &&
   curl -sS -o /dev/null --max-time 3 "http://127.0.0.1:$runtime_port/" 2>/dev/null; then runtime=1; fi
if [ "$core" = 1 ] && command -v python3 >/dev/null; then
    nodes=$(python3 - <<'PYCOUNT'
import sqlite3
try:
    conn = sqlite3.connect("file:/opt/1panel/db/core.db?mode=ro", uri=True)
    count = next((conn.execute('SELECT count(*) FROM "' + name + '"').fetchone()[0]
                  for name in ("nodes", "node_infos", "node_info")
                  if conn.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (name,)).fetchone()), -1)
    print(count)
except sqlite3.Error:
    print(-1)
PYCOUNT
)
fi
printf '{"installed":%s,"core":%s,"agent":%s,"docker":%s,"python":%s,"ingress":%s,"runtime":%s,"nodes":%s}\n' \
    "$installed" "$core" "$agent" "$docker_ready" "$python_ready" "$ingress" "$runtime" "$nodes"
"""


def classify(facts):
    if facts["core"] and facts["agent"]:
        return "controller-local-agent"
    if facts["core"]:
        return "controller"
    if facts["agent"]:
        return "managed-node"
    return "inactive" if facts["installed"] else "bare"


def prefix(job):
    return "domain=" + job["domain"] + "\njob=" + job["id"] + "\n"


def preview(job):
    # Opaque archive slot. The runner expands it only with a prevalidated local artifact.
    return (
        prefix(job)
        + r"""
test "$(id -u)" = 0
work=$(mktemp -d "/tmp/kaigong-preview-$job.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir -m 755 "$work/site"
printf '%s' '@@ARTIFACT@@' | base64 -d > "$work/site.tgz"
tar -m --no-same-owner -xzf "$work/site.tgz" -C "$work/site"
test -s "$work/site/index.html"
python3 - "$work/site" <<'PYVERIFY'
import os
import http.server
import sys
import threading
import urllib.request
from pathlib import Path

root = Path(sys.argv[1])
class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

os.chdir(str(root))
with http.server.HTTPServer(("127.0.0.1", 0), QuietHandler) as server:
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    try:
        base = "http://127.0.0.1:{}/".format(server.server_port)
        for path in sorted(root.rglob("*")):
            if path.is_file():
                relative = path.relative_to(root).as_posix()
                with urllib.request.build_opener(
                    urllib.request.ProxyHandler({})
                ).open(base + relative, timeout=3) as response:
                    if response.read() != path.read_bytes():
                        raise RuntimeError("HTTP content mismatch")
    finally:
        server.shutdown()
        worker.join()
PYVERIFY
rm -rf -- "$work"
test ! -e "$work"
trap - EXIT
printf '{"verified":true,"cleaned":true}\n'
"""
    )


def action(step, job, runtime_port=0):
    if step == "probe":
        return {
            "kind": "remote",
            "script": prefix(job) + "runtime_port=" + str(int(runtime_port)) + "\n" + PROBE,
        }
    if step == "preview":
        return {"kind": "remote", "script": preview(job), "artifact": True}
    raise ValueError("unknown step")
