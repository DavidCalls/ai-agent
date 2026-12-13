#!/usr/bin/env bash
# 跑测试
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -d out/main ]; then
  ./build.sh
fi

# 需要 JDK 17+（用到 record / switch 箭头语法 / java.net.http）
if [ -x /usr/libexec/java_home ]; then
  JAVA_HOME="$(/usr/libexec/java_home -v 17 2>/dev/null || /usr/libexec/java_home -v 21 2>/dev/null || echo "$JAVA_HOME")"
  export JAVA_HOME
fi
JAVA="${JAVA_HOME:+$JAVA_HOME/bin/}java"

exec "$JAVA" -cp "out/main:out/test" com.kaizhang.pay.TestRunner "$@"
