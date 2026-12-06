#!/usr/bin/env python3
"""冷启动抓取控制台/异常，定位加载停滞原因。"""
import asyncio, json, os, sys, time, urllib.request
import websockets

PORT = 9333
URL = "http://127.0.0.1:8766/index.html"


def page_target():
    for t in json.load(urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json")):
        if t["type"] == "page":
            return t["id"]


async def main():
    dur = float(sys.argv[1]) if len(sys.argv) > 1 else 90
    tid = page_target()
    url = f"ws://127.0.0.1:{PORT}/devtools/page/{tid}"
    async with websockets.connect(url, max_size=50 * 1024 * 1024) as ws:
        i = 0
        async def send(m, p=None):
            nonlocal i
            i += 1
            await ws.send(json.dumps({"id": i, "method": m, "params": p or {}}))
            while True:
                msg = json.loads(await ws.recv())
                if msg.get("id") == i:
                    return msg.get("result", {})
        await send("Page.enable"); await send("Runtime.enable"); await send("Log.enable")
        await send("Page.navigate", {"url": URL})
        await asyncio.sleep(2)
        await send("Runtime.evaluate", {"expression": "document.getElementById('play-game').click()"})
        t0 = time.time()
        async def reader():
            while True:
                msg = json.loads(await ws.recv())
                m = msg.get("method")
                if m == "Runtime.consoleAPICalled":
                    p = msg["params"]
                    args = " ".join(str(a.get("value", a.get("description", "")))[:160] for a in p.get("args", []))
                    print(f"[{time.time()-t0:6.1f}s] console.{p['type']}: {args}", flush=True)
                elif m == "Runtime.exceptionThrown":
                    d = msg["params"]["exceptionDetails"]
                    print(f"[{time.time()-t0:6.1f}s] EXCEPTION: {d.get('text')} {str(d.get('exception',{}).get('description'))[:300]}", flush=True)
                elif m == "Log.entryAdded":
                    e = msg["params"]["entry"]
                    print(f"[{time.time()-t0:6.1f}s] log.{e['level']}: {e['text'][:200]} ({e.get('url','')[-60:]})", flush=True)
                elif m == "Network.loadingFailed":
                    p = msg["params"]
                    print(f"[{time.time()-t0:6.1f}s] NET-FAIL {p.get('type')} {p.get('errorText')}", flush=True)
        rd = asyncio.create_task(reader())
        await send("Network.enable")
        await asyncio.sleep(dur)
        rd.cancel()


asyncio.run(main())
