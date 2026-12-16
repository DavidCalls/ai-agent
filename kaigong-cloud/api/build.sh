#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -x /usr/libexec/java_home ]]; then
    export JAVA_HOME="$(/usr/libexec/java_home -v 17)"
fi
src=../kaizhang-backend/src/main/java
mkdir -p .build/classes
"${JAVA_HOME:+$JAVA_HOME/bin/}javac" --release 17 -encoding UTF-8 -sourcepath "$src" -d .build/classes api/PaymentBridge.java
cp ../kaizhang-landing/vendor/qrcode-generator.js .build/qrcode.js
echo 'Kaigong Cloud payment bridge ready'
