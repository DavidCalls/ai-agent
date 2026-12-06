#!/usr/bin/env bash
# Assemble the reconstructed mini-program project from every decrypted package.
set -euo pipefail
cd "$(dirname "$0")/../.."

ROOT="$PWD"
UNPACKED="$ROOT/unpacked"
REPLICA="$ROOT/replica/xibox-xuetang"

rm -rf "$REPLICA"
mkdir -p "$REPLICA"

PKGS=("__APP__" "_packageCourse_" "_packageHomework_" "_packageJob_" "_package-voice-record_")

for p in "${PKGS[@]}"; do
  outer="$UNPACKED/$p"
  [ -d "$outer" ] || { echo "skip $p (not present)"; continue; }
  echo "=== $p ==="

  # the compiler stores each package under its own root directory
  inner="$outer"
  if [ -d "$outer/$(ls "$outer" | head -1)" ] && [ "$(ls "$outer" | wc -l | tr -d ' ')" = "1" ]; then
    inner="$outer/$(ls "$outer" | head -1)"
  fi

  # 1) assets + raw resources, preserving the package-relative layout
  python3 - "$inner" "$REPLICA" <<'PY'
import os, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
n = 0
for root, _dirs, files in os.walk(src):
    for f in files:
        if f.endswith(".js"):
            continue
        s = os.path.join(root, f)
        rel = os.path.relpath(s, src)
        d = os.path.join(dst, rel)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        shutil.copy2(s, d)
        n += 1
print(f"[assets] copied {n} files")
PY

  # 2) app.json + per-page json + wxss
  node tools/restorer/restore.js "$inner" "$REPLICA"

  # 3) wxml
  node tools/restorer/restore-wxml.js "$inner" "$REPLICA" 2>&1 | grep -E "^\[wxml\]"

  # 4) js
  node tools/restorer/restore-js.js "$inner" "$REPLICA" 2>&1 | grep -E "^\[js\]"
done

echo
echo "=== summary ==="
for ext in js wxml wxss json png svg gif; do
  printf "%-6s %s\n" ".$ext" "$(find "$REPLICA" -name "*.$ext" | wc -l | tr -d ' ')"
done
echo "files: $(find "$REPLICA" -type f | wc -l | tr -d ' ')  size: $(du -sh "$REPLICA" | cut -f1)"
