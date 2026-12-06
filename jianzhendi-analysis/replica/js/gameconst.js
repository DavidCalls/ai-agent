/* 坚守阵地 (cybersh) — 常量表
 * 逐字复刻原版 GameConst 的枚举与数值常量。
 */
'use strict';

const GameConst = {
  GAME_NAME: 'cybersh',

  ITEM_TYPE: {
    DIANCHI: 0, ENERY: 1, GEM: 2, BASE_CHIP: 3,
    CARD_YEL: 4, CARD_GRE: 5, CARD_RED: 6, CARD_BLU: 7, CARD_PUR: 8,
    CARD_ZHANYI: 9, CARDS: 10, CARDS_HERO: 11, BOUNSE: 12,
    BOX1: 13, BOX2: 14, BOX3: 15,
    CARDS_HERO_YEL: 21, CARDS_HERO_GRE: 22, CARDS_HERO_RED: 23,
    CARDS_HERO_BLU: 24, CARDS_HERO_PUR: 25,
  },
  CURRENCY_TYPE: { BASE_CHIP: 0, DIANCHI: 1, ENERY: 2, GEM: 3, ZHANYI: 4 },
  CARD_TYPE: { CARD_YEL: 4, CARD_GRE: 5, CARD_RED: 6, CARD_BLU: 7, CARD_PUR: 8 },
  TOWER_TYPE: { YEL: 0, GRE: 1, RED: 2, BLU: 3, PUR: 4, RANDOM: 5 },
  COLOR_TYPE: { YEL: 0, GRE: 1, RED: 2, BLU: 3, PUR: 4, RANDOM: 5 },
  BOMB_TYPE: { BOMB_0: 0, BOMB_1: 1, BOMB_2: 2, BOMB_3: 3 },
  AREA: { MERGE: 0, BATTLE: 1, HERO: 2 },
  SLOT_STATE: { HIDE: 0, LOCK: 1, OPEN: 2 },
  BUFF_TYPE: {
    SLOW: 1, POISON: 2, STUN: 3, BURNING: 4, ATTACK_SPEED: 5,
    ATTACK_RANGE: 6, FIRE_DELAY: 7, SLOW_TIME: 8, HARM: 9, SKILL_DELAY: 10,
  },
  FIND_TARGET: { NEAR: 0, FAR: 1 },
  GROUND_TYPE: { POISON: 1, ICE: 2, BURNING: 3, ICE2: 4 },
  BATTALE_MODE: { '普通': 1, '战役': 2 },
  WIN_TYPE: { NORMAL: 1, FULLSCREEN: 2, PERMANENT: 3 },
  WIN_LAYER: { SCENE: 10, POPUP: 20, GUIDE: 30, TIP: 40, ERROR: 50, VIDEO: 60 },
  DAMAGE_TYPE: { NONE: 0, PHYSIC: 1, MAGIC: 2, HEAL: 3 },
  DAMAGE_SOURCE: { NONE: 0, HERO_ATK: 1, AIM_HP: 2 },
  AttributeType: { MoveSpeed: 1, AttackSpeed: 2, AttackRange: 3, HP: 4, MaxHP: 5, SkillCD: 6 },
  BuffOverlap: { NotOverlap_Refresh: 0, NotOverlap_NotRefresh: 1, Overlap_Refresh: 2 },
  EventTarget: { self: 0, target: 1, radiusEnemy: 2, radiusTeam: 3 },
  EventExecute: { Add: 0, Mul: 1, Buff: 2, Skill: 3, DispelId: 4, DispelType: 5 },
  EventCond: { None: 0, Random: 1 },
  EventType: { onFightStart: 'onFightStart', onHit: 'onHit', onBeHit: 'onBeHit', onDie: 'onDie', onCreate: 'onCreate', onMove: 'onMove' },

  CITIZEN_MAX_HOUR: 2,
  AUTO_MERGE_MINUTE: 15,
  BOOST_MINUTE: 40,
  FIRST_BOOST_MINUTE_1: 5,
  FIRST_BOOST_MINUTE_2: 10,
  FIRST_BOOST_MINUTE_3: 7,
  DEVELOP_MODE: 1,
  local_data_key: 'cybe1213cv32201t290',

  YEL: '#FFDB00',
  GRE: '#09D108',
  RED: '#FF0000',
  BLU: '#086AEF',
  PUR: '#F000FF',
  WHITE: '#FFFFFF',

  GUIDE_STEP: {
    NONE: 0, BUY_FOUR_TOWER: 1, MERGE_TOWER: 2, DRAG_TOWER: 3, UPGRADE_BASE: 4,
    OPEN_TRASH_GUIDE: 5, BUY_SLOT: 6, UPGRADE_TOWER: 7, OPEN_BOOST: 8,
    OPEN_SHOP: 9, OPEN_EXTRA_SLOT: 10, OPEN_DOUBEL_ENGRY: 11, USE_ITEM: 12, AUTO_MERGE: 13,
  },

  EVENT: { START_BATTLE: 'START_BATTLE', UPDATE_ZHANYI_ENEGRY: 'UPDATE_ZHANYI_ENEGRY' },

  WAVE_CHANGE: 'WAVE_CHANGE',
  NEW_TOWER: 'NEW_TOWER',
  UPGRADE_TOWER: 'UPGRADE_TOWER',
  TOWER_UPGRADE: 'TOWER_UPGRADE',
  CHANGE_TOWER: 'CHANGE_TOWER',
  BASE_UPGRADE: 'BASE_UPGRADE',
  OPEN_BOX: 'OPEN_BOX',
  CHANGE_BOMB: 'CHANGE_BOMB',
  CHANGE_HERO: 'CHANGE_HERO',
  FIRE_BOMB: 'FIRE_BOMB',
  BOARD_TIP: 'BOARD_TIP',
  BOMB_UPGRADE: 'BOMB_UPGRADE',
  HERO_UPGRADE: 'HERO_UPGRADE',
  FANYINGDUI_CHARGE: 'FANYINGDUI_CHARGE',
  BOSS_SBU_HP: 'BOSS_SBU_HP',
  SHOW_SUBUI: 'SHOW_SUBUI',
  HIDE_SUBUI: 'HIDE_SUBUI',
  ADD_ENERY_TIP: 'ADD_ENERY_TIP',
  SHOW_MENU: 'SHOW_MENU',
  HIDE_MENU: 'HIDE_MENU',
  SHOW_SHOP: 'SHOW_SHOP',
  SHOW_TOP_CURRENCY: 'SHOW_TOP_CURRENCY',
  HIDE_TOP_CURRENCY: 'HIDE_TOP_CURRENCY',
  CONFIRM_CHOOSE_SKILL: 'CONFIRM_CHOOSE_SKILL',
  CHOOSE_SKILL: 'CHOOSE_SKILL',
  BATTALE_MODE_CHANGE: 'BATTALE_MODE_CHANGE',
  COIN_CHANGE: 'COIN_CHANGE',
  GEM_CHANGE: 'GEM_CHANGE',

  EVENT_BUY_TOWER: 'EVENT_BUY_TOWER',
  EVENT_SHOW_TRASH: 'EVENT_SHOW_TRASH',
  EVENT_SHOW_GAME_INFO: 'EVENT_SHOW_GAME_INFO',
  EVENT_DRAG: 'EVENT_DRAG',
  EVENT_GUIDE_CHANGE: 'EVENT_GUIDE_CHANGE',
  EVENT_WAVE_END: 'EVENT_WAVE_END',
  EVENT_CLOSE_UI: 'EVENT_CLOSE_UI',
  EVENT_REFRESH_SLOT: 'EVENT_REFRESH_SLOT',
  EVENT_REFRESH_WAVE: 'EVENT_REFRESH_WAVE',

  EffectConst: { Posion: 'POSION', Ice: 'Ice' },
  BULLET_TYPE: { DIRECTION: 1, TRACKING: 2 },

  /* 塔的原版预制体名（按强化等级索引） */
  towerPrefabs: {
    0: ['TurretTower12', 'TurretTower34', 'TurretMidTower12', 'TurretMidTower34', 'TurretAdvTower12', 'TurretAdvTower34'],
    1: ['PoisonTower12', 'PoisonTower34', 'PoisonMidTower12', 'PoisonMidTower34', 'PoisonAdvTower12', 'PoisonAdvTower34'],
    2: ['BombTower12', 'BombTower34', 'BombMidTower12', 'BombMidTower34', 'BombAdvTower12', 'BombAdvTower34'],
    3: ['IceTower12', 'IceTower34', 'IceMidTower12', 'IceMidTower34', 'IceAdvTower12', 'IceAdvTower34'],
    4: ['LightningTower12', 'LightningTower34', 'LightningMidTower12', 'LightningMidTower34', 'LightningAdvTower12', 'LightningAdvTower34'],
  },

  getTowerPrefab(type, strengthenLv) {
    const n = Math.floor((strengthenLv - 1) / 2);
    const list = GameConst.towerPrefabs[type];
    return list ? list[n] : '';
  },

  getTowerFindTargetType(t) {
    return (t === GameConst.TOWER_TYPE.PUR || t === GameConst.TOWER_TYPE.GRE)
      ? GameConst.FIND_TARGET.FAR
      : GameConst.FIND_TARGET.NEAR;
  },

  getItemName(e) {
    return {
      0: '电池', 1: '能源', 2: '钻石', 3: '基地碎片', 4: '炮塔碎片', 5: '剧毒塔碎片',
      6: '轰炸机碎片', 7: '冰塔碎片', 8: '闪电塔碎片',
      21: '大黄蜂碎片', 22: '蓝鲸碎片', 23: '昆虫女王碎片', 24: '战争机器碎片', 25: '天网碎片',
    }[e];
  },

  getDamageNumColor(t) {
    switch (t) {
      case GameConst.TOWER_TYPE.YEL: return '#F1CE0A';
      case GameConst.TOWER_TYPE.GRE: return '#01BC2F';
      case GameConst.TOWER_TYPE.BLU: return '#1870FF';
      case GameConst.TOWER_TYPE.RED: return '#8C1818';
      case GameConst.TOWER_TYPE.PUR: return '#961CAF';
      default: return '#FFFFFF';
    }
  },

  towerColor(type) {
    return [GameConst.YEL, GameConst.GRE, GameConst.RED, GameConst.BLU, GameConst.PUR][type] || '#FFFFFF';
  },
};

window.GameConst = GameConst;
