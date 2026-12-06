#!/usr/bin/env python3
"""端到端驱动 KOF97 离线版：等待真机就绪 → 投币 → 开始 → 选 3 人 → 确认队伍 → 模式选择。"""
import asyncio, base64, hashlib, json, os, sys, urllib.request
import websockets

PORT = 9333
OUT = "/Users/longjianwei/Desktop/ai-agent/kof97-offline/_evidence"
URL = "http://127.0.0.1:8766/index.html"

KEYS = {
    "z": (90, "KeyZ", "z"), "x": (88, "KeyX", "x"), "a": (65, "KeyA", "a"),
    "s": (83, "KeyS", "s"), "v": (86, "KeyV", "v"), "enter": (13, "Enter", "Enter"),
    "up": (38, "ArrowUp", "ArrowUp"), "down": (40, "ArrowDown", "ArrowDown"),
    "left": (37, "ArrowLeft", "ArrowLeft"), "right": (39, "ArrowRight", "ArrowRight"),
}


def page_target():
    tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json"))
    for t in tabs:
        if t["type"] == "page":
            return t["id"]
    raise SystemExit("no page target")


class CDP:
    def __init__(self, ws):
        self.ws, self.i = ws, 0

    async def send(self, method, params=None):
        self.i += 1
        await self.ws.send(json.dumps({"id": self.i, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(await self.ws.recv())
            if msg.get("id") == self.i:
                return msg.get("result", {})

    async def js(self, expr):
        r = await self.send("Runtime.evaluate", {"expression": expr, "returnByValue": True, "awaitPromise": True})
        return r.get("result", {}).get("value")

    async def key(self, name, hold=0.07, after=0.35):
        vk, code, key = KEYS[name]
        base = {"key": key, "code": code, "windowsVirtualKeyCode": vk, "nativeVirtualKeyCode": vk}
        await self.send("Input.dispatchKeyEvent", {**base, "type": "keyDown"})
        await asyncio.sleep(hold)
        await self.send("Input.dispatchKeyEvent", {**base, "type": "keyUp"})
        await asyncio.sleep(after)

    async def shot(self, name):
        r = await self.send("Page.captureScreenshot", {"format": "png"})
        p = os.path.join(OUT, name)
        open(p, "wb").write(base64.b64decode(r["data"]))
        print("saved", name)

    async def frame_hash(self):
        h = await self.js(
            "(() => { const c=document.querySelector('#game canvas'); if(!c) return null;"
            "try { const d=c.toDataURL('image/png'); return d.length + ':' + d.slice(-64); } catch(e){ return 'err:'+e.message; } })()")
        return h

    async def wait_animating(self, timeout=240):
        loop = asyncio.get_event_loop()
        t0 = loop.time()
        prev = None
        stable = 0
        while loop.time() - t0 < timeout:
            h = await self.frame_hash()
            if h and h != prev:
                stable = 0
                prev = h
            else:
                stable += 1
            if stable >= 3:
                print(f"画面已静止 {loop.time()-t0:.0f}s（可能已到标题/演示结束）")
                return
            await asyncio.sleep(1.2)

    async def wait_started(self, timeout=240):
        loop = asyncio.get_event_loop()
        t0 = loop.time()
        while loop.time() - t0 < timeout:
            st = await self.js("(() => { const e=window.EJS_emulator; return e?JSON.stringify({s:e.started,f:!!e.failedToStart}):'null'; })()")
            if st and '"s":true' in st:
                print(f"emulator.started = true ({loop.time()-t0:.1f}s)")
                return True
            await asyncio.sleep(2)
        return False


async def main():
    os.makedirs(OUT, exist_ok=True)
    tid = page_target()
    url = f"ws://127.0.0.1:{PORT}/devtools/page/{tid}"
    async with websockets.connect(url, max_size=200 * 1024 * 1024) as ws:
        c = CDP(ws)
        await c.send("Page.enable")
        await c.send("Runtime.enable")
        await c.send("Page.navigate", {"url": URL})
        await asyncio.sleep(2.5)
        await c.js("document.getElementById('play-game').click(); 'clicked'")
        await c.wait_started()
        print("等待画面出现（核心解压 + ROM 载入）…")
        await asyncio.sleep(25)
        await c.js("document.getElementById('game').focus(); 'focused'")
        await c.shot("g0_ready.png")

        await c.key("v"); await asyncio.sleep(1.2); await c.shot("g1_coin.png")
        await c.key("enter"); await asyncio.sleep(2.0); await c.shot("g2_select.png")

        await c.key("z"); await asyncio.sleep(0.8); await c.shot("g3_pick1.png")
        await c.key("right"); await c.key("z"); await asyncio.sleep(0.8); await c.shot("g4_pick2.png")
        await c.key("right"); await c.key("z"); await asyncio.sleep(0.8); await c.shot("g5_pick3.png")
        await c.key("enter"); await asyncio.sleep(1.5); await c.shot("g6_team.png")
        await c.key("enter"); await asyncio.sleep(1.5); await c.shot("g7_mode.png")
        await c.key("right"); await c.key("enter"); await asyncio.sleep(3.0); await c.shot("g8_fight.png")


asyncio.run(main())
