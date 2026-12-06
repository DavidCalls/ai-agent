#!/bin/bash
# 双击本文件即可启动《拳皇'97》离线版（macOS）
cd "$(dirname "$0")" || exit 1
exec python3 serve.py
