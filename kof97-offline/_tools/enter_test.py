import asyncio, base64, json, os, urllib.request
import websockets
PORT=9333; OUT="/Users/longjianwei/Desktop/ai-agent/kof97-offline/_evidence/enter"
os.makedirs(OUT, exist_ok=True)
KEYS={"z":(90,"KeyZ","z"),"x":(88,"KeyX","x"),"a":(65,"KeyA","a"),"s":(83,"KeyS","s"),
      "v":(86,"KeyV","v"),"enter":(13,"Enter","Enter"),"up":(38,"ArrowUp","ArrowUp"),
      "down":(40,"ArrowDown","ArrowDown"),"left":(37,"ArrowLeft","ArrowLeft"),"right":(39,"ArrowRight","ArrowRight")}
def tgt():
    for t in json.load(urllib.request.urlopen(f"http://127.0.0.1:{PORT}/json")):
        if t["type"]=="page": return t["id"]
async def main():
    tid=tgt(); url=f"ws://127.0.0.1:{PORT}/devtools/page/{tid}"
    async with websockets.connect(url, max_size=200*1024*1024) as ws:
        i=0
        async def send(m,p=None):
            nonlocal i; i+=1
            await ws.send(json.dumps({"id":i,"method":m,"params":p or {}}))
            while True:
                msg=json.loads(await ws.recv())
                if msg.get("id")==i: return msg.get("result",{})
        async def js(e):
            r=await send("Runtime.evaluate",{"expression":e,"returnByValue":True,"awaitPromise":True})
            return r.get("result",{}).get("value")
        async def key(n,hold=0.07,after=0.4):
            vk,code,k=KEYS[n]
            b={"key":k,"code":code,"windowsVirtualKeyCode":vk,"nativeVirtualKeyCode":vk}
            await send("Input.dispatchKeyEvent",{**b,"type":"keyDown"}); await asyncio.sleep(hold)
            await send("Input.dispatchKeyEvent",{**b,"type":"keyUp"}); await asyncio.sleep(after)
        async def shot(n):
            r=await send("Page.captureScreenshot",{"format":"jpeg","quality":70})
            open(f"{OUT}/{n}.jpg","wb").write(base64.b64decode(r["data"]))
            act=await js("document.activeElement ? (document.activeElement.id||document.activeElement.tagName) : 'none'")
            print(f"{n:22s} activeElement={act}", flush=True)
        await send("Page.enable"); await send("Runtime.enable")
        await send("Page.navigate",{"url":"http://127.0.0.1:8766/index.html"})
        await asyncio.sleep(2)
        # 真实鼠标点击“开始游戏”（会获得焦点），并埋点记录按键事件
        await js("""(() => {
          window.__log = [];
          const rec = (e) => window.__log.push([e.type, e.key, e.keyCode, (e.target.id||e.target.tagName||'?'), document.activeElement?(document.activeElement.id||document.activeElement.tagName):'none']);
          document.addEventListener('keydown', rec, true);
          document.addEventListener('keyup', rec, true);
          document.getElementById('play-game').click();
          return 'instrumented';
        })()""")
        print("loading...", flush=True); await asyncio.sleep(75)
        await js("document.getElementById('game').focus(); 'f'")
        await shot("e00_title")
        await key("v");  await shot("e01_after_coin")
        await key("enter"); await shot("e02_after_enter1")
        await key("enter"); await shot("e03_after_enter2")
        await key("left");  await shot("e04_after_left")
        await key("z");     await shot("e05_after_z")
        await key("z");     await shot("e06_after_z2")
        await key("z");     await shot("e07_after_z3")
        await key("enter"); await shot("e08_after_enter3")
        await key("z");     await shot("e09_after_z4")
        print("LOG:", json.dumps(await js("JSON.stringify(window.__log)"), ensure_ascii=False)[:3000], flush=True)
asyncio.run(main())
