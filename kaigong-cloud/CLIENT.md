# 开工云客户端 0.2.1

需要 macOS 或 Linux，以及 Python 3.9 以上。客户端把已经构建好的静态网站发到你自己的阿里云服务器。云厂商密钥只在本机终端输入，不要写进网页。

## 安装

在保存安装包的目录执行。`--agents` 会把开工云注册到 Codex、OpenCode 和 Cursor。只注册其中一个时改用 `--codex`、`--opencode` 或 `--cursor`。装完后重新打开对应客户端。

```sh
curl -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.2.1.tar.gz
curl -fSLO https://kaigong.mrtecn.com/downloads/kaigong-cloud-client-0.2.1.tar.gz.sha256
shasum -a 256 -c kaigong-cloud-client-0.2.1.tar.gz.sha256
mkdir -p kaigong-0.2.1
tar -xzf kaigong-cloud-client-0.2.1.tar.gz -C kaigong-0.2.1
bash kaigong-0.2.1/install.sh --agents
export PATH="$HOME/.local/bin:$PATH"
kaigong --version
kaigong doctor
```

`kaigong --version` 应显示 `0.2.1`。`doctor` 返回 `"ok": true` 表示已经连上 `https://kaigong.mrtecn.com`。入口在 `~/.local/bin/kaigong`，程序在 `~/.local/share/kaigong-cloud`，Skill 在 `~/.agents/skills/kaigong-cloud`。

以后升级：

```sh
kaigong update --check
kaigong update
```

`update` 会先校验签名再替换本机文件。

## 登录

先指定服务地址。地址不变时，已有登录不会清掉。

```sh
kaigong init https://kaigong.mrtecn.com
```

三种方式任选一种。

已有 API 密钥时，在网页创建密钥，再执行：

```sh
kaigong login --key
```

按提示粘贴密钥，粘贴时不会显示。成功后终端打印用户名和套餐。

收到管理员发放的配对码时：

```sh
kaigong login --secret 密钥
```

打开终端给出的地址，用这个配对码注册或登录，然后执行 `kaigong status`。

自己在网页注册时：

```sh
kaigong login
```

浏览器打开终端给出的地址，输入配对码、用户名和密码。用户名是 3 到 40 位的小写字母、数字、点、横线或下划线，密码至少 12 位。用户名 `admin` 不能注册。本机自己申请的配对码大约 10 分钟内有效，用过即失效。

授权完成后：

```sh
kaigong status
```

能看到用户名，以及 `free` 或 `pro`，才算登录完成。同一账号也可以在 [https://kaigong.mrtecn.com](https://kaigong.mrtecn.com) 登录后查看。退出：

```sh
kaigong logout
```

## 登记网站

`./dist` 换成已经构建好、可以公开的静态目录。`shop` 是本机项目别名，后面的命令都用它。

```sh
kaigong register shop ./dist \
  --domain shop.example.com \
  --cloud aliyun \
  --region cn-beijing \
  --instance i-你的实例
kaigong inspect shop
```

机器需要满足这些条件：

- Linux x86_64，云助手在线，已安装 Docker Compose v2
- 域名已经解析到这台实例
- 公网 443 空闲，安全组放行 443
- 空白专机第一次发布时，在 `register` 末尾加上 `--initialize`
- 站点压缩后不超过 2MB，一台机器一个域名

免费版可以检查项目，不能发布。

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

安装时加了 `--agents` 之后，在 Codex、OpenCode 或 Cursor 里可以说「帮我检查开工云项目 shop，生成发布计划」。实际发布仍然在自己的终端执行 `kaigong apply`，并输入域名确认。

## 本机数据

登录状态、项目登记和发布记录在 `~/.kaigong-cloud`，文件权限是 `0600`。这个目录不要提交到仓库，也不要同步到公开位置。更换 `kaigong init` 的地址会清掉当前登录。
