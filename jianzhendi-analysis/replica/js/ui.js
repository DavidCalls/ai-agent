/* 坚守阵地 (cybersh) — 界面层
 * 复刻原版窗口体系：TopUI / BottomUI / TopZhanYiUI / BottomZhanYiUI / 弹窗。
 */
'use strict';

const UI = {
  windows: {},
  openStack: [],

  init() {
    this.windows = {
      TopUI: document.getElementById('TopUI'),
      BottomUI: document.getElementById('BottomUI'),
      TopZhanYiUI: document.getElementById('TopZhanYiUI'),
      BottomZhanYiUI: document.getElementById('BottomZhanYiUI'),
      battle: document.getElementById('battle'),
    };
    this.bindTop();
    this.bindBottom();
    this.bindModal();
  },

  setText(scope, id, text) {
    const root = scope === 'battle' ? this.windows.battle : this.windows[scope];
    if (!root) return;
    const el = root.querySelector('#' + id);
    if (el) el.textContent = text;
  },

  setActive(scope, v) {
    const el = this.windows[scope];
    if (el) el.style.display = v ? '' : 'none';
  },

  showBanner(text, seconds) {
    const el = document.getElementById('banner');
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    el.classList.remove('blink');
    void el.offsetWidth;
    el.classList.add('blink');
    clearTimeout(this._bannerTimer);
    if (seconds) {
      this._bannerTimer = setTimeout(() => this.hideBanner(), seconds * 1000);
    }
  },

  hideBanner() {
    const el = document.getElementById('banner');
    if (el) el.style.display = 'none';
  },

  /* ---------- 顶栏 ---------- */
  bindTop() {
    const top = this.windows.TopUI;
    if (!top) return;
    top.querySelectorAll('[data-act]').forEach((el) => {
      el.addEventListener('click', () => this.onAction(el.dataset.act));
    });
  },

  /* ---------- 底栏 ---------- */
  bindBottom() {
    const bottom = this.windows.BottomUI;
    if (!bottom) return;
    bottom.querySelectorAll('[data-act]').forEach((el) => {
      el.addEventListener('click', () => this.onAction(el.dataset.act));
    });
    this.refreshBuyButtons();
  },

  refreshBuyButtons() {
    const gc = GameController.Instance();
    if (!gc) return;
    const econ = ConfigManager.Instance().getEconomy(Data.user.curwave);
    const cost = econ ? econ.tower_cost : 4;
    document.querySelectorAll('#BottomUI .buy-cost').forEach((e) => { e.textContent = cost; });
  },

  onAction(act) {
    const gc = GameController.Instance();
    AudioMgr.playSFX('sfx_UI_click');
    switch (act) {
      case 'buy_yel': this.buyTower(GameConst.TOWER_TYPE.YEL); break;
      case 'buy_gre': this.buyTower(GameConst.TOWER_TYPE.GRE); break;
      case 'buy_red': this.buyTower(GameConst.TOWER_TYPE.RED); break;
      case 'buy_blu': this.buyTower(GameConst.TOWER_TYPE.BLU); break;
      case 'buy_pur': this.buyTower(GameConst.TOWER_TYPE.PUR); break;
      case 'buy_random': this.buyTower(GameConst.TOWER_TYPE.RANDOM); break;
      case 'map': this.open('WorldMapUI'); break;
      case 'shop': this.open('ShopUI'); break;
      case 'tower': this.open('TowerUI'); break;
      case 'base': this.open('BaseHeroUI'); break;
      case 'boost': this.open('BoostUI'); break;
      case 'task': this.open('TaskUI'); break;
      case 'sign': this.open('SignLayer'); break;
      case 'rank': this.open('RankLayer'); break;
      case 'settings': this.open('SettingUI'); break;
      case 'zhanyi': this.open('ZhanYIUI'); break;
      case 'bomb0': this.useBomb(0); break;
      case 'bomb1': this.useBomb(1); break;
      case 'bomb2': this.useBomb(2); break;
      case 'bomb3': this.useBomb(3); break;
      case 'trash': break;
      default: break;
    }
    this.refreshBuyButtons();
  },

  buyTower(type) {
    const gc = GameController.Instance();
    if (!gc) return;
    const econ = ConfigManager.Instance().getEconomy(Data.user.curwave);
    const cost = econ ? econ.tower_cost : 4;
    if (Data.user.enery < cost) {
      this.toast('能量不足');
      AudioMgr.playSFX('sfx_button_click_fail');
      return;
    }
    if (!gc.hasEmptyPlace()) {
      this.toast('没有空位了');
      AudioMgr.playSFX('sfx_button_click_fail');
      return;
    }
    Data.user.enery -= cost;
    Data.user.task_statistics.BUY_TOWER++;
    gc.handler.buyTower(type);
    AudioMgr.playSFX('sfx_tower_deploy');
    this.refreshBuyButtons();
  },

  useBomb(slot) {
    const gc = GameController.Instance();
    if (!gc) return;
    // 原版：使用 user.choosebomb 选中的道具槽
    const type = Data.user.choosebomb[slot];
    if (type === undefined || type === null || type < 0) { this.toast('未选择道具'); return; }
    const lv = Data.user.bombs[type];
    if (!lv) { this.toast('该道具尚未解锁'); return; }
    // 原版：按 bomb_upgrade 配置的冷却（秒）
    const cfg = ConfigManager.Instance().getBombCfg(lv, type);
    const cdMs = 1000 * (cfg ? cfg.cd : 30);
    const last = Data.user.lastUseBombTime[type];
    if (last !== 0 && Utils.getServerTime() - last < cdMs) {
      this.toast('冷却中');
      return;
    }
    gc.useItem(type);
    Data.user.lastUseBombTime[type] = Utils.getServerTime();
    Data.user.hasUseItem = true;
    Data.user.task_statistics.USE_SKILL++;
    AudioMgr.playSFX(type === GameConst.BOMB_TYPE.BOMB_0 ? 'sfx_item_freeze'
      : type === GameConst.BOMB_TYPE.BOMB_3 ? 'sfx_electric_loop' : 'sfx_rocket_explode');
  },

  toast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.style.display = 'none'; }, 1500);
  },

  /* ---------- 弹窗 ---------- */
  bindModal() {
    const layer = document.getElementById('modal_layer');
    layer.addEventListener('click', (e) => {
      if (e.target === layer) this.close();
      const btn = e.target.closest('[data-close]');
      if (btn) this.close();
    });
  },

  open(name, data) {
    const layer = document.getElementById('modal_layer');
    layer.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'modal';
    box.id = 'modal_' + name;
    box.innerHTML = this.modalHtml(name, data);
    layer.appendChild(box);
    layer.style.display = 'flex';
    this.openStack.push(name);
    if (GameController.Instance) GameController.Instance().pause = true;
    box.querySelectorAll('[data-act]').forEach((el) => {
      el.addEventListener('click', () => {
        // 记录附加参数，供 modalAction 使用
        if (el.dataset.skill !== undefined) UI._lastSkillId = el.dataset.skill;
        if (el.dataset.day !== undefined) UI._lastDay = el.dataset.day;
        if (el.dataset.wave !== undefined) UI._lastWave = el.dataset.wave;
        if (el.dataset.type !== undefined) UI._lastType = el.dataset.type;
        this.modalAction(el.dataset.act, name, data);
      });
    });
    return box;
  },

  close() {
    const layer = document.getElementById('modal_layer');
    layer.innerHTML = '';
    layer.style.display = 'none';
    this.openStack.pop();
    if (GameController.Instance) GameController.Instance().pause = false;
  },

  modalAction(act, name, data) {
    AudioMgr.playSFX('sfx_UI_click');
    switch (act) {
      case 'close': this.close(); break;
      case 'openbox_get': {
        // 原版：领取宝箱奖励，并继续下一波
        const isTera = data && data.type === 'tera';
        const rewards = isTera
          ? [{ type: GameConst.ITEM_TYPE.CARDS, num: 3 }, { type: GameConst.ITEM_TYPE.DIANCHI, num: 2000 }]
          : [{ type: GameConst.ITEM_TYPE.CARDS, num: 1 }, { type: GameConst.ITEM_TYPE.DIANCHI, num: 1000 }];
        for (const r of rewards) Data.user.addItemValue(r.type, r.num);
        Data.user.task_statistics.OPEN_BOX++;
        Data.user.needOpenBox = false;
        Data.save();
        const gc = GameController.Instance();
        if (gc && gc.waveController) gc.waveController.delayToStart();
        this.close();
        break;
      }
      case 'choose_skill': {
        // 原版：选择战役技能后回调 checkSkill 并恢复战斗
        const id = parseInt(this._lastSkillId, 10);
        if (data && data.onChoose) data.onChoose(id);
        this.close();
        break;
      }
      case 'sign': {
        const day = parseInt(this._lastDay, 10);
        const table = [
          { type: GameConst.ITEM_TYPE.ENERY, num: () => 30 * (ConfigManager.Instance().getEconomy(Data.user.curwave).tower_cost) },
          { type: GameConst.ITEM_TYPE.DIANCHI, num: () => 300 },
          { type: GameConst.ITEM_TYPE.BASE_CHIP, num: () => 6 },
          { type: GameConst.ITEM_TYPE.GEM, num: () => 100 },
          { type: GameConst.ITEM_TYPE.CARDS, num: () => 5 },
          { type: GameConst.ITEM_TYPE.BOX1, num: () => 1 },
          { type: GameConst.ITEM_TYPE.BOX2, num: () => 1 },
        ];
        const r = table[day % 7];
        Data.user.addItemValue(r.type, r.num());
        Data.user.signinfo.sign_index = day + 1;
        Data.user.signinfo.sign_time = Utils.getServerTime();
        Data.save();
        AudioMgr.playSFX('sfx_upgrade');
        this.close();
        break;
      }
      case 'buy_energy': {
        const E = [{ gem: 10, enery: 100 }, { gem: 20, enery: 250 }, { gem: 40, enery: 600 }];
        const i = Math.min(Data.user.buyEneryTimes, E.length - 1);
        if (Data.user.buyEneryTimes >= E.length) { this.toast('今日已买完'); return; }
        if (Data.user.gem < E[i].gem) { this.toast('钻石不足'); return; }
        Data.user.gem -= E[i].gem;
        Data.user.enery += E[i].enery;
        Data.user.buyEneryTimes++;
        Data.save();
        this.open(name, data);
        break;
      }
      case 'buy_zhanyi': {
        if (Data.user.gem < 100) { this.toast('钻石不足'); return; }
        Data.user.gem -= 100;
        Data.user.zhanyi += 5;
        Data.save();
        this.close();
        break;
      }
      case 'jump_wave': {
        const w = parseInt(this._lastWave, 10);
        if (Data.user.maxWave < w) { this.toast('该区域尚未解锁'); return; }
        Data.user.curwave = w;
        Data.save();
        const gc = GameController.Instance();
        if (gc) {
          gc.mapIndex = 0;
          gc.handler.loadMap();
          gc.waveController.delayToStart();
        }
        this.close();
        break;
      }
      case 'tower_tab': {
        this.open(name, { type: parseInt(this._lastType, 10) });
        break;
      }
      case 'buy_automerge': {
        const now = Utils.getServerTime();
        let end = Data.user.auto_merge_endtime || 0;
        if (end < now) end = now;
        if ((end - now + GameConst.AUTO_MERGE_MINUTE * 60000) / 36e5 >= 4) {
          this.toast('最多累计4小时'); return;
        }
        Data.user.auto_merge_endtime = end + GameConst.AUTO_MERGE_MINUTE * 60000;
        Data.save();
        AudioMgr.playSFX('sfx_upgrade');
        this.close();
        break;
      }
      case 'unlock_slot_free':
      case 'unlock_slot': {
        const slot = data && data.slot;
        if (!slot) { this.close(); break; }
        if (act === 'unlock_slot') {
          if (Data.user.gem < 10) { this.toast('钻石不足'); return; }
          Data.user.gem -= 10;
        }
        Data.user.openMergeSlots[slot.index] = GameConst.SLOT_STATE.OPEN;
        slot.setState(GameConst.SLOT_STATE.OPEN);
        GameEvent.Instance().dispatch(GameConst.EVENT_REFRESH_SLOT);
        Data.save();
        this.close();
        break;
      }
      case 'upgrade_base': {
        const cost = Data.user.getBaseUpgradeInfo();
        if (Data.user.basechip < cost.chip || Data.user.dianchi < cost.dianchi) {
          this.toast('材料不足'); return;
        }
        Data.user.basechip -= cost.chip;
        Data.user.dianchi -= cost.dianchi;
        Data.user.baselv++;
        AudioMgr.playSFX('sfx_base_upgrade');
        GameEvent.Instance().dispatch(GameConst.BASE_UPGRADE);
        this.close();
        break;
      }
      case 'upgrade_tower': {
        const type = data && data.type !== undefined ? data.type : 0;
        const curLv = Data.user.towerStrengthenLv[type];
        // 原版：当前强化等级的配置即「升到下一级」的费用
        const cfg = ConfigManager.Instance().getTowerCfg(curLv, type);
        if (!cfg) { this.toast('已达上限'); return; }
        if (Data.user.towerCards[type] < cfg.card || Data.user.dianchi < cfg.dianchi) {
          this.toast('材料不足'); return;
        }
        Data.user.towerCards[type] -= cfg.card;
        Data.user.dianchi -= cfg.dianchi;
        Data.user.towerStrengthenLv[type] = curLv + 1;
        AudioMgr.playSFX('sfx_upgrade');
        if (GameController.Instance) GameController.Instance().updateTower();
        this.open(name, data);
        break;
      }
      case 'unlock_slot': {
        if (Data.user.gem < 10) { this.toast('钻石不足'); return; }
        Data.user.gem -= 10;
        if (data && data.slot) data.slot.setState(GameConst.SLOT_STATE.OPEN);
        this.close();
        break;
      }
      case 'boost_speed': this.applyBoost(1); break;
      case 'boost_energy': this.applyBoost(2); break;
      case 'boost_slot': this.applyBoost(3); break;
      case 'zhanyi_start': {
        Data.user.selectedBattleMode = GameConst.BATTALE_MODE['战役'];
        Data.user.selectedBattleLv = (data && data.stage ? data.stage : 0) + 1;
        Data.zhanyi.newZhanYi(data && data.stage ? data.stage : 0, data && data.nandu ? data.nandu : 0);
        this.close();
        location.reload();
        break;
      }
      default: break;
    }
  },

  applyBoost(which) {
    const now = Utils.getServerTime();
    const key = 'boost_' + which + '_endtime';
    if (now - Data.user[key] > 0 && (now - Data.user[key]) / 36e5 >= 4) {
      this.toast('最多累计4小时'); return;
    }
    Data.user[key] = now + GameConst.BOOST_MINUTE * 60000;
    if (which === 1) Data.user.task_statistics.BOOST_SPEED++;
    if (which === 2) Data.user.task_statistics.BOOST_ENERGY++;
    if (which === 3) Data.user.task_statistics.EXTRA_SLOT++;
    AudioMgr.playSFX('sfx_upgrade');
    this.close();
  },

  modalHtml(name, data) {
    switch (name) {
      case 'OpenBoxUI': {
        // 原版：宝箱开启后发放奖励，并调用 waveController.delayToStart() 继续下一波
        const isTera = data && data.type === 'tera';
        const cm = ConfigManager.Instance();
        const rewards = [];
        if (isTera) {
          rewards.push({ type: GameConst.ITEM_TYPE.CARDS, num: 3 });
          rewards.push({ type: GameConst.ITEM_TYPE.DIANCHI, num: 2000 });
        } else {
          rewards.push({ type: GameConst.ITEM_TYPE.CARDS, num: 1 });
          rewards.push({ type: GameConst.ITEM_TYPE.DIANCHI, num: 1000 });
        }
        let html = `<h3>${isTera ? '稀有宝箱' : 'BOSS 宝箱'}</h3>
          <p>恭喜通过第 ${Data.user.curwave} 波！</p>
          <ul class="reward-list">`;
        for (const r of rewards) {
          html += `<li>${GameConst.getItemName(r.type) || '奖励'} × ${r.num}</li>`;
        }
        html += `</ul><div class="row"><button data-act="openbox_get" class="primary">领取</button></div>`;
        return html;
      }
      case 'ZhanYiSkillUI': {
        // 原版：从 3 个随机技能中选 1
        const cm = ConfigManager.Instance();
        const pool = cm.zhanyi_skill.slice();
        const picked = [];
        for (let i = 0; i < 3 && pool.length; i++) {
          const idx = Utils.weight(pool.map((s) => (s.id === 0 ? 0.5 : 1))) >= 0
            ? Math.floor(Math.random() * pool.length) : 0;
          picked.push(pool.splice(idx, 1)[0]);
        }
        if (data && data.choices) data.choices = picked;
        let html = '<h3>选择战役技能</h3><div class="skill-list">';
        for (const s of picked) {
          html += `<div class="row"><button data-act="choose_skill" data-skill="${s.id}">`
            + `<b>${s.name}</b><br><small>${s.desc}</small></button></div>`;
        }
        html += '</div>';
        return html;
      }
      case 'ZhanYiResultUI': {
        const win = data && data.win;
        return `<h3>${win ? '战役胜利！' : '战役失败'}</h3>
          <p>击杀敌人：${Data.zhanyi.kill_enemy}</p>
          <p>技能等级：${Data.zhanyi.skill_lv}</p>
          <div class="row"><button data-act="close" class="primary">确定</button></div>`;
      }
      case 'SignLayer': {
        // 原版 SignLayer.getSignValue：7 天循环
        const table = [
          { type: GameConst.ITEM_TYPE.ENERY, num: () => 30 * (ConfigManager.Instance().getEconomy(Data.user.curwave).tower_cost) },
          { type: GameConst.ITEM_TYPE.DIANCHI, num: () => 300 },
          { type: GameConst.ITEM_TYPE.BASE_CHIP, num: () => 6 },
          { type: GameConst.ITEM_TYPE.GEM, num: () => 100 },
          { type: GameConst.ITEM_TYPE.CARDS, num: () => 5 },
          { type: GameConst.ITEM_TYPE.BOX1, num: () => 1 },
          { type: GameConst.ITEM_TYPE.BOX2, num: () => 1 },
        ];
        const idx = Data.user.signinfo.sign_index % 7;
        const r = table[idx];
        let html = '<h3>每日签到</h3><p>今天是第 ' + (idx + 1) + ' 天</p>';
        for (let i = 0; i < 7; i++) {
          html += `<div class="row"><button data-act="sign" data-day="${i}" class="${i === idx ? 'primary' : ''}">`
            + `第${i + 1}天：${GameConst.getItemName(table[i].type) || '奖励'}</button></div>`;
        }
        html += '<div class="row"><button data-act="close">关闭</button></div>';
        return html;
      }
      case 'TaskUI': {
        const cm = ConfigManager.Instance();
        const st = Data.user.task_statistics;
        let html = '<h3>每日任务</h3>';
        for (const t of cm.DailyQuests) {
          const cur = st[t.type] || 0;
          html += `<div class="row"><button data-act="close">${t.desc || t.type}：${cur}</button></div>`;
        }
        html += '<div class="row"><button data-act="close">关闭</button></div>';
        return html;
      }
      case 'ShopUI': {
        // 原版：钻石换能量（每日限 3 次）+ 商店刷新 + 战役代币
        const cm = ConfigManager.Instance();
        const E = [
          { gem: 10, enery: 100 }, { gem: 20, enery: 250 }, { gem: 40, enery: 600 },
        ];
        const i = Math.min(Data.user.buyEneryTimes, E.length - 1);
        return `<h3>商店</h3>
          <p>钻石：${Data.user.gem}　电池：${Data.user.dianchi}　基地碎片：${Data.user.basechip}</p>
          <p>今日已购买能量 ${Data.user.buyEneryTimes} 次（每日上限 ${E.length} 次）</p>
          <div class="row"><button data-act="buy_energy" class="primary">${E[i].gem} 钻石 → ${E[i].enery} 能量</button></div>
          <div class="row"><button data-act="buy_zhanyi">100 钻石 → 5 战役代币</button></div>
          <div class="row"><button data-act="close">关闭</button></div>`;
      }
      case 'WorldMapUI': {
        // 原版：16 个区域，可跳转到已解锁区域的起始波次
        let html = '<h3>世界地图</h3><p>当前波次：第 ' + Data.user.curwave + ' 波（最高 ' + Data.user.maxWave + ' 波）</p>';
        for (let i = 0; i < 16; i++) {
          const start = i * 48 + 1;
          const unlocked = Data.user.maxWave >= start;
          html += `<div class="row"><button data-act="jump_wave" data-wave="${start}" ${unlocked ? '' : 'disabled'}>`
            + `区域 ${i + 1}（第 ${start}-${start + 47} 波）${unlocked ? '' : ' 🔒'}</button></div>`;
        }
        html += '<div class="row"><button data-act="close">关闭</button></div>';
        return html;
      }
      case 'BaseHeroUI': {
        const cost = Data.user.getBaseUpgradeInfo();
        return `<h3>基地 / 炸弹 / 英雄</h3>
          <p>基地等级：${Data.user.baselv}</p>
          <p>升级消耗：基地碎片 ${cost.chip} + 电池 ${cost.dianchi}</p>
          <p>电池（炸弹）：${JSON.stringify(Data.user.bombs)}</p>
          <p>英雄碎片：${JSON.stringify(Data.hero.hero_cards)}</p>
          <div class="row"><button data-act="upgrade_base" class="primary">升级基地</button>
          <button data-act="close">关闭</button></div>`;
      }
      case 'TowerUI': {
        const type = data && data.type !== undefined ? data.type : 0;
        const lv = Data.user.towerStrengthenLv[type];
        // 原版：当前等级的配置 = 升下一级的费用
        const cfg = ConfigManager.Instance().getTowerCfg(lv, type);
        const names = ['黄塔', '剧毒塔', '轰炸机', '冰塔', '闪电塔'];
        let tabs = '<div class="row">';
        for (let t = 0; t < 5; t++) {
          tabs += `<button data-act="tower_tab" data-type="${t}" class="${t === type ? 'primary' : ''}">${names[t]}</button>`;
        }
        tabs += '</div>';
        return `<h3>炮塔强化</h3>${tabs}
          <p>类型：${names[type]}</p>
          <p>强化等级：${lv}（碎片 ${Data.user.towerCards[type]}）</p>
          ${cfg ? `<p>升到 ${lv + 1} 级：碎片 ${cfg.card} + 电池 ${cfg.dianchi}</p>` : '<p>已达最高等级</p>'}
          <div class="row">${cfg ? '<button data-act="upgrade_tower" class="primary">升级</button>' : ''}
          <button data-act="close">关闭</button></div>`;
      }
      case 'BoostUI': {
        return `<h3>增益</h3>
          <p>最多累计 4 小时，每次激活 ${GameConst.BOOST_MINUTE} 分钟</p>
          <div class="row">
            <button data-act="boost_speed" class="primary">双倍射速</button>
            <button data-act="boost_energy" class="primary">双倍能量</button>
            <button data-act="boost_slot" class="primary">额外炮台</button>
            <button data-act="close">关闭</button>
          </div>`;
      }
      case 'GuideZhanYi': {
        return `<h3>欢迎来到战役</h3>
          <p>战役是产出英雄碎片的地方。</p>
          <div class="row"><button data-act="close" class="primary">开始游戏吧</button></div>`;
      }
      case 'BuyAutoMergeUI': {
        return `<h3>自动合成</h3>
          <p>开启后合成区中同型同级的塔会自动合并，持续 ${GameConst.AUTO_MERGE_MINUTE} 分钟。</p>
          <div class="row"><button data-act="buy_automerge" class="primary">开启</button>
          <button data-act="close">关闭</button></div>`;
      }
      case 'FreeSlotUI': {
        const slot = data && data.slot;
        const isFree = slot && slot.index === 9;
        return `<h3>解锁合成槽</h3>
          <p>解锁一个额外的合成槽位。</p>
          <div class="row">
            ${isFree ? '<button data-act="unlock_slot_free" class="primary">免费解锁</button>' : ''}
            <button data-act="unlock_slot" class="primary">10 钻石解锁</button>
            <button data-act="close">关闭</button>
          </div>`;
      }
      case 'TowerDetail': {
        const t = data && data.tower;
        if (!t) return '<h3>炮塔</h3><div class="row"><button data-act="close">关闭</button></div>';
        const dmg = ConfigManager.Instance().getTowerDamage(t.conf.type, t.lv);
        return `<h3>炮塔 Lv.${t.lv}</h3>
          <p>伤害：${dmg}</p>
          <p>射速：${Math.ceil((Data.user.isDoubleFireRate() ? 2 : 1) / t.conf.fire_rate * 10) / 10} /秒</p>
          <p>射程：${Math.round(t.attackRange)}</p>
          <div class="row"><button data-act="close">关闭</button></div>`;
      }
      case 'ZhanYIUI': {
        const st = Data.zhanyi.stage_info;
        let rows = '';
        for (let i = 0; i < 6; i++) {
          const info = st.find((x) => x.index === i) || { star_easy: 0, star_nomal: 0, star_hard: 0 };
          rows += `<div class="row"><button data-act="zhanyi_start" data-stage="${i}" data-nandu="0">战役 ${i + 1}（简单 ★${info.star_easy}）</button></div>`;
        }
        return `<h3>战役</h3>
          <p>战役拥有独立能量与技能系统，失败会扣除生命（当前 ${Data.zhanyi.life}/${Data.zhanyi.maxLife}）。</p>
          ${rows}
          <div class="row"><button data-act="close">关闭</button></div>`;
      }
      default:
        return `<h3>${name}</h3><div class="row"><button data-act="close">关闭</button></div>`;
    }
  },
};

/* ---------- 教程 ---------- */
function GuideManager() {
  this.instance = null;
  this.guideID = 0;
  this.step = 1;
  this.steps = null;
}
GuideManager.start = function () {
  if (!GuideManager.instance) GuideManager.instance = new GuideManager();
  GuideManager.instance.checkGuide();
};
GuideManager.checkBombGuide = function () {
  if (!GuideManager.instance) return;
  const i = GuideManager.instance;
  if (Data.user.curwave === 45 && !Data.guide.isComplete(GameConst.GUIDE_STEP.USE_ITEM)) {
    i.doGuide(GameConst.GUIDE_STEP.USE_ITEM);
  }
};
Object.assign(GuideManager.prototype, {
  checkGuide() {
    const G = GameConst.GUIDE_STEP;
    const cur = Data.user.curwave;
    const done = (id) => Data.guide.isComplete(id);
    if (cur === 1) {
      if (!done(G.BUY_FOUR_TOWER)) return this.doGuide(G.BUY_FOUR_TOWER);
      if (!done(G.MERGE_TOWER)) return this.doGuide(G.MERGE_TOWER);
      if (!done(G.DRAG_TOWER)) return this.doGuide(G.DRAG_TOWER);
    }
    if (cur === 13 && !done(G.UPGRADE_BASE)) return this.doGuide(G.UPGRADE_BASE);
    if (cur === 14 && !done(G.BUY_SLOT)) return this.doGuide(G.BUY_SLOT);
    if (cur === 3 && !done(G.AUTO_MERGE)) return this.doGuide(G.AUTO_MERGE);
    if (cur === 4 && !done(G.OPEN_TRASH_GUIDE)) return this.doGuide(G.OPEN_TRASH_GUIDE);
    if (cur === 21 && !done(G.UPGRADE_TOWER)) return this.doGuide(G.UPGRADE_TOWER);
    if (cur === 22 && !done(G.OPEN_BOOST)) return this.doGuide(G.OPEN_BOOST);
    if (cur === 29 && !done(G.OPEN_SHOP)) return this.doGuide(G.OPEN_SHOP);
    if (cur === 37 && !done(G.OPEN_EXTRA_SLOT)) return this.doGuide(G.OPEN_EXTRA_SLOT);
    if (cur === 41 && !done(G.OPEN_DOUBEL_ENGRY)) return this.doGuide(G.OPEN_DOUBEL_ENGRY);
  },

  doGuide(id) {
    if (this.guideID === id) return;
    this.guideID = id;
    this.step = 1;
    this.steps = GuideConfig.guideData[id] || null;
    if (!this.steps) return;
    this.doStep(1);
  },

  doStep(n) {
    if (!this.steps || n > this.steps.length) return;
    const cfg = this.steps[n - 1];
    const gc = GameController.Instance();
    switch (cfg.type) {
      case 1: // 箭头
        UI.guideArrow(cfg);
        break;
      case 2: // 对话
        UI.guideTalk(cfg);
        break;
      case 3: // 等待购买 4 个塔
        this.wait(() => Data.user.task_statistics.BUY_TOWER >= 4);
        break;
      case 5: // 遮罩
        UI.guideMask(cfg);
        break;
      case 6: // 合成演示
        this.mergeDemo();
        break;
      case 7: // 拖拽演示
        this.dragDemo();
        break;
      case 8: // 等待窗口打开
        this.wait(() => UI.openStack.indexOf(cfg.win) !== -1);
        break;
      case 9: // 等待基地升级
        this.wait(() => Data.user.baselv === 2);
        break;
      case 10: UI.guideHide(); break;
      case 11: if (gc) gc.pause = cfg.value === 1; break;
      case 12: this.wait(() => Data.user.towerStrengthenLv[0] >= 2); break;
      case 13:
        Data.guide.setComplete(this.guideID);
        Data.save();
        this.checkGuide();
        break;
      case 14: setTimeout(() => this.next(), (cfg.value || 1) * 1000); break;
      case 15: UI.open(cfg.win); break;
      case 16: {
        // 原版：cfg.win 可能是 "prefab:gameui/FreeSlotUI"，取最后一段作为窗口名
        const win = (cfg.win || '').split('/').pop();
        this.wait(() => UI.openStack.indexOf(win) !== -1);
        break;
      }
      case 17: this.wait(() => Data.user.hasBuyFreeBox); break;
      case 18: this.wait(() => Data.user.hasUseItem); break;
      case 19: this.wait(() => UI.openStack.length === 0); break;
      default: break;
    }
    if (cfg.next) this.next();
  },

  next() { this.doStep(++this.step); },

  wait(cond) {
    const iv = setInterval(() => {
      if (cond()) { clearInterval(iv); this.next(); }
    }, 200);
  },

  mergeDemo() {
    const gc = GameController.Instance();
    const items = gc.getSlotItemByLevel(1);
    if (items.length >= 2) {
      const a = items[0], b = items[1];
      UI.animateTo(a, b, 400, () => {
        gc.megreItems[b.index].setData(b.id, b.lv + 1, true);
        gc.megreItems[a.index].setData(-1);
      });
    }
    setTimeout(() => this.next(), 500);
  },

  dragDemo() {
    const gc = GameController.Instance();
    const items = gc.getSlotItemByLevel(3);
    if (items.length >= 1 && gc.towerSlots[0]) {
      UI.animateTo(items[0], gc.towerSlots[0].view, 600, () => {
        gc.showBattleStartCountDown();
      });
    }
    setTimeout(() => this.next(), 700);
  },
});

/* 教程步骤表（复刻原版 GuideConfig 的行为序列） */
const GuideConfig = {
  guideData: {
    1: [ // BUY_FOUR_TOWER
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [0, 220] },
      { type: 5, node: 'BottomUI', rect: [0, 50, 280, 200], opacity: 200 },
      { type: 3 },
      { type: 13 },
    ],
    2: [ // MERGE_TOWER
      { type: 11, value: 1 },
      { type: 1, node: 'TopUI', offset: [0, -260] },
      { type: 5, node: 'mergerArea', rect: [0, 130, 280, 280], opacity: 200 },
      { type: 6 },
      { type: 13 },
    ],
    3: [ // DRAG_TOWER
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [0, 360] },
      { type: 5, node: 'mergerArea', rect: [0, 130, 280, 280], opacity: 200 },
      { type: 7 },
      { type: 10 },
      { type: 14, value: 3 },
      { type: 11, value: 0 },
      { type: 13 },
    ],
    4: [ // UPGRADE_BASE
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [280, 140] },
      { type: 2, talk: '点击此处升级基地' },
      { type: 5, node: 'btn_skill', rect: [0, 0, 120, 90], opacity: 200 },
      { type: 15, win: 'BaseHeroUI' },
      { type: 10 },
      { type: 1, node: 'btn_upgrade_base', offset: [0, 140] },
      { type: 5, node: 'btn_upgrade_base', rect: [0, 0, 194, 69] },
      { type: 9 },
      { type: 2, talk: '点击关闭基地' },
      { type: 5, node: 'btn_close_sub', rect: [0, 0, 200, 100] },
      { type: 19, win: 'BaseHeroUI' },
      { type: 10 },
      { type: 13 },
    ],
    5: [{ type: 11, value: 1 }, { type: 13 }],           // OPEN_TRASH_GUIDE
    6: [                                                 // BUY_SLOT
      { type: 11, value: 1 },
      { type: 1, node: 'TopUI', offset: [0, -300] },
      { type: 1, node: 'mergerArea', offset: [-88, 55] },
      { type: 16, win: 'prefab:gameui/FreeSlotUI' },
      { type: 10 },
      { type: 13 },
    ],
    7: [                                                 // UPGRADE_TOWER
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [140, 140] },
      { type: 2, talk: '点击此处升级塔' },
      { type: 5, node: 'btn_tower', rect: [0, 0, 120, 90] },
      { type: 15, win: 'TowerUI' },
      { type: 10 },
      { type: 1, node: 'button-yellow', offset: [0, 140] },
      { type: 2, talk: '把塔升到2级' },
      { type: 5, node: 'button-yellow', rect: [0, 0, 194, 69] },
      { type: 12 },
      { type: 10 },
      { type: 13 },
    ],
    8: [                                                 // OPEN_BOOST
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [-280, 280] },
      { type: 2, talk: '点击激活双倍射速' },
      { type: 5, node: 'boost-turbo', rect: [0, 0, 91, 100] },
      { type: 16, win: 'prefab:gameui/BoostUI' },
      { type: 10 },
      { type: 13 },
    ],
    9: [                                                 // OPEN_SHOP
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [-280, 180] },
      { type: 2, talk: '商店已经开启，我们去看看吧!' },
      { type: 5, node: 'btn_shop', rect: [0, 0, 120, 90], opacity: 255 },
      { type: 15, win: 'ShopUI' },
      { type: 10 },
      { type: 1, node: 'btnbuy', offset: [0, 190] },
      { type: 2, talk: '点击购买' },
      { type: 5, node: 'btnbuy', rect: [0, 95, 172, 63] },
      { type: 17 },
      { type: 10 },
      { type: 13 },
    ],
    10: [                                                // OPEN_EXTRA_SLOT
      { type: 11, value: 1 },
      { type: 1, node: 'ExtraTowerSlot', offset: [0, 100] },
      { type: 2, talk: '点击激活额外炮台!' },
      { type: 5, node: 'ExtraTowerSlot', rect: [0, 0, 78, 33] },
      { type: 16, win: 'prefab:gameui/BoostUI' },
      { type: 10 },
      { type: 13 },
    ],
    11: [                                                // OPEN_DOUBEL_ENGRY
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [-180, 280] },
      { type: 2, talk: '点击激活双倍能量' },
      { type: 5, node: 'boost-speed', rect: [0, 0, 91, 100] },
      { type: 16, win: 'prefab:gameui/BoostUI' },
      { type: 10 },
      { type: 13 },
    ],
    12: [                                                // USE_ITEM
      { type: 11, value: 1 },
      { type: 1, node: 'BottomUI', offset: [180, 280] },
      { type: 2, talk: '点击使用炸弹' },
      { type: 5, node: 'btn_skill1', rect: [0, 0, 79, 79] },
      { type: 18 },
      { type: 10 },
      { type: 11, value: 0 },
      { type: 13 },
    ],
    13: [                                                // AUTO_MERGE
      { type: 11, value: 1 },
      { type: 1, node: 'automerge', offset: [0, 80] },
      { type: 2, talk: '点击激活自动合成' },
      { type: 5, node: 'automerge', rect: [0, 0, 108, 37] },
      { type: 16, win: 'prefab:gameui/BuyAutoMergeUI' },
      { type: 10 },
      { type: 13 },
    ],
  },
};

UI.guideArrow = function (cfg) { GuideOverlay.showArrow(cfg); };
UI.guideTalk = function (cfg) { GuideOverlay.showTalk(cfg); };
UI.guideMask = function (cfg) { GuideOverlay.showMask(cfg); };
UI.guideHide = function () { GuideOverlay.hide(); };
UI.animateTo = function (from, to, ms, done) { GuideOverlay.animateTo(from, to, ms, done); };

const GuideOverlay = {
  el: null,
  arrow: null,
  talk: null,
  mask: null,

  init() {
    this.el = document.getElementById('guide_overlay');
    this.arrow = document.getElementById('guide_arrow');
    this.talk = document.getElementById('guide_talk');
    this.mask = document.getElementById('guide_mask');
  },

  showArrow(cfg) {
    const target = this.findTarget(cfg.node);
    if (!target) return;
    this.arrow.style.display = 'block';
    this.arrow.style.left = target.x + 'px';
    this.arrow.style.top = target.y + 'px';
    this.arrow.style.transform = `rotate(${cfg.angle || 0}deg)`;
  },

  showTalk(cfg) {
    const target = this.findTarget(cfg.node);
    if (!target) return;
    this.talk.style.display = 'block';
    this.talk.textContent = cfg.talk || '';
    this.talk.style.left = target.x + 'px';
    this.talk.style.top = (target.y - 60) + 'px';
  },

  showMask(cfg) {
    this.mask.style.display = 'block';
    this.mask.style.opacity = String((cfg.opacity !== undefined ? cfg.opacity : 200) / 255);
  },

  hide() {
    this.arrow.style.display = 'none';
    this.talk.style.display = 'none';
    this.mask.style.display = 'none';
  },

  findTarget(name) {
    if (!name) return null;
    const el = document.getElementById(name) || document.querySelector('.' + name);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const host = document.getElementById('battle').getBoundingClientRect();
    return { x: r.left - host.left + r.width / 2, y: r.top - host.top + r.height / 2 };
  },

  animateTo(from, to, ms, done) {
    const host = document.getElementById('battle').getBoundingClientRect();
    const a = { x: View.sx(from.x ?? from.view.x), y: View.sy(from.y ?? from.view.y) };
    const b = { x: View.sx(to.x ?? to.view.x), y: View.sy(to.y ?? to.view.y) };
    const el = document.getElementById('guide_arrow');
    el.style.display = 'block';
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      el.style.left = (a.x + (b.x - a.x) * k) + 'px';
      el.style.top = (a.y + (b.y - a.y) * k) + 'px';
      if (k < 1) requestAnimationFrame(step);
      else if (done) done();
    };
    requestAnimationFrame(step);
  },
};

window.UI = UI;
window.GuideManager = GuideManager;
window.GuideConfig = GuideConfig;
window.GuideOverlay = GuideOverlay;
