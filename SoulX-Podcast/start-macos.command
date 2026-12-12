#!/bin/bash
set -e
cd "$(dirname "$0")"
export PYTORCH_ENABLE_MPS_FALLBACK=1
export NO_PROXY="${NO_PROXY:+$NO_PROXY,}localhost,127.0.0.1,0.0.0.0,::1"
export no_proxy="$NO_PROXY"
exec .venv/bin/python webui.py --model_path pretrained_models/SoulX-Podcast-1.7B "$@"
