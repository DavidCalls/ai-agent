#!/usr/bin/env bash
# 一键拉起浏览器预览服务（服务器/机器重启后用这个恢复）
set -euo pipefail
cd "$(dirname "$0")/.."

PORT="${PORT:-8973}"
PROJECT="${PROJECT:-$PWD/replica/preview}"

if curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:$PORT/" 2>/dev/null | grep -q 200; then
  echo "预览服务已在运行: http://127.0.0.1:$PORT/"
  exit 0
fi

nohup node tools/restorer/preview-server.js "$PROJECT" "$PORT" > /tmp/xibox-preview.log 2>&1 &
disown || true
sleep 2
if curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:$PORT/" 2>/dev/null | grep -q 200; then
  echo "预览服务已启动: http://127.0.0.1:$PORT/"
  echo "  /            页面索引"
  echo "  /p/<页面>    单页渲染"
  echo "  /assets      素材库"
else
  echo "启动失败，日志: /tmp/xibox-preview.log" >&2
  exit 1
fi
