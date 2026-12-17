#!/usr/bin/env bash
# Real acceptance: loopback API + real MiniMax + real Aliyun + real 1Panel + real DNS.
set -euo pipefail
cd "$(dirname "$0")/.."
set -a
source "$HOME/.config/aliyun/env.sh"
source "$HOME/.config/onepanel-aliyun/env.sh"
set +a
export KG_MODEL_BASE_URL="${KG_MODEL_BASE_URL:-https://api.minimaxi.com/v1}"
export KG_AGENT_SMOKE_TARGET="${KG_AGENT_SMOKE_TARGET:-cn-beijing/i-2zeh31ju5wj5tbpqufyo}"
export KG_AGENT_PUBLIC_DOMAIN="${KG_AGENT_PUBLIC_DOMAIN:-kg-panel-261217.mrtecn.com}"
export KG_AGENT_PUBLIC_IP="${KG_AGENT_PUBLIC_IP:-123.56.98.150}"
export KG_PANEL_URL="${KG_PANEL_URL:-https://ops-aliyun.mrtecn.com}"
export KG_PANEL_KEY="${KG_PANEL_KEY:-$ONEPANEL_ALIYUN_API_KEY}"
export KG_DNS_ALI_KEY="${KG_DNS_ALI_KEY:-$ALIBABA_CLOUD_ACCESS_KEY_ID}"
export KG_DNS_ALI_SECRET="${KG_DNS_ALI_SECRET:-$ALIBABA_CLOUD_ACCESS_KEY_SECRET}"
export KG_DNS_ALI_ZONE="${KG_DNS_ALI_ZONE:-mrtecn.com}"
python3 tests/agent_live.py
