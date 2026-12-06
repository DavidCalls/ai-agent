#!/bin/bash
# Opens one markdown file and checks the editor surface actually shows it.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP="$ROOT/build/Mojian-1.0.0.app"
DOC="/tmp/mojian-open-test.md"
TOKEN="MOJIAN-OPEN-7f3a"

"$ROOT/build.sh"

cat > "$DOC" <<EOF
# 打开测试

$TOKEN

这是一段用来确认编辑器已经载入正文的文字。
EOF

if pgrep -f "$APP/Contents/MacOS/Mojian" >/dev/null 2>&1; then
  pkill -f "$APP/Contents/MacOS/Mojian" || true
  sleep 0.4
fi
rm -f /tmp/mojian-doc.json
rm -rf "$HOME/Library/Saved Application State/app.mojian.editor.savedState"
defaults write app.mojian.editor lastOpenedFile "$DOC"

ApplePersistenceIgnoreState=1 "$APP/Contents/MacOS/Mojian" >/tmp/mojian-stdout.log 2>/tmp/mojian-stderr.log &
PID=$!
trap 'kill "$PID" >/dev/null 2>&1 || true' EXIT

python3 - "$TOKEN" "$DOC" "$PID" <<'PY'
import json, os, sys, time
from pathlib import Path
token, doc, pid = sys.argv[1], sys.argv[2], int(sys.argv[3])
deadline = time.time() + 20
last = ""
while time.time() < deadline:
    try:
        os.kill(pid, 0)
    except OSError:
        sys.stderr.write("editor exited early\n")
        sys.exit(1)
    path = Path("/tmp/mojian-doc.json")
    if path.exists():
        last = path.read_text(encoding="utf-8", errors="replace")
        data = json.loads(last)
        shown = data.get("shown") or ""
        saved = data.get("saved") or ""
        fns = data.get("fns") or {}
        needed = ("changeBlock", "toggleStyle", "toggleSourceMode", "showPanel", "exportToHTML", "copyAsMarkdown")
        errs = [item for item in (data.get("errs") or []) if "Script error" not in item]
        checks = data.get("selfTest") or []
        if token in shown and token in saved and data.get("filePath") == doc and not errs and not checks and all(fns.get(name) == "function" for name in needed):
            print("opened", doc)
            print("shown:", shown.strip().replace("\n", " | "))
            print("menu actions:", ", ".join(needed))
            sys.exit(0)
    time.sleep(0.3)
sys.stderr.write("markdown did not appear in the editor\n")
sys.stderr.write(last[-2000:])
sys.exit(1)
PY
