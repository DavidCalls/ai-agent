---
name: kaigong-cloud
description: 用户要通过开工云检查已登记的静态网站、购买订阅或生成发布计划时使用。适用于 Codex、OpenCode 和 Cursor。
---

使用 kaigong-cloud MCP。只接受已登记的项目别名，不索取密钥、令牌、密码或任意本地目录。
先调用 cloud_status。需要登录时通过 account_login 引导用户在自己的浏览器完成登录，之后再查状态。
使用 project_inspect 或 website_check 做只读检查。遇到 PLAN_REQUIRED 展示 subscription_info，
只在用户明确要求购买时调用 subscription_checkout。让用户自行扫码，付款后刷新账号。
发布使用 deploy_create，说明目标域名、文件数量、覆盖范围和备份限制。只展示返回的终端确认命令，
由用户在本机独立核实并执行，不能由助手代为确认。通过 deploy_status 查询结果。
RESTORED、REVIEW 或未知状态都不代表发布成功。
