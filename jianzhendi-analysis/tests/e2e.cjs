/* 坚守阵地 (cybersh) — 离线自动化验证
 * 用 Node + Playwright 驱动真实浏览器，模拟完整对局并断言关键规则。
 */
const { chromium } = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const path = require('path');

const URL = process.env.URL || 'http://127.0.0.1:8765/index.html';
const CHROME = process.env.CHROME_PATH;
const CORE = process.env.PLAYWRIGHT_CORE_PATH;

function assert(cond, msg, extra) {
  if (!cond) {
    console.error('FAIL: ' + msg + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : ''));
    process.exitCode = 1;
    return false;
  }
  console.log('ok  : ' + msg);
  return true;
}

(async () => {
  const browser = await chromium.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
  });
  const page = await browser.newPage({ viewport: { width: 480, height: 854 } });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));

  await page.goto(URL + '?t=' + Date.now(), { waitUntil: 'load' });
  await page.waitForFunction('window.__game && window.__game.gc', null, { timeout: 15000 });

  // --- 1. 配置完整性 ---
  const cfg = await page.evaluate(() => {
    const cm = window.__game.ConfigManager.Instance();
    return {
      towers: cm.Towers.length, waves: cm.WaveDatas.length, econ: cm.Economys.length,
      enemies: cm.Enemys.length, levelData: cm.LevelDatas.length, items: cm.Items.length,
      dmgYel: [1, 2, 3, 4, 5].map((l) => cm.getTowerDamage(0, l, 1)),
      dmgGre: [1, 2, 3].map((l) => cm.getTowerDamage(1, l, 1)),
      dmgRed: [1, 2, 3].map((l) => cm.getTowerDamage(2, l, 1)),
      dmgBlu: [1, 2, 3].map((l) => cm.getTowerDamage(3, l, 1)),
      dmgPur5: cm.getTowerDamage(4, 5, 5),
      econ1: cm.getEconomy(1), econ5: cm.getEconomy(5), econ49: cm.getEconomy(49),
    };
  });
  assert(cfg.towers === 60, 'towercfg 60 rows', cfg.towers);
  assert(cfg.waves === 768, 'wave_data_level 768 rows', cfg.waves);
  assert(cfg.econ === 192, 'economy 192 rows', cfg.econ);
  assert(cfg.enemies === 40, 'enemy 40 rows', cfg.enemies);
  assert(JSON.stringify(cfg.dmgYel) === JSON.stringify([5, 7.5, 11, 17, 25]),
    'YEL damage follows 1.5^(lv-1)*base', cfg.dmgYel);
  assert(JSON.stringify(cfg.dmgGre) === JSON.stringify([3, 4.5, 6.8]),
    'GRE damage follows 1.5^(lv-1)*base', cfg.dmgGre);
  assert(Math.round(1.5 ** 4 * 4.2 * 2.84) === cfg.dmgPur5,
    'PUR lv5 damage = 1.5^4 * 4.2 * 2.84 = 60', cfg.dmgPur5);
  assert(cfg.econ1.tower_cost === 4, 'economy wave1 tower_cost = 4', cfg.econ1);
  assert(cfg.econ5.tower_cost === 5, 'economy wave5 tower_cost = 5', cfg.econ5);
  assert(cfg.econ49.tower_cost === 8, 'economy resets at wave 49 (tower_cost 8)', cfg.econ49);

  // --- 2. 地图与路径 ---
  const map = await page.evaluate(() => {
    const g = window.__game; const gc = g.gc;
    return {
      pathLen: gc.pathList.length,
      merge: gc.megreItems.length,
      slots: gc.towerSlots.length,
      first: gc.pathList[0].map((v) => Math.round(v)),
      last: gc.pathList[gc.pathList.length - 1].map((v) => Math.round(v)),
    };
  });
  assert(map.pathLen > 1000, 'map1 path is densely sampled', map.pathLen);
  assert(map.merge === 15, 'map1 has 15 merge slots', map.merge);
  assert(map.slots === 12, 'map1 has 12 battle slots', map.slots);
  assert(map.first[0] === -80 && Math.abs(map.first[1] - 572) < 2,
    'map1 path starts at (-80, 572)', map.first);
  assert(map.last[1] > 560, 'map1 path ends near the base (y~569)', map.last);

  // --- 3. 16 张地图 / 6 关战役 ---
  const allMaps = await page.evaluate(() => {
    const out = {};
    for (let i = 1; i <= 16; i++) {
      const p = window.GameMap.getPathData(i);
      out['map' + i] = p.length;
    }
    for (let i = 1; i <= 6; i++) {
      const lanes = window.MapBattle.getPathData(i);
      out['battle' + i] = lanes.map((l) => l.length);
    }
    return out;
  });
  const mapLens = Object.entries(allMaps).filter(([k]) => k.startsWith('map'));
  assert(mapLens.every(([, v]) => v > 100), 'all 16 maps produce a path', mapLens);
  const battles = Object.entries(allMaps).filter(([k]) => k.startsWith('battle'));
  // 原版 JS 只为 selectedBattleLv 1..5 构建通道（第 6 关 prefab 存在但无路径数据）
  assert(battles.filter(([k]) => k !== 'battle6').every(([, v]) => Array.isArray(v) && v.length >= 1),
    'battle stages 1-5 produce lane paths (original ships 5)', battles);

  // --- 4. 跳过教程并模拟一局 ---
  const play = await page.evaluate(async () => {
    const g = window.__game; const gc = g.gc;
    window.__skipGuide();
    gc.pause = false;
    const log = [];
    // 购买并合成一座 1 级塔，部署到炮位 0
    const econ = g.ConfigManager.Instance().getEconomy(g.Data.user.curwave);
    g.Data.user.enery = 1000;
    gc.handler.buyTower(0);                       // 买黄塔
    const mergeTower = gc.megreItems.find((m) => !m.isEmpty());
    gc.addTower(mergeTower.id, 0, mergeTower.lv);  // 部署到炮位 0
    log.push({ step: 'deploy', tower: gc.towers[0] && gc.towers[0].id, lv: gc.towers[0] && gc.towers[0].lv });

    // 手动推进模拟
    let maxEnemies = 0, damageSeen = 0, kills = 0;
    const startEnery = g.Data.user.enery;
    for (let i = 0; i < 6000; i++) {
      gc.pause = false;
      gc.update(0.016);
      maxEnemies = Math.max(maxEnemies, gc.enemys.length);
      if (gc.enemys[0] && gc.enemys[0].hp < gc.enemys[0].totalHp) damageSeen++;
    }
    log.push({
      step: 'sim',
      maxEnemies,
      damageSeen,
      wave: g.Data.user.curwave,
      waveState: gc.waveController.state,
      eneryDelta: Math.round(g.Data.user.enery - startEnery),
      kills: g.Data.user.task_statistics.KILL_ENEMY,
    });
    return log;
  });

  const deploy = play.find((p) => p.step === 'deploy');
  const sim = play.find((p) => p.step === 'sim');
  assert(deploy && deploy.tower === 0, 'yellow tower deploys to battle slot 0', deploy);
  assert(sim.maxEnemies > 0, 'enemies spawn during the wave', sim);
  assert(sim.damageSeen > 0, 'towers deal damage to enemies', sim);
  assert(sim.kills > 0, 'enemies die and are counted', sim);
  assert(sim.eneryDelta > 0, 'killing enemies grants energy', sim);

  // --- 5. 合成规则 ---
  const merge = await page.evaluate(() => {
    const g = window.__game; const gc = g.gc;
    // 清空合成区，放入两个同 id 同 lv 的塔
    for (const m of gc.megreItems) m.setData(-1);
    gc.megreItems[0].setData(0, 1, true);
    gc.megreItems[1].setData(0, 1, true);
    // 模拟原版的拖拽合并：把 index0 拖到 index1
    const src = gc.megreItems[0], dst = gc.megreItems[1];
    gc.dragTower.dragData = { id: src.id, lv: src.lv, index: src.index, area: 0 };
    const p = { x: dst.view.x, y: dst.view.y };
    gc.onTouchEnd(p, p);
    return {
      m0: { id: gc.megreItems[0].id, lv: gc.megreItems[0].lv },
      m1: { id: gc.megreItems[1].id, lv: gc.megreItems[1].lv },
      towerMaxLv: g.Data.user.towerMaxLv[0],
    };
  });
  assert(merge.m1.lv === 2 && merge.m1.id === 0, 'two level-1 towers merge into level 2', merge);
  assert(merge.m0.id === -1, 'the merged-away slot is cleared', merge);

  // --- 6. 目标选择规则（NEAR / FAR） ---
  const target = await page.evaluate(() => {
    const g = window.__game;
    return {
      gre: g.GameConst.getTowerFindTargetType(1),
      pur: g.GameConst.getTowerFindTargetType(4),
      yel: g.GameConst.getTowerFindTargetType(0),
      red: g.GameConst.getTowerFindTargetType(2),
      blu: g.GameConst.getTowerFindTargetType(3),
      near: g.GameConst.FIND_TARGET.NEAR, far: g.GameConst.FIND_TARGET.FAR,
    };
  });
  assert(target.gre === target.far && target.pur === target.far, 'poison & lightning target FAR', target);
  assert(target.yel === target.near && target.red === target.near && target.blu === target.near,
    'yellow/bomb/ice target NEAR', target);

  // --- 7. 道具公式 ---
  const bomb = await page.evaluate(() => {
    const g = window.__game; const gc = g.gc;
    const out = {};
    // BOMB_0 冰冻：BUFF SLOW, duration 1.5+1*(lv-1), val -(0.4+0.025*(lv-1))
    gc.enemys.length = 0;
    const e = gc.addEnemy(0, 'yel', false);
    gc.useItem(0);
    const b = e.buffList.find((x) => x.type === 1);
    out.slow = b ? { lastTime: b.lastTime, interval: b.interval, val: +b.val.toFixed(4) } : null;
    // BOMB_1 爆炸：totalHp * (0.08+0.01125*(lv-1))
    const e2 = gc.addEnemy(0, 'yel', false);
    const before = e2.hp;
    gc.useItem(1);
    out.boom = { lost: +(before - e2.hp).toFixed(2), totalHp: +e2.totalHp.toFixed(2) };
    return out;
  });
  assert(bomb.slow && bomb.slow.lastTime === 1.5 && bomb.slow.interval === 1,
    'BOMB_0 applies a 1.5s slow with 1s tick', bomb.slow);
  assert(Math.abs(bomb.slow.val + 0.4) < 1e-6, 'BOMB_0 slow magnitude is -0.4 at level 1', bomb.slow);
  assert(Math.abs(bomb.boom.lost - Math.ceil(bomb.boom.totalHp * 0.08)) < 0.01,
    'BOMB_1 deals ceil(8% of total HP) — 原版用 Math.ceil 取整', bomb.boom);

  // --- 8. 存档读写 ---
  const save = await page.evaluate(() => {
    const g = window.__game;
    g.Data.user.curwave = 7;
    g.Data.user.enery = 123;
    g.Data.user.towerStrengthenLv[0] = 3;
    g.Data.save(true);
    const raw = localStorage.getItem(g.GameConst.local_data_key);
    const parsed = JSON.parse(raw);
    return {
      key: g.GameConst.local_data_key,
      hasUser: !!parsed.user,
      curwave: parsed.user && parsed.user._curwave,
      enery: parsed.user && parsed.user._enery,
      hasGuide: !!parsed.guide,
      hasHero: !!parsed.hero,
      hasZhanyi: !!parsed.zhanyi,
    };
  });
  assert(save.key === 'cybe1213cv32201t290', 'save key matches the original', save.key);
  assert(save.curwave === 7 && save.enery === 123, 'save payload carries the user state', save);
  assert(save.hasGuide && save.hasHero && save.hasZhanyi,
    'save payload carries guide/hero/zhanyi sections', save);

  // --- 9. 音效资源 ---
  const audio = await page.evaluate(async () => {
    const names = ['music1', 'music2', 'music3', 'music4', 'sfx_tower_merge', 'sfx_tower_deploy',
      'sfx_victory', 'sfx_boss_warning', 'sfx_item_freeze', 'sfx_UI_click'];
    const out = {};
    for (const n of names) {
      const r = await fetch('assets/audio/' + n + '.mp3');
      out[n] = r.status;
    }
    return out;
  });
  assert(Object.values(audio).every((s) => s === 200), 'all original audio files are served', audio);

  // --- 10. Spine 骨骼资源 ---
  const spine = await page.evaluate(async () => {
    const names = ['yel-turret-34', 'yel-bunker-12', 'gre-poison-12', 'red-boom-12',
      'blu-chill-12', 'pur-chargee-12', 'minibot', 'mega1'];
    const out = {};
    for (const n of names) {
      const a = await fetch('assets/spine/' + n + '.atlas');
      const b = await fetch('assets/spine/' + n + '.json');
      const c = await fetch('assets/spine/' + n + '.png');
      out[n] = a.status + '/' + b.status + '/' + c.status;
    }
    return out;
  });
  assert(Object.values(spine).every((s) => s === '200/200/200'),
    'all spine assets (atlas + skeleton + texture) are served', spine);

  // --- 11. 无外部网络请求 ---
  const external = await page.evaluate(() => performance.getEntriesByType('resource')
    .map((e) => e.name)
    .filter((n) => !n.startsWith(location.origin)));
  assert(external.length === 0, 'no external network requests', external);

  const fatal = errors.filter((e) => !/404|Failed to load resource/.test(e));
  assert(fatal.length === 0, 'no uncaught JS errors', fatal);

  await browser.close();
  console.log(process.exitCode ? '\nSOME CHECKS FAILED' : '\nALL CHECKS PASSED');
})().catch((e) => { console.error(e); process.exit(1); });
