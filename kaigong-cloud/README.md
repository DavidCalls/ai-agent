# 开工云 · kaigong-cloud

本地 MCP 与 CLI 共用账号，商业 API 处理订单、订阅和发布任务。用户在终端确认后，客户端把静态网站发到用户自己的阿里云服务器。当前客户端是 0.3.0，使用步骤见 [CLIENT.md](CLIENT.md)。

[客户端指南](CLIENT.md) · [服务端配置](api/env.sample) · [数据库结构](api/schema.sql) · [端到端测试](tests/e2e.py)

## 先跑完整链路

在 ai-agent/kaigong-cloud 目录运行。开发与演示需要 Python 3.9+（带 scrypt 和 SQLite）、JDK 17、OpenSSL 和 Bash。客户端不需要 Java。构建时需保留同级的 kaizhang-backend 与 kaizhang-landing。无需安装第三方 Python 包。

```sh
# 全自动测试。临时账号、临时 RSA 密钥、回环支付网关、临时面板和静态站
python3 tests/e2e.py

# 交互演示。不要输入真实密码，无需扫码或支付
python3 tests/demo.py
```

交互演示会在临时 HOME 中安装客户端。按终端提示打开本地授权页面，输入配对码，注册临时用户。随后打开输出的 /demo/ 地址并点击模拟付款按钮，在终端输入 demo.test 确认发布，最后打开 /public/ 查看网页。演示结束按回车清理。测试收款端单独存在于 tests/fixtures.py，商业 API 不含模拟付款路由。

## 工程边界

| 部分 | 实现 |
|---|---|
| 客户端 | client/kaigong.py 提供命令与 MCP STDIO，client/core.py 负责会话、项目白名单和摘要，client/panel.py 负责备份、上传、验收与恢复 |
| 安装 | install.sh 只安装开工云自己的目录和入口，并用 --agents 注册 Codex、OpenCode、Cursor。package.sh 以文件白名单生成客户端压缩包和校验和，不打包服务端和个人环境 |
| 商业 API | api/server.py 负责配对、会话和发布任务。api/payments.py 负责订单和会员权益。SQLite 存在独立的本地持久卷 |
| 支付复用 | api/PaymentBridge.java 直接编译引用开张项目的 PaymentGateway、AlipayClient、AlipayGateway 和 XorpayPaymentGateway。构建同时取用开张落地页的二维码库。无需把老支付服务的公网下单接口开放给客户端 |
| 测试 | tests/e2e.py 通过 HTTP、STDIO 和伪终端验证客户端、Java 支付适配器、交易签名、跨进程持久化和站点写入。外部渠道和 1Panel 由回环服务模拟 |

API 使用 Python WSGI 与 SQLite，Java 只运行在支付桥接层。每次请求支付网关时创建一个 Java 子进程。这样可以复用已有签名和验签代码，首版代价是请求启动延迟。单机版本不支持跨节点协调。

## 商业 API 配置

1. 在项目目录执行 `bash api/build.sh`，生成 .build/classes 和 .build/qrcode.js。macOS 脚本选取 JDK 17，其他环境确认 JAVA_HOME 与 java 路径，运行时可通过 KG_JAVA 指定可执行文件。
2. 将 [env.sample](api/env.sample) 的值通过独立的服务环境或密钥管理注入。配置文件不会自动加载。不要把商户密钥提交到仓库、带进客户端、粘贴到对话或写到前端。KG_DB 所在目录应由服务用户独占，数据库备份需包含未写回的 WAL 数据。测试和生产分库、分应用、分域名。
3. KG_PROVIDER 必须明确指定。直连 alipay 使用现有当面付预创建，配置应用、卖家 ID、应用私钥文件与支付宝公钥文件，样例默认沙箱。使用 xorpay 时配置 AID、Secret 和通知地址。两者通知地址完全等于 KG_ORIGIN 加 /v1/pay/notify。切换渠道前先核清未完成订单，不要改变老开张服务的回调地址。不能仅凭二维码就假定已具备线上订阅收款资格，参阅[支付宝产品区别](https://aipay.alipay.com/article/684)。
4. `bash api/run.sh` 启动开发服务，监听 127.0.0.1 的 KG_PORT，默认 8840。GET /healthz 返回 ok。对外联调时使用 api/ 目录下的 WSGI 入口 wsgi:application，配置 HTTPS 反向代理并保留 Origin，禁止记录配对码、密码、Authorization、收银链接和回调请求体。不要直接暴露开发服务器。外部收款前要为注册、登录、查单和通知做速率限制、超时保护和审计。
5. 客户端安装、登录和发布见 [CLIENT.md](CLIENT.md)，线上使用步骤见 [部署与使用.md](部署与使用.md)。商户私钥只留在服务器。阿里云 AccessKey 只在用户自己的终端输入。正式地址必须使用 HTTPS，只有隔离模拟场景使用 127.0.0.1 的 HTTP。

## 接口与授权

| 方法 | 用途 |
|---|---|
| POST /v1/login，GET 和 POST /activate，POST /v1/login/poll | 浏览器注册及登录。配对码有效 10 分钟，配对密钥只保存在本机，领取一次会话后删除 |
| GET /v1/me，POST /v1/logout | 账号、到期时间和撤销当前会话。服务端仅存令牌摘要，单账号保留最近两个会话 |
| GET /v1/catalog，POST /v1/orders | 目录与下单。请求只接受 sku 和幂等 key，金额与有效期由服务器确定，15 分钟内复用待支付订单 |
| GET /pay/{id}，POST /v1/pay/notify | 收银页与回调。验签、商户校验、核对金额和交易号，提交后再确认通知 |
| GET /v1/orders/{id} | 用户自己的订单。直连主动查单与异步通知共用 settle，XorPay 只读本地到账状态 |
| POST /v1/jobs/plan，POST /v1/jobs/{id}/start | 两次检查权益。任务绑定用户、会话、域名、目标和构建摘要。云端下发增量顺序或只验收模式 |
| GET /v1/jobs/{id}，POST /v1/jobs/{id}/finish | 查询和幂等结果上报，服务端保存客户端报告的状态 |

内测档位为 Pro 49 元 / 30 天，手动续订。成功订单在同一事务内写入交易号与授权时间，续期从当前有效期末顺延。数据库对同商户交易号和用户幂等键分别做唯一约束。支付失败、金额不符、伪造回调不能授权。订单的时间戳均为 Unix 秒。若创建订单返回超时或没有 checkout 地址，先按原订单核实状态。切勿盲目反复下单。

单账号限制最近 30 天内最多 10 个启动过部署的域名，最多 1 个执行中的任务。计划 10 分钟有效，执行租约最长 15 分钟，不能跨过会员到期时间。上次任务失联时，应先检查面板再重新发布。租约不是目标服务器上的原生锁。客户自主运行的面板工具仍能操作自己的资源，付费授权保护服务端流程。

## 1Panel 验收和限制

- 支持已有同域名静态站，目录为面板返回的 sitePath/index，sitePath 末段与域名一致。面板支持网站查询、文件列表、下载和上传。签名使用[1Panel 官方文档](https://docs.fit2cloud.com/1panel/dev_manual/api_manual/)中的 HMAC-SHA256，旧面板由用户显式选兼容模式。首版不新建站点、不代办 DNS 和证书、不自动清理既有文件。
- 客户端拒绝符号链接、隐藏文件、未支持扩展名和不安全路径。静态文件最多 500 个，单个最多 16 MiB，总计最多 50 MiB，目录列表过大则停止。验收逐个比对 HTTPS 内容，CDN 重写、自动压缩改写、跳转或旧缓存可能导致验证失败。
- 发布前备份同名文件，云端按变更类型排序，先资源后首页。失败后尝试恢复被覆盖的文件，保留新增文件。若目标已被第三方修改，保留恢复日志并要求人工核对。RESTORED 表示尝试发布后恢复，只有 SUCCEEDED 才是验收通过。
- 已覆盖签名失败、金额错误、重复通知、查单先到、订阅续期和过期、重新登录、跨账号读取、非交互执行拒绝、计划后构建变化、无变化复验、失败回滚与手动恢复。
- 仍需真实商户和授权测试面板联调。公开销售前补齐支付对账、退款联动、找回账号、密钥轮换、备份与存储加密、签名升级和运维监控。本版没有自动续费，也未接管任何已有用户或生产资源。
