import asyncio, base64, io, json, os, urllib.request
import websockets
from PIL import Image
PORT=9333; OUT="/Users/longjianwei/Desktop/ai-agent/kof97-offline/_evidence/enter2"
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
        async def key(n,hold=0.07,after=0.5):
            vk,code,k=KEYS[n]
            b={"key":k,"code":code,"windowsVirtualKeyCode":vk,"nativeVirtualKeyCode":vk}
            await send("Input.dispatchKeyEvent",{**b,"type":"keyDown"}); await asyncio.sleep(hold)
            await send("Input.dispatchKeyEvent",{**b,"type":"keyUp"}); await asyncio.sleep(after)
        async def grab():
            r=await send("Page.captureScreenshot",{"format":"jpeg","quality":70})
            return r["data"]
        async def shot(n,note=""):
            d=await grab(); open(f"{OUT}/{n}.jpg","wb").write(base64.b64decode(d))
            im=Image.open(io.BytesIO(base64.b64decode(d))).convert("RGB")
            w,h=im.size; crop=im.crop((int(w*0.2),int(h*0.18),int(w*0.8),int(h*0.9))).resize((40,24))
            px=list(crop.getdata()); npx=len(px)
            r_=sum(p[0] for p in px)/npx; g_=sum(p[1] for p in px)/npx; b_=sum(p[2] for p in px)/npx
            st=await js("""(() => { const e=window.EJS_emulator; if(!e) return 'no-em';
              return JSON.stringify({started:e.started, paused:e.paused,
                settings: e.settingsMenu ? e.settingsMenu.style.display : 'n/a',
                popup: e.isPopupOpen ? e.isPopupOpen() : 'n/a',
                cur: !!e.currentPopup, text: !!e.textElem,
                active: document.activeElement ? (document.activeElement.id||document.activeElement.tagName) : 'none'}); })()""")
            print(f"{n:20s} meanRGB=({r_:.0f},{g_:.0f},{b_:.0f}) {st} {note}", flush=True)
        await send("Page.enable"); await send("Runtime.enable")
        await send("Page.navigate",{"url":"http://127.0.0.1:8766/index.html"})
        await asyncio.sleep(2)
        await js("document.getElementById('play-game').click()")
        print("waiting for real game screen...", flush=True)
        prev=None; stable=0
        for k in range(60):
            d=await grab(); im=Image.open(io.BytesIO(base64.b64decode(d))).convert("RGB")
            w,h=im.size; crop=im.crop((int(w*0.2),int(h*0.18),int(w*0.8),int(h*0.9))).resize((24,14))
            px=list(crop.getdata()); n=len(px)
            sig=(round(sum(p[0] for p in px)/n), round(sum(p[1] for p in px)/n), round(sum(p[2] for p in px)/n))
            if prev and (abs(sig[0]-prev[0])+abs(sig[1]-prev[1])+abs(sig[2]-prev[2]))>12:
                stable=0
            else: stable+=1
            prev=sig
            if stable>=2 and sig!=(0,0,0) and not (sig[1]>sig[0]+25 and sig[1]>sig[2]+25):
                print("game screen detected sig=",sig, flush=True); break
            await asyncio.sleep(3)
        await shot("t00_ready")
        await key("v");   await shot("t01_v")
        await key("enter"); await shot("t02_enter1")
        await key("enter"); await shot("t03_enter2")
        await key("left"); await shot("t04_left")
        await key("z");   await shot("t05_z")
        await key("z");   await shot("t06_z2")
        await key("z");   await shot("t07_z3")
        await key("enter"); await shot("t08_enter3")
        await key("z");   await shot("t09_z4")
        await key("enter"); await shot("t10_enter4")
asyncio.run(main())
