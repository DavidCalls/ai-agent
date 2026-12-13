#!/usr/bin/env bash
# 启动收款服务
#
# 配置从环境变量读（别写进仓库）：
#   export XORPAY_AID=...
#   export XORPAY_SECRET=...
#   export XORPAY_NOTIFY_URL=https://你的域名/api/pay/notify
#   export XORPAY_ADMIN_TOKEN=...      # 退款接口的令牌，不配则退款接口关闭
#   export SERVER_PORT=8080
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

exec "$JAVA" -cp out/main com.kaizhang.pay.Main "$@"
