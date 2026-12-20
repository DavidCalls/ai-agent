# 采集端镜像（trace-collector）

采集端是一个独立的容器，负责把业务日志搬到 Trace Engine。业务镜像保持原样，发布平台在部署时只做三件事：挂探针、挂日志目录、启动采集容器。

```text
浏览器/调用方 ──HTTP──▶ 业务容器（镜像不改，JVM 参数追加 -javaagent）
                            │  日志写入共享目录
                            ▼
                        共享日志目录
                            │  只读挂载
                            ▼
                        采集容器 ──POST /v1/ingest/batch──▶ Trace Engine ──▶ PostgreSQL
```

## 镜像里有什么

| 内容 | 说明 |
| --- | --- |
| `/trace-collector` | Go 写的采集器，单文件、静态编译、`scratch` 基础镜像、非 root（65532） |
| `/opt/otel/opentelemetry-javaagent.jar` | OpenTelemetry Java 探针，2.34.0，带 SHA-256 校验，交给业务容器挂载 |
| `/state` | 采集进度（checkpoint），断点续传与去重靠它 |

采集器只读日志目录，按 `TRACELOG` 制表符分隔的格式解析，装成不超过 180 KB 的批次发给 `/v1/ingest/batch`。批次带 `batch_id` 与行序号，Trace Engine 侧用 `(tenant_id, collector_id, batch_id, record_index)` 唯一约束去重，重发不会写重。

## 构建

需要 Go 1.23+、Docker Buildx 和 `curl`：

```sh
cd docs/longjw-cloud/trace-collector
./prepare-build.sh /private/tmp/longjw-collector-build
docker buildx build --build-context "artifacts=/private/tmp/longjw-collector-build" \
  --platform linux/amd64,linux/arm64 --provenance=false \
  -t longjw/trace-collector:0.1.0 .
```

`prepare-build.sh` 负责下载并校验探针 JAR，再交叉编译 `amd64`、`arm64` 两个架构的采集器。

## 部署

平台在目标机器上准备一个部署目录，放日志子目录，然后调用 `deploy.sh`：

```sh
export TRACE_COLLECTOR_IMAGE=longjw/trace-collector:0.1.0
export TRACE_DEPLOY_DIR=/opt/longjw/mrtecn-server
export TRACE_STACK_NAME=mrtecn-server
export TRACE_APP_IMAGE=registry.example.com/david886/mrtecn-server:dev2-amd64
export TRACE_APP_ENV_FILE=/opt/longjw/mrtecn-server/app.env
export TRACE_APP_NETWORK=mrtecn-server-net
export TRACE_ACCESS_KEY_FILE=/opt/longjw/mrtecn-server/access_key
export TRACE_INGEST_URL=https://trace.example.com/v1/ingest/batch
export TRACE_COLLECTOR_ID=mrtecn-server-prod-01
export TRACE_SERVICE_NAME=mrtecn-server
export TRACE_PROJECT_ID=proj_mrtecn
export TRACE_ENVIRONMENT=prod
export TRACE_RELEASE_ID=rel_20261220_01
./deploy.sh
```

`deploy.sh` 做四件事：校验编排文件、从采集镜像里导出探针 JAR 和 logback 配置到 `TRACE_DEPLOY_DIR/probe`、拉起业务容器与采集容器。业务镜像本身不需要重新构建。

### 关键变量

| 变量 | 作用 |
| --- | --- |
| `TRACE_APP_IMAGE` | 客户已有的业务镜像，原样启动 |
| `TRACE_APP_ENV_FILE` | 业务自己的环境变量文件，数据库、Redis 等连接照旧 |
| `TRACE_APP_NETWORK` | 业务所在网络，采集容器也接进来 |
| `TRACE_INGEST_URL` | Trace Engine 采集地址，公网必须 HTTPS；本机调试用 `TRACE_ALLOW_HTTP=1` |
| `TRACE_ACCESS_KEY_FILE` | 项目专属采集凭据文件，挂成容器内的 `/run/secrets/trace_access_key` |
| `TRACE_COLLECTOR_ID` | 采集端身份，与 `batch_id` 一起构成去重键 |
| `TRACE_PROJECT_ID` / `TRACE_ENVIRONMENT` / `TRACE_RELEASE_ID` | 项目、环境、发布版本，跟着每条日志进库 |

### 探针怎么挂

采集镜像带一个 `export-java-agent` 子命令，把探针 JAR 原样输出。`deploy.sh` 用一个一次性容器把它导出到部署目录，业务容器只读挂载这个目录：

```sh
JAVA_TOOL_OPTIONS="-javaagent:/opt/otel/opentelemetry-javaagent.jar"
LOGGING_CONFIG="file:/opt/otel/logback.xml"
```

`JAVA_TOOL_OPTIONS` 由 JVM 自己读取，客户原有的启动命令不用改。`LOGGING_CONFIG` 指向平台提供的 logback 配置，把日志按 `TRACELOG` 格式写到共享目录，同时保留控制台输出。

探针默认把 `trace_id`、`span_id` 写进 MDC，采集器按这两个字段把日志和链路对上。

### 两把钥匙分开

- 业务容器只拿到探针和日志目录，看不到采集地址和采集凭据。
- 采集容器只拿到采集地址和采集凭据，日志目录是只读挂载，不碰业务配置。

采集容器 `read_only`、`cap_drop: ALL`、`no-new-privileges`，只保留一个可写的 `collector-state` 卷。

## 本机验收

用现有的 Java 业务镜像原样部署，业务容器挂探针、采集容器搬日志，跑一笔请求后按 Trace ID 回查：

```sh
curl -s -X POST http://127.0.0.1:18082/v1/query/logs/search \
  -H 'Content-Type: application/json' \
  -d '{"tenant_id":"tenant_demo","trace_id":"<请求日志里的 trace id>","limit":50}'
```

验收要点：

1. 业务镜像 tag、digest 没有变，只有环境变量和挂载变化。
2. 业务日志里出现 32 位十六进制的 `trace_id` 和 16 位的 `span_id`。
3. Trace Engine 里能按这个 Trace ID 查到同一次请求的日志，且 `project_id`、`env`、`release_id` 正确。
4. 采集容器重启后不重发已提交的批次。

### 已跑通的记录

业务镜像取自仓库里的 `mrtecn-server:dev2-amd64`（未改动），采集镜像先在本地构建验收，再推到阿里云 ACR 后重新拉取复测。

| 项 | 结果 |
| --- | --- |
| 业务镜像 | `david886/mrtecn-server:dev2-amd64`，tag 与 digest 未变 |
| 采集镜像 | `david886/trace-collector:0.1.0`，digest `sha256:515cd7f4f2cb611e552b504882c12e03d6b0c162c3ab0c3bd9fdc5fb62fd4804`，linux/amd64 与 linux/arm64 都在清单里 |
| 探针 | OpenTelemetry Java agent 2.34.0，`JAVA_TOOL_OPTIONS` 追加，业务启动命令没改 |
| 一笔请求 | `GET /api/health`，`trace_id=00ba9ce56f56ac3ddb399f1084dc43ac`，`span_id=3098dd4975f2b643` |
| 回查结果 | Trace Engine 按该 Trace ID 返回 2 条证据，含访问日志与其落库失败堆栈，`project_id=proj_smoke_acr`、`env=local`、`release_id=rel_smoke_acr_001` |
| 重启与去重 | 采集容器重启前后库内重复分组为 0，重启只补发新产生的日志 |

## 推到阿里云 ACR

仓库地址沿用现有的个人版实例：

```sh
REGISTRY=crpi-earev5j6d4oh8l9l.cn-shanghai.personal.cr.aliyuncs.com/david886
docker buildx build --build-context "artifacts=/private/tmp/longjw-collector-build" \
  --platform linux/amd64,linux/arm64 --provenance=false \
  -t "$REGISTRY/trace-collector:0.1.0" --push .
```

发布平台在各云上的目标机器都从同一个仓库拉这个镜像，目标架构不同也能用同一个 tag。
