# 开工云客户端 0.5.0

支持 macOS、Linux 和 Windows，需要 Python 3.9 以上。客户端把已经构建好的静态网站发到你自己的云服务器。云厂商密钥只在本机终端输入，不要写进网页。

## 全新用户

按这个顺序做。命令装好之后，还要在编辑器的 MCP 列表里看到 `kaigong-cloud`，登录才算接上。

### 1. 安装

#### macOS 和 Linux

在保存安装包的目录执行。`--agents` 会写入 Codex、OpenCode 和 Cursor 的 MCP 配置。只注册其中一个时改用 `--codex`、`--opencode` 或 `--cursor`。

```sh
cd ~
curl -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.5.0.tar.gz
curl -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.5.0.tar.gz.sha256
shasum -a 256 -c kaigong-cloud-client-0.5.0.tar.gz.sha256
rm -rf kaigong-0.5.0
mkdir kaigong-0.5.0
tar -xzf kaigong-cloud-client-0.5.0.tar.gz -C kaigong-0.5.0
bash ~/kaigong-0.5.0/install.sh --agents
```

入口在 `~/.local/bin/kaigong`，程序在 `~/.local/share/kaigong-cloud`，Skill 在 `~/.agents/skills/kaigong-cloud`。

#### Windows

在 PowerShell 里执行。安装到 `%LOCALAPPDATA%\kaigong-cloud`，命令是 `%LOCALAPPDATA%\kaigong-cloud\bin\kaigong.cmd`。

```powershell
cd $HOME
curl.exe -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.5.0.tar.gz
curl.exe -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.5.0.tar.gz.sha256
Get-FileHash -Algorithm SHA256 kaigong-cloud-client-0.5.0.tar.gz | ForEach-Object { $_.Hash.ToLower() }
tar -xzf kaigong-cloud-client-0.5.0.tar.gz
powershell -ExecutionPolicy Bypass -File .\kaigong-cloud-client-0.5.0\install.ps1 -Agents
```

校验和要与 `.sha256` 文件里的值一致。腾讯云发布在 Windows 上用签名接口调用，不再依赖 `tccli`。

### 2. 确认 MCP 已出现

重新打开 Cursor、Codex 或 OpenCode 的 MCP 页面。列表里要有 **kaigong-cloud**。列表里没有这一项时，再执行一次安装命令。

```sh
bash ~/kaigong-0.5.0/install.sh --agents
```

```powershell
powershell -ExecutionPolicy Bypass -File .\kaigong-cloud-client-0.5.0\install.ps1 -Agents
```

然后关掉 MCP 页面再打开，或重新启动对应的编辑器。配置写在：

- Cursor：`~/.cursor/mcp.json` 的 `mcpServers.kaigong-cloud`
- OpenCode：`~/.config/opencode/opencode.json` 的 `mcp.kaigong-cloud`
- Codex：`codex mcp get kaigong-cloud` 能查到

已经打开的编辑器不会自动读到刚写上的配置。

以后升级：

```sh
kaigong update --check
kaigong update
```

`update` 会先校验签名再替换本机文件。

## 登录

一条命令就能连上并登录。把网页上生成的 API 密钥放进环境变量：

```sh
KAIGONG_API_KEY='kg_这里粘贴网页上复制的整段密钥' kaigong init https://kaigong.mrtecn.com
```

`init` 会保存服务地址并完成登录，返回账号和套餐。也可以分两步：

```sh
kaigong init https://kaigong.mrtecn.com
kaigong login --key
kaigong status
```

密钥放在单引号里面，从 `kg_` 开始一直到结尾。成功时终端打印用户名和套餐。新注册的账号套餐是 `free`，可以检查项目。发布需要 `pro`。

管理员发放的配对密钥：

```sh
kaigong login --secret '这里粘贴配对密钥'
```

自己在网页注册时：

```sh
kaigong login
```

浏览器打开终端给出的地址，用配对码、用户名和密码完成授权。退出：

```sh
kaigong logout
```

`kaigong doctor` 会一次报全：本机版本、系统、Python 版本、服务连通性、已注册的编辑器、登录状态。

## 登记网站

`./dist` 换成已经构建好、可以公开的静态目录。`shop` 是本机项目别名，后面的命令都用它。

```sh
kaigong register shop ./dist \
  --domain shop.example.com \
  --cloud aliyun \
  --region cn-beijing
kaigong inspect shop
```

不用填写实例编号。客户端用本机的云密钥，在这个地域里找到公网地址和域名一致的那台机器。对上多台或一台都没有时，命令会停下来。

目标机器需要满足这些条件，服务端也会逐项检查并按需补齐：

- Linux x86_64，只支持 debian/ubuntu 系和 centos 系
- 站点运行时用 docker，缺 docker 会先装上
- 目标机上要能跑脚本：python3.6 以上、bash、curl、openssl、tar、ss
- 云助手在线
- 域名已经解析到这台实例
- 公网 443 空闲，安全组放行 443
- 站点压缩后不超过 2MB，一台机器一个域名

## 开通 Pro 并发布

Pro 是 49 元 / 30 天，30 天内最多 10 个域名，同一时间一个发布任务。价格以服务端为准。

```sh
kaigong plans
kaigong buy
kaigong order
```

用支付宝付完后，`kaigong order` 查看最近一笔。也可以在网页开通。不要因为状态一时没变就重复付款。确认已是 Pro 之后：

```sh
kaigong status
kaigong plan shop
kaigong apply 任务编号
kaigong check shop
```

`plan` 给出任务编号。`apply` 会要求在终端输入完整域名，核对一致后才发布。阿里云 AccessKey 只在这个终端里输入。`check` 用来确认站点可以访问。

发布失败时：

```sh
kaigong job 任务编号
kaigong restore 任务编号
```

`job` 看任务状态。`restore` 恢复这次覆盖前、本机还有记录的旧文件。

## 在编辑器里用

MCP 列表里已经有 `kaigong-cloud` 之后，在 Codex、OpenCode 或 Cursor 里直接说「把这个应用发布到阿里云那台机器」就行。编辑器调用的是 `deploy_app` 这一条自然语言入口，服务端负责编排，客户端只负责在机器内部执行和回传。

面板、端口和密钥都不会出现在对话里，也不需要用户手工操作。

## 本机数据

登录状态、项目登记和发布记录在 `~/.kaigong-cloud`（Windows 是 `%USERPROFILE%\.kaigong-cloud`），文件权限是 `0600`。这个目录不要提交到仓库，也不要同步到公开位置。更换 `kaigong init` 的地址会清掉当前登录。
