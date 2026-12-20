# Longjw Cloud v1 · 开发与验收契约

本文件针对拟建接口。现有 `kaizhang-backend` 和 `kaizhang-landing` 只是复用来源。字段名、期限和错误码是设计选择，未实装。主方案见 [README](./README.md)。

## 1　接口

路径统一加 `/v1`，授权协议端点由身份服务提供。授权码仅用于换取会话，不代表购买。用户级资源从会话取身份，工作区成员校验通过后才接受 workspace 路径参数。支付渠道回调走独立验签，不依赖用户 Cookie。

| 方法和路径 | 调用方 | 输入 → 返回或动作 |
|---|---|---|
| GET /catalog | 官网 | 可售套餐、币种、有效期、版本，不返回内部未售 SKU |
| POST /workspaces/{w}/orders | Owner | sku + Idempotency-Key → orderId、固定金额、checkoutAction、expiresAt |
| GET /workspaces/{w}/orders/{id} | Owner | paymentState、fulfillmentState、period、serverTime。只读本库 |
| POST /billing/notify/{provider} | 渠道 | 使用现有网关验签与解析，可靠接收后按渠道应答 |
| POST /internal/orders/{id}/reconcile | worker | 取得渠道事实，送入唯一结算路径。内网服务身份和审计 |
| POST /internal/orders/{id}/refunds | 退款操作员 | 请求号、原因、整单退款；要求二次确认，禁止浏览器持有后台令牌 |
| GET /workspaces/{w}/entitlements | 成员 | 生效套餐、功能、额度、已用设备数、有效期、下一周期、revision |
| POST /workspaces/{w}/devices | 成员 | 设备昵称、持有证明 → 激活 deviceId；在成员行锁内校验设备上限 |
| DELETE /workspaces/{w}/devices/{d} | 本人或 Owner | 撤销设备与相关会话，不删除客户站点 |
| POST /workspaces/{w}/sites | Operator 或 Owner | 授权域名、非敏感 profile 标识 → siteId；并发注册受站点额度约束 |
| POST /workspaces/{w}/jobs/plan | 已激活设备 | 目标、动作、环境快照、制品摘要 → jobId、planDigest、steps、expiresAt |
| POST /workspaces/{w}/jobs/{j}/start | 原设备 | 权益复核、计划摘要、一次性挑战、幂等键 → leaseId、epoch、expiresAt |
| POST /workspaces/{w}/jobs/{j}/renew | 原设备 | leaseId、epoch、最近检查点 → 新租约截止时间，不得跨有效区间 |
| POST /workspaces/{w}/jobs/{j}/events | 原设备 | seq、epoch、结果、脱敏统计 → 去重后写入。过期补报不授予新执行权 |
| GET /workspaces/{w}/jobs/{j} | 有站点权限的成员 | 状态、允许的恢复方式、验收报告 |
| GET /releases/policy | 安装器 | 平台、架构、当前版本 → 通道、最低版本、兼容协议。目标文件另经签名元数据验证 |

创建订单请求只接受业务 SKU，登录和工作区由独立上下文传入。幂等键按工作区、动作、请求人隔离，同键同体返回原结果，同键异体报 409。示例仅表示收银动作的结构，示例地址不可支付。

```json
{
  "orderId": "LJW_demo_01",
  "amountFen": 4900,
  "currency": "CNY",
  "paymentState": "PENDING",
  "fulfillmentState": "WAITING",
  "checkoutAction": {"type": "QR", "content": "https://example.invalid/pay/demo"}
}
```

跳转型收银返回 REDIRECT 与受信任地址或同源跳转页。禁止渲染来自不受信任来源的任意 HTML。浏览器付款后应持续查询到 GRANTED，超时显示订单号和查询入口。CLI 无需持有订单付款凭据。

**计划示例**。服务端保存权威版本与摘要，适配器实际执行前核对本地制品与目标。动作不含密钥、绝对路径、脚本或任意命令。

```json
{
  "jobId": "job_demo",
  "siteId": "site_demo",
  "feature": "site.publish",
  "schema": 1,
  "ruleVersion": "pilot-1",
  "steps": ["CHECK_TARGET", "STAGE_STATIC", "ACTIVATE_RELEASE", "VERIFY_PUBLIC"],
  "preconditions": ["TARGET_UNCHANGED", "RESTORE_POINT_READY"],
  "approvalRequired": true,
  "planDigest": "example-only",
  "expiresInSeconds": 600
}
```

## 2　数据和不变量

| 表 | 关键列与约束 |
|---|---|
| users、workspaces、memberships | 用户、工作区、角色、状态。工作区与成员对唯一 |
| devices、sessions | 工作区、用户、设备公钥指纹、状态、令牌族、过期时间、吊销时间。设备身份与令牌绑定 |
| plan_versions | sku + revision 唯一，冻结金额、币种、周期、权益和销售状态。旧版本只读 |
| orders | id、workspace_id、buyer_id、business、sku、快照、amount_fen、provider、merchant_ref、out_trade_no、状态、幂等键、请求摘要。商户订单号唯一 |
| payment_inbox | 渠道、商户、事件标识、脱敏内容、核验结果、重试计数、下次处理时间。若渠道无稳定事件 ID，使用稳定业务字段摘要辅助去重 |
| payments | provider + merchant_ref + trade_no 唯一，order_id 唯一。重复扣款单独记异常表，禁止重复发会员 |
| refunds | refund_id、order_id、请求号、确认金额、状态、渠道凭据摘要。请求号唯一，首版每单仅一次已成功全额退款 |
| subscriptions | 工作区、产品、续费模式、渠道协议号、停止续费时间。每个工作区产品一条聚合记录，不作为到账证据 |
| entitlement_grants | 来源类型、来源单号、工作区、起止、权益快照、revoked_at。来源唯一，退款标记撤销，不能物理删除流水 |
| sites | 工作区、规范域名、目标引用、状态、执行代次。活跃域名在工作区内唯一 |
| jobs、job_events | 任务关联工作区、成员、设备、目标、摘要、租约、epoch、状态。事件按 job_id + seq 唯一。每站最多一个有效写任务 |
| outbox、audit_log | 结算完成通知、重试时间及处理状态；不可随意改写的审计记录。禁止写入支付密钥、云凭据和原始项目内容 |
| releases | 版本、平台、架构、通道、哈希、兼容范围、状态。已发布版本禁止原地覆盖 |

日期用 UTC，金额用整数分。服务端在网关边界用精确十进制字符串转换。数据库对订单号、渠道交易号、授权来源分别约束唯一性，不能只依赖进程内锁。各表查询都要检查所属工作区；跨工作区引用使用复合外键或等价约束。

## 3　结算事务与任务状态

```text
settle(已验证的渠道事实)
  按商户订单号找本地订阅订单，未知或旧业务订单不得发会员
  开事务，固定顺序锁定工作区、订单
  校验渠道、商户、交易号、金额、成功状态和订单用途
  已全额退款 → 记录迟到消息，绝不复活
  同单同交易已开通 → 幂等结束
  同单不同交易、同交易不同单或关单后出现支付 → 保存异常，人工核对
  新增或核对付款流水，关联业务订单
  若缺授权，按已冻结的商品版本计算周期并插入唯一授权
  标记订单 PAID、交付 GRANTED，提升权益 revision
  写 outbox、完成 inbox，提交
  提交后异步发通知，通知失败不撤销本次开通
```

查单适配器由仅返回 PayState 扩展为 PaymentEvidence，显式区分 merchantOrderId、providerOrderId 和交易号。旧支付宝预创建返回的 out_trade_no 不能当作实付 trade_no。证据不足则等待回调、查交易或执行人工核对。已支付但缺授权的历史订阅订单通过相同事务补发，旧演示订单永远不参加自动补发。

```text
付款      CREATING → PENDING → PAID → REFUND_PENDING → REFUNDED
          PENDING → CLOSED，查单不确定单独保留待核对标记
          REFUND_PENDING → PAID 仅限确认退款失败
交付      WAITING → GRANTED → REVOKED，失败保留可重试记录
任务      PLANNED → RUNNING → VERIFYING → SUCCEEDED
          PLANNED → EXPIRED / CANCELLED
          RUNNING 或 VERIFYING → NEEDS_REVIEW / FAILED / ROLLED_BACK
```

启动时锁工作区和站点，验证成员、设备、功能、版本、计划摘要、未过期、站点状态与并发数，递增站点 epoch 并写租约。重复启动同一已生效请求只返回同一租约，过期不得自动重放。旧 epoch 补报只作历史，不可覆盖当前结果。服务端下发租约不代表有权读取客户凭据。

**错误处理**。401 LOGIN_REQUIRED 重新登录；403 PLAN_REQUIRED、DEVICE_REVOKED、ROLE_DENIED 分别展示购买、重新授权或联系管理员；409 PLAN_STALE 或 TARGET_BUSY 重做预览或等待；409 DEVICE_LIMIT、SITE_LIMIT 引导管理名额；426 CLIENT_TOO_OLD 要求安全更新；429 RATE_LIMIT 按返回时间重试；503 暂停新变更，保留 jobId 供恢复。

## 4　验收清单

| 场景 | 预期 |
|---|---|
| 旧 Demo 下单、篡改前端价格、跨工作区访问 | 无法创建错误金额的订阅，无法读取他人订单 |
| 查单先到、回调先到、同交易不同通知 ID、同时送达 | 一个支付事实、一个权益时段、一个逻辑开通事件 |
| 保存 inbox 后进程退出、事务提交后通知失败、数据库暂时失联 | 重启重放可恢复，数据库不可用时不使用内存发会员 |
| 付款成功后浏览器关闭、切换设备 | 登录同一工作区后可见准确期限，设备名额独立管理 |
| 提前续期、过期后再买、只退第二期、退款后旧通知重放 | 保留未退款时段，不重开已退订阅 |
| 同时激活第三台设备、解绑旧设备、成员离开 | 限额可靠，新请求立即受阻，已开始操作按租约收尾 |
| 修改文件、目标变更、遇到同名残留、证书签发失败 | 原计划不再可执行，保留恢复点，不清理未知文件 |
| 两台设备抢同站、网络中断、过期租约重报 | 无并行写，未知站点先复核，旧结果不覆盖新结果 |
| 包损坏、元数据失效、版本被撤回、升级中断 | 不执行未验证制品，保留可用版本，必要时只开放恢复 |
| 首次安装及卸载 | 只管理一个产品入口，无个人镜像或菜单同步，不覆盖用户内容 |

[离线模型](./model.mjs)只覆盖部分业务不变量。数据库真实并发、密码学、网关沙箱、客户端发现、真实面板回滚和安装签名均需单独集成验收。

