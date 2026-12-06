const test = require('node:test');
const assert = require('node:assert/strict');
const { StageEngine } = require('../shared/stage-engine');

test('SDK retry does not duplicate gift effects or gift count', () => {
  const stage = new StageEngine();
  const gift = {msg_id:'g1',gift_num:3,nickname:'观众'};
  stage.ingest(gift, 0);
  stage.ingest([gift], 10);
  assert.equal(stage.state.real.gifts, 3);
  assert.equal(stage.state.real.messages, 1);
  assert.equal(stage.state.current.kind, 'gift');
  assert.equal(stage.state.queue.length, 0);
});
test('like threshold carries remainder and triggers only at boundary', () => {
  const stage = new StageEngine({threshold:100});
  stage.ingest({msg_id:'l1',like_num:70}, 0);
  assert.equal(stage.state.current, null);
  stage.ingest({msg_id:'l2',like_num:65}, 1);
  assert.equal(stage.state.progress, 35);
  assert.equal(stage.state.real.likes, 135);
  assert.equal(stage.state.current.kind, 'dance');
});
test('manual previews never change real interaction metrics', () => {
  const stage = new StageEngine();
  stage.preview('funny', 0);
  assert.equal(stage.state.current.source, 'preview');
  assert.deepEqual(stage.state.real, {messages:0,likes:0,gifts:0,comments:0});
});
test('playing effect completes before queued gift starts', () => {
  const stage = new StageEngine({duration:2000});
  stage.preview('dance', 100);
  stage.ingest({msg_id:'g',gift_num:1}, 200);
  assert.equal(stage.state.current.kind, 'dance');
  assert.equal(stage.state.queue[0].kind, 'gift');
  stage.tick(2101);
  assert.equal(stage.state.current.kind, 'gift');
  stage.tick(4102);
  assert.equal(stage.state.current, null);
});
test('invalid quantities do not trigger and comment command is explicit', () => {
  const stage = new StageEngine();
  for (const value of [-1,0,1.2,true,'4']) stage.ingest({msg_id:String(value),gift_num:value},0);
  assert.equal(stage.state.current, null);
  stage.ingest({msg_id:'c1',content:'你好'},0);
  assert.equal(stage.state.current, null);
  stage.ingest({msg_id:'c2',content:'整活'},0);
  assert.equal(stage.state.current.kind,'funny');
});
test('stop clears all scheduled playback and configuration validates', () => {
  const stage = new StageEngine();
  stage.preview('gift',0); stage.preview('dance',1); stage.clear(); stage.tick(100000);
  assert.equal(stage.state.current,null);
  assert.equal(stage.state.queue.length,0);
  assert.throws(()=>stage.configure({threshold:0}),RangeError);
  assert.throws(()=>stage.configure({duration:Infinity}),RangeError);
});
