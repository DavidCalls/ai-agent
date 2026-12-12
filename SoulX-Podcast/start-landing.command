#!/bin/bash
set -e
cd "$(dirname "$0")/landing"
PORT="${1:-7862}"
echo "落地页已启动：http://127.0.0.1:${PORT}"
exec python3 -m http.server "${PORT}" --bind 127.0.0.1
