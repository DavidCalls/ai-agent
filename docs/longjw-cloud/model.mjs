// Offline business-rule examples only. No HTTP, provider, secrets, storage or cryptography.
// "verified" evidence stands for a server-side verifier result, NEVER a browser field.
import { readFileSync } from 'node:fs'
const catalog = JSON.parse(readFileSync(new URL('./plans.json', import.meta.url), 'utf8'))
const pro = catalog.plans.find(p => p.sku === 'pro_30')
const day = 86400
let passed = 0
function check(condition, name) {
  if (!condition) throw Error(name)
  console.log('PASS', ++passed, name)
}
function fixture() {
  const orders = new Map(), grants = new Map(), trades = new Map(), devices = new Set()
  const active = t => [...grants.values()].some(g => !g.revoked && g.start <= t && t < g.end)
  function create(id, sku = 'pro_30') {
    if (sku !== pro.sku || !pro.sale || orders.has(id)) return false
    orders.set(id, { amount: pro.priceFen, days: pro.periodDays, state: 'pending' })
    return true
  }
  function settle(e, now) {
    const order = orders.get(e.id)
    if (!e.verified || !e.trade || !order || e.amount !== order.amount || !e.paid ||
        e.merchant !== 'demo' || e.provider !== 'alipay') return 'reject'
    if (order.state === 'refunded') return 'revoked'
    if ((order.trade && order.trade !== e.trade) ||
        (trades.has(e.trade) && trades.get(e.trade) !== e.id)) return 'review'
    if (grants.has(e.id)) return 'duplicate'
    const start = Math.max(now, ...[...grants.values()].filter(g => !g.revoked).map(g => g.end))
    order.trade = e.trade
    order.state = 'paid'
    trades.set(e.trade, e.id)
    grants.set(e.id, { start, end: start + day * order.days, revoked: false })
    return 'granted'
  }
  function refund(id, confirmed) {
    const order = orders.get(id)
    if (!confirmed || order?.state !== 'paid') return false
    order.state = 'refunded'
    grants.get(id).revoked = true
    return true
  }
  function activate(id, t) {
    if (!active(t) || (!devices.has(id) && devices.size >= pro.devicesPerSeat)) return false
    devices.add(id)
    return true
  }
  return {create, settle, grants, active, activate, refund,
    revoke: id => devices.delete(id), canStart: (id,t) => active(t) && devices.has(id)}
}
const paid = (id, trade) => ({ id, trade, paid: true, amount: pro.priceFen,
  verified: true, provider: 'alipay', merchant: 'demo' })
const a = paid('a','t1'), b = paid('b','t2')
const f = fixture()
check(!f.create('team','team_30') && f.create('a') && f.create('b'), '仅发售启用的订阅 SKU')
check(!f.active(0) && !f.activate('d1',0), '待支付订单无权益')
check(f.settle({...a, id:'legacy-demo'},0) === 'reject', '旧演示订单不能激活')
for (const patch of [{amount:10},{verified:false},{merchant:'other'},{provider:'other'},{paid:false}]) {
  check(f.settle({...a,...patch},0) === 'reject' && !f.active(0), '拒绝不匹配的支付证据 ' + Object.keys(patch)[0])
}
check(f.settle({...a,source:'query'},0) === 'granted' && f.active(0), '主动查单先到即开通')
check(f.settle({...a,source:'callback'},1) === 'duplicate' && f.grants.size===1, '回调后到不加时')
check(f.settle({...b,trade:'t1'},2) === 'review', '同一交易不可用于另一订单')
check(f.settle({...a,trade:'other'},2) === 'review', '同单不同交易需核对')
check(f.activate('d1',3) && f.activate('d2',3) && !f.activate('d3',3), '设备数量上限')
f.revoke('d1')
check(!f.canStart('d1',4) && f.activate('d3',4), '撤销设备阻止新任务并释放名额')
check(!f.canStart('d2',30*day) && f.canStart('d2',30*day-1), '到期边界不跨期')
check(f.settle(b,5*day)==='granted' && f.grants.get('b').start===30*day &&
      f.active(60*day-1) && !f.active(60*day), '提前购买第二期正确顺延')
check(!f.refund('b',false) && f.active(35*day), '未确认退款不撤权')
check(f.refund('b',true) && f.active(20*day) && !f.active(35*day), '只退第二期保留第一期')
check(f.settle(b,6*day)==='revoked' && !f.refund('b',true), '退款后迟到的通知和重复退款无副作用')
const g = fixture()
g.create('a')
g.create('b')
check(g.settle({...a,source:'callback'},0)==='granted' &&
      g.settle({...a,source:'query'},2)==='duplicate', '回调先到，查单不重复开通')
check(g.settle(b,40*day)==='granted' && g.grants.get('b').start===40*day &&
      !g.active(35*day) && g.active(69*day), '过期续费从新期开通时算')
check(g.refund('a',true) && g.active(69*day), '退款不影响其他已购周期')
console.log(passed + ' checks passed')

