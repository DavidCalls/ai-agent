# 开工云客户端 0.1.0

需要 macOS 或 Linux、Bash 和 Python 3.9 以上。发行方须另外提供商业 API 的 HTTPS 地址。安装前确认安装包来源可信。这是内测包，尚无自动更新签名。

## 安装与登录

解压后在包目录执行。未安装 Codex CLI 时去掉 `--codex`，安装器会输出手动注册命令。

```sh
bash install.sh --codex
export PATH="$HOME/.local/bin:$PATH"
kaigong init https://api.example.com
kaigong doctor
kaigong login
```

把示例地址换成实际服务地址。浏览器打开命令输出的授权页，只输入自己刚申请的配对码。用户名使用 3–40 个英文、数字、点、横线或下划线，密码至少 12 个字符。登录或注册后运行 `kaigong status` 领取会话。配对码十分钟内有效，一次性使用。重新登录会生成新会话，每个账号只保留最近两个会话。退出用 `kaigong logout`。

## 登记和付费

以下示例仅用于已获授权的目标。只登记可以完整公开的构建目录，不要指向项目源码仓库。即使扩展名符合要求，也需自行检查是否含不应公开的内容。

```sh
kaigong register shop ./dist --domain shop.example.com --panel https://panel.example.com
kaigong inspect shop
kaigong plans
kaigong buy
```

浏览器打开 checkout 地址，核对价格与收款方，自行完成支付。链接只用来收银，不公开转发。回到终端执行 `kaigong status`。支付回调迟到时用 `kaigong order` 查最近一笔，或 `kaigong order KG订单号` 指定订单。请勿因状态不确定重复付款。直连模式支持主动查单，XorPay 查询本地入账结果。价格以服务端为准。

## 发布

1. 确认存在同域名的 1Panel v2 静态站，面板与公开站点都有可信 HTTPS，站点路径以域名结尾，文档根为其 index 子目录。已有页面将被同路径文件覆盖，旧资源不自动删除。首次使用请先在测试站验收。
2. `kaigong plan shop` 返回待确认任务 ID，十分钟有效。或在 Codex 中请求“为开工云已登记项目 shop 生成部署计划，先展示目标和文件数”。
3. 在自己的交互终端执行 `kaigong apply 任务ID`，核对站点、面板和本地目录，输入完整域名，再按提示输入 1Panel API Key。密钥不写入配置。旧面板如仅支持旧签名，可在登记时显式追加 `--legacy-md5`。
4. `kaigong job 任务ID` 查状态，`kaigong check shop` 重新比对公开站点。若终端返回 reportPending，可在原会话运行 `kaigong report 任务ID` 补报结果，切勿直接重复发布。
5. 若需恢复覆盖前的文件，用 `kaigong restore 任务ID`。它只恢复本机有记录且没有被第三方再次改动的旧文件。此次新加的文件保留。出现 REVIEW 时先核对目标和恢复记录再操作。

## 本机数据与限制

客户端位于 `~/.local/share/kaigong-cloud`，入口为 `~/.local/bin/kaigong`，Skill 位于 `~/.agents/skills/kaigong-cloud`。MCP 使用标准输入输出启动 `kaigong mcp`，只暴露八个业务工具，没有执行任意命令或直接发布的工具。更换 API 地址会清理当前登录状态。

本地状态保存在 `~/.kaigong-cloud`。会话文件与旧站点备份权限为 0600，尚未接入系统钥匙串或加密备份。保护好该目录，不能同步至公开仓库。项目目标、原始路径与备份保留本机，服务端接收域名、摘要、文件计数、变更类别和任务状态。当前采用逐文件发布，不能保证原子切换或零停机。
