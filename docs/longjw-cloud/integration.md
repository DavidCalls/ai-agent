# Longjw Cloud · 网站部署 + AI 日志分析 整合方案（设计稿 v2）

在 [订阅与发布方案](./README.md) 的基础上，把已经跑通的链路诊断（Trace Engine）接进部署平台，做成同一个产品：**用户发布一次站点，平台自动把日志采集挂上去；上线后哪里出问题，按 Trace ID 找回这次请求的日志证据并用自然语言问清楚原因。** 部署是入口，诊断是续费理由。

所有 `ljw` 命令、地址、套餐数字仍为拟议值；已实装的部分在文末「现状盘点」里逐项标出。可点的控制台原型见 [prototype/index.html](./prototype/index.html)（[说明](./prototype/README.md)）。

## 1　产品主张与边界

| 层 | 用户得到 | 谁来做 | 收费点 |
|---|---|---|---|
| 免费 Skill + 客户端 | 本地诊断、预检、解释报错 | Codex / 本机 | 免费 |
| Pro · 发布 | 把已构建的静态站/服务发布到自己的 1Panel，带计划、确认、租约、恢复 | 服务端生成计划，本机执行 | 订阅 |
| Pro · 链路日志 | 发布时自动挂采集探针，按服务、版本、Trace ID 查日志证据 | 平台下发配置，业务进程采集 | 订阅内含 |
| Pro · AI 诊断 | 问「这次预约为什么失败」，返回根因假设 + 引用的日志证据；缺采集的节点标断点 | Trace Engine | 订阅内含额度 |
| Team | 成员、站点、并发、更长留存、团队审计 | 云端 | 二期 |

三条边界不越：

- **采集不碰业务代码**。探针是挂在业务容器上的 Java Agent，业务镜像不改、日志配置不改（依据见 [trace-agent README](https://gitee.com/DavidCalls/trace-agent)）。绑定只通过环境变量和一个只读挂载。
- **数据留在客户侧或留在客户工作区**。构建产物、原始配置、证书私钥、云访问密钥不经平台；云端只存日志记录与诊断所需的字段（见第 8 节）。
- **诊断只引用真实证据**。模型输出里的每条结论必须带日志 ID，没有证据就不下结论（Trace Engine 已经这样做）。

## 2　总体架构

```mermaid
flowchart LR
  subgraph Browser["客户浏览器"]
    U[控制台 / 官网 / 收银]
  end
  subgraph Local["客户机器（发布执行）"]
    CLI[ljw CLI + 本地确认界面]
    AD[panel 适配器]
  end
  subgraph App["业务容器（镜像不改）"]
    JVM[JVM + -javaagent:trace-agent.jar]
    LOG[Logback / Log4j2]
  end
  subgraph Cloud["Longjw Cloud"]
    API[订阅 / 权益 / 计划 / 站点 / 任务 API]
    PW[支付网关 · 复用开张]
    TRACE[Trace Engine<br/>ingest-gateway · query · ai]
    DB[(PostgreSQL<br/>订阅库 / trace_engine库)]
    META[对象存储<br/>发布元数据、报告摘要]
  end
  U --> API
  API --> PW
  API --> DB
  CLI --> API
  CLI --> AD
  AD -->|只读 / 发布动作| PANEL[客户 1Panel]
  JVM --> LOG
  JVM -->|HTTP 批量上报 /v1/ingest/batch| TRACE
  TRACE --> DB
  API -->|查询 / 诊断代理（工作区身份）| TRACE
  U --> API
```

部署与链路共用一套身份：**工作区 → 项目 → 服务 → 发布版本**。发布产生 `release_id`，采集打上同一个 `release_id`，查询和诊断都按它过滤，于是「哪一次发布之后开始报错」成为可回答的问题。

## 3　统一领域模型

| 实体 | 归属 | 关键字段 | 与链路的关系 |
|---|---|---|---|
| Workspace | 账户 | id、名字、Owner | 租户边界；Trace Engine 的 `tenant_id` 就是工作区 id（如 `tenant_mrtecn`） |
| Project | 工作区 | id、名字 | 采集标签 `project_id` |
| Site | 工作区 | 规范域名、面板 profile、状态 | 与现有 `sites` 表一致；静态站可直接发布 |
| Service | 项目 | 名字、语言/运行时、采集状态 | 日志标签 `service`；对应一个业务容器或进程 |
| Environment | 项目 | `prod` / `staging` / `dev` | 采集标签 `env` |
| Release | 服务 | `release_id`、制品摘要、面板版本、验收状态 | 采集标签 `release_id`，诊断时按它圈定版本范围 |
| Job（发布任务） | 站点/服务 | 计划、租约、epoch、结果 | 新增动作 `ATTACH_TRACE` / `VERIFY_TRACE` 的结果写回任务事件 |
| Collector | 工作区 | `collector_id`、`access_key`（哈希存）、状态 | 提交采集的凭据，见 4.3 |
| Trace | 工作区 | `trace_id`、服务、版本、时间 | Trace Engine 的自然键 |
| Evidence | 工作区 | `log_id`、记录原文、时间 | 诊断回答里必须引用的对象 |

约定：`tenant_id` 用工作区 id 的稳定随机串（不直接用中文名）；`collector_id` 用 `<service>-<env>-<hash>` 保证同一服务多副本时按副本区分，便于定位实例级问题。

## 4　发布即接入：一次发布发生什么

```mermaid
sequenceDiagram
    participant U as 用户
    participant C as ljw CLI
    participant A as 平台 API
    participant P as 客户 1Panel
    participant B as 业务容器
    participant T as Trace Engine
    C->>P: 只读预检（目标、版本、已有发布）
    C->>A: 提交预检快照（项目、服务、环境、旧版本）
    A-->>C: 计划：CHECK_TARGET → STAGE → ACTIVATE → VERIFY_PUBLIC → ATTACH_TRACE → VERIFY_TRACE
    C-->>U: 展示变更、影响文件数、采集配置变化、恢复点
    U->>C: 本地确认
    C->>A: 申请开工（绑定计划摘要）
    A-->>C: 租约 + 本次 release_id + collector 配置
    C->>P: 执行发布动作，按租约复核
    C->>B: 注入采集环境变量 + 只读挂载探针
    B->>T: 进程启动后上报首批日志
    C->>A: VERIFY_TRACE：带固定标记发一笔探测请求，查 Trace
    A->>T: 按 trace_id 查证据（等待 ≤ 5 秒）
    T-->>A: 命中 → 采集已接通 / 未命中 → 未接通 + 原因
    C->>A: 幂等上报结果，释放锁
```

### 4.1 发布时注入什么

业务容器**只多三样东西**，都是平台在计划里写死、CLI 执行时落地的：

| 项 | 值 | 说明 |
|---|---|---|
| 只读挂载 | `/opt/trace/trace-agent.jar` | 从 `trace-agent` 镜像导出（`docker run --rm image export-agent`），不重新构建业务镜像 |
| 环境变量 | `JAVA_TOOL_OPTIONS=-javaagent:/opt/trace/trace-agent.jar` | JVM 自己读，启动命令不改 |
| 环境变量 | `TRACE_INGEST_URL`、`TRACE_ACCESS_KEY_FILE`、`TRACE_COLLECTOR_ID`、`TRACE_SERVICE_NAME`、`TRACE_PROJECT_ID`、`TRACE_ENVIRONMENT`、`TRACE_RELEASE_ID` | 见 4.3；密钥走文件挂载，不进 `docker inspect` 的环境变量 |

不注入：数据库地址、业务配置、任何客户云凭据。业务自己的 `.env` 由客户维护。

### 4.2 计划里的两个新动作

沿用 [契约](./contracts.md) 的固定动作枚举，不引入脚本：

| 动作 | 前置条件 | 做什么 | 失败处理 |
|---|---|---|---|
| `ATTACH_TRACE` | 目标服务是 Java、镜像未改动、`TRACE_INGEST_URL` 可达 | 导出探针、生成 `trace.env` 文件、把 agent 挂载与变量写进编排 | 不可达时回滚本次挂载，发布本身可继续（采集降级为未接通） |
| `VERIFY_TRACE` | 上一步成功 | 以服务健康检查路径发一笔探测请求（带随机 `traceparent`），在 Trace Engine 查这个 trace id 的日志 | 5 秒内未查到 → 状态 `UNVERIFIED`，任务报告写原因（密钥拒绝 / 网络 / 未产生日志） |

`VERIFY_TRACE` 是「采集已接通」的唯一依据：控制台和发布报告只认这个查询结果，不认进程里是否加载了 agent。

### 4.3 采集凭据（Collector）

- 每个「服务 × 环境」一个 access key：`tk_live_<随机>`，只在创建时明文返回一次，服务端存哈希。
- Trace Engine 的租户映射由平台 **下发配置**，不再靠静态环境变量：网关启动时读一次 `TRACE_TENANT_KEYS`，后续用 `POST /internal/tenants/reload`（内网 + 服务身份）热加载映射表。当前线上是静态 `TRACE_TENANT_KEYS=<key>:tenant_mrtecn`（单租户），多租户前要换成映射表。
- 客户端把它写成 `TRACE_ACCESS_KEY_FILE` 指向的文件（权限 0600，挂成容器内 `/run/secrets/trace_access_key`），本地保留、不上传。

### 4.4 未接通时的排查顺序

`VERIFY_TRACE` 失败时把原因归到四类，直接展示给用户，不让他们自己猜：

1. 密钥被拒绝（401）→ 采集凭据和租户映射不一致
2. 网络不通（`TRACE_INGEST_URL` 不可达 / TLS 失败）→ 容器出网或防火墙
3. 没有上报（连上但零批次）→ agent 没生效（JAVA_TOOL_OPTIONS 被覆盖、日志框架不识别）
4. 有上报但查不到 → 探测请求没打进去、或服务不是 Spring MVC（当前探针入口只拦 `DispatcherServlet`）

## 5　采集与诊断链路（已实装）

```
业务 HTTP 请求
  └─ trace-agent（-javaagent）
       ├─ 拦截 DispatcherServlet：生成或沿用 traceparent 的 trace_id/span_id → MDC
       ├─ 自动挂 Logback/Log4j2 Appender（跟踪 Spring Boot 的 reset）
       ├─ 有界队列（满则丢最旧并计数）+ 每 200 条 / 1 秒一批
       └─ POST /v1/ingest/batch（snake_case JSON，batch_id 幂等）
            └─ trace-ingest-gateway → PostgreSQL trace_engine.trace_log
                 └─ trace-query：/v1/query/logs/search、/v1/query/logs/{id}/context
                      └─ trace-ai：按证据回答「为什么失败」，输出 trace_id + 证据 ID
```

- **存储**：单库 `trace_engine`，表 `trace_log` 以 `(tenant_id, collector_id, batch_id, record_index)` 唯一约束保证重发不写重；按 `(tenant_id, trace_id, event_ts, log_id)` 建组合索引；整条记录以 jsonb 存 `payload`。
- **部署态**：阿里云 ECS `123.56.98.150`，1Panel compose 项目 `trace-engine`（postgres + ingest-gateway + trace-query），对外 `https://trace.mrtecn.com`（1Panel 网站 id 15，`/` → 18090，`/v1/query/` → 18092）。
- **已验证**：真实业务镜像 `mrtecn-server:dev2-amd64` 原样运行，只加 `-javaagent`，一笔请求在云端按 trace id 查回 2 条证据（访问日志 + 保存失败堆栈）；同一链路的本机全链试点覆盖了 HTTP → Dubbo → Kafka → Redis 的上下文传播与取证。
- **未做**：Java Agent 目前只拦截 HTTP 入口，Kafka / Dubbo / Redis 的自动传播尚未内置到 `trace-agent`（全链试点里是应用代码显式传的）；OTLP 接入未做；gzip 上报网关不解压；旧版 Java 8 应用不支持。

## 6　平台需要补的控制面接口

查询和诊断必须走平台身份，**不能让人直接凭 tenant_id 打 Trace Engine**（当前 `/v1/query/*` 无鉴权，这是上线前必须补的）。新增接口都从已验证的会话/设备推出工作区：

| 方法和路径 | 调用方 | 输入 → 返回 |
|---|---|---|
| `POST /v1/workspaces/{w}/trace/collectors` | Owner / Operator | 服务、环境 → collectorId、`accessKey`（仅此一次明文） |
| `DELETE /v1/workspaces/{w}/trace/collectors/{c}` | Owner | 吊销；对应 key 立刻 401，不影响客户站点 |
| `GET /v1/workspaces/{w}/releases/{r}/trace-status` | 成员 | `CONNECTED` / `UNVERIFIED` / `DISABLED` + 最近一次自检原因 |
| `POST /v1/workspaces/{w}/trace/search` | 成员 | 查询体同 `LogSearchRequest`，但**忽略 body 里的 tenant_id**，由会话推出 |
| `GET /v1/workspaces/{w}/trace/logs/{logId}/context` | 成员 | 证据原文（租户取自会话） |
| `POST /v1/workspaces/{w}/diagnoses` | 已激活设备 / 成员 | `traceId`（或「service+时间窗」→ 平台先选 trace）→ 诊断报告；扣诊断额度 |
| `POST /v1/workspaces/{w}/releases/{r}/verify-trace` | 已激活设备 | 触发一次探测 + 查询，返回是否接通；写任务事件 |

所有查询/诊断响应都带 `workspace_id` 校验；跨工作区一律 404（不暴露存在性）。

## 7　控制台页面（首版）

```
项目
 ├─ 概览        服务列表（每个服务的采集状态灯）、最近发布、最近错误数
 ├─ 发布        计划预览 → 确认 → 进度 → 报告（含「采集已接通」）
 ├─ 链路与诊断
 │   ├─ Trace 列表   按服务 / 级别 / 时间 / 关键词过滤；点开看时间线 + 证据
 │   ├─ Trace 详情   日志证据、父子上文、缺失节点（断点）
 │   └─ 问一句       自然语言诊断，回答必须带证据 ID；无证据时标「数据不足」
 └─ 设置        采集凭据、留存期、导出/删除
```

发布页的「启用链路日志」是一个开关（默认开，Java 服务可见）：打开时计划里带 `ATTACH_TRACE`，失败会把发布报告标黄而不是标红；用户明确关闭后不再注入任何东西。

## 8　权限、租户与脱敏

| 项 | 规则 |
|---|---|
| 租户边界 | `tenant_id = workspace_id`；采集密钥、查询、诊断、证据直查全部按工作区限定 |
| 凭据分离 | 发布 Agent 用仓库只读凭据拉镜像；采集容器/进程用项目专属 key；两者不共用，吊销互不影响 |
| 日志字段 | 只保存结构化日志本身（时间、级别、logger、消息、线程、MDC 白名单、少量 tag）；不采集请求参数、缓存值、消息载荷、SQL 绑定值 |
| MDC 白名单 | 只放 `traceId`、`spanId`，其余键丢弃（当前实现是整张 MDC 带走，**发布前要加白名单**） |
| 域名 | 视为客户数据，控制台提供导出与删除 |
| 留存 | 首版默认 30 天，按入库时间分批清理；删除工作区时一并清理 trace 记录 |
| 取消订阅 | 停止创建新任务、停止新诊断；已入库数据保留到留存期满，不删客户站点、不删已发布版本 |
| 传输 | 采集走 HTTPS；容器内校验证书；私有 CA 由用户显式配置 |

## 9　套餐、计量与成本

在现有 [plans.json](./plans.json) 基础上增加可观测权益（建议值，尚待试价）：

| SKU | 价格 | 现有权益 | 新增可观测权益 |
|---|---|---|---|
| free | 0 | doctor / inspect | 无云端链路 |
| pro_30 | 49 元 / 30 天 | 1 人、2 设备、10 站点、1 并发 | 3 个活跃服务、7 天留存、每月 200 次诊断（区分成功计数） |
| team_30 | 199 元 / 30 天 | 5 人、每人 2 设备、50 站点、3 并发 | 20 个活跃服务、30 天留存、每月 2000 次诊断、审计 |

计量口径：

- **活跃服务**：某服务在计费周期内有日志入库（按 `service` 去重），归档后释放名额；与活跃站点同口径管理。
- **留存**：按入库时间清理，超出套餐留存期的数据只读不再查。
- **诊断次数**：一次成功返回证据报告的问答计 1 次；模型不可用退回规则分析不计费；失败重试不重复扣。
- **LLM 成本单列**：首版规则分析兜底不依赖外部模型；启用模型时在套餐内额度外单独核算，避免 49 元档被模型调用拖穿。

网关侧执行点：`ingest` 在入库前按工作区校验套餐是否有效、活跃服务数是否超限、留存期；超限返回 402/429（对应 [契约](./contracts.md) 的错误码：`PLAN_REQUIRED`、`RATE_LIMIT`）。

## 10　里程碑

| 里程碑 | 交付 | 通过条件 |
|---|---|---|
| M1 · 安装 + 采集 | 探针镜像、`ATTACH_TRACE`、`VERIFY_TRACE`、发布报告里的采集状态 | 新机器上不改业务镜像，发布完成时 Trace Engine 已能查到该 release 的日志 |
| M2 · 授权 + 租户 | 工作区 → collector key 下发；查询/诊断走平台身份；关闭匿名 tenant_id | 无会话直接打 `/v1/query` 被拒；跨工作区查不到任何 trace；吊销即时失效 |
| M3 · 执行 + 链路页 | 控制台 Trace 列表 / 详情 / 证据面板；从发布记录跳到该版本的 Trace | 一笔发布对应的 trace 能在两次点击内打开并看到证据 |
| M4 · 支付 + 权益 | 可观测权益进 `plans.json`、诊断额度扣减、到期停新诊断 | 免费工作区请求采集被拒；Pro 到期后新诊断被拒绝、历史仍可查至留存期满 |
| M5 · 分发 | 探针镜像随版本通道发布，客户端与探针版本兼容校验 | 旧探针向新网关上报仍按既有协议收下，不破坏向后兼容 |
| M6 · 传播补全 | Kafka / Dubbo / Redis 自动传播进 `trace-agent`；OTLP 接入；多副本 collectorId 策略 | 一笔真实请求过 HTTP → Dubbo → Kafka → Redis 在同一个 trace 下可查 |

## 11　风险与不做的事

- **不做「全量日志仓库」**：定位是「按 Trace 找证据 + 问诊」，不是替代客户的 ELK/Loki；首版不做长期全量归档和实时大屏。
- **模型幻觉**：诊断层只允许引用已查到的 `log_id`，证据不足时输出「证据不足」并指出缺采集的节点；模型提示词不拼进客户消息原文以外的内容。
- **跨语言**：首版只覆盖 Java（Spring MVC + Logback/Log4j2），Node/Go/Python 服务发布时开关置灰并说明原因。
- **旧版 Java**：agent 目前是 Java 17 字节码，Java 8 应用发布时给出提示、不注入。
- **单点**：Trace Engine 目前是 ECS 上的单 compose 栈，没有高可用；商业化前至少要把 PostgreSQL 换成带备份的托管实例，网关做健康检查与重启策略。
- **隐私**：客户日志可能含业务数据，上线前完成 MDC 白名单、租户隔离回归和删除/导出流程。

## 12　现状盘点

| 能力 | 状态 | 位置 |
|---|---|---|
| 部署订阅方案（订单、权益、计划、租约、任务状态） | 设计 + 离线模型 22 项通过；未实装服务端 | [README](./README.md)、[contracts](./contracts.md)、[model.mjs](./model.mjs) |
| Trace Engine 存储/查询 | 已实装（PostgreSQL）、已部署云端 | `trace-agent` 仓库 `trace-platform`；`trace.mrtecn.com` |
| Java Agent + 采集 SDK | 已实装，镜像 `david886/trace-agent:0.1.0` | 同上 |
| 发布平台挂载采集（`ATTACH_TRACE` / `VERIFY_TRACE`） | 未做；本机已用脚本验证「只加 -javaagent」可行 | 本文件第 4 节 |
| 查询/诊断鉴权 | **未做，上线前必须补**（当前 `/v1/query/*` 无鉴权） | 第 6 节 |
| 多租户采集密钥 | 部分：支持静态 `TRACE_TENANT_KEYS`，未做动态下发 | 第 4.3 节 |
| Kafka / Dubbo / Redis 自动传播 | 未内置进 agent（全链试点里由应用代码传递） | 第 10 节 M6 |
| 可观测权益计费 | 未做 | 第 9 节 |
