# 开工云排障手册

服务端把这份手册交给模型，客户端按机器上的事实定位问题。下面的每条都是真机上遇到过的。

## 面板类

- `API 接口禁止访问`：面板的 API 接口没开。准备步骤会写 `ApiInterfaceStatus=Enable` 并把来源白名单设成 `127.0.0.1`。
- `调用 API 接口 IP 不在白名单`：白名单里没有本机。面板调用只允许从机器内部发起。
- 返回 `Access Temporarily Unavailable` 页面：缺安全入口 cookie。面板的安全入口要从它自己的库里读，cookie 是它的 base64。
- `标识已存在`：这个域名已经有站点。测试模式下只删自己留下的（备注以 `kaigong-` 开头），生产模式不动用户的站点。
- 站点路径不是 `<sitePath>/index`：1Panel 的静态站文档根在 `index` 子目录，上传要写在那里。
- 节点清单读不到：面板没装或 API 没通，此时按未知处理，不要猜节点。

## 证书类

- `could not determine solvers`：provider 填成了 `manual`（那是"上传证书"）。手工 DNS 必须是 `dnsManual`。
- 申请后卡住不签发：面板在等 TXT 记录。服务端写完 TXT 再让面板签。
- TXT 记录不匹配：面板用 `223.5.5.5` 之类公共解析器查，写记录的解析区必须和域名一致。

## 运行时类

- `pull access denied ... not in allowlist`：官方 `1panel/openresty` 镜像不在 daoCloud 白名单里。按摘要从可用镜像站取回后本地打同名标签，面板按本地镜像安装。
- `HTTPS_PORT_BUSY`：目标机 443 已被别的服务占用。交付必须走 443，只能让用户腾出端口或换机器。
- 面板应用状态不是 `Normal` 或 `Running`：运行时没起来，站点无法创建。
- 面板服务不在 `1panel-core`/`1panel-agent`：面板没装或没跑起来。

## 机器类

- `OS_UNSUPPORTED`：目前只支持 linux（debian/ubuntu 系）和 centos 系。
- `PYTHON_MISSING` / `PYTHON_TOO_OLD`：机器上的脚本要 python3.6 以上，用系统包管理器装。
- `DOCKER_MISSING`：面板运行时和站点容器都靠 docker，先装 docker。
- 目标机 python3.6：不能用 `capture_output=`、`text=`、`subprocess.run(..., timeout=)` 之外的 3.7 语法。
- 本机 DNS 被劫持返回 198.18 段：改用权威解析器（dns.alidns.com）取真实记录。
- 443 公网不通：安全组没放行，交付必须临时放行并在验收后撤销。

## 交付类

- 公网校验失败但面板正常：先看证书是否就绪（`status` 不是 `ready`），再看站点目录里的文件字节是否与本机一致。
- 校验一直失败：客户端连节点公网地址校验，域名只用于 SNI，别用本地 DNS 的结果。
