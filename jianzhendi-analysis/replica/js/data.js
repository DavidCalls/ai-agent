/* 坚守阵地 (cybersh) — 数据层
 * 逐字复刻原版 UserModel / HeroModel / ZhanYiModel / GuideModel / Data 的存档逻辑。
 * 存档键：localStorage["cybe1213cv32201t290"]
 */
'use strict';

const T = GameConst.TOWER_TYPE;

/* ---------- 事件总线（原版 GameEvent） ---------- */
class GameEvent {
  constructor() { this.eventHash = {}; }
  register(owner, type, callback) {
    if (!this.eventHash[type]) this.eventHash[type] = [];
    this.eventHash[type].push({ owner, type, callback });
  }
  unregister(owner, type) {
    const list = this.eventHash[type];
    if (!list) return;
    for (let i = list.length - 1; i >= 0; --i) {
      if (list[i].owner === owner) list.splice(i, 1);
    }
  }
  dispatch(type, ...args) {
    const list = this.eventHash[type];
    if (!list) return;
    for (const item of list.slice()) {
      try { item.callback.apply(item.owner, args); } catch (e) { console.error(e); }
    }
  }
  clearAll() { this.eventHash = {}; }
}
GameEvent.instance = null;
GameEvent.Instance = function () {
  if (!GameEvent.instance) GameEvent.instance = new GameEvent();
  return GameEvent.instance;
};

/* ---------- UserModel ---------- */
const USER_PERSIST = [
  'nickName', 'avatarUrl', 'openid', '_curwave', 'lastgiftboxtime',
  'boost_1_endtime', 'boost_2_endtime', 'boost_3_endtime', 'auto_merge_endtime',
  'bombs', 'choosebomb', 'lastUseBombTime', 'refreshids', 'lastrefreshtime',
  'firstBoostTime', 'buyEneryTimes', 'zhanyi', 'fanyindui_value', 'tasks', 'gettasktime',
  'lastGetCitizenGift', 'fenglu', 'maxWave', 'nextbuy', 'invite_draw_info',
  'task_statistics', 'storeup', 'baselv', 'signinfo', '_enery', 'dianchi', 'basechip',
  'towerStrengthenLv', 'towerMaxLv', 'towerCards', 'usingTowers', 'megerTowers',
  'battleTowers', 'openMergeSlots', 'openTowerSlots', '_needOpenBox', 'lastlogintime',
  'onlineTime', 'drawed_online_reward_ids', '_gem', '_serverTime',
];

class UserModel {
  constructor() {
    this.js_code = '';
    this.nickName = '';
    this.avatarUrl = '';
    this.openid = '';
    this._curwave = 1;
    this.lastgiftboxtime = 0;
    this.boost_1_endtime = 0;
    this.boost_2_endtime = 0;
    this.boost_3_endtime = 0;
    this.auto_merge_endtime = 0;
    this.bombs = [1, 1, 0, 0];
    this.choosebomb = [0, 1];
    this.lastUseBombTime = [0, 0, 0, 0];
    this.refreshids = [-1, -1, -1];
    this.lastrefreshtime = 0;
    this.firstBoostTime = 0;
    this.buyEneryTimes = 0;
    this.zhanyi = 0;
    this.fanyindui_value = 100;
    this.tasks = [];
    this.gettasktime = 0;
    this.lastGetCitizenGift = 0;
    this.fenglu = { begin: false, time: 0, gem: 0 };
    this.hasBuyFreeBox = false;
    this.hasUseItem = false;
    this.self_rank = -1;
    this.maxWave = 1;
    this.nextbuy = { type: 0, left: 0 };
    this.invite_draw_info = {};
    this.task_statistics = {
      KILL_ENEMY: 0, KILL_BOSS: 0, BUY_TOWER: 0, OPEN_BOX: 0, BOOST_SPEED: 0,
      BOOST_ENERGY: 0, EXTRA_SLOT: 0, USE_SKILL: 0, GET_AIRCRAFT: 0,
      GET_REACTOR: 0, CLAIM_OFFLINE: 0, SHARE_GAME: 0,
    };
    this.storeup = false;
    this.launch_from_my_minigame = false;
    this.query = null;
    this.baselv = 1;
    this.signinfo = { sign_index: 0, sign_time: 0, sign_beisu: 1 };
    this._enery = 100;
    this.dianchi = 0;
    this.basechip = 0;
    this.towerStrengthenLv = [1, 0, 0, 0, 0];
    this.towerMaxLv = [1, 0, 0, 0, 0];
    this.towerCards = [0, 0, 0, 0, 0];
    this.usingTowers = [T.YEL];
    this.usingTowersCopy = [];
    this.megerTowers = [];
    this.battleTowers = [];
    this.openMergeSlots = [2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    this.openTowerSlots = [];
    this._needOpenBox = false;
    this.lastlogintime = 0;
    this.onlineTime = 0;
    this.drowed_online_reward_ids = [];
    this.selectedBattleLv = 1;
    this.selectedBattleMode = GameConst.BATTALE_MODE['普通'];
    this.subBossHp = false;
    this._gem = 0;
    this._serverTime = 0;
    GameEvent.Instance().register(this, GameConst.EVENT_REFRESH_WAVE, this.onWaveRefresh.bind(this));
  }

  get needOpenBox() { return this._needOpenBox; }
  set needOpenBox(v) { this._needOpenBox = v; }

  get curwave() {
    return this._curwave;
  }
  set curwave(e) {
    this._curwave = e;
    if (e > this.maxWave) this.maxWave = e;
    GameEvent.Instance().dispatch(GameConst.WAVE_CHANGE, this.curwave);
  }

  get enery() { return Math.floor(100 * this._enery) / 100; }
  set enery(e) {
    this._enery = e;
    GameEvent.Instance().dispatch(GameConst.COIN_CHANGE);
  }

  get gem() { return this._gem; }
  set gem(e) {
    this._gem = e;
    GameEvent.Instance().dispatch(GameConst.GEM_CHANGE);
  }

  get serverTime() { return this._serverTime; }
  set serverTime(e) { this._serverTime = e; }

  onWaveRefresh() {
    const e = this._curwave;
    if (e === 2) Data.save(true);
    if (e === 9 && this.usingTowers.length === 1) {
      GameEvent.Instance().dispatch(GameConst.NEW_TOWER, T.GRE, 1);
      this.usingTowers = [T.YEL, T.GRE];
      this.towerStrengthenLv[1] = 1;
      // 原版：新塔解锁后 10 连保底
      this.nextbuy = { type: T.GRE, left: 10 };
      Data.save();
    } else if (e === 17 && this.usingTowers.length === 2) {
      GameEvent.Instance().dispatch(GameConst.NEW_TOWER, T.RED, 1);
      this.usingTowers = [T.YEL, T.GRE, T.RED];
      this.towerStrengthenLv[2] = 1;
      this.nextbuy = { type: T.RED, left: 10 };
      Data.save();
    } else if (e === 25 && this.usingTowers.length === 3) {
      GameEvent.Instance().dispatch(GameConst.NEW_TOWER, T.BLU, 1);
      this.towerStrengthenLv[3] = 1;
      this.usingTowers = [T.YEL, T.GRE, T.RED, T.BLU];
      this.nextbuy = { type: T.BLU, left: 10 };
      Data.save();
    }
    this.fixdata();
  }

  fixdata() {
    if (this.maxWave <= 21) {
      if (this.maxWave < 9) this.usingTowers = [T.YEL];
      else if (this.maxWave < 17) {
        this.usingTowers = [T.YEL, T.GRE];
        this.towerStrengthenLv[T.GRE] = this.towerStrengthenLv[T.GRE] || 1;
      } else {
        this.usingTowers = [T.YEL, T.GRE, T.RED];
        this.towerStrengthenLv[T.GRE] = this.towerStrengthenLv[T.GRE] || 1;
        this.towerStrengthenLv[T.RED] = this.towerStrengthenLv[T.RED] || 1;
      }
    } else if (this.maxWave >= 25) {
      if (this.usingTowers.length < 4) this.usingTowers = [T.YEL, T.GRE, T.RED, T.BLU];
      this.towerStrengthenLv[T.GRE] = this.towerStrengthenLv[T.GRE] || 1;
      this.towerStrengthenLv[T.RED] = this.towerStrengthenLv[T.RED] || 1;
      this.towerStrengthenLv[T.BLU] = this.towerStrengthenLv[T.BLU] || 1;
    }
  }

  getItemValue(e) {
    switch (e) {
      case GameConst.ITEM_TYPE.DIANCHI: return this.dianchi;
      case GameConst.ITEM_TYPE.ENERY: return this.enery;
      case GameConst.ITEM_TYPE.GEM: return this.gem;
      case GameConst.ITEM_TYPE.BASE_CHIP: return this.basechip;
      case GameConst.ITEM_TYPE.CARD_YEL: return this.towerCards[0];
      case GameConst.ITEM_TYPE.CARD_GRE: return this.towerCards[1];
      case GameConst.ITEM_TYPE.CARD_RED: return this.towerCards[2];
      case GameConst.ITEM_TYPE.CARD_BLU: return this.towerCards[3];
      case GameConst.ITEM_TYPE.CARD_PUR: return this.towerCards[4];
      case GameConst.ITEM_TYPE.CARD_ZHANYI: return this.zhanyi;
      case GameConst.ITEM_TYPE.CARDS_HERO_YEL: return Data.hero.hero_cards[0];
      case GameConst.ITEM_TYPE.CARDS_HERO_GRE: return Data.hero.hero_cards[1];
      case GameConst.ITEM_TYPE.CARDS_HERO_RED: return Data.hero.hero_cards[2];
      case GameConst.ITEM_TYPE.CARDS_HERO_BLU: return Data.hero.hero_cards[3];
      case GameConst.ITEM_TYPE.CARDS_HERO_PUR: return Data.hero.hero_cards[4];
      default: return 0;
    }
  }

  addItemValue(e, t) {
    switch (e) {
      case GameConst.ITEM_TYPE.DIANCHI: this.dianchi += t; break;
      case GameConst.ITEM_TYPE.ENERY: this.enery = this.enery + t; break;
      case GameConst.ITEM_TYPE.GEM: this.gem = this.gem + t; break;
      case GameConst.ITEM_TYPE.BASE_CHIP: this.basechip += t; break;
      case GameConst.ITEM_TYPE.CARD_YEL: this.towerCards[0] += t; break;
      case GameConst.ITEM_TYPE.CARD_GRE: this.towerCards[1] += t; break;
      case GameConst.ITEM_TYPE.CARD_RED: this.towerCards[2] += t; break;
      case GameConst.ITEM_TYPE.CARD_BLU: this.towerCards[3] += t; break;
      case GameConst.ITEM_TYPE.CARD_PUR: this.towerCards[4] += t; break;
      case GameConst.ITEM_TYPE.CARD_ZHANYI: this.zhanyi += t; break;
      case GameConst.ITEM_TYPE.CARDS_HERO_YEL: Data.hero.hero_cards[0] += t; break;
      case GameConst.ITEM_TYPE.CARDS_HERO_GRE: Data.hero.hero_cards[1] += t; break;
      case GameConst.ITEM_TYPE.CARDS_HERO_RED: Data.hero.hero_cards[2] += t; break;
      case GameConst.ITEM_TYPE.CARDS_HERO_BLU: Data.hero.hero_cards[3] += t; break;
      case GameConst.ITEM_TYPE.CARDS_HERO_PUR: Data.hero.hero_cards[4] += t; break;
      default: break;
    }
  }

  getBaseUpgradeInfo() {
    return this.baselv < 7 ? { chip: 2, dianchi: 200 } : { chip: 3, dianchi: 300 };
  }

  fanyindui_enery_multiple() {
    return this.maxWave < 49 || this.fanyindui_value > 41 ? 1 : 0.7;
  }
  fanyindui_damage_multiple() {
    return this.maxWave < 49 || this.fanyindui_value > 41 ? 1 : (this.fanyindui_value > 11 ? 0.85 : 0.7);
  }

  isDoubleFireRate() {
    return this.selectedBattleMode === GameConst.BATTALE_MODE['普通']
      && Utils.getServerTime() < this.boost_1_endtime;
  }

  getUploadData() {
    const e = {};
    this.serverTime = Utils.getServerTime();
    for (const t of USER_PERSIST) e[t] = this[t];
    return e;
  }

  setData(e) {
    if (!e) return;
    for (const t of USER_PERSIST) {
      const a = e[t];
      if (a !== null && a !== undefined) {
        if (Object.prototype.toString.call(a) === '[object Object]') {
          for (const n in a) this[t][n] = a[n];
        } else {
          this[t] = a;
        }
      }
    }
    this.fixdata();
  }
}

/* ---------- HeroModel ---------- */
const HERO_PERSIST = ['heros', 'hero_cards', 'choosehero'];
class HeroModel {
  constructor() {
    this.heros = [0, 0, 0, 0, 0];
    this.hero_cards = [0, 0, 0, 0, 0];
    this.choosehero = -1;
  }

  /** 原版 getHero：组装英雄配置与 5 个技能 */
  getHero(e) {
    const cfg = ConfigManager.Instance().getHeroCfg(e);
    if (!cfg) return null;
    const vo = { cfg, lv: this.heros[e - 1] || 0, skills: [] };
    let ids;
    if (e === 1) ids = [100, 101, 102, 103, 104];
    else if (e === 2) ids = [200, 201, 202, 203, 204];
    else if (e === 3) ids = [300, 301, 302, 303, 304];
    else if (e === 4) ids = [400, 401, 402, 403, 404];
    else if (e === 5) ids = [500, 501, 502, 503, 504];
    else return null;
    for (const id of ids) {
      vo.skills.push({
        cfg: ConfigManager.Instance().getHeroSkillCfg(id),
        time: Utils.getServerTime(),
        cd: id % 4 === 0 ? 2 : 5,
      });
    }
    return vo;
  }

  /** 原版 getHeroDamage */
  getHeroDamage(e) {
    let t = this.heros[e - 1];
    t = t <= 0 ? 1 : t;
    let a = 0;
    if (e === 1) a = 147e4 * Math.pow(1.5, t - 1);
    if (e === 2 || e === 4) a = 118e4 * Math.pow(1.5, t - 1);
    if (e === 3) a = 59e4 * Math.pow(1.5, t - 1);
    if (e === 5) a = 221e4 * Math.pow(1.5, t - 1);
    return a;
  }

  getUploadData() {
    const e = {};
    for (const t of HERO_PERSIST) e[t] = this[t];
    return e;
  }
  setData(e) {
    if (!e) return;
    for (const t of HERO_PERSIST) if (e[t] !== null && e[t] !== undefined) this[t] = e[t];
  }
}

/* ---------- GuideModel ---------- */
const GUIDE_PERSIST = ['gmae_tip', 'currentGuideID', 'completedGuideList'];
class GuideModel {
  constructor() {
    this.gmae_tip = true;
    this.currentGuideID = 1;
    this.completedGuideList = [];
  }
  isComplete(e) { return this.completedGuideList.indexOf(e) !== -1; }
  setComplete(e) { if (this.completedGuideList.indexOf(e) === -1) this.completedGuideList.push(e); }
  getUploadData() {
    const e = {};
    for (const t of GUIDE_PERSIST) e[t] = this[t];
    return e;
  }
  setData(e) {
    if (!e) return;
    for (const t of GUIDE_PERSIST) if (e[t] !== null && e[t] !== undefined) this[t] = e[t];
  }
}

/* ---------- ZhanYiModel ---------- */
const ZY_PERSIST = ['skillbox', 'index', 'base_lv', 'wave', 'nandu', 'skill_lv', 'exp',
  'life', 'maxLife', 'kill_enemy', 'hasGuide', '_engry', 'buff', 'stage_info'];
class ZhanYiModel {
  constructor() {
    this.skillbox = [];
    this.index = 0;
    this.base_lv = 1;
    this.wave = 1;
    this.nandu = 0;
    this.skill_lv = 0;
    this.exp = 0;
    this.life = 15;
    this.maxLife = 15;
    this.kill_enemy = 0;
    this.hasGuide = false;
    this._engry = 0;
    this.buff = [0, 0, 0, 0, 0, 0, 0, 0, 0];
    this.stage_info = [{ index: 0, star_easy: 0, star_nomal: 0, star_hard: 0 }];
  }
  get engry() { return this._engry; }
  set engry(v) {
    this._engry = v;
    GameEvent.Instance().dispatch(GameConst.EVENT.UPDATE_ZHANYI_ENEGRY);
  }
  newZhanYi(index, nandu) {
    this.maxLife = 15;
    this.kill_enemy = 0;
    this.nandu = nandu;
    this.index = index;
    this.exp = 0;
    this.skill_lv = 0;
    this.wave = 1;
    this.base_lv = 1;
    this.life = 15;
    this._engry = 2000;
    this.skillbox = [];
  }
  getSatgeInfo(index) {
    let s = this.stage_info.find((x) => x.index === index);
    if (!s) { s = { index, star_easy: 0, star_nomal: 0, star_hard: 0 }; this.stage_info.push(s); }
    return s;
  }
  hasSkill(id) { return this.skillbox.indexOf(id) !== -1; }
  getMaxStage() {
    let m = 0;
    for (const s of this.stage_info) if (s.star_easy !== 0) m = s.index + 1;
    return m;
  }
  getUploadData() {
    const e = {};
    for (const t of ZY_PERSIST) e[t] = this[t];
    return e;
  }
  setData(e) {
    if (!e) return;
    for (const t of ZY_PERSIST) if (e[t] !== null && e[t] !== undefined) this[t] = e[t];
  }
}

/* ---------- Data ---------- */
const Data = {
  user: new UserModel(),
  guide: new GuideModel(),
  hero: new HeroModel(),
  zhanyi: new ZhanYiModel(),
  savedatatime: 0,

  save(force) {
    if (force === undefined) force = false;
    const a = {};
    a.user = this.user.getUploadData();
    a.guide = this.guide.getUploadData();
    a.hero = this.hero.getUploadData();
    a.zhanyi = this.zhanyi.getUploadData();
    a.origin = this.getorigin();
    this.savedata(a, force);
  },

  getGameData() { return localStorage.getItem(GameConst.local_data_key); },

  getorigin() { return 'test'; },

  loadData() {
    const t = localStorage.getItem(GameConst.local_data_key);
    if (t) {
      try {
        const d = JSON.parse(t);
        this.user.setData(d.user);
        this.guide.setData(d.guide);
        this.hero.setData(d.hero);
        this.zhanyi.setData(d.zhanyi);
      } catch (e) { console.error('loadData', e); }
    }
  },

  savedata(e, force) {
    if (force === undefined) force = false;
    localStorage.setItem('savedatatime', String(Utils.getServerTime()));
    localStorage.setItem(GameConst.local_data_key, JSON.stringify(e));
  },
};

window.GameEvent = GameEvent;
window.UserModel = UserModel;
window.HeroModel = HeroModel;
window.GuideModel = GuideModel;
window.ZhanYiModel = ZhanYiModel;
window.Data = Data;
