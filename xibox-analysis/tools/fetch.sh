#!/usr/bin/env bash
# Re-extract every WeChat mini-program package for 喜播学堂GO and rebuild the
# reconstructed project.
#
#   ./fetch.sh            # decrypt everything currently cached, then rebuild
#
# WeChat only downloads a subpackage once the user has opened a page inside it,
# so run this after visiting the remaining sections of the mini program.
set -euo pipefail
cd "$(dirname "$0")/.."

APPID="${APPID:-wx5cbadb79ad885413}"
CONTAINER="$HOME/Library/Containers/com.tencent.xinWeChat/Data"
SRC="$CONTAINER/Documents/app_data/radium/users"
LEGACY="$CONTAINER/.wxapplet/packages"

OUT="$PWD/unpacked"
DEC="$PWD/dec"
mkdir -p "$OUT" "$DEC"

echo "== scanning WeChat cache for $APPID =="
found=0
for base in "$SRC" "$LEGACY"; do
  [ -d "$base" ] || continue
  while IFS= read -r pkg; do
    [ -n "$pkg" ] || continue
    name="$(basename "$pkg" .wxapkg)"
    case "$name" in
      __APP__|_package*) ;;
      *) continue ;;
    esac
    # keep the newest version directory only
    verdir="$(dirname "$pkg")"
    echo "   [$name] $pkg"
    python3 tools/wxapkg_decrypt.py "$pkg" "$APPID" "$OUT/$name" >/dev/null
    python3 - "$pkg" "$APPID" "$DEC/$name.wxapkg" <<'PY'
import importlib.util, sys, os
spec = importlib.util.spec_from_file_location("d", "tools/wxapkg_decrypt.py")
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
blob = open(sys.argv[1], "rb").read()
plain = m.decrypt(blob, sys.argv[2])
os.makedirs(os.path.dirname(sys.argv[3]), exist_ok=True)
open(sys.argv[3], "wb").write(plain)
PY
    found=$((found + 1))
  done < <(find "$base" -path "*$APPID*" -name "*.wxapkg" 2>/dev/null | sort)
done
echo "== $found package(s) processed =="

echo
bash tools/restorer/assemble.sh
