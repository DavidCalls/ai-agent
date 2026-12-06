/* 坚守阵地 (cybersh) — 波次控制器与主控制器
 * WaveController 复刻原版状态机；GameController 复刻原版主循环、
 * 拖拽合成、购买、道具、存档、提示等逻辑。
 */
'use strict';

class WaveController {
  constructor() {
    this.state = 0;
    this.waittingTimeCount = 0;
    this.waveTime = 0;
    this.currentTime = 0;
    this.enemyIndex = 0;
    this.enemyIds = [];
    this.totalEnemy = 0;
    this.conf = null;
    this.showInfo = false;
    // 原版：注册 BOSS_SBU_HP 事件，用于削减 BOSS 血量
    GameEvent.Instance().register(this, GameConst.BOSS_SBU_HP, this.onSubHp.bind(this));
  }

  loadData() {
    const cm = ConfigManager.Instance();
    this.conf = cm.WaveDatas[(Data.user.curwave - 1) % 768];
    const e = [];
    for (let t = 0; t < this.conf.number; t++) e.push({ id: this.conf.enemy, color: this.conf.color });
    if (this.conf.captain !== null && this.conf.captain !== undefined && this.conf.captain !== '') {
      const a = String(this.conf.position).split('_');
      for (let s = 0; s < a.length; s++) {
        const r = parseInt(a[s], 10);
        const l = (!this.conf.cap_color || this.conf.cap_color === '') ? 'yel' : this.conf.cap_color;
        e.splice(r - 1, 1, { id: parseInt(this.conf.captain, 10), color: l });
      }
    }
    this.enemyIds = e;
    this.totalEnemy = this.enemyIds.length;
    this.currentTime = 0;
    this.waittingTimeCount = 0;
    this.enemyIndex = 0;
    this.showInfo = false;
    this.waveTime = 0;
    GameEvent.Instance().dispatch(GameConst.EVENT_REFRESH_WAVE);
    GameEvent.Instance().dispatch(GameConst.EVENT_SHOW_GAME_INFO, '第' + Data.user.curwave + '波');
  }

  fixedUpdate(dt) {
    switch (this.state) {
      case 0:
        this.waittingTimeCount += dt;
        if (this.waittingTimeCount >= 2) { this.state = 1; this.loadData(); }
        break;
      case 1: {
        this.waveTime += dt;
        if (this.waveTime >= 8) GuideManager.checkBombGuide();
        if (this.enemyIndex < this.enemyIds.length) {
          this.currentTime += dt;
          if (this.currentTime >= this.conf.delay) {
            this.currentTime = 0;
            const it = this.enemyIds[this.enemyIndex];
            GameController.Instance().addEnemy(it.id, it.color, Data.user.curwave % 4 === 0);
            this.enemyIndex++;
          }
        } else if (this.enemyIndex === this.totalEnemy && GameController.Instance().enemys.length === 0) {
          GameEvent.Instance().dispatch(GameConst.EVENT_WAVE_END);
          if (Data.user.curwave % 4 === 0) {
            this.state = 3;
            Data.user.needOpenBox = true;
          } else {
            this.state = 2;
          }
          // 原版逗号表达式：(A && B) || curwave++
          // 即：当且仅当 curwave+1===maxWave 且 maxWave===当前 4 波段末波时不自增
          const skip = Data.user.curwave + 1 === Data.user.maxWave
            && Data.user.maxWave === 4 * Math.floor((Data.user.curwave - 1) / 4) + 4;
          if (!skip) Data.user.curwave++;
          if (Data.user.curwave > Data.user.maxWave) Data.user.maxWave = Data.user.curwave;
          Data.save();
        }
        break;
      }
      case 2:
        this.waittingTimeCount += dt;
        if (this.waittingTimeCount >= 3) {
          if (Data.user.curwave % 4 === 0) GameController.Instance().showWarning();
          this.state = 0;
        }
        break;
      case 3:
        this.waittingTimeCount += dt;
        if (this.waittingTimeCount >= 2.5) {
          GameController.Instance().showVictory();
          this.state = -1;
        }
        break;
      default: break;
    }
  }

  filed() {
    GameEvent.Instance().dispatch(GameConst.EVENT_SHOW_GAME_INFO, '第' + Data.user.curwave + '波失败');
    Data.user.curwave = Math.max(4 * Math.floor((Data.user.curwave - 1) / 4) + 1, Data.user.curwave - 1);
    Data.save();
    this.waittingTimeCount = 0;
    this.state = 0;
  }

  challengeBoss() {
    GameController.Instance().showWarning();
    Data.user.curwave = 4 * Math.floor((Data.user.curwave - 1) / 4) + 4;
    Data.save();
    this.waittingTimeCount = 0;
    this.state = 0;
  }

  onSubHp() {
    Data.user.subBossHp = true;
    this.challengeBoss();
  }

  delayToStart() {
    this.waittingTimeCount = 0;
    this.state = 0;
    AudioMgr.playBgSeq();
  }
}

/* ---------- 战役模式波次控制器 ---------- */
class ZhanYiWaveController {
  constructor(battle) {
    this.battle = battle;
    this.state = 0;
    this.waves = [];
    this.curWave = 0;
    this.totalWave = 0;
    this.index = 0;
    this.waveTime = 0;
  }
  loadData() {
    const cm = ConfigManager.Instance();
    this.conf = cm.ZhanYiLevels[Data.user.selectedBattleLv - 1] || [];
    this.waves = [];
    for (const a of this.conf) {
      this.waves[a.wave] = this.waves[a.wave] || [];
      this.waves[a.wave].push(a);
    }
    this.curWave = 0;
    this.totalWave = this.waves.length;
    UI.setText('battle', 'lbl_wave', '第0/' + this.totalWave + '波');
    UI.setText('battle', 'lbl_life', Data.zhanyi.life + '/' + Data.zhanyi.maxLife);
    UI.setText('battle', 'lbl_zhanyi_lv', '等级:' + Data.zhanyi.skill_lv);
  }
  start() {
    this.state = 1;
    this.index = 0;
    this.curWave = 1;
    UI.setText('battle', 'lbl_wave', '第' + this.curWave + '/' + this.totalWave + '波');
  }
  fixedUpdate(dt) {
    const cm = ConfigManager.Instance();
    if (Data.zhanyi.skill_lv < cm.zhanyi_max_level[Data.zhanyi.index]) {
      UI.setText('battle', 'lbl_zhanyi_lv', '等级:' + Data.zhanyi.skill_lv);
    } else {
      UI.setText('battle', 'lbl_zhanyi_lv', '等级:' + Data.zhanyi.skill_lv + '(满级)');
    }
    if (this.state === 1) {
      this.waveTime += dt;
      const row = this.waves[this.curWave - 1][this.index];
      if (row && this.waveTime > row.time) {
        this.index++;
        if (this.index > this.waves[this.curWave - 1].length - 1) {
          this.state = 2;
        } else {
          const first = this.waves[this.curWave - 1][0];
          let hp = first.hp_easy;
          if (Data.zhanyi.nandu === 1) hp = first.hp_medium;
          else if (Data.zhanyi.nandu === 2) hp = first.hp_hard;
          // 原版：传通道索引 gate，由 addEnemy 解析出对应路径
          GameController.Instance().addEnemy(row.enemy, row.color, false, row.gate, hp);
        }
      }
    }
    if (this.state === 2) {
      if (GameController.Instance().enemys.length !== 0) return;
      this.state = 3;
      if (this.curWave < this.totalWave) {
        GameController.Instance().pause = false;
        this.waveTime = 0;
        this.index = 0;
        this.curWave++;
        UI.setText('battle', 'lbl_wave', '第' + this.curWave + '/' + this.totalWave + '波');
        this.state = 1;
      } else {
        UI.open('ZhanYiResultUI', { win: true });
      }
    }
  }
}

/* ---------- Handler（普通 / 战役） ---------- */
class NormalHandler {
  constructor(battle) { this.battle = battle; }
  init() {
    UI.setActive('TopUI', true);
    UI.setActive('TopZhanYiUI', false);
    UI.setActive('BottomUI', true);
    UI.setActive('BottomZhanYiUI', false);
  }
  loadMap() {
    const gc = this.battle;
    const e = Math.floor((Data.user.curwave - 1) % 768 / 48) + 1;
    if (gc.mapIndex === e) return;
    gc.mapIndex = e;
    gc.removeAllEnemy();
    gc.pathList = GameMap.getPathData(e);
    // 原版：外框背景 texture:bg/bg{N}（每 4 张地图换一张）
    const bgN = Math.floor((e - 1) / 4) + 1;
    gc.bgArt = `assets/sprites/texture/${bgN === 1 ? 'bg' : 'bg' + bgN}.png`;
    // 原版：地图美术由 prefab:map{N} 提供
    gc.mapArt = 'assets/sprites/texture/map' + e + '.png';
    // 原版：前景装饰（树丛等）
    gc.frontArt = (GameMap.frontLayouts['map' + e] || []).map((f) => {
      const base = f.name.replace(' copy', '');
      return {
        src: `assets/sprites/texture/${base}.png`,
        x: f.x, y: f.y,
        w: base === 'frontgroudmap2' ? 231 : 187,
        h: base === 'frontgroudmap2' ? 199 : 187,
      };
    });
    gc.setupSlots(e);
    gc.loadInfo();
    GuideManager.start();
  }
  update(dt) { this.battle.waveController.fixedUpdate(dt); }
  moveEnd() {
    this.battle.removeAllEnemy();
    this.battle.waveController.filed();
  }
  buyTower(type) {
    const t = this.battle.getMergeEmptyTower();
    if (!t) return;
    let a = type;
    if (Data.user.nextbuy.left > 0) { a = Data.user.nextbuy.type; Data.user.nextbuy.left--; }
    else if (type === GameConst.TOWER_TYPE.RANDOM) {
      a = Data.user.usingTowers[Math.floor(Math.random() * Data.user.usingTowers.length)];
    }
    t.setData(a, Data.user.baselv, true);
  }
}

class ZhanYiHandler {
  constructor(battle) {
    this.battle = battle;
    this.aidTime = new Array(29).fill(0);
  }
  init() {
    this.waveCon = new ZhanYiWaveController(this.battle);
    UI.setActive('TopUI', false);
    UI.setActive('TopZhanYiUI', true);
    UI.setActive('BottomUI', false);
    UI.setActive('BottomZhanYiUI', true);
    GameEvent.Instance().register(this, GameConst.EVENT.START_BATTLE, this.startBattle.bind(this));
  }
  loadMap() {
    const gc = this.battle;
    gc.pathList = MapBattle.getPathData(Data.user.selectedBattleLv);
    gc.setupSlots(0, true);
    this.loadInfo();
    if (!Data.zhanyi.hasGuide) UI.open('GuideZhanYi');
    GuideManager.start();
  }

  /** 原版 ZhanYiHandler.loadInfo：清空合成区、不读普通模式存档、不触发宝箱 */
  loadInfo() {
    const gc = this.battle;
    for (const o of gc.megreItems) o.setData(-1, 1, true);
    gc.removeAllHero();
    gc.addHero(Data.hero.choosehero + 1);
    GameEvent.Instance().register(gc, GameConst.CHANGE_HERO, function () {
      for (let t = gc.heros.length - 1; t >= 0; --t) {
        if (gc.heros[t].view && gc.heros[t].view.remove) gc.heros[t].view.remove();
        gc.heros.splice(t, 1);
      }
      gc.addHero(Data.hero.choosehero + 1);
    });
    this.waveCon.loadData();
  }
  startBattle() { this.waveCon.start(); }
  moveEnd() {
    Data.zhanyi.life--;
    if (Data.zhanyi.life < 0) Data.zhanyi.life = 0;
    UI.setText('battle', 'lbl_life', Data.zhanyi.life + '/' + Data.zhanyi.maxLife);
    if (Data.zhanyi.life !== 0) return;
    this.battle.pause = true;
    UI.open('ZhanYiResultUI', { win: false });
  }
  buyTower(type) {
    const t = this.battle.getMergeEmptyTower();
    if (!t) return;
    let a = type;
    if (type === GameConst.TOWER_TYPE.RANDOM) {
      a = Data.user.usingTowers[Math.floor(Math.random() * Data.user.usingTowers.length)];
    }
    t.setData(a, Data.zhanyi.base_lv, true);
  }
  update(dt) {
    this.waveCon.fixedUpdate(dt);
    const gc = this.battle;
    if (Data.zhanyi.hasSkill(3)) { this.aidTime[3] += dt; if (this.aidTime[3] > 3) { this.aidTime[3] = 0; gc.createBomb(0); } }
    if (Data.zhanyi.hasSkill(6)) { this.aidTime[6] += dt; if (this.aidTime[6] > 3.1) { this.aidTime[6] = 0; gc.createBomb(1); } }
    if (Data.zhanyi.hasSkill(9)) { this.aidTime[9] += dt; if (this.aidTime[9] > 2.8) { this.aidTime[9] = 0; gc.createBomb(3); } }
    if (Data.zhanyi.hasSkill(10)) { this.aidTime[10] += dt; if (this.aidTime[10] > 3.2) { this.aidTime[10] = 0; gc.createBomb(2); } }
    if (Data.zhanyi.hasSkill(11)) { this.aidTime[11] += dt; if (this.aidTime[11] > 5) { this.aidTime[11] = 0; Data.zhanyi.engry += 40; } }
  }
  checkSkill(id) {
    const gc = this.battle;
    switch (id) {
      case 0:
        Data.zhanyi.base_lv += 1;
        for (const o of gc.megreItems) {
          if (!o.isEmpty() && o.lv < Data.zhanyi.base_lv) o.setData(o.id, Data.zhanyi.base_lv, true);
        }
        break;
      case 1:
        for (const s of gc.towers) if (s) {
          s.addBuff(new BuffData(B.FIRE_DELAY, 9999, 1, -0.5));
          s.addBuff(new BuffData(B.HARM, 9999, 1, -0.2));
        }
        break;
      case 2:
        for (const s of gc.towers) if (s) s.addBuff(new BuffData(B.HARM, 9999, 1, 0.15));
        break;
      case 7: Data.zhanyi.engry += 1000; break;
      case 13:
        for (const h of gc.heros) if (h) h.addBuff(new BuffData(B.HARM, 9999, 1, 0.5));
        break;
      case 15:
        for (const p of gc.towers) if (p) p.addBuff(new BuffData(B.SKILL_DELAY, 9999, 1, -0.3));
        // 原版此处没有 break，会连落到 case 17（同时获得 +20% 射程）
      case 17:
        for (const m of gc.towers) if (m) m.addBuff(new BuffData(B.ATTACK_RANGE, 9999, 1, 0.2));
        break;
      case 23:
        for (const g of gc.heros) if (g) g.addBuff(new BuffData(B.SKILL_DELAY, 9999, 1, -0.15));
        break;
      default: console.error('可能未处理技能', id);
    }
  }
}

/* ---------- GameController ---------- */
class GameController {
  constructor() {
    this.towers = [];
    this.enemys = [];
    this.bullets = [];
    this.heros = [];
    this.megreItems = [];
    this.slotItems = [];
    this.towerSlots = [];
    this.pathList = [];
    this.mapIndex = 0;
    this.pause = false;
    this._delta = 0;
    this._rate = 0.016;
    this.fixedFps = true;
    this.autoMerge = false;
    this.autoMergeCount = 0;
    this.saveTime = 0;
    this.tipTime = 0;
    this.draged = false;
    this.fps = 60;
    this.dragTower = null;
    this.selectedHero = null;
    this.targetPos = null;
    this.loadtowerok = false;
    this.lightnings = [];
  }

  static Instance() { return GameController.instance; }

  init(root) {
    this.root = root;
    this.bg = root.querySelector('#bg');
    this.enemyLayer = root.querySelector('#enemy_layer');
    this.towerLayer = root.querySelector('#tower_layer');
    this.bulletLayer = root.querySelector('#bullet_layer');
    this.effectLayer = root.querySelector('#effect_layer');
    this.damageLayer = root.querySelector('#damage_layer');
    this.groundLayer = root.querySelector('#ground_layer');
    this.mergeLayer = root.querySelector('#merge_layer');
    this.slotLayer = root.querySelector('#slot_layer');
    this.heroLayer = root.querySelector('#hero_layer');
    this.waveController = new WaveController();
    this.handler = Data.user.selectedBattleMode === GameConst.BATTALE_MODE['战役']
      ? new ZhanYiHandler(this) : new NormalHandler(this);
    this.handler.init();
    this.bindTouch();
  }

  bindTouch() {
    const el = this.root.querySelector('#container');
    const pos = (ev) => {
      const r = el.getBoundingClientRect();
      const sx = this.view.w / r.width;
      const sy = this.view.h / r.height;
      return {
        x: (ev.clientX - r.left) * sx - this.view.ox,
        y: (ev.clientY - r.top) * sy - this.view.oy,
      };
    };
    let startPos = null;
    el.addEventListener('pointerdown', (ev) => {
      if (this.pause) return;
      const t = pos(ev);
      startPos = t;
      this.onTouchStart(t);
    });
    el.addEventListener('pointermove', (ev) => {
      if (this.pause) return;
      this.onTouchMove(pos(ev));
    });
    el.addEventListener('pointerup', (ev) => {
      if (this.pause) return;
      this.onTouchEnd(pos(ev), startPos);
      startPos = null;
    });
    el.addEventListener('pointercancel', () => { startPos = null; });
  }

  /* ---- 触摸 ---- */
  onTouchStart(t) {
    this.hideTip();
    const a = this.getTowerByPos(t);
    if (!a) return;
    const area = a[0], item = a[1];
    if (area === GameConst.AREA.MERGE) {
      if (!item.isEmpty() && !item.merging) {
        this.dragTower.dragData = { id: item.id, lv: item.lv, index: item.index, area };
        this.dragTower.view.x = t.x; this.dragTower.view.y = t.y;
        this.dragTower.view.visible = true;
      }
    } else if (area === GameConst.AREA.BATTLE) {
      const tw = this.towers[item.index];
      if (tw) {
        this.dragTower.dragData = { id: tw.id, lv: tw.lv, index: tw.index, area };
        this.dragTower.view.x = t.x; this.dragTower.view.y = t.y;
        this.dragTower.view.visible = true;
      }
    } else if (area === GameConst.AREA.HERO) {
      this.pressPos = t;
      this.selectedHero = item;
      this.targetPos = t;
    }
  }

  onTouchMove(t) {
    if (this.selectedHero) { this.targetPos = t; return; }
    if (!this.dragTower || !this.dragTower.dragData) return;
    if (Math.hypot(t.x - this.dragTower.view.x, t.y - this.dragTower.view.y) > 6) {
      this.draged = true;
      this.dragTower.canDrag = true;
      GameEvent.Instance().dispatch(GameConst.EVENT_SHOW_TRASH, true);
    }
    if (this.dragTower.canDrag) {
      this.dragTower.setData(this.dragTower.dragData.id, this.dragTower.dragData.lv,
        this.dragTower.dragData.area === GameConst.AREA.MERGE, true);
      this.dragTower.view.x = t.x; this.dragTower.view.y = t.y;
    }
  }

  onTouchEnd(t) {
    if (this.selectedHero) {
      this.selectedHero.moveTo(this.targetPos);
      this.selectedHero = null;
      this.hideTip();
      return;
    }
    const o = this.getTowerByPos(t);
    const r = this.dragTower ? this.dragTower.dragData : null;
    if (o && r) {
      this.hideTip();
      const u = r.area, d = o[0], h = o[1];
      if (u === d && h.index === r.index) {
        if (!this.draged && d === GameConst.AREA.BATTLE && this.towers[h.index]) {
          UI.open('TowerDetail', { tower: this.towers[h.index] });
        }
        this.hideDragTower();
        return;
      }
      if (u === GameConst.AREA.MERGE) {
        if (d === GameConst.AREA.MERGE) {
          if (h.isEmpty()) {
            this.megreItems[r.index].setData(-1);
            h.setData(r.id, r.lv, true, true);
          } else if (h.index !== r.index && h.lv === r.lv && h.id === r.id) {
            h.setData(h.id, h.lv + 1, true);
            this.megreItems[r.index].setData(-1);
            AudioMgr.playSFX('sfx_tower_merge');
          } else {
            this.megreItems[r.index].setData(h.id, h.lv, true, true);
            h.setData(r.id, r.lv, true, true);
          }
        } else if (d === GameConst.AREA.BATTLE) {
          const f = this.towers[h.index];
          if (!f) {
            this.megreItems[r.index].setData(-1);
            this.addTower(r.id, h.index, r.lv);
            AudioMgr.playSFX('sfx_tower_deploy');
          } else if (f.id === r.id && f.lv === r.lv) {
            f.remove();
            this.addTower(r.id, h.index, r.lv + 1);
            AudioMgr.playSFX('sfx_tower_merge');
            this.megreItems[r.index].setData(-1);
          } else {
            this.megreItems[r.index].setData(f.id, f.lv, true);
            AudioMgr.playSFX('sfx_tower_deploy');
            f.remove();
            this.addTower(r.id, h.index, r.lv);
          }
        }
      } else if (u === GameConst.AREA.BATTLE) {
        if (d === GameConst.AREA.MERGE) {
          if (h.isEmpty()) {
            h.setData(r.id, r.lv, true);
            this.towers[r.index].remove();
            this.towers[r.index] = null;
          } else if (h.id === r.id && h.lv === r.lv) {
            h.setData(r.id, r.lv + 1, true);
            this.towers[r.index].remove();
            this.towers[r.index] = null;
            AudioMgr.playSFX('sfx_tower_merge');
          } else {
            this.towers[r.index].remove();
            this.addTower(h.id, r.index, h.lv);
            h.setData(r.id, r.lv, true);
          }
        } else if (d === GameConst.AREA.BATTLE) {
          const f = this.towers[h.index];
          if (!f) {
            this.towers[r.index].remove();
            this.towers[r.index] = null;
            this.addTower(r.id, h.index, r.lv);
            AudioMgr.playSFX('sfx_tower_deploy');
          } else if (f.index !== r.index && f.id === r.id && f.lv === r.lv) {
            this.towers[r.index].remove();
            this.towers[r.index] = null;
            this.towers[h.index].remove();
            this.addTower(r.id, h.index, r.lv + 1);
            AudioMgr.playSFX('sfx_tower_merge');
          } else {
            this.towers[r.index].remove();
            this.addTower(f.id, r.index, f.lv);
            AudioMgr.playSFX('sfx_tower_deploy');
            this.towers[f.index].remove();
            this.addTower(r.id, h.index, r.lv);
          }
        }
      }
      this.hideDragTower();
      GameEvent.Instance().dispatch(GameConst.EVENT_DRAG);
    } else {
      // 拖到垃圾桶出售
      const trash = this.root.querySelector('#trash');
      if (trash && r) {
        const rect = trash.getBoundingClientRect();
        const r2 = this.root.querySelector('#container').getBoundingClientRect();
        if (rect.left >= r2.left && rect.right <= r2.right
          && rect.top >= r2.top && rect.bottom <= r2.bottom
          && rect.width > 0 && t.x > rect.left - r2.left && t.x < rect.right - r2.left
          && t.y > rect.top - r2.top && t.y < rect.bottom - r2.top) {
          const econ = ConfigManager.Instance().getEconomy(Data.user.curwave);
          const p = Math.floor(0.9 * econ.tower_cost);
          Data.user.enery += p;
          GameEvent.Instance().dispatch(GameConst.ADD_ENERY_TIP, Math.floor(p));
          if (r.area === GameConst.AREA.BATTLE) {
            this.towers[r.index].remove();
            this.towers[r.index] = null;
          } else {
            this.megreItems[r.index].setData(-1);
          }
          this.hideTip();
          this.hideDragTower();
          return;
        }
      }
      this.hideDragTower();
    }
  }

  hideDragTower() {
    if (!this.dragTower) return;
    this.dragTower.dragData = null;
    this.dragTower.canDrag = false;
    this.dragTower.setData(-1);
    this.dragTower.view.visible = false;
  }

  getTowerByPos(p) {
    for (const h of this.heros) {
      if (h.view && h.view.hit(p)) return [GameConst.AREA.HERO, h];
    }
    for (const m of this.megreItems) {
      if (m.view && m.view.hit(p) && this.slotItems[m.index] && this.slotItems[m.index].state === GameConst.SLOT_STATE.OPEN) {
        return [GameConst.AREA.MERGE, m];
      }
    }
    for (const s of this.towerSlots) {
      if (s.view && s.view.hit(p) && s.valid()) return [GameConst.AREA.BATTLE, s];
    }
    return null;
  }

  /* ---- 布阵 ---- */
  setupSlots(mapIndex, isBattle) {
    const layout = isBattle ? MapBattle.getSlotLayout(Data.user.selectedBattleLv)
      : GameMap.getSlotLayout(mapIndex);
    // 合成区
    this.mergeLayer.innerHTML = '';
    this.slotLayer.innerHTML = '';
    this.towerLayer.innerHTML = '';
    this.megreItems = [];
    this.slotItems = [];
    this.towerSlots = [];
    for (let i = 0; i < layout.merge.length; i++) {
      const p = layout.merge[i];
      const slot = View.createMergeSlot(this.mergeLayer, p, i);
      slot.setData(i);
      this.slotItems.push(slot);
      const tw = createTower(-1);
      tw.index = i;
      tw.area = GameConst.AREA.MERGE;
      tw.view = View.createTower(this.towerLayer, tw, p.x, p.y);
      this.megreItems.push(tw);
      slot.tower = tw;
    }
    for (let i = 0; i < layout.slots.length; i++) {
      const p = layout.slots[i];
      const slot = View.createTowerSlot(this.slotLayer, p, i);
      this.towerSlots.push(slot);
      this.towers[i] = null;
    }
    this.refreshSlots();
    // 拖拽塔
    this.dragTower = createTower(-1);
    this.dragTower.view = View.createTower(this.towerLayer, this.dragTower, 0, 0);
    this.dragTower.view.visible = false;
  }

  /** 原版 TowerSlot.refresh：按波次解锁炮位 */
  refreshSlots() {
    const UNLOCK_WAVE = { 1: 9, 2: 17, 3: 25, 4: 2, 5: 13, 6: 5, 7: 34, 8: 21, 9: 31, 10: 5 };
    const cur = Data.user.curwave;
    for (const slot of this.towerSlots) {
      const i = slot.index;
      if (Data.user.openTowerSlots.indexOf(i) !== -1) { slot.setLock(false); continue; }
      if (i === 0) {
        // 原版 TowerSlot.index setter：currentGuideID >= 3 时 0 号炮位解锁
        if (Data.guide.currentGuideID >= GameConst.GUIDE_STEP.DRAG_TOWER) {
          slot.setLock(false);
          if (Data.user.openTowerSlots.indexOf(i) === -1) Data.user.openTowerSlots.push(i);
        }
      } else if (UNLOCK_WAVE[i] !== undefined && cur >= UNLOCK_WAVE[i]) {
        slot.setLock(false);
        Data.user.openTowerSlots.push(i);
      } else if (i === 11) {
        // 原版：第 12 个炮位在第 37 波解锁，且受 boost_3_endtime 限时
        if (cur >= 37) {
          slot.setLock(false);
          Data.user.openTowerSlots.push(i);
        }
      }
    }
    // 原版：11 号炮位到期失效
    if (this.towerSlots[11]) {
      const expired = cur >= 37 && Utils.getServerTime() > Data.user.boost_3_endtime;
      this.towerSlots[11].setExpire(expired);
    }
    // 原版 SlotItem.onWaveChange：合成槽按波次从 HIDE 变 LOCK
    for (const slot of this.slotItems) {
      const i = slot.index;
      if (slot.state === GameConst.SLOT_STATE.HIDE) {
        const unlock = (i === 9 && cur >= 14)
          || (i === 10 && cur >= 21)
          || (i === 11 && cur >= 27)
          || (i > -12 && cur >= 49);
        if (unlock) Data.user.openMergeSlots[i] = GameConst.SLOT_STATE.LOCK;
      }
      slot.setData(i);
    }
  }

  loadInfo() {
    for (const o of Data.user.megerTowers) {
      const m = this.megreItems[o.pos];
      if (m) m.setData(o.id, o.lv, true);
    }
    for (const o of Data.user.battleTowers) {
      if (o.id !== -1) this.addTower(o.id, o.pos, o.lv);
    }
    this.removeAllHero();
    this.addHero(Data.hero.choosehero + 1);
    if ((Data.user.curwave - 1) % 4 === 0 && Data.user.needOpenBox) {
      const isTera = (Data.user.curwave - 1) % 48 === 0;
      UI.open('OpenBoxUI', { type: isTera ? 'tera' : 'boss' });
    }
    this.loadtowerok = true;
  }

  saveInfo() {
    if (Data.guide.isComplete(1) && Data.user.selectedBattleMode !== GameConst.BATTALE_MODE['战役']) {
      Data.user.battleTowers = [];
      for (let e = 0; e < this.towers.length; e++) {
        const i = this.towers[e];
        if (i) Data.user.battleTowers.push({ id: i.id, lv: i.lv, pos: i.index });
      }
      Data.user.megerTowers = [];
      for (const o of this.megreItems) {
        if (!o.isEmpty()) Data.user.megerTowers.push({ id: o.id, lv: o.lv, pos: o.index });
      }
      Data.save();
    }
  }

  /* ---- 实体 ---- */
  addTower(id, pos, lv = 1) {
    const slot = this.towerSlots[pos];
    if (!slot) return;
    const tw = createTower(id);
    tw.index = pos;
    tw.area = GameConst.AREA.BATTLE;
    tw.view = View.createTower(this.towerLayer, tw, slot.view.x + 2, slot.view.y + 2);
    tw.setData(id, lv);
    this.towers[pos] = tw;
    return tw;
  }

  addEnemy(enemyId, skinColor, isBossWave, gate, fixedHp) {
    // 原版战役模式传的是通道索引（普通模式传 undefined）
    let path = this.pathList;
    if (Array.isArray(gate)) path = gate;
    else if (gate !== undefined && gate !== null && this.pathList && this.pathList[gate]) {
      path = this.pathList[gate];
    }
    const e = new Enemy();
    e.view = View.createEnemy(this.enemyLayer, e, ConfigManager.Instance().Enemys[enemyId]);
    e.setData(enemyId, skinColor, isBossWave, fixedHp, path);
    this.enemys.push(e);
    return e;
  }

  /** 原版 GameController.updateTower：强化等级/基地等级变化后重建塔 */
  updateTower() {
    setTimeout(() => {
      for (const n of this.towers) {
        if (!n) continue;
        if (n.sLv !== Data.user.towerStrengthenLv[n.id]) {
          n.remove();
          this.addTower(n.id, n.index, n.lv);
        } else if (n.lv < Data.user.baselv) {
          n.remove();
          this.addTower(n.id, n.index, Data.user.baselv);
        }
      }
      for (const g of this.megreItems) {
        if (g.isEmpty()) continue;
        if (g.sLv !== Data.user.towerStrengthenLv[g.id]) g.setData(g.id, g.lv, true);
        else if (g.lv < Data.user.baselv) g.setData(g.id, Data.user.baselv, true);
      }
      // 原版 usingTowersCopy 换塔逻辑
      const c = Data.user.usingTowersCopy.slice();
      const r = Data.user.usingTowers.slice();
      for (let l = c.length - 1; l >= 0; l--) {
        const u = r.indexOf(c[l]);
        if (u !== -1) { c.splice(l, 1); r.splice(u, 1); }
      }
      if (c.length === 1 && r.length === 1) {
        const d = c[0], h = r[0];
        for (const m of this.towers) {
          if (m && m.id === d) { m.remove(); this.addTower(h, m.index, m.lv); }
        }
        for (const g of this.megreItems) {
          if (!g.isEmpty() && g.id === d) g.setData(h, g.lv, true);
        }
      }
    }, 200);
  }

  addBullet(sprite, bulletType, target, targetPos, isSkill, tower, offset) {
    const b = new Bullet();
    b.view = View.createBullet(this.bulletLayer, b, sprite);
    const ang = Math.atan2(target.y - tower.y, target.x - tower.x);
    b.view.x = tower.x + offset.x;
    b.view.y = tower.y + offset.y;
    b.flyTo(sprite, bulletType, target, targetPos, (e) => {
      if (isSkill) tower.skillToHurt(e);
      else tower.attackToHurt(e);
    });
    this.bullets.push(b);
    return b;
  }

  addMissile(damage, start, target, center, dir, callback) {
    const m = new Missile();
    m.view = View.createMissile(this.effectLayer, m);
    m.setData2(damage, start, target, center, dir, callback);
    this.effectLayer.appendChild(m.view.el);
    return m;
  }

  addGroundEffect(type, x, y, duration, buff) {
    const g = new GroundEffect();
    g.view = View.createGroundEffect(this.groundLayer, g, type);
    g.view.x = x; g.view.y = y;
    g.setData(type, duration, buff);
    return g;
  }

  addDamage(towerType, delta, x, y) {
    View.createDamage(this.damageLayer, towerType, delta, x, y);
  }

  addLightningChain(tower, target, duration, onTick) {
    return View.createLightning(this.effectLayer, tower, target, duration, onTick);
  }

  getEnemysByRange(x, y, r) {
    const out = [];
    for (const e of this.enemys) {
      if (Math.hypot(e.x - x, e.y - y) <= r) out.push(e);
    }
    return out;
  }

  getEnemyNeighbourByRange(e, r) {
    const out = [];
    const n = this.enemys.indexOf(e);
    let idxs = [];
    if (n !== -1) {
      if (n === 0) idxs = [n + 1, n + 2];
      else if (n === this.enemys.length - 1) idxs = [n - 1, n - 2];
      else idxs = [n + 1, n - 1];
    }
    for (const i of idxs) {
      const s = this.enemys[i];
      if (s && Math.hypot(e.x - s.x, e.y - s.y) < r) out.push(s);
    }
    return out;
  }

  getMergeEmptyTower() {
    for (const a of this.megreItems) if (a.isEmpty() && !a.merging) return a;
    return null;
  }

  hasEmptyPlace() {
    for (const a of this.megreItems) {
      if (a.isEmpty() && !a.merging && this.slotItems[a.index].state === GameConst.SLOT_STATE.OPEN) return true;
    }
    return false;
  }

  getSlotItemByLevel(lv) {
    const out = [];
    for (const o of this.megreItems) if (!o.isEmpty() && o.lv === lv) out.push(this.slotItems[o.index]);
    return out;
  }

  removeEnemy(e) {
    const i = this.enemys.indexOf(e);
    if (i >= 0) this.enemys.splice(i, 1);
  }

  removeAllEnemy() {
    for (const e of this.enemys) e.kill();
    this.enemys = [];
  }

  removeAllHero() {
    this.heroLayer.innerHTML = '';
    this.heros = [];
  }

  addHero(id) {
    const vo = Data.hero.getHero(id);
    if (!vo) return;
    const h = new Hero(id);
    h.view = View.createHero(this.heroLayer, h);
    h.setData(vo);
    this.heros.push(h);
  }

  moveEnd() { this.handler.moveEnd(); }

  useItem(bombType) {
    const t = Data.user.bombs[bombType];
    // 原版普通模式：作用于全体敌人；战役模式：作用于落点 200 半径内
    let targets = this.enemys;
    if (Data.user.selectedBattleMode === GameConst.BATTALE_MODE['战役']) {
      const list = this.enemys;
      if (!list.length) return;
      const e = list[Math.floor(Math.random() * list.length)];
      targets = this.getEnemysByRange(e.x, e.y, 200);
    }
    switch (bombType) {
      case GameConst.BOMB_TYPE.BOMB_0:
        for (const h of targets) {
          h.addBuff(new BuffData(B.SLOW, 1.5 + 1 * (t - 1), 1, -1 * (0.4 + 0.025 * (t - 1)), GameConst.EffectConst.Ice));
        }
        break;
      case GameConst.BOMB_TYPE.BOMB_1:
        for (const c of targets) c.damage(c.totalHp * (0.08 + 0.01125 * (t - 1)), GameConst.TOWER_TYPE.RED);
        break;
      case GameConst.BOMB_TYPE.BOMB_2:
        for (const l of targets) {
          l.addBuff(new BuffData(B.POISON, 8 + 1 * (t - 1), 0.5, l.totalHp * (0.01 + 0.002 * (t - 1))));
        }
        break;
      case GameConst.BOMB_TYPE.BOMB_3:
        for (const u of targets) {
          u.damage(u.totalHp * (0.07 + 0.01 * (t - 1)), GameConst.TOWER_TYPE.PUR);
          const f = 30 + 2.25 * (t - 1);
          if (100 * Math.random() <= f) u.addBuff(new BuffData(B.STUN, 3, 1, -1));
        }
        break;
      default: break;
    }
  }

  createBomb(type) {
    const list = this.enemys;
    if (!list.length) return;
    this.useItem(type);
  }

  showWarning() {
    AudioMgr.playSFX('sfx_boss_warning');
    UI.showBanner('BOSS来袭!', 4);
  }

  showVictory() {
    this.pause = true;
    AudioMgr.playSFX('sfx_victory');
    UI.showBanner('游戏胜利!', 1);
    setTimeout(() => {
      const isTera = (Data.user.curwave - 1) % 48 === 0;
      UI.open('OpenBoxUI', { type: isTera ? 'tera' : 'boss' });
    }, 1000);
  }
  showBattleStartCountDown() {
    let t = 3;
    UI.showBanner('战斗即将开始 ' + t, 3);
    const iv = setInterval(() => {
      t--;
      if (t === 0) { clearInterval(iv); UI.hideBanner(); return; }
      UI.showBanner('战斗即将开始 ' + t, 3);
    }, 1000);
  }

  hideTip() { View.hideTip(); }
  tipMove(a, b) { View.tipMove(a, b); }

  showTip() {
    if (!Data.guide.gmae_tip || !Data.guide.isComplete(1)) return;
    // 找一个空闲炮位
    let empty = -1;
    for (const t of this.towerSlots) {
      if (t.valid() && !this.towers[t.index]) { empty = t.index; break; }
    }
    if (empty !== -1) {
      let best = null, bestLv = -1;
      for (const i of this.megreItems) {
        if (!i.isEmpty() && i.lv > bestLv) { bestLv = i.lv; best = i; }
      }
      if (best) {
        const d = { x: this.towerSlots[empty].view.x, y: this.towerSlots[empty].view.y };
        this.tipMove({ x: best.view.x, y: best.view.y }, d);
        return;
      }
    }
    // 可合成提示（原版：战区塔 与 合成区中「非空且同型同级」的塔）
    for (const g of this.towers) {
      if (!g) continue;
      for (const m of this.megreItems) {
        if (!m.isEmpty() && g.lv === m.lv && g.id === m.id) {
          this.tipMove({ x: m.view.x, y: m.view.y }, { x: g.view.x, y: g.view.y });
          return;
        }
      }
    }
    for (const g of this.towers) {
      if (!g || !this.towerSlots[g.index] || !this.towerSlots[g.index].valid()) continue;
      for (const w of this.towers) {
        if (!w || w === g) continue;
        if (!this.towerSlots[w.index] || !this.towerSlots[w.index].valid()) continue;
        if (g.lv === w.lv && g.id === w.id) {
          this.tipMove({ x: w.view.x, y: w.view.y }, { x: g.view.x, y: g.view.y });
          return;
        }
      }
    }
    for (const G of this.megreItems) {
      if (G.isEmpty()) continue;
      for (const w of this.megreItems) {
        if (!G.isEmpty() && w !== G && G.lv === w.lv && G.id === w.id) {
          this.tipMove({ x: w.view.x, y: w.view.y }, { x: G.view.x, y: G.view.y });
          return;
        }
      }
    }
  }

  autoMergeTower() {
    if (this.fps < 10) return;
    const merge = (a) => {
      if (a.isEmpty() || a.merging) return 'continue';
      for (let n = a.index + 1; n < this.megreItems.length; n++) {
        const b = this.megreItems[n];
        if (b.isEmpty() || b.merging || a.merging) continue;
        if (a.id === b.id && a.lv === b.lv) {
          const ox = a.view.x, oy = a.view.y;
          a.merging = true; b.merging = true;
          this.hideTip();
          setTimeout(() => {
            a.view.x = ox; a.view.y = oy;
            a.setData(-1);
            b.setData(b.id, b.lv + 1, true);
            a.merging = b.merging = false;
            AudioMgr.playSFX('sfx_tower_merge');
          }, 150);
        }
      }
    };
    for (let n = 0; n < this.megreItems.length - 1; n++) merge(this.megreItems[n]);
  }

  update(dt) {
    if (dt > 1) dt = 1;
    this.fps = 1 / dt;
    UI.setText('battle', 'lbl_top_gem', String(Data.user.gem));
    UI.setText('battle', 'lbl_dianchi', String(Data.user.dianchi));
    UI.setText('battle', 'lbl_base_chip', String(Data.user.basechip));
    if (!this.pathList.length) return;
    this.saveTime += dt;
    if (this.saveTime >= 3) { this.saveTime = 0; if (this.loadtowerok) this.saveInfo(); }
    if (this.pause) return;
    if (this.fixedFps) {
      this._delta += dt;
      if (this._delta < this._rate) return;
      if (this._delta > 5 * this._rate) this._delta = 5 * this._rate;
      while (this._delta > this._rate) { this._delta -= this._rate; this.fixedUpdate(this._rate); }
    } else {
      this.fixedUpdate(dt);
    }
    this.autoMerge = Data.user.selectedBattleMode === GameConst.BATTALE_MODE['普通']
      ? Data.user.auto_merge_endtime > Utils.getServerTime()
      : false;
  }

  fixedUpdate(dt) {
    for (const t of this.towers) if (t) t.fixedUpdate(dt);
    for (const e of this.enemys) e.fixedUpdate(dt);
    for (const h of this.heros) if (h.fixedUpdate) h.fixedUpdate(dt);
    this.handler.update(dt);
    for (const b of this.bullets.slice()) b.update(dt);
    for (const e of this.effectLayer.querySelectorAll('.entity')) void e;
    View.updateEffects(dt);
    if (!View.tipActive) {
      this.tipTime += dt;
      if (this.tipTime > 5) { this.tipTime = 0; this.showTip(); }
    }
    if (this.autoMerge) {
      this.autoMergeCount += dt;
      if (this.autoMergeCount > 0.5) { this.autoMergeCount = 0; this.autoMergeTower(); }
    }
  }
}

/* ---------- Hero（原版状态机：IDLE/MOVE/TURN/SEEK/PURSE/ATTACK） ---------- */
const HERO_STATE = {
  NONE: 0, IDLE: 1, MOVE: 2, TURN: 3, WANDER: 4, SEEK: 5, PURSE: 6, ATTACK: 7,
};

class Hero extends GameUnit {
  constructor(id) {
    super();
    this.id = id;
    this.vo = null;
    this.state = HERO_STATE.IDLE;
    this.checkEnemyTime = 1;
    this.skillTime = 0;
    this.attacking = false;
    this.enemyInRange = [];
    this.target_pos = null;
    this.target_angle = 0;
  }

  setData(vo) {
    this.vo = vo;
    this.buffList = [];
    this.buffAnims = {};
    this._attackRange = 220;
    this._moveSpeed = 300;
    this._skillCD = 0;
    if (!vo || !vo.cfg) return;
    // 原版 start()：皮肤按等级分档
    let skin = Math.floor((vo.lv - 1) / 3) + 1;
    skin = skin > 4 ? 4 : skin;
    this.skin = String(skin);
  }

  getDamage() {
    if (!this.vo || !this.vo.cfg) return 0;
    return Data.hero.getHeroDamage(this.vo.cfg.id) * (1 + this.buffVal[B.HARM]);
  }

  hasSkill(id) {
    if (!this.vo) return false;
    for (const s of this.vo.skills) if (s.cfg && s.cfg.id === id) return true;
    return false;
  }

  /** 原版 getSkillID：洗牌技能列表，返回冷却好的技能 id（0 表示没有） */
  getSkillID() {
    if (!this.vo) return 0;
    const shuffled = Utils.shuffle(this.vo.skills.slice());
    for (const a of shuffled) {
      let n = 1;
      // 原版：技能 id % 100 == 0 的技能冷却受 FIRE_DELAY 影响
      if (a.cfg && a.cfg.id % 100 === 0) n = this.buffVal[B.FIRE_DELAY];
      if (a.cfg && a.cfg.type === 1 && Utils.getServerTime() - a.time > 1000 * a.cd * (n + 1)) {
        a.time = Utils.getServerTime();
        return a.cfg.id;
      }
    }
    return 0;
  }

  moveTo(p) {
    if (!p) return;
    this.target_pos = p;
    const t = { x: p.x - this.view.x, y: p.y - this.view.y };
    this.target_angle = Math.atan2(t.y, t.x) * 180 / Math.PI + 90;
    this.attacking = false;
    this.switchState(HERO_STATE.TURN);
  }

  aim() {
    if (!this.enemyInRange.length) return;
    const e = this.enemyInRange[0];
    const dx = e.x - this.view.x, dy = e.y - this.view.y;
    this.view.angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
  }

  switchState(s) {
    if (this.state === s) return;
    this.state = s;
  }

  checkEnemyInRange(dt) {
    this.checkEnemyTime += dt;
    if (this.attacking || this.checkEnemyTime <= 0.02) return;
    this.enemyInRange = [];
    const list = GameController.Instance().enemys;
    for (const n of list) {
      if (!n.isKilling && Math.hypot(this.view.x - n.x, this.view.y - n.y) <= this.attackRange) {
        this.enemyInRange.push(n);
      }
    }
    this.checkEnemyTime = 0;
  }

  updateMove(dt) {
    if (!this.target_pos) return true;
    const dx = this.target_pos.x - this.view.x, dy = this.target_pos.y - this.view.y;
    const d = Math.hypot(dx, dy);
    if (d < this.moveSpeed * dt) {
      this.view.x = this.target_pos.x;
      this.view.y = this.target_pos.y;
      return true;
    }
    this.view.x += (dx / d) * this.moveSpeed * dt;
    this.view.y += (dy / d) * this.moveSpeed * dt;
    return false;
  }

  fixedUpdate(dt) {
    if (this.state === HERO_STATE.NONE) return;
    GameUnit.prototype.fixedUpdate.call(this, dt);
    switch (this.state) {
      case HERO_STATE.MOVE:
        if (this.updateMove(dt)) this.switchState(HERO_STATE.IDLE);
        break;
      case HERO_STATE.TURN:
        this.view.angle += 0.1 * (this.target_angle - this.view.angle);
        if (Math.abs(this.view.angle - this.target_angle) < 3) this.switchState(HERO_STATE.MOVE);
        break;
      case HERO_STATE.SEEK:
        this.checkEnemyInRange(dt);
        this.aim();
        if (this.enemyInRange.length > 0) {
          const a = this.getSkillID();
          if (a !== 0) {
            this.switchState(HERO_STATE.ATTACK);
            this.attacking = true;
            this.useSkill(a, this.enemyInRange[0]);
          }
        } else {
          this.switchState(HERO_STATE.PURSE);
        }
        break;
      case HERO_STATE.IDLE:
        this.switchState(HERO_STATE.SEEK);
        break;
      case HERO_STATE.PURSE: {
        const o = GameController.Instance().enemys[0];
        if (o) {
          const i = 0.5 * this.attackRange;
          const c = 2 * Math.random() * Math.PI;
          const l = { x: o.x + Math.cos(c) * i, y: o.y + Math.sin(c) * i };
          l.x = Math.max(-270, l.x);
          l.x = Math.min(l.x, 270);
          this.moveTo(l);
        }
        break;
      }
      default: break;
    }
  }

  useSkill(skillId, target) {
    if (!target) return;
    target.damage(this.getDamage(), GameConst.TOWER_TYPE.YEL);
  }
}

GameController.instance = null;

window.WaveController = WaveController;
window.ZhanYiWaveController = ZhanYiWaveController;
window.NormalHandler = NormalHandler;
window.ZhanYiHandler = ZhanYiHandler;
window.GameController = GameController;
window.Hero = Hero;
