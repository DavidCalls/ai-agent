# Longjw Cloud · 部署控制台 + 链路诊断 整合方案

在 Codex 的部署控制台产品草图（功能地图 / 首次上线 / 项目详情 / 域名与证书 / 运行与运维 / 依赖绑定）的基础上，把已经跑通的 **Trace Engine** 和 **Java 采集探针**接进部署控制台，让「链路与诊断」成为控制台里的一个正式入口，而不是独立的小工具。

可点的整合原型见 [prototype/index.html](./prototype/index.html)（在 Codex 草图上加了「链路与诊断」页、首次上线里的采集开关与验收项、发布记录与服务列表的链路入口）。

## 1　产品形态

控制台仍是 Codex 草图里的六块，链路诊断作为**项目内入口**接进去：

| 模块 | 原有职责 | 加入链路诊断后 |
|---|---|---|
| 项目 | 概览、发布记录、服务与数据库、项目配置 | 发布记录每条带「采集状态」；失败发布与在线版本都能跳到对应链路 |
| 部署目标 | 云服务器 / K8s、Agent、资源与诊断 | 目标诊断里加一项「采集连通性」（采集端点是否可达、最近一次入库时间） |
| 域名与证书 | 域名验证、证书生命周期 | 不变；HTTPS 验收与链路探测共用同一入口检查 |
| 运行与运维 | 应用服务、依赖服务、备份与任务 | 应用服务异常（如 API 启动失败）直接给「失败链路」入口 |
| 依赖绑定 | MySQL / PostgreSQL / Redis / Kafka 绑定向导 | 连接检查项与链路里的节点对应：检查通过=节点可达；链路里没有该节点=断点 |
| **链路与诊断** | 草图中的项目内入口 | 做成正式页面：Trace 列表（按版本、Trace ID、状态、关键词）、节点拓扑、日志证据、问一句 |

一句话：**部署负责把版本送上线，链路诊断负责上线后按 Trace ID 找回这次请求的证据并说清原因；发布时顺手把采集挂上，两条链路共用同一个版本号。**

## 2　和现有文档的关系

- 本文件取代早先的 `longjw-cloud` 小方案（`ljw` CLI + Skill 只发布静态站 + 恢复点租约）。那套里的**订阅、权益、订单、支付结算**部分仍然可用，见 [README](./README.md) 与 [contracts](./contracts.md)，但产品的主入口是这里的部署控制台。
- 链路采集与存储在 `trace-agent` 仓库的 `trace-platform`，已部署到阿里云 `https://trace.mrtecn.com`，见 [trace-agent README](https://gitee.com/DavidCalls/trace-agent)。

## 3　总体架构

```mermaid
flowchart LR
  subgraph Console["部署控制台（自研）"]
    WEB[控制台前端]
    API[控制台 API<br/>项目 · 目标 · 证书 · 依赖 · 发布 · 权益]
    AGENT[目标机 Agent<br/>执行发布 · 注入配置 · 采集探针导出]
    DEP[依赖服务<br/>MySQL/PG/Redis/Kafka 实例与绑定]
  end
  subgraph Biz["客户业务（镜像不改）"]
    APP[业务容器<br/>+ -javaagent:trace-agent.jar]
  end
  subgraph Trace["Trace Engine"]
    ING[ingest-gateway<br/>/v1/ingest/batch · /v1/collector/*]
    DB[(PostgreSQL<br/>trace_engine.trace_log)]
    QRY[trace-query<br/>/v1/query/*]
    AI[trace-ai<br/>证据问答]
  end
  WEB --> API
  API --> AGENT
  API --> DEP
  AGENT -->|发布与注入| APP
  AGENT -->|ATTACH_TRACE 导出探针| APP
  APP -->|HTTPS 批量上报| ING
  ING --> DB
  API -->|查询/诊断代理<br/>工作区身份| QRY
  QRY --> AI
  QRY --> DB
  WEB -->|按 Trace ID 看证据 / 问一句| API
```

- **采集不碰业务镜像**：Agent 在目标机从 `trace-agent` 镜像导出探针 jar，只读挂载到容器 `/opt/trace/`，靠 `JAVA_TOOL_OPTIONS=-javaagent:...` 注入，不改 `ENTRYPOINT`、不改业务 logback 配置。
- **采集凭据按「项目 × 环境」发放**：`trace.mrtecn.com` 上的网关用 `TRACE_TENANT_KEYS=<accessKey>:<tenantId>` 把密钥映射到工作区；当前线上是单租户 `tenant_mrtecn`，多租户要改成平台下发的映射表（见第 7 节）。
- **版本绑定**：发布产生的 `release_id`（对应控制台里的 `main · 7ad3e91`）写进采集标签，链路列表按版本过滤，诊断按版本圈定证据。

## 4　首次上线：把采集挂进去

在草图的四步向导里加两个点，其余不变：

| 步骤 | 新增 |
|---|---|
| 上线配置（第 3 步） | 「链路日志」开关（默认开，Java 应用可见）：启用后发布时挂 `trace-agent`、注入采集配置；静态站点置灰并说明原因 |
| 发布与验收（第 4 步） | 增加一行「链路日志采集」：`VERIFY_TRACE` 通过显示「采集已接通」+ 探测 Trace 链接；不通过显示原因，不阻塞发布本身 |

发布任务新增两个固定动作（沿用既有受限动作模型，不含脚本、密钥或任意命令）：

| 动作 | 做什么 | 失败处理 |
|---|---|---|
| `ATTACH_TRACE` | 导出探针 jar → 只读挂载 → 写入 `TRACE_INGEST_URL` / `TRACE_ACCESS_KEY_FILE` / `TRACE_COLLECTOR_ID` / `TRACE_SERVICE_NAME` / `TRACE_PROJECT_ID` / `TRACE_ENVIRONMENT` / `TRACE_RELEASE_ID` | 回滚本次挂载，发布报告标黄，不阻塞发布 |
| `VERIFY_TRACE` | 带随机 `traceparent` 发一笔探测请求，在 Trace Engine 按该 trace id 查证据（≤ 5 秒） | 标 `UNVERIFIED`，归因到四类：密钥被拒 / 网络不通 / 零批次 / 请求未进入分发链 |

「采集已接通」只认 `VERIFY_TRACE` 的查询结果，不认进程里是否加载了 agent。未接通时展示的具体原因：

1. 密钥被拒（401）→ 采集密钥与租户映射不一致
2. 网络不通 → 容器出网、防火墙、TLS 证书
3. 连上但零批次 → agent 没生效（`JAVA_TOOL_OPTIONS` 被镜像 `ENTRYPOINT` 覆盖、日志框架不识别）
4. 有上报但查不到 → 探测请求没打进去，或服务不是 Spring MVC（当前探针入口只拦 `DispatcherServlet`）

## 5　链路与诊断页

```text
项目 → 链路与诊断
├─ Trace 列表   按版本 / 状态 / 关键词筛选；显示 Trace ID、错误摘要、节点数、耗时
├─ Trace 详情   Trace ID、服务、环境、版本、时间、耗时、状态
│               节点拓扑（HTTP → Dubbo → Kafka → Redis …），失败节点高亮
│               日志证据列表，点一条展开完整记录（log_id / traceId / spanId / mdc / tags）
└─ 问一句       预设问题 + 自由提问；返回根因假设、证据引用（可点回日志）、传播链、断点、建议
```

数据契约（Trace Engine 已实现）：`POST /v1/query/logs/search`（`tenant_id` / `trace_id` / `service` / `level` / `keywords` / `time_range` / `limit`，`limit` 默认 50、上限 500）、`GET /v1/query/logs/{log_id}/context`（请求头 `X-Tenant-Id`）、`GET /v1/query/health`。采样、索引与去重见 [trace-agent README](https://gitee.com/DavidCalls/trace-agent)。

## 6　依赖绑定与链路的关系

草图的依赖绑定向导（MySQL / PostgreSQL / Redis / Kafka）已经在做两件事：**连接检查**和**应用自检**。链路诊断给它们一个统一的落点：

- 绑定实例时检查通过 → 链路里该依赖节点应该是绿的；没通过 → 发布前就拦下，不用等上线才发现。
- 链路上出现「缺失节点」（比如 Kafka consumer 没日志）→ 一半是采集没接（看第 4 节四类原因），一半是绑定没生效（比如代码写死地址、没读注入的环境变量）。
- 诊断回答里的「断点」直接指向依赖绑定页对应实例，让用户从「这条链路缺 Kafka」一步跳到「Kafka 还没绑好」。

## 7　控制面需要补的接口

查询和诊断必须走控制台身份，**不能让人凭 tenant_id 直接打 Trace Engine**（当前 `/v1/query/*` 无鉴权，上线前必须补）。接口都从会话或目标机 Agent 令牌推出工作区：

| 方法和路径 | 调用方 | 输入 → 返回 |
|---|---|---|
| `POST /workspaces/{w}/projects/{p}/trace/collectors` | Owner / Operator | 环境 → collectorId、`accessKey`（仅一次明文） |
| `DELETE /workspaces/{w}/projects/{p}/trace/collectors/{c}` | Owner | 吊销，立即 401；不影响客户站点 |
| `GET /workspaces/{w}/projects/{p}/releases/{r}/trace-status` | 成员 | `CONNECTED` / `UNVERIFIED` / `DISABLED` + 原因 |
| `POST /workspaces/{w}/projects/{p}/trace/search` | 成员 | 同 `/v1/query/logs/search` 请求体，但**忽略 body 里的 tenant_id**，由会话推出 |
| `GET /workspaces/{w}/projects/{p}/trace/logs/{logId}/context` | 成员 | 证据原文 |
| `POST /workspaces/{w}/projects/{p}/diagnoses` | 成员 / 已激活设备 | `traceId` 或「版本+时间窗」→ 诊断报告，扣诊断额度 |
| `POST /workspaces/{w}/projects/{p}/releases/{r}/verify-trace` | Agent / 设备 | 触发一次探测 + 查询，写回发布验收 |

所有查询与诊断都带工作区校验；跨工作区一律 404（不暴露存在性）。Trace Engine 侧把当前静态 `TRACE_TENANT_KEYS` 换成平台下发的热加载映射表（内网接口 + 服务身份）。

## 8　权限、租户与脱敏

| 项 | 规则 |
|---|---|
| 租户边界 | `tenant_id` = 工作区 id 的稳定随机串；采集密钥、查询、诊断、证据直查全部按工作区限定 |
| 凭据分离 | 目标机 Agent 用仓库只读凭据拉镜像；采集走项目专属 key；吊销互不影响 |
| 日志字段 | 只保存结构化日志本身（时间、级别、logger、消息、线程、MDC 白名单、少量 tag）；不采集请求参数、缓存值、消息载荷、SQL 绑定值 |
| MDC 白名单 | 只放 `traceId`、`spanId`（当前实现整张 MDC 带走，上线前要加白名单） |
| 域名 | 视为客户数据，控制台提供导出与删除 |
| 留存 | 默认 30 天，按入库时间分批清理；删除工作区时一并清理 |
| 取消订阅 | 停止创建新任务、停止新诊断；已入库数据保留到留存期满，不删客户站点和已发布版本 |

## 9　套餐与计量

计费模型沿用 [plans.json](./plans.json) 的订阅制（free / pro_30 49 元 / team_30 199 元），给可观测权益加三项（建议值，待试价）：

| SKU | 现有权益 | 新增可观测权益 |
|---|---|---|
| free | doctor / inspect | 无云端链路 |
| pro_30 | 1 人、2 设备、10 站点、1 并发 | 3 个活跃服务、7 天留存、每月 200 次诊断 |
| team_30 | 5 人、每人 2 设备、50 站点、3 并发 | 20 个活跃服务、30 天留存、每月 2000 次诊断、审计 |

计量口径：活跃服务 = 周期内有日志入库的项目服务（按 `service` 去重）；留存按入库时间清理；诊断按成功返回证据报告计 1 次，模型不可用退回规则分析不计费；LLM 成本单列，不混进 49 元档。

## 10　里程碑

| 里程碑 | 交付 | 通过条件 |
|---|---|---|
| M1 · 发布接采集 | `ATTACH_TRACE`、`VERIFY_TRACE`、发布验收里的采集行、探针镜像版本校验 | 新机器不改业务镜像，发布完成时 Trace Engine 能查到该 release 的日志 |
| M2 · 身份与租户 | 工作区→采集密钥下发；查询/诊断走控制台身份；关闭匿名 `tenant_id` | 无会话直接打 `/v1/query` 被拒；跨工作区查不到任何 trace；吊销即时失效 |
| M3 · 链路页 | 控制台「链路与诊断」页（Trace 列表 / 拓扑 / 证据 / 问一句），从发布记录、失败发布、异常服务三处可跳转 | 一笔发布对应的 trace 能在两次点击内打开并看到证据 |
| M4 · 支付与额度 | 可观测权益进 `plans.json`、诊断额度扣减、到期停新诊断 | 免费工作区请求采集被拒；Pro 到期后新诊断被拒、历史可查至留存期满 |
| M5 · 传播补全 | Kafka / Dubbo / Redis 自动传播进 `trace-agent`；OTLP 接入；JVM 8 支持 | 一笔真实请求过 HTTP → Dubbo → Kafka → Redis 在同一 trace 下可查 |

## 11　风险与边界

- **不做全量日志仓库**：定位是「按 Trace 找证据 + 问诊」，不是替代 ELK/Loki；不做长期全量归档和实时大屏。
- **模型幻觉**：诊断只允许引用已查到的 `log_id`，证据不足输出「证据不足」并指出缺采集的节点。
- **跨语言**：首版只覆盖 Java（Spring MVC + Logback/Log4j2）；Node/Go/Python 服务发布时开关置灰并说明原因。
- **旧版 Java**：agent 目前是 Java 17 字节码，Java 8 应用发布时提示、不注入。
- **单点**：Trace Engine 现在是 ECS 上的单 compose 栈，没有高可用；商业化前换成带备份的托管 PostgreSQL，网关做健康检查与重启策略。
- **隐私**：客户日志可能含业务数据，上线前完成 MDC 白名单、租户隔离回归和导出/删除流程。

## 12　现状盘点

| 能力 | 状态 | 位置 |
|---|---|---|
| 部署控制台（草图 + 整合原型） | 可点原型，无后端 | [prototype/index.html](./prototype/index.html) |
| Trace Engine 存储/查询/诊断 | 已实装并部署到阿里云 | `trace-agent` 仓库 `trace-platform`，`https://trace.mrtecn.com` |
| Java Agent + 采集 SDK | 已实装，镜像 `david886/trace-agent:0.1.0` | 同上 |
| 订阅 / 支付方案 | 设计 + 离线模型 22 项通过，未实装服务端 | [README](./README.md)、[contracts](./contracts.md)、[model.mjs](./model.mjs) |
| 发布时 `ATTACH_TRACE` / `VERIFY_TRACE` | 未做；本机已用脚本验证只加 `-javaagent` 可行 | 第 4 节 |
| 查询 / 诊断鉴权 | **未做，上线前必须补** | 第 7 节 |
| 多租户采集密钥 | 部分：静态 `TRACE_TENANT_KEYS`，未做动态下发 | 第 7 节 |
| Kafka / Dubbo / Redis 自动传播 | 未内置进 agent（全期试点里由应用代码传递） | 第 10 节 M5 |
