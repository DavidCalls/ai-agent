#!/bin/bash
#
# Builds the Windows x64 folder: Mojian.exe plus the Editor files beside it.
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
python3 "$ROOT/scripts/sync_model_policies.py"
python3 "$ROOT/scripts/sync_shortcuts.py"
VERSION="${1:-$(cat "$ROOT/VERSION")}"
if [[ $# -gt 1 || ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "用法: ./build-windows.sh [版本号]，例如 ./build-windows.sh 1.2.0。默认读取 VERSION。" >&2
  exit 1
fi
OUT="$ROOT/build/Mojian-Windows-x64-$VERSION"

if command -v go >/dev/null 2>&1; then
  GO="$(command -v go)"
elif [[ -x "$HOME/bin/go" ]]; then
  GO="$HOME/bin/go"
else
  echo "找不到 go。需要 Go 1.23，可放到 PATH 或 ~/bin/go。" >&2
  exit 1
fi

mkdir -p "$OUT"
export GOTOOLCHAIN=local
export GOPROXY="${GOPROXY:-https://goproxy.io,direct}"
export GOOS=windows
export GOARCH=amd64
export CGO_ENABLED=0

(
  cd "$ROOT/windows"
  "$GO" build -trimpath -ldflags="-H windowsgui -s -w" -o "$OUT/Mojian.exe" .
)

rm -rf "$OUT/Editor"
mkdir -p "$OUT/Editor"
rsync -a --exclude '.DS_Store' "$ROOT/Resources/Editor/" "$OUT/Editor/"
printf '%s\n' "$VERSION" > "$OUT/version.txt"

echo "built $OUT"
