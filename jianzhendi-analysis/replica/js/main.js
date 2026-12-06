/* 坚守阵地 (cybersh) — 启动引导 */
'use strict';

(async function boot() {
  // 1. 配置表
  const res = await fetch('assets/config/_raw.json');
  window.__CYBERSH_CONFIG__ = await res.json();
  ConfigManager.Instance().loadConfig();

  // 2. 存档
  Data.loadData();
  AudioMgr.init();

  // 3. 地图与槽位布局
  await GameMap.load();

  // 4. 初始化各模块
  View.init(document.getElementById('canvas'));
  UI.init();
  GuideOverlay.init();

  const gc = new GameController();
  GameController.instance = gc;
  gc.init(document.getElementById('battle'));
  gc.view = VIEW;
  gc.handler.loadMap();

  // 5. 主循环
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    gc.update(dt);
    View.updateEffects(dt);
    View.updateLightning(dt);
    View.draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // 6. 启动页
  const splash = document.getElementById('splash');
  const splashBtn = document.getElementById('splash_btn');
  if (splashBtn) {
    splashBtn.addEventListener('click', () => {
      splash.style.display = 'none';
      AudioMgr.unlock();
      UI.refreshBuyButtons();
    });
  }
  splash.addEventListener('click', () => AudioMgr.unlock());

  // 7. 调试接口
  window.__game = { gc, Data, ConfigManager, GameConst, View, UI };

  // 跳过教程（调试 / 二次进入）
  window.__skipGuide = function () {
    for (let i = 1; i <= 13; i++) Data.guide.setComplete(i);
    Data.guide.gmae_tip = false;
    // 原版 TowerSlot.index setter：currentGuideID >= 3 时 0 号炮位解锁
    Data.guide.currentGuideID = 13;
    Data.save();
    if (GameController.Instance()) {
      GameController.Instance().pause = false;
      GameController.Instance().refreshSlots();
    }
    UI.guideHide();
  };
})().catch((e) => {
  console.error('boot failed', e, e && e.stack);
  const s = document.getElementById('splash');
  if (s) s.innerHTML = '<h1>加载失败</h1><p>' + (e && e.message ? e.message : e) + '</p>'
    + '<pre style="font-size:10px;color:#8fd3bb;max-width:90vw;white-space:pre-wrap;text-align:left">'
    + (e && e.stack ? e.stack : '') + '</pre>';
});
