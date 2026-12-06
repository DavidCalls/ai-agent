#!/bin/bash
#
# Builds Mojian.app (墨笺), a local Markdown editor.
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
python3 "$ROOT/scripts/sync_model_policies.py"
python3 "$ROOT/scripts/sync_shortcuts.py"
SRC="$ROOT/Sources"
OUT="$ROOT/build"
VERSION="${1:-$(cat "$ROOT/VERSION")}"
if [[ $# -gt 1 || ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "用法: ./build.sh [版本号]，例如 ./build.sh 1.2.0。默认读取 VERSION。" >&2
  exit 1
fi
APP="$OUT/Mojian-$VERSION.app"

rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

clang_one() {
  local arch="$1"
  local out="$2"
  clang -arch "$arch" -fobjc-arc -O2 \
    -mmacosx-version-min=11.0 \
    -Wall -Wno-unused-variable \
    -framework Cocoa \
    -framework WebKit \
    "$SRC"/*.m \
    -o "$out"
}

clang_one arm64 "$OUT/Mojian-arm64"
clang_one x86_64 "$OUT/Mojian-x64"
lipo -create -output "$APP/Contents/MacOS/Mojian" "$OUT/Mojian-arm64" "$OUT/Mojian-x64"
rm -f "$OUT/Mojian-arm64" "$OUT/Mojian-x64"

rsync -a --exclude '.DS_Store' "$ROOT/Resources/" "$APP/Contents/Resources/"

cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleDevelopmentRegion</key>
    <string>zh_CN</string>
    <key>CFBundleExecutable</key>
    <string>Mojian</string>
    <key>CFBundleIdentifier</key>
    <string>app.mojian.editor</string>
    <key>CFBundleInfoDictionaryVersion</key>
    <string>6.0</string>
    <key>CFBundleName</key>
    <string>墨笺</string>
    <key>CFBundleDisplayName</key>
    <string>墨笺</string>
    <key>CFBundleIconFile</key>
    <string>AppIcon</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>$VERSION</string>
    <key>CFBundleVersion</key>
    <string>$VERSION</string>
    <key>LSMinimumSystemVersion</key>
    <string>11.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>NSAppTransportSecurity</key>
    <dict>
        <key>NSAllowsArbitraryLoads</key>
        <true/>
    </dict>
    <key>NSHumanReadableCopyright</key>
    <string>墨笺</string>
    <key>CFBundleDocumentTypes</key>
    <array>
        <dict>
            <key>CFBundleTypeName</key>
            <string>Markdown Document</string>
            <key>CFBundleTypeRole</key>
            <string>Editor</string>
            <key>LSItemContentTypes</key>
            <array>
                <string>net.daringfireball.markdown</string>
                <string>public.plain-text</string>
            </array>
        </dict>
    </array>
</dict>
</plist>
PLIST

printf 'APPL????' > "$APP/Contents/PkgInfo"
codesign --force --deep --sign - "$APP" >/dev/null

echo "built $APP"
