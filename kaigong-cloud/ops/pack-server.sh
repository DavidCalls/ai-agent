#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash api/build.sh
COPYFILE_DISABLE=1 tar -czf .build/server.tar.gz api/{payments,server,portal,wsgi}.py api/schema.sql api/runtime.sh .build/classes .build/qrcode.js portal/{index.html,app.css,app.js}
shasum -a 256 .build/server.tar.gz
