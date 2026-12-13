# 开张 · 收款服务（XorPay 支付宝当面付）
#
# 基础镜像用你自己 ACR 里的 Java 镜像，不碰 Docker Hub
# （这台机器上拉 Docker Hub 会被网络掐断：auth.docker.io 直接 EOF）。
#
#   编译段：david886/base-maven:3.9-eclipse-temurin-17  （带 javac / jar）
#   运行段：david886/base-eclipse-temurin:17-jre-alpine  （只要 JRE，alpine 更小）
#
# 服务本身零第三方依赖，编译不需要 Maven —— 直接 javac + jar。

ARG REG=crpi-earev5j6d4oh8l9l.cn-shanghai.personal.cr.aliyuncs.com/david886

FROM ${REG}/base-maven:3.9-eclipse-temurin-17 AS build
WORKDIR /src
COPY src ./src
RUN mkdir -p /out/classes \
 && find src/main/java -name '*.java' > /tmp/sources.txt \
 && javac -encoding UTF-8 -d /out/classes @/tmp/sources.txt \
 && jar --create --file /out/app.jar --main-class com.kaizhang.pay.Main -C /out/classes .

FROM ${REG}/base-eclipse-temurin:17-jre-alpine
LABEL org.opencontainers.image.title="kaizhang-pay" \
      org.opencontainers.image.description="开张 · 收款服务（XorPay 支付宝当面付）"
WORKDIR /app
COPY --from=build /out/app.jar /app/app.jar
# 订单落盘目录（挂卷用），容器重建不丢订单
RUN mkdir -p /app/data
EXPOSE 8080
ENV SERVER_PORT=8080 \
    XORPAY_ORDER_DIR=/app/data \
    JAVA_OPTS="-XX:MaxRAMPercentage=75"
# 用 sh 包一层：环境变量从 /app/env.sh 读——密钥不进容器参数、也不进镜像层
ENTRYPOINT ["sh","-c","set -a; [ -f /app/env.sh ] && . /app/env.sh; set +a; exec java $JAVA_OPTS -jar /app/app.jar"]
