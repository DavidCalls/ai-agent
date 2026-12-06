#!/bin/bash
# Builds 墨笺, checks the bundle has no foreign editor assets, then launches it.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(cat "$ROOT/VERSION")"
APP="$ROOT/build/Mojian-$VERSION.app"
"$ROOT/build.sh" "$VERSION"
LOG="/tmp/mojian-bridge.log"
BIN="$(mktemp /tmp/mojian-title-test.XXXXXX)"

clang -fobjc-arc -Wall \
  -I "$ROOT/Sources" \
  -framework Foundation \
  "$ROOT/tests/title_test.m" \
  "$ROOT/Sources/TYProduct.m" \
  -o "$BIN"
"$BIN"
rm -f "$BIN"

# Native SSE reader rules, checked against the same frames the Go and
# JavaScript parsers see.
NATIVE_BIN="$(mktemp /tmp/mojian-polish-native.XXXXXX)"
clang -fobjc-arc -Wall \
  -framework Foundation \
  "$ROOT/tests/polish_stream_test.m" \
  -o "$NATIVE_BIN"
"$NATIVE_BIN"
rm -f "$NATIVE_BIN"

node "$ROOT/tests/markdown.test.js"
"$ROOT/tests/polish_stream.sh"

# The native stream class against a live server: a streamed answer, a plain
# answer, and an error status.
WORK="$(mktemp -d /tmp/mojian-smoke.XXXXXX)"
trap 'rm -rf "$WORK"' EXIT
STUB_PORT_FILE="$WORK/stub-port"
python3 "$ROOT/tests/polish_stub_server.py" "$STUB_PORT_FILE" &
STUB_PID=$!
for _ in $(seq 1 50); do
  [[ -s "$STUB_PORT_FILE" ]] && break
  sleep 0.1
done
if [[ -s "$STUB_PORT_FILE" ]]; then
  STUB_PORT="$(cat "$STUB_PORT_FILE")"
  E2E_BIN="$WORK/polish-e2e"
  clang -fobjc-arc -Wall \
    -I "$ROOT/Sources" \
    -framework Foundation \
    "$ROOT/tests/polish_stream_e2e_test.m" \
    "$ROOT/Sources/TYPolishStream.m" \
    -o "$E2E_BIN"
  "$E2E_BIN" "$STUB_PORT"
fi
# The shipped app, driven against the same stub: the polish must come back
# as streamed text.
APP_TEST_PORT_FILE="$WORK/app-stub-port"
python3 "$ROOT/tests/polish_stub_server.py" "$APP_TEST_PORT_FILE" &
APP_STUB_PID=$!
for _ in $(seq 1 50); do
  [[ -s "$APP_TEST_PORT_FILE" ]] && break
  sleep 0.1
done
if [[ -s "$APP_TEST_PORT_FILE" ]]; then
  APP_TEST_PORT="$(cat "$APP_TEST_PORT_FILE")"
  APP_TEST_BIN="$WORK/app-polish"
  clang -fobjc-arc -Wall \
    -framework Cocoa \
    "$ROOT/tests/app_polish_test.m" \
    -o "$APP_TEST_BIN"
  "$APP_TEST_BIN" "$APP_TEST_PORT" "$APP"
fi
kill "$APP_STUB_PID" 2>/dev/null || true
wait "$APP_STUB_PID" 2>/dev/null || true
kill "$STUB_PID" 2>/dev/null || true
wait "$STUB_PID" 2>/dev/null || true

# The Windows parser carries the same rules.
if command -v go >/dev/null 2>&1 || [[ -x "$HOME/bin/go" ]]; then
  GO="$(command -v go || echo "$HOME/bin/go")"
  (
    cd "$ROOT/windows"
    GOTOOLCHAIN=local "$GO" test ./internal/polish/
  )
fi

# The Windows package has no native menu bar, so the page has to recognise
# the windows host itself. Without that the window shows only the brand and
# no menus at all. Check the shipped copy, not just the source.
WIN_DIR="$ROOT/build/Mojian-Windows-x64-$VERSION"
if [[ -d "$WIN_DIR" ]]; then
  python3 - "$WIN_DIR/Editor/index.html" <<'PY'
import sys
from pathlib import Path
page = Path(sys.argv[1]).read_text()
assert "dataset.host" in page, "the built Windows page does not mark the windows host; the menu bar will not show"
PY
fi


python3 - "$APP" <<'PY'
import plistlib, sys
from pathlib import Path
app = Path(sys.argv[1])
info = plistlib.loads((app / "Contents/Info.plist").read_bytes())
assert info["CFBundleName"] == "墨笺", info["CFBundleName"]
assert info["CFBundleDisplayName"] == "墨笺"
assert info["CFBundleExecutable"] == "Mojian"
assert info["CFBundleIdentifier"] == "app.mojian.editor"
assert (app / "Contents/MacOS/Mojian").is_file()
html = (app / "Contents/Resources/Editor/index.html").read_text(encoding="utf-8")
assert "<title>墨笺</title>" in html
assert not (app / "Contents/Resources/TypeMark").exists()
binary = (app / "Contents/MacOS/Mojian").read_bytes()
for text in ("墨笺", "关于%@", "隐藏%@", "退出%@", "本地 Markdown 编辑器。"):
    assert text.encode("utf-16le") in binary, text
banned = ("typora", "typemark")
for path in [app / "Contents/MacOS/Mojian"]:
    blob = path.read_bytes().lower()
    for word in banned:
        assert word.encode() not in blob, word
for path in (app / "Contents/Resources").rglob("*"):
    if not path.is_file():
        continue
    if path.suffix.lower() not in {".html", ".js", ".css", ".txt", ".plist"}:
        continue
    blob = path.read_bytes().lower()
    for word in banned:
        assert word.encode() not in blob, f"{word} in {path}"
print("bundle identity ok")
PY

# Only stop a previous copy of this build. Leave any other editor alone.
if pgrep -f "$APP/Contents/MacOS/Mojian" >/dev/null 2>&1; then
  pkill -f "$APP/Contents/MacOS/Mojian" || true
  sleep 0.5
fi
rm -f "$LOG"

rm -f /tmp/mojian-diag.txt

ApplePersistenceIgnoreState=1 "$APP/Contents/MacOS/Mojian" >/tmp/mojian-stdout.log 2>/tmp/mojian-stderr.log &
PID=$!
trap 'kill "$PID" >/dev/null 2>&1 || true' EXIT

python3 - "$LOG" "$PID" <<'PY'
import sys, time
from pathlib import Path
log, pid = Path(sys.argv[1]), int(sys.argv[2])
deadline = time.time() + 25
last = ""
titles = []
while time.time() < deadline:
    try:
        alive = Path(f"/proc/{pid}")  # linux only; mac checked below
    except Exception:
        alive = None
    if Path(f"/tmp").exists():
        import os
        try:
            os.kill(pid, 0)
        except OSError:
            sys.stderr.write("editor process exited early\n")
            sys.stderr.write(Path("/tmp/mojian-stderr.log").read_text(errors="replace")[-2000:])
            sys.exit(1)
    if log.exists():
        text = log.read_text(encoding="utf-8", errors="replace")
        for line in text.splitlines():
            if line.startswith("[title] "):
                title = line[len("[title] "):]
                titles.append(title)
                last = title
                if "Typora" in title:
                    sys.stderr.write("title still carries the old name: %s\n" % title)
                    sys.exit(1)
    diag = Path("/tmp/mojian-diag.txt")
    if diag.exists() and titles and any(t == "墨笺" or t.endswith(" - 墨笺") for t in titles):
        # Engine booted, and every title the shell applied uses the new name.
        print("window title ok:", titles[-1])
        sys.exit(0)
    time.sleep(0.4)
sys.stderr.write("timed out waiting for rewritten title; last=%r\n" % last)
if log.exists():
    sys.stderr.write(log.read_text(encoding="utf-8", errors="replace")[-2000:])
else:
    sys.stderr.write("no bridge log\n")
    sys.stderr.write(Path("/tmp/mojian-stderr.log").read_text(errors="replace")[-2000:])
sys.exit(1)
PY
