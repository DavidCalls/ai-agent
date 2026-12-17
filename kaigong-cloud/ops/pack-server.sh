#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash api/build.sh
COPYFILE_DISABLE=1 tar -czf .build/server.tar.gz api/{payments,server,portal,wsgi,agent_flow,agent_model,hosting_skill,panel_skill,panel_dns,panel_publish}.py api/schema.sql api/skills api/runtime.sh .build/classes .build/qrcode.js portal/{index.html,app.css,app.js}
shasum -a 256 .build/server.tar.gz
