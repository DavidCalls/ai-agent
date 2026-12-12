const fs = require('fs');
const vm = require('vm');
const assert = require('assert/strict');
const source = fs.readFileSync(process.argv[2], 'utf8');
const recordingCode = source.slice(source.indexOf('function stopTracks('), source.indexOf("$('voice-form').onsubmit"));
function fixture() {
  const elements = new Map();
  const $ = id => { if (!elements.has(id)) elements.set(id, { hidden: true, open: false, files: [], value:'', classList: { add(){}, remove(){} }, removeAttribute(){}, reset(){}, listeners: {}, addEventListener(name, fn){this.listeners[name]=fn;}, showModal(){this.open=true;}, click(){} }); return elements.get(id); };
  const streams = [], recorders = [];
  const context = vm.createContext({ $, state: { recording:null, stream:null, audioFile:null, previewURL:null, captureSession:0 }, URL: { createObjectURL:()=> 'blob:preview', revokeObjectURL(){} }, File: class { constructor(chunks,name,options){this.name=name;this.type=options.type;} }, errorAt(){}, navigator: { mediaDevices: { async getUserMedia(){ const track={stopped:false,stop(){this.stopped=true;}}; const stream={getTracks:()=>[track]}; streams.push(stream); return stream; } } }, MediaRecorder: class { constructor(stream){this.stream=stream;this.state='inactive';this.mimeType='audio/webm';recorders.push(this);} start(){this.state='recording';} stop(){this.state='inactive';} finish(){this.ondataavailable({data:{size:1,type:'audio/webm'}});this.onstop();} } });
  vm.runInContext(recordingCode, context);
  return { $, context, streams, recorders, run:s=>vm.runInContext(s,context) };
}
(async()=> {
  let f=fixture(); f.run('openVoice(0)'); await f.$('record-button').onclick(); const file={name:'chosen.wav'};f.$('voice-file').files=[file];f.$('voice-file').onchange();f.recorders[0].finish();assert.equal(f.context.state.audioFile,file,'stale onstop overwrote selected file');
  f=fixture();f.run('openVoice(0)');await f.$('record-button').onclick();f.$('voice-dialog').open=false;f.$('voice-dialog').listeners.close();f.run('openVoice(1)');f.recorders[0].finish();assert.equal(f.context.state.audioFile,null,'closed session populated reopened dialog');
  f=fixture();f.run('openVoice(0)');await f.$('record-button').onclick();await f.$('record-button').onclick();f.recorders[0].finish();assert.equal(f.context.state.audioFile.name,'recording.webm','normal stop failed to create preview');assert.ok(f.streams[0].getTracks()[0].stopped);
  f=fixture();f.run('openVoice(0)');await f.$('record-button').onclick();await f.$('record-button').onclick();await f.$('record-button').onclick();f.recorders[0].finish();assert.equal(f.context.state.audioFile,null,'previous recorder replaced newer session');assert.equal(f.streams[1].getTracks()[0].stopped,false,'stale callback stopped new stream');f.run('stopRecording()');f.recorders[1].finish();assert.equal(f.context.state.audioFile.name,'recording.webm');
  f=fixture();f.run('openVoice(0)');let resolvePermission;const lateTrack={stopped:false,stop(){this.stopped=true;}};f.context.navigator.mediaDevices.getUserMedia=()=>new Promise(resolve=>{resolvePermission=resolve;});const pending=f.$('record-button').onclick();f.$('voice-file').files=[file];f.$('voice-file').onchange();resolvePermission({getTracks:()=>[lateTrack]});await pending;assert.equal(f.context.state.audioFile,file,'late permission changed selected file');assert.equal(f.recorders.length,0,'late permission started stale recorder');assert.equal(lateTrack.stopped,true,'late permission leaked microphone track');
  console.log('PASS: chosen file preserved; closed session ignored; normal stop previews; stale callback cannot overwrite or stop newer recording; late microphone permission discarded and tracks released.');
})().catch(error=>{console.error(error);process.exitCode=1;});
