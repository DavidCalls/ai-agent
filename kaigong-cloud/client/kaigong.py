#!/usr/bin/env python3
"""One entry point for CLI and local MCP. stdout stays protocol-only in MCP mode."""

import argparse
import json
import os
import re
import secrets
import sys
import time
from pathlib import Path

from core import (
    DOMAIN,
    HOME,
    Fault,
    api,
    bundle,
    ensure,
    mcp_agents,
    origin,
    project,
    read,
    save,
    summary,
)
from cloud import ECS, target, publish, restore, verify, archive
from upgrade import update
from agent_runner import run as run_agent
from getpass import getpass
from core import request

VERSION = "0.5.0"
TOOLS = {
    "deploy_app": ("在已绑定的目标机器发布应用并完成 HTTPS 验收，验收后清理临时资源", None),
    "cloud_status": ("查看账号与权益，完成已授权的设备登录", None),
    "account_login": ("获取浏览器配对地址和本机授权码，不接收密码", None),
    "subscription_info": ("查看 Pro 价格和使用限制", None),
    "subscription_checkout": ("按用户明确要求创建 Pro 30 天支付宝待支付订单，不扣款", None),
    "project_inspect": ("检查本地已登记项目的静态文件", "project"),
    "website_check": ("检查已登记项目的公开网站与本地构建是否一致", "project"),
    "deploy_create": ("提交部署预览，需 Pro。不会写入服务器", "project"),
    "deploy_status": ("查询本账号的发布任务状态", "job"),
}


def login(secret=None):
    if secret:
        pair = api("/v1/login/resume", {"secret": secret}, False)
    else:
        pair = api("/v1/login", {}, False)
    save("pending.json", pair["secret"])
    return {
        "url": pair["url"],
        "code": pair["code"],
        "next": "浏览器中输入配对码授权，再运行 kaigong status",
    }


def status():
    pending = read("pending.json")
    if pending:
        result = api("/v1/login/poll", {"secret": pending}, False)
        if result.get("pending"):
            return result
        for name in ("order.json", "checkout.json"):
            (HOME / name).unlink(missing_ok=True)
        save("token.json", result["token"])
        (HOME / "pending.json").unlink()
    if not read("token.json"):
        return {"plan": "guest", "next": "kaigong login"}
    return api("/v1/me")


def check_id(jid):
    ensure(re.fullmatch(r"[0-9a-f]{32}", jid), "INVALID_JOB_ID")
    return jid


def invoke(name, args):
    ensure(name in TOOLS, "UNKNOWN_TOOL")
    if name == "deploy_app":
        return run_agent(args)
    key = TOOLS[name][1]
    ensure(
        isinstance(args, dict)
        and set(args) == ({key} if key else set())
        and (not key or isinstance(args[key], str)),
        "INVALID_ARGUMENTS",
    )
    if name == "cloud_status":
        return status()
    if name == "account_login":
        return login()
    if name == "subscription_info":
        return api("/v1/catalog", auth=False)
    if name == "subscription_checkout":
        key = read("checkout.json") or secrets.token_hex(16)
        save("checkout.json", key)
        order = api("/v1/orders", {"sku": "pro_30", "key": key})
        save("order.json", order["orderId"])
        (HOME / "checkout.json").unlink()
        return order
    if name == "deploy_status":
        return api("/v1/jobs/" + check_id(args["job"]))
    alias = args["project"]
    p = project(alias)
    files = bundle(p)
    spec = summary(p, files)
    if name == "project_inspect":
        return {**spec, "bytes": sum(map(len, files.values()))}
    if name == "website_check":
        verify(p, files)
        return {"domain": p["domain"], "verified": len(files)}
    target(p)
    archive(files,list(files))
    result = api("/v1/jobs/plan", spec)
    jid = check_id(result["jobId"])
    ensure(all(result[k] == v for k, v in spec.items()), "INVALID_PLAN")
    ensure(
        result["steps"] == ["check_target", "backup", "assets_first", "index_last", "verify_https"],
        "UNKNOWN_WORKFLOW",
    )
    save("plans/" + jid + ".json", {"project": alias, "spec": spec, "origin": read("api.json")})
    return {**result, "confirmInTerminal": "kaigong apply " + jid}


def confirm(p, verb):
    ensure(sys.stdin.isatty(), "INTERACTIVE_TERMINAL_REQUIRED")
    print(f"{verb} {p['domain']}  ·  {target(p)}  ·  {p['root']}", file=sys.stderr)
    if p.get("initialize"):
        print("若为全新专机，将安装系统管理组件并启用 HTTPS。",file=sys.stderr)
    print("在终端输入完整域名确认操作 > ", file=sys.stderr, end="", flush=True)
    ensure(input().strip() == p["domain"], "CANCELLED")


def apply(jid):
    path = "plans/" + check_id(jid) + ".json"
    plan = read(path)
    ensure(plan and plan["origin"] == read("api.json"), "NO_LOCAL_PLAN")
    p = project(plan["project"])
    files = bundle(p)
    spec = summary(p, files)
    ensure(plan["spec"] == spec, "PLAN_CHANGED")
    print(
        f"将发布 {len(files)} 个文件，新建独立版本并切换整站，旧版本保留。将通过云助手传输公开文件并使用 443 端口。摘要 {spec['digest'][:12]}", file=sys.stderr
    )
    confirm(p, "发布至")
    endpoint = "/v1/jobs/" + jid
    ensure(api("/v1/me")["plan"] == "pro", "PLAN_REQUIRED")
    host=ECS(p)
    host.locate()
    changes=["entry" if n=="index.html" else "new_page" if n.endswith(".html") else "new_asset" for n in files]
    started=time.monotonic()
    lease=api(endpoint+"/start",{**spec,"changes":changes})
    try:
        result=publish(host,files,jid,started+lease["seconds"],lease)
        result["mode"]="atomic"
    except (Exception, KeyboardInterrupt) as err:  # noqa: BLE001 - recover after any partial write
        result = {"state": "REVIEW", "error": str(err) if isinstance(err, Fault) else "CLOUD_FAILED"}
    save("results/" + jid + ".json", result)
    try:
        api(endpoint + "/finish", {"state": result["state"]})
    except Fault:
        result["reportPending"] = True
    return result


def schema(name):
    if name == "deploy_app":
        props = {
            "request": {"type":"string","description":"用户的自然语言部署请求"},
            "provider": {"type":"string","enum":["aliyun","tencent"],"description":"云厂商，留空则用已登记项目的值"},
            "region": {"type":"string","description":"云地域，留空则用已登记项目的值"},
            "instance": {"type":"string","description":"已绑定实例，留空则用已登记项目的值"},
            "directory": {"type":"string","description":"已构建静态应用的本机路径，需先登记为项目"},
        }
        return {"name":name,"description":TOOLS[name][0],"inputSchema":{
            "type":"object","properties":props,"required":["request","directory"],"additionalProperties":False}}

    desc, key = TOOLS[name]
    props = (
        {
            key: {
                "type": "string",
                "description": "本地登记的项目别名" if key == "project" else "发布任务 ID",
            }
        }
        if key
        else {}
    )
    return {
        "name": name,
        "description": desc,
        "inputSchema": {
            "type": "object",
            "properties": props,
            "required": list(props),
            "additionalProperties": False,
        },
    }


def rpc(msg):
    req = msg.get("id") if isinstance(msg, dict) else None
    base = {"jsonrpc": "2.0", "id": req}

    def error(code, message):
        return {**base, "error": {"code": code, "message": message}}

    if (
        not isinstance(msg, dict)
        or msg.get("jsonrpc") != "2.0"
        or not isinstance(msg.get("method"), str)
    ):
        return error(-32600, "Invalid Request")
    if "id" not in msg:
        return None
    method = msg["method"]
    params = msg.get("params", {})
    if not isinstance(params, dict):
        return error(-32602, "Invalid params")
    if method == "initialize":
        version = params.get("protocolVersion")
        supported = ("2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25")
        result = {
            "protocolVersion": version if version in supported else supported[-1],
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "kaigong-cloud", "version": VERSION},
        }
    elif method == "ping":
        result = {}
    elif method == "tools/list":
        result = {"tools": [schema(k) for k in TOOLS]}
    elif method == "tools/call":
        if not isinstance(params.get("name"), str) or params["name"] not in TOOLS:
            return error(-32602, "Unknown tool")
        try:
            data = invoke(params["name"], params.get("arguments", {}))
            failed = False
        except Exception as exc:  # noqa: BLE001 - protocol boundary must not disclose internals
            data = {"error": str(exc) if isinstance(exc, Fault) else "LOCAL_ERROR"}
            failed = True
        result = {
            "content": [{"type": "text", "text": json.dumps(data, ensure_ascii=False)}],
            "isError": failed,
        }
    else:
        return error(-32601, "Method not found")
    return {**base, "result": result}


def mcp():
    for line in sys.stdin:
        try:
            reply = rpc(json.loads(line))
        except ValueError:
            reply = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}}
        if reply is not None:
            print(json.dumps(reply, ensure_ascii=False), flush=True)


def login_key(key):
    """Log in with an API key the account created in the portal."""
    ensure(re.fullmatch(r"kg_[0-9a-f]{12}_[a-zA-Z0-9_-]{43}", key), "INVALID_API_KEY")
    base = origin(read("api.json", "https://kaigong.mrtecn.com"))
    account = request(base + "/v1/me", headers={"Authorization": "Bearer " + key})
    for name in ("pending", "checkout", "order"):
        (HOME / (name + ".json")).unlink(missing_ok=True)
    save("token.json", key)
    return account


def cli():
    parser = argparse.ArgumentParser(prog="kaigong")
    parser.add_argument("--version", action="version", version=VERSION)
    commands = parser.add_subparsers(dest="command", required=True)
    for name in ("logout", "status", "plans", "buy", "mcp", "doctor"):
        commands.add_parser(name)
    enter = commands.add_parser("login")
    enter.add_argument("--key", action="store_true")
    enter.add_argument("--secret")
    commands.add_parser("update").add_argument("--check",action="store_true")
    commands.add_parser("init").add_argument("url")
    commands.add_parser("order").add_argument("id", nargs="?")
    reg = commands.add_parser("register")
    reg.add_argument("name")
    reg.add_argument("directory", type=Path)
    reg.add_argument("--domain", required=True)
    reg.add_argument("--cloud",choices=["aliyun"],required=True)
    reg.add_argument("--region",required=True)
    reg.add_argument("--instance")
    reg.add_argument("--initialize", action="store_true")
    for sub in ("inspect", "check", "plan"):
        commands.add_parser(sub).add_argument("project")
    for sub in ("apply", "job", "restore", "report"):
        commands.add_parser(sub).add_argument("job")
    a = parser.parse_args()
    cmd = a.command
    if cmd == "mcp":
        return mcp()
    if cmd == "init":
        url = origin(a.url)
        if url != read("api.json"):
            for f in ("token", "pending", "checkout", "order"):
                (HOME / (f + ".json")).unlink(missing_ok=True)
            save("api.json", url)
        result = {"api": url}
        key = os.getenv("KAIGONG_API_KEY")
        if key:
            result["account"] = login_key(key)
        else:
            result["next"] = "kaigong login --key 登录，或 kaigong login 扫码"
        return result
    if cmd=="update":
        return update(VERSION,a.check)
    if cmd == "login" and a.secret:
        ensure(re.fullmatch(r"[A-Za-z0-9_-]{20,80}", a.secret), "INVALID_SECRET")
        return login(a.secret)
    if cmd=="login" and a.key:
        key=os.getenv("KAIGONG_API_KEY") or getpass("开工云 API 密钥 > ")
        return login_key(key)
    if cmd == "doctor":
        return {
            "version": VERSION,
            "api": api("/healthz", auth=False),
            "cloud": ["aliyun"],
            "platform": sys.platform,
            "python": sys.version.split()[0],
            "agents": mcp_agents(),
            "signedIn": bool(read("token.json")),
        }
    if cmd == "register":
        ensure(
            re.fullmatch("[a-zA-Z0-9_-]{1,40}", a.name) and re.fullmatch(DOMAIN, a.domain),
            "INVALID_PROJECT",
        )
        p = {
            "domain": a.domain,
            "cloud":a.cloud,"region":a.region,
            "root": str(a.directory.resolve()),
            "initialize": a.initialize,
        }
        if a.instance:
            p["instance"]=a.instance
        target(p)
        if not p.get("instance"):
            ECS(p).locate()
        files = bundle(p)
        save("projects/" + a.name + ".json", p)
        return {**summary(p, files), "instance": p["instance"], "region": p["region"]}
    if cmd == "logout":
        try:
            if read("token.json") and not read("token.json").startswith("kg_"):
                api("/v1/logout", {})
        finally:
            for f in ("token", "pending", "checkout", "order"):
                (HOME / (f + ".json")).unlink(missing_ok=True)
        return {"signedOut": True}
    if cmd == "order":
        oid = a.id or read("order.json", "")
        ensure(re.fullmatch("KG[a-f0-9]{32}", oid), "INVALID_ORDER")
        return api("/v1/orders/" + oid)
    if cmd == "apply":
        return apply(a.job)
    if cmd == "report":
        jid = check_id(a.job)
        result = read("results/" + jid + ".json")
        ensure(result, "NO_RESULT")
        return api("/v1/jobs/" + jid + "/finish", {"state": result["state"]})
    if cmd == "restore":
        record = read("recovery/" + check_id(a.job) + ".json")
        ensure(record, "NO_RESTORE_POINT")
        confirm(record["project"], "恢复上一版")
        host=ECS(record["project"])
        host.locate()
        return restore(host,record)
    tool = {
        "status": "cloud_status",
        "login": "account_login",
        "plans": "subscription_info",
        "buy": "subscription_checkout",
        "inspect": "project_inspect",
        "check": "website_check",
        "plan": "deploy_create",
        "job": "deploy_status",
    }[cmd]
    key = TOOLS[tool][1]
    return invoke(tool, {key: getattr(a, key)} if key else {})


if __name__ == "__main__":
    if hasattr(os, "umask"):
        os.umask(0o077)
    try:
        result = cli()
        if result is not None:
            print(json.dumps(result, ensure_ascii=False, indent=2))
            if "error" in result or result.get("reportPending"):
                sys.exit(1)
    except (Fault, ValueError, OSError, KeyError) as exc:
        print(
            json.dumps({"error": str(exc) if isinstance(exc, Fault) else type(exc).__name__}),
            file=sys.stderr,
        )
        sys.exit(1)
