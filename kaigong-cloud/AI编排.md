# 开工云 AI 编排内测

`deploy_app` 是发布入口。自然语言请求交给服务端 MiniMax。服务端读 `api/skills/` 中的阿里云、腾讯云及内部建站流程，模型只能选择当前允许的动作名。程序把动作名换成固定模板，MCP 校验目标及任务序号，用本机云凭据执行并回传。模型请求不含云密钥、项目文件或确认动作的命令正文。1Panel 只在服务端一侧，用户和客户端都看不到它。

```mermaid
sequenceDiagram
    participant M as 本机 MCP
    participant S as 商业 API
    participant A as MiniMax
    participant P as 1Panel
    participant E as 用户云机器
    participant D as 权威 DNS
    M->>S: 自然语言与已登记项目
    S->>A: 私有 Skill + 可选动作
    A-->>S: 选择探测
    S-->>M: 发出探测动作
    M->>E: 云助手探测
    E-->>M: 结构化事实
    M->>S: 回传结果
    S->>P: 读取节点清单
    P-->>S: 节点清单
    S->>A: 私有 Skill + 事实 + 节点清单
    A-->>S: 选择 publish_panel 或 stop
    S->>P: 用域名和运行时建站
    S->>D: 写临时 A 记录
    S-->>M: 发出上传动作（目录由服务端给定）
    M->>E: 写入站点目录
    M->>S: 回传结果
    S->>P: 建证书并取回 DNS 挑战
    S->>D: 写 TXT 挑战
    S->>P: 触发签发并等就绪
    S->>P: 打开 HTTPS
    S-->>M: 发出公网校验动作
    M->>E: 按域名逐文件比对字节
    M->>S: 回传结果
    S->>P: 删除站点和证书
    S->>D: 删除 TXT 和 A 记录
```

## 模型配置

| 环境变量 | 值 |
|---|---|
| `KG_MODEL_BASE_URL` | 此账号使用 `https://api.minimaxi.com/v1` |
| `KG_MODEL_ID` | `MiniMax-M3.1-Flash` |
| `KG_MODEL_API_KEY` | 通过 API 服务进程环境或密钥管理注入。开发回环环境也可用已有 `OPENCODE_MINIMAX_API_KEY` |
| `KG_AGENT_PREVIEW_ACCOUNT` | 有 Pro 或管理员授权的测试账户 |
| `KG_AGENT_PREVIEW_TARGET` | 允许验收的唯一实例，格式为 `aliyun/地域/实例 ID` |

## 面板与 DNS 配置

| 环境变量 | 说明 |
|---|---|
| `KG_PANEL_URL` | 节点上的 1Panel 地址，只允许 `https://ops-aliyun.mrtecn.com` |
| `KG_PANEL_KEY` | 面板 API 密钥，只在服务端使用 |
| `KG_DNS_ALI_KEY` / `KG_DNS_ALI_SECRET` | 写挑战记录用的阿里云 DNS 凭据，不下发到主机 |
| `KG_DNS_ALI_ZONE` | 域名所在解析区，验收用 `mrtecn.com` |
| `KG_AGENT_PUBLIC_DOMAIN` | 验收用的临时子域名，设置后跑完即清理 |
| `KG_AGENT_PUBLIC_IP` | 临时子域名指向的节点公网地址 |

本地测试的真实模型和云助手只读取已绑定目标的能力并部署示例静态站。支付使用本地夹具。管理端与本机节点的状态分别探测，节点清单读不到时保留未知。腾讯云执行适配器保留待真机联调。

运行验收时，先在本机注入阿里云凭据，再执行以下命令。

```sh
bash tests/acceptance.sh
```

脚本会读取 `~/.config/aliyun/env.sh` 与 `~/.config/onepanel-aliyun/env.sh`，也可以用同名环境变量覆盖域名、实例和面板地址。

## 本次结果

任务 `c0e48d64303010dcb23cae4af43e2d77` 返回 `PUBLIC_VERIFIED`。一句话描述发布目标后，MiniMax 读到本机节点清单并选择 `publish_panel`。1Panel 用域名和运行时建出静态站，客户端把构建文件写进站点目录，服务端写临时 A 记录和 TXT 挑战，面板签出 Let's Encrypt 证书并打开 443。客户端按域名逐文件比对首页和 CSS 的原始字节，随后服务端删除站点、证书、TXT 和 A 记录。

验收过程不占用 80 入口，也不改现有容器。站点 HTTP 走运行时自己的内部端口，公网只开 HTTPS。验收用的临时子域名是 `kg-panel-261217.mrtecn.com`，公网 443 规则在验收后按规则 ID 撤销。

参考 [1Panel 网站接口](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/app/api/v2/website.go)、[证书申请流程](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/app/service/website_ssl.go) 与 [手动 DNS 客户端](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/utils/ssl/manual_client.go)。
