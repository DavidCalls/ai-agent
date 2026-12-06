const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_CORE_PATH||'/Users/longjianwei/.npm/_npx/da7caeae9db9c589/node_modules/playwright-core');
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,ignoreDefaultArgs:['--mute-audio']});
try{const page=await browser.newPage();const url=pathToFileURL(path.resolve(__dirname,'audio-harness.html')).href;await page.goto(url);assert.equal(await page.evaluate(()=>typeof SheepAudio),'object','original audio module must load');
await page.locator('#start').click();await page.waitForFunction(()=>SheepAudio.getStatus().musicPlaying&&SheepAudio.getStatus().musicTime>.15);let s=await page.evaluate(()=>SheepAudio.getStatus());assert.equal(s.musicTrack,'music/main_music');
await page.evaluate(()=>SheepAudio.setPaused(true));const pausedTime=(await page.evaluate(()=>SheepAudio.getStatus())).musicTime;await page.waitForTimeout(180);assert.ok(Math.abs((await page.evaluate(()=>SheepAudio.getStatus())).musicTime-pausedTime)<.03);await page.evaluate(()=>SheepAudio.setPaused(false));await page.waitForFunction(()=>SheepAudio.getStatus().musicPlaying);
await page.locator('#effect').click();await page.waitForFunction(()=>SheepAudio.getStatus().effectsStarted>=1);await page.waitForTimeout(150);s=await page.evaluate(()=>SheepAudio.getStatus());assert.equal(s.lastEffect,'sound/clickBlock');
// Decode the original MP3 bytes through the browser's actual decoder and require non-silent signal.
const data=fs.readFileSync(path.resolve(__dirname,'../assets/audio/sound/crush.mp3'));
const decoded=await page.evaluate(async arr=>{const ctx=new AudioContext();const b=await ctx.decodeAudioData(new Uint8Array(arr).buffer);const v=b.getChannelData(0);let peak=0;for(const n of v)peak=Math.max(peak,Math.abs(n));await ctx.close();return{duration:b.duration,channels:b.numberOfChannels,peak};},[...data]);assert.ok(decoded.duration>.05);assert.ok(decoded.peak>.01);
await page.locator('#disable').click();s=await page.evaluate(()=>SheepAudio.getStatus());assert.equal(s.musicPlaying,false);assert.equal(s.enabled,false);
await page.locator('#start').click();await page.waitForFunction(()=>SheepAudio.getStatus().musicPlaying);
await page.locator('#game').click();await page.waitForFunction(()=>SheepAudio.getStatus().musicTrack==='music/game_begin'&&SheepAudio.getStatus().musicPlaying&&SheepAudio.getStatus().musicDuration>0);
// Jump near the intro boundary; natural playback must advance into the separate looping asset.
await page.evaluate(()=>{document.querySelector('audio[data-sheep-music]').currentTime=document.querySelector('audio[data-sheep-music]').duration-.15;});
await page.waitForFunction(()=>SheepAudio.getStatus().musicTrack==='music/game_cycle'&&SheepAudio.getStatus().musicPlaying,{timeout:10000});
await page.evaluate(()=>SheepAudio.play('not-an-asset'));assert.match((await page.evaluate(()=>SheepAudio.getStatus())).lastError,/未恢复/);
console.log('PASS original audio: home music time advances, original click effect starts, crush MP3 decodes with nonzero signal, mute stops playback, re-enable resumes, game intro transitions to looping track, unavailable sound reports error.');console.log('Decoded crush:',decoded);console.log('No --mute-audio used. This verifies decoding/media progression, not physical speaker audibility.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exit(1)});
