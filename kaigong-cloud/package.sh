#!/usr/bin/env bash
# Explicit allowlist. Never ship api/, checkout code, personal skills or test keys.
set -euo pipefail
cd "$(dirname "$0")"
version=$(python3 client/kaigong.py --version)
mkdir -p .build
archive=".build/kaigong-cloud-client-$version.tar.gz"
COPYFILE_DISABLE=1 tar -czf "$archive" install.sh install.ps1 CLIENT.md client/{kaigong,core,cloud,agent_runner,upgrade}.py client/release.pub skills/kaigong-cloud/SKILL.md
shasum -a 256 "$archive" > "$archive.sha256"
cat "$archive.sha256"
