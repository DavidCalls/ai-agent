const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
test('live card fills the complete platform-provided display region', () => {
  let page, requested;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../pages/index/index.js'),'utf8'),{
    Page: definition => {page=definition;},
    tt:{getLiveRoomCardInfo:({success})=>success({liveCardMaxWidth:601,liveCardMaxHeight:947}),createLiveCard:options=>{requested=options;}}
  });
  page.setData = values=>Object.assign(page.data,values);
  page.start();
  assert.equal(requested.width,601);
  assert.equal(requested.height,947);
});
