import asyncio, base64, json, os, time, urllib.request
import websockets
PORT=9333; OUT="/Users/longjianwei/Desktop/ai-agent/kof97-offline/_evidence/tl"
os.makedirs(OUT, exist_ok=True)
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
        await send("Page.enable"); await send("Runtime.enable")
        await send("Page.navigate",{"url":"http://127.0.0.1:8766/index.html"})
        await asyncio.sleep(2.5)
        await send("Runtime.evaluate",{"expression":"document.getElementById('play-game').click()"})
        t0=time.time()
        for k in range(30):
            r=await send("Page.captureScreenshot",{"format":"jpeg","quality":70})
            el=int(time.time()-t0)
            open(f"{OUT}/t{el:03d}.jpg","wb").write(base64.b64decode(r["data"]))
            print("t",el, flush=True)
            await asyncio.sleep(4)
asyncio.run(main())
