#!/usr/bin/env python3
"""极简 CDP 客户端：用于评估页面 JS 与抓图（仅调试用）。"""
import asyncio, base64, json, sys
import websockets

PORT = 9333


def _target():
    import urllib.request
    tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json"))
    for t in tabs:
        if t["type"] == "page":
            return t["id"]
    raise SystemExit("no page target")


TARGET = _target()


async def main():
    expr = sys.argv[1]
    shot = sys.argv[2] if len(sys.argv) > 2 else None
    url = f"ws://127.0.0.1:{PORT}/devtools/page/{TARGET}"
    async with websockets.connect(url, max_size=200 * 1024 * 1024) as ws:
        i = 0
        async def send(method, params=None):
            nonlocal i
            i += 1
            await ws.send(json.dumps({"id": i, "method": method, "params": params or {}}))
            while True:
                msg = json.loads(await ws.recv())
                if msg.get("id") == i:
                    return msg

        if expr:
            r = await send("Runtime.evaluate", {
                "expression": expr, "awaitPromise": True, "returnByValue": True})
            res = r.get("result", {}).get("result", {})
            if "exceptionDetails" in r.get("result", {}):
                print("EXCEPTION:", json.dumps(r["result"]["exceptionDetails"])[:800])
            val = res.get("value")
            print(json.dumps(val, ensure_ascii=False, indent=1)[:6000] if not isinstance(val, str) else val[:6000])
        if shot:
            r = await send("Page.captureScreenshot", {"format": "png"})
            data = r.get("result", {}).get("data")
            if data:
                open(shot, "wb").write(base64.b64decode(data))
                print("saved", shot)


asyncio.run(main())
