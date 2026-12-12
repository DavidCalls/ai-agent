#!/bin/bash
set -e
cd "$(dirname "$0")"
export PYTORCH_ENABLE_MPS_FALLBACK=1
export NO_PROXY="${NO_PROXY:+$NO_PROXY,}localhost,127.0.0.1,0.0.0.0,::1"
export no_proxy="$NO_PROXY"
exec .venv/bin/python -m uvicorn studio.app:app --host 127.0.0.1 --port 7861
