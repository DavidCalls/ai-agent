#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -x /usr/libexec/java_home && -z "${KG_JAVA:-}" ]]; then
    export KG_JAVA="$(/usr/libexec/java_home -v 17)/bin/java"
fi
exec python3 api/server.py "$@"
