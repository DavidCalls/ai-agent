# 开工云 AI 编排内测

`deploy_app` 是发布入口。自然语言请求交给服务端 MiniMax。服务端读 `api/skills/` 中的阿里云、腾讯云及内部建站流程，模型只能选择当前允许的动作名。程序把动作名换成固定脚本，客户端用云厂商通道在目标机器内部执行并回传结构化结果。模型请求不含云密钥、项目文件、面板端口或面板密钥。

服务端不持有任何面板凭据。面板只存在于用户自己的机器上，端口、密钥和安全入口在机器内部读取，调用在机器内部发起，面板不监听公网地址，用户全程无感。

```mermaid
sequenceDiagram
    participant M as 本机 MCP
    participant S as 商业 API
    participant A as MiniMax
    participant E as 用户云机器
    participant P as 1Panel（机器内）
    participant D as 权威 DNS
    M->>S: 自然语言与已登记项目
    S-->>M: 探测脚本
    M->>E: 云助手执行探测
    E->>P: 机器内读取节点清单与运行时
    E-->>M: 事实
    M->>S: 回传事实
    S->>A: 私有 Skill + 事实 + 节点清单
    A-->>S: 选择 publish_panel 或 stop
    S-->>M: 准备脚本（写托管密钥、装运行时）
    M->>E: 云助手执行
    E->>P: 机器内建站
    E-->>M: 站点 id 与目录
    M->>S: 回传
    S-->>M: 上传脚本（目录由服务端给定）
    M->>E: 写入站点目录
    M->>S: 回传
    S-->>M: 证书脚本
    M->>E: 机器内申请证书并取回挑战
    E-->>M: 挑战记录
    M->>S: 回传
    S->>D: 写 TXT 挑战（凭据不下发）
    S-->>M: 签发脚本
    M->>E: 机器内等待签发并打开 HTTPS
    M->>S: 回传
    S-->>M: 公网校验动作
    M->>E: 按域名逐文件比对字节
    M->>S: 回传
    S-->>M: 清理脚本
    M->>E: 机器内删除站点与证书
    S->>D: 删除 TXT 与 A 记录
```

## 模型配置

| 环境变量 | 值 |
|---|---|
| `KG_MODEL_BASE_URL` | 此账号使用 `https://api.minimaxi.com/v1` |
| `KG_MODEL_ID` | `MiniMax-M3.1-Flash` |
| `KG_MODEL_API_KEY` | 通过 API 服务进程环境或密钥管理注入。开发回环环境也可用已有 `OPENCODE_MINIMAX_API_KEY` |
| `KG_AGENT_PREVIEW_ACCOUNT` | 有 Pro 或管理员授权的测试账户 |
| `KG_AGENT_PREVIEW_TARGET` | 允许验收的唯一实例，格式为 `aliyun/地域/实例 ID` |

## DNS 配置

| 环境变量 | 说明 |
|---|---|
| `KG_DNS_ALI_KEY` / `KG_DNS_ALI_SECRET` | 写挑战记录用的阿里云 DNS 凭据，不下发到主机 |
| `KG_DNS_ALI_ZONE` | 域名所在解析区，验收用 `mrtecn.com` |
| `KG_AGENT_PUBLIC_DOMAIN` | 验收用的临时子域名，设置后跑完即清理 |
| `KG_AGENT_PUBLIC_IP` | 临时子域名指向的节点公网地址 |

本地测试的真实模型和云助手只读取已绑定目标的能力并部署示例静态站。支付使用本地夹具。管理端与本机节点的状态分别探测，节点清单读不到时保留未知。腾讯云执行适配器保留待真机联调。

运行验收时，先在本机注入阿里云凭据，再执行以下命令。

```sh
bash tests/acceptance.sh
```

脚本会读取 `~/.config/aliyun/env.sh`，域名、实例和解析区可以用同名环境变量覆盖。

## 机器内准备

客户端在目标机器上以 root 执行准备脚本，顺序固定：

1. 没有面板时，从官方安装包安装 1Panel，校验安装包摘要，不改防火墙，不开放任何端口。
2. 在面板自己的库里写一把托管密钥，启用 API 接口，把来源白名单设成 `127.0.0.1`。
3. 端口、安全入口和密钥落到机器本地的 `/root/.kaigong/panel.env`（0600）。后续每一步都在机器内读取并本地签名调用 `127.0.0.1`。
4. 没有站点运行时时，按摘要锁定官方 OpenResty 镜像装成 1Panel 应用，HTTP 用内部端口，HTTPS 用 443。

## 本次结果

真机验收返回 `PUBLIC_VERIFIED`。MiniMax 读到本机节点清单后选择 `publish_panel`；客户端在服务器内部准备面板、建站、上传文件、申请证书并打开 443；服务端写临时 A 记录和 TXT 挑战；客户端按域名逐文件比对首页和 CSS 的原始字节；结束后机器内删站点和证书，服务端删 TXT 和 A 记录。

验收不占用 80 入口，不改现有容器。公网 443 只在验收期间临时放行，结束后按规则 ID 撤销。临时子域名是 `kg-panel-261217.mrtecn.com`。

参考 [1Panel 网站接口](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/app/api/v2/website.go)、[证书申请流程](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/app/service/website_ssl.go) 与 [手动 DNS 客户端](https://github.com/1Panel-dev/1Panel/blob/dev-v2/agent/utils/ssl/manual_client.go)。
