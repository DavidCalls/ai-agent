import asyncio, base64, json, os, time, urllib.request
import websockets
PORT=9333; OUT="/Users/longjianwei/Desktop/ai-agent/kof97-offline/_evidence/flow"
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
        async def key(n,hold=0.07,after=0.3):
            vk,code,k=KEYS[n]
            b={"key":k,"code":code,"windowsVirtualKeyCode":vk,"nativeVirtualKeyCode":vk}
            await send("Input.dispatchKeyEvent",{**b,"type":"keyDown"}); await asyncio.sleep(hold)
            await send("Input.dispatchKeyEvent",{**b,"type":"keyUp"}); await asyncio.sleep(after)
        async def shot(n):
            r=await send("Page.captureScreenshot",{"format":"jpeg","quality":72})
            open(f"{OUT}/{n}.jpg","wb").write(base64.b64decode(r["data"])); print("shot",n,flush=True)
        await send("Page.enable"); await send("Runtime.enable")
        await send("Page.navigate",{"url":"http://127.0.0.1:8766/index.html"})
        await asyncio.sleep(2.5)
        await send("Runtime.evaluate",{"expression":"document.getElementById('play-game').click()"})
        print("loading core+rom, waiting 70s", flush=True); await asyncio.sleep(70)
        await send("Runtime.evaluate",{"expression":"document.getElementById('game').focus()"})
        await shot("s00_title")
        # 反复投币/开始，直到进入选人界面
        for k in range(8):
            await key("v", after=0.8); await key("enter", after=1.2)
            await shot(f"s01_try{k}")
            await asyncio.sleep(1.5)
        print("picking 3 characters", flush=True)
        await key("z", after=0.5); await key("right", after=0.2); await key("z", after=0.5)
        await key("right", after=0.2); await key("z", after=0.5)
        await shot("s02_picked3")
        await key("enter", after=1.5); await shot("s03_after_enter")
        await key("enter", after=1.5); await shot("s04_mode")
        await key("right", after=0.3); await key("enter", after=2.5); await shot("s05_fight")
        await asyncio.sleep(3); await shot("s06_fight2")
asyncio.run(main())
