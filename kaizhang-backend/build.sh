#!/usr/bin/env bash
# 编译（零依赖，只要 javac）
set -euo pipefail
cd "$(dirname "$0")"

# 需要 JDK 17+（用到 record / switch 箭头语法 / java.net.http）
if [ -x /usr/libexec/java_home ]; then
  JAVA_HOME="$(/usr/libexec/java_home -v 17 2>/dev/null || /usr/libexec/java_home -v 21 2>/dev/null || echo "$JAVA_HOME")"
  export JAVA_HOME
fi
JAVAC="${JAVA_HOME:+$JAVA_HOME/bin/}javac"

rm -rf out
mkdir -p out/main out/test

find src/main/java -name '*.java' > out/main-sources.txt
"$JAVAC" -encoding UTF-8 -d out/main @out/main-sources.txt
echo "✓ 主代码编译通过（$(wc -l < out/main-sources.txt | tr -d ' ') 个文件）"

find src/test/java -name '*.java' > out/test-sources.txt
"$JAVAC" -encoding UTF-8 -cp out/main -d out/test @out/test-sources.txt
echo "✓ 测试代码编译通过（$(wc -l < out/test-sources.txt | tr -d ' ') 个文件）"
