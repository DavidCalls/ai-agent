# 发布后链路诊断试点

产品入口放在「项目 → 链路与诊断」。一次发布把项目、环境、版本与服务登记到工作区。发生故障时，用户可以问「这次预约为什么失败」或按 Trace ID 查，界面标出错误节点，列出同一条链路的证据日志和对应版本。

## 真实 HTTP → Dubbo → Kafka → Redis

完整试点让浏览器生成上下文，HTTP 网关调用独立进程的 Dubbo Provider，再往真正的 Kafka Broker 写入带 `traceparent` 的预约事件。独立的 Kafka Consumer 从消息头提取上下文，执行 Redis `HGET`。所有节点把日志投递到原 Trace Engine 的采集 API，采集网关在 PostgreSQL 提交后确认，查询和诊断读取同一份持久化数据。

在 JDK 17 环境中，先构建两个 Java 工程：

```sh
mvn -f docs/longjw-cloud/trace-pilot/full-chain/pom.xml compile dependency:copy-dependencies
mvn -f /path/to/trace-agent/trace-platform/pom.xml -pl trace-ingest-gateway,trace-ai -am package
```

准备监听 `127.0.0.1:19092` 的独立 Kafka Broker，Kafka 3.9.1 的 Docker 启动示例：

```sh
docker run -d --name longjw-trace-kafka-pilot -p 127.0.0.1:19092:9092 \
  -e KAFKA_NODE_ID=1 -e KAFKA_PROCESS_ROLES=broker,controller \
  -e KAFKA_LISTENERS=PLAINTEXT://:9092,CONTROLLER://:9093 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://127.0.0.1:19092 \
  -e KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER \
  -e KAFKA_LISTENER_SECURITY_PROTOCOL_MAP=CONTROLLER:PLAINTEXT,PLAINTEXT:PLAINTEXT \
  -e KAFKA_CONTROLLER_QUORUM_VOTERS=1@127.0.0.1:9093 \
  -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
  -e KAFKA_GROUP_INITIAL_REBALANCE_DELAY_MS=0 -e KAFKA_AUTO_CREATE_TOPICS_ENABLE=false \
  apache/kafka:3.9.1
```

商业化首版选择独立 PostgreSQL。按租户、Trace ID 和时间建立组合索引，以 JSONB 保存完整日志和上下文字段。重试使用同一个批次标识和行序号，避免重复写入并保留证据 ID。Kafka 在这条链路里承载业务消息，日志检索和证据以 PostgreSQL 为准。

仅用于本机验证的数据库启动示例。先设置 `POSTGRES_PASSWORD`，通过环境变量传给容器：

```sh
docker run -d --name longjw-trace-postgres -p 127.0.0.1:15432:5432 \
  --mount source=longjw-trace-postgres-data,target=/var/lib/postgresql/data \
  -e POSTGRES_DB=trace_engine -e POSTGRES_USER=trace_engine -e POSTGRES_PASSWORD postgres:16.16
docker exec -i longjw-trace-postgres psql -v ON_ERROR_STOP=1 -U trace_engine -d trace_engine \
  < /path/to/trace-agent/trace-platform/sql/postgres/001_trace_log.sql
```

```sh
export TRACE_STORAGE_POSTGRES_URL='jdbc:postgresql://127.0.0.1:15432/trace_engine?sslmode=disable'
export TRACE_STORAGE_POSTGRES_USERNAME=trace_engine
export TRACE_STORAGE_POSTGRES_PASSWORD="$POSTGRES_PASSWORD"
export TRACE_CHAIN_INGEST_KEY=tk_demo
python3 -B docs/longjw-cloud/trace-pilot/full_chain.py --engine-platform /path/to/trace-agent/trace-platform
python3 -B docs/longjw-cloud/trace-pilot/verify_full_chain.py
```

在 [完整链路试点](http://127.0.0.1:8098/) 发出故障预约。网页会等待 Consumer 写入证据，再把“这次为什么失败？”和本次 Trace ID 提交给 Trace Engine。已有租户门户使用其原有的本机演示登录。用 `VITE_API_AI=http://127.0.0.1:18083 VITE_API_QUERY=http://127.0.0.1:18082 npm run build:h5` 构建门户，随后在允许的 `127.0.0.1:5173` 端口提供构建产物。试点页的链接带 Trace ID 跳到原有诊断页，点击「查看日志证据」可展开日志 ID、父子 Span、Kafka 位点和实际错误。

验证脚本核对六个节点的父子关系、Kafka 的 Topic / Partition / Offset、租户内证据直查及批次重发去重。保留第一次输出的 Trace ID 和证据 ID。重启 PostgreSQL 容器和完整链路进程后，用 `verify_full_chain.py --trace-id <ID> --evidence-id <ID>` 复查，只读库，不重发请求。

正式部署使用独立的托管 PostgreSQL，通过内网和 `sslmode=verify-full` 连接。用独立迁移账号执行 DDL，查询账号只读，采集账号只授予必要写入权限。建议首版保留 30 天并按入库时间分批清理，配合自动备份及时间点恢复。当前本机验证使用预注册演示租户；对公网开放前，需要由已认证的工作区身份决定查询租户和证据访问范围。

## 采集端接入客户业务

上面的链路由本机进程模拟，真实客户的应用靠 Java Agent 接进来：采集端不是外挂程序，就是 Trace Engine 仓库里的 `trace-platform/trace-agent` 和 `trace-platform/trace-sdk`，agent 打成镜像，平台部署时拉镜像、取 jar、挂进业务容器，业务镜像不改、业务自己的日志配置也不用改。构建、部署变量和本机验收见 `trace-agent` 仓库的 `trace-platform/trace-agent/README.md`。

本机验收用现成的 `mrtecn-server:dev2-amd64` 业务镜像原样启动，业务容器只多一个 `-javaagent`，agent 在进程内给每个请求开一个 trace id、把日志批量写进同一份 PostgreSQL，查询接口按 Trace ID 取回同一次请求的日志证据。

## 浏览器 → HTTP → Redis 的简化演示

需要 Python 3.10+、`redis-server` 和 `redis-cli`。从工作区根目录运行：

```sh
python3 -B docs/longjw-cloud/trace-pilot/pilot.py
```

打开 [本机演示](http://127.0.0.1:8097/)，点击「发送 Redis 故障预约」，再点击「分析这条链路」。浏览器发出 W3C `traceparent`，网关经实际 HTTP 调用库存处理程序，库存处理程序向临时 Redis 发送 `HGET`。预置的测试键会触发真实的 `WRONGTYPE`。点击「发送正常预约」可验证另一条链路。两个 HTTP 处理程序运行在同一个本机进程中。

默认以规则根据问题选择日志，以 Trace ID 补齐证据。回答引用实际日志里的 Span ID。可通过 `--ollama-model <已安装的生成模型>` 启用本机模型。模型只接收选中的合成事件，返回需要通过证据 ID 校验的结构化回答。模型不可用时返回规则分析。

## 接回 Trace Engine

现有系统已经有 `trace-query`、`trace-ai`、采集网关和两种 Java 日志 appender。部署时对采集网关和查询服务启用 `TRACE_STORAGE_POSTGRES_ENABLED=true` 可选中同一个 PostgreSQL 存储。下文的批次文件方式用于只运行 HTTP 和 Redis 的早期演示。

试点可以把某条实测链路转换为 Trace Engine 的批次 JSON：

```sh
curl -sS http://127.0.0.1:8097/trace-engine-batch \
  -H 'Content-Type: application/json' \
  -d '{"trace_id":"替换为页面显示的 Trace ID"}' > /tmp/longjw-trace-batch.json
```

本地用 `--server.address=127.0.0.1 --trace.query.local-batch=/tmp/longjw-trace-batch.json` 启动 Trace Engine 的 `trace-query`，再启动同样绑定回环地址的 `trace-ai`。用自然语言加 Trace ID 查询。文件模式只读取配置好的单份演示批次和演示租户，数据库接入由生产存储适配器承担。验收应以真实批次查询同时找回网关、库存与 Redis，并排除其他 Trace ID 为准。

## 正式版的采集和诊断

| 调用 | 传递或记录方式 | 上线验收 |
| --- | --- | --- |
| 浏览器和 HTTP | 第一方请求用 W3C `traceparent`，每次调用有独立 Span ID | 前端、入口与下游服务可在一条链路中定位 |
| Kafka | 生产端把 trace 上下文放入消息头。消费端提取上下文，批量消费和重试保留消息关系 | 用专用 Topic 实测生产、消费、重试。批量消费用 Span Links 表示多条来源 |
| Dubbo | 兼容版本装 OpenTelemetry Java agent，通过 RPC attachment 传播上下文。已有 `mrtecn-trace` 按服务迁移，保留旧 Trace ID 查询 | Consumer 和 Provider 使用同一个 Trace ID，同时存在各自的 Span |
| Redis、MySQL 和 PostgreSQL | 在应用的客户端记录操作 Span。数据库里存储业务数据，遥测由客户端发出 | 故障能定位到对应调用，默认不收集参数、缓存值、消息载荷或 SQL 绑定值 |

发布控制台负责把服务名、项目、环境、发布版本和采集端点交给 Agent，由客户进程采集并导出。OTLP Collector 作为正式接入层，凭据映射到工作区，接入时按租户隔离、限额和脱敏。日志和 Span 以工作区、环境和 Trace ID 关联，分析输出分别展示观测结果、根因假设和证据，缺采集的节点显示断点。

首批客户用同一个全栈应用验证健康请求和故障请求，再从最近一次发布一键跳到对应的日志与链路。基础版提供单 Trace 检索和近期失败；团队版可以提供跨服务问答、版本对比、留存配置与成员权限。定价先按活跃服务、留存和诊断额度验证。Kafka、Dubbo 已纳入本机链路验收。商业开放前继续验证客户网络、重试、租户隔离和生产留存。

- [W3C Trace Context](https://www.w3.org/TR/trace-context/)
- [OpenTelemetry Java agent 支持的库](https://opentelemetry.io/docs/zero-code/java/agent/supported-libraries/)
- [OpenTelemetry 日志模型](https://opentelemetry.io/docs/specs/otel/logs/data-model/)
- [Ollama 结构化输出](https://docs.ollama.com/capabilities/structured-outputs)
