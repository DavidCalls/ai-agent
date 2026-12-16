#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash package.sh
version=$(python3 client/kaigong.py --version)
file="kaigong-cloud-client-$version.tar.gz"
mkdir -p .build/release
cp ".build/$file" .build/release/
cd .build/release
shasum -a 256 "$file" > "$file.sha256"
openssl dgst -sha256 -sign "$HOME/.config/kaigong-cloud/release.pem" -out "$file.sig" "$file"
openssl dgst -sha256 -verify ../../client/release.pub -signature "$file.sig" "$file"
printf '{"version":"%s","file":"%s","sha256":"%s"}\n' "$version" "$file" "$(cut -d' ' -f1 "$file.sha256")" > latest.json
cat latest.json
