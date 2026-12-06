const test=require('node:test');
const assert=require('node:assert/strict');
const {StageEngine}=require('../shared/stage-engine');
test('entry welcome uses nickname and suppresses fast re-entry',()=>{
  const engine=new StageEngine();
  assert.equal(engine.enter({userId:'u',nickname:'小龙人'},'live',100).text,'欢迎 小龙人 老板进入直播间');
  assert.equal(engine.enter({userId:'u',nickname:'小龙人'},'live',500),null);
  assert.ok(engine.enter({userId:'u',nickname:'小龙人'},'live',30101));
});
test('preview welcome does not claim real viewer entry',()=>{
  const engine=new StageEngine();
  engine.enter({userId:'demo',nickname:'\n小龙人\t'},'preview',0);
  assert.equal(engine.state.welcome.source,'preview');
  assert.equal(engine.state.real.messages,0);
  assert.equal(engine.state.welcome.text,'欢迎 小龙人 老板进入直播间');
});
