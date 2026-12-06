/* 坚守阵地 (cybersh) — 配置解析器
 * 逐字复刻原版 ConfigManager 的 CSV 解析规则：
 *   第 0 行：列索引（忽略）
 *   第 1 行：列名:type（列名为空时使用 keyN，type 默认 string）
 *   第 2 行起：数据行
 * 支持的类型：number / string / boolean / table / list / inttable
 */
'use strict';

/* 配置表在 main.js 里异步加载，因此这里必须在使用时再取值 */
function rawConfig(name) {
  return (window.__CYBERSH_CONFIG__ || {})[name] || '';
}

function parseCsv(text, RowCtor) {
  const lines = text.split(/\r\n|\n|\r/);
  const header = (lines[1] || '').split(',');
  const cols = [];
  for (let r = 0; r < header.length; r++) {
    const parts = header[r].split(':');
    if (parts.length === 2) cols.push({ key: parts[0], value: parts[1] });
    else cols.push({ key: 'key' + r, value: 'string' });
  }
  const rows = [];
  for (let r = 2; r < lines.length; r++) {
    if (lines[r] === '') continue;
    const cells = lines[r].split(',');
    const row = new RowCtor();
    for (let f = 0; f < cells.length; f++) {
      let v = cells[f];
      switch (cols[f] && cols[f].value) {
        case 'number': v = Number(v); break;
        case 'string': v = v; break;
        case 'boolean': v = Number(v) === 1; break;
        case 'table': v = v.split(':'); break;
        case 'list': v = v.split('_').map(Number); break;
        case 'inttable': v = v.split(':').map(Number); break;
        default: v = v;
      }
      row[cols[f] ? cols[f].key : 'key' + f] = v;
    }
    rows.push(row);
  }
  return rows;
}

function row() {}

class ConfigManager {
  constructor() {
    this.Towers = [];
    this.Items = [];
    this.Exps = [];
    this.LevelDatas = [];
    this.Level0 = []; this.Level1 = []; this.Level2 = [];
    this.Level3 = []; this.Level4 = []; this.Level5 = [];
    this.Skills = [];
    this.WaveDatas = [];
    this.Economys = [];
    this.Enemys = [];
    this.CounterBuys = [];
    this.DailyQuests = [];
    this.LootBoxs = [];
    this.RewardBoxs = [];
    this.TowerUpgrades = [];
    this.Droids = [];
    this.BombUpgrades = [];
    this.Heros = [];
    this.HeroSkill = [];
    this.Buffs = [];
    this.Events = [];
    this.ZhanYiLevels = [];
    this.bInit = false;
  }

  loadConfig() {
    if (this.bInit) return;
    const R = (name) => parseCsv(rawConfig(name), row);
    this.Towers = R('towercfg');
    this.Items = R('item');
    this.Exps = R('exp');
    this.LevelDatas = R('level_data');
    this.Level0 = R('Level0');
    this.Level1 = R('Level1');
    this.Level2 = R('Level2');
    this.Level3 = R('Level3');
    this.Level4 = R('Level4');
    this.Level5 = R('Level5');
    this.Skills = R('Skill');
    this.WaveDatas = R('wave_data_level');
    this.Economys = R('economy');
    this.Enemys = R('enemy');
    this.CounterBuys = R('counter_buy');
    this.DailyQuests = R('daily_quest');
    this.LootBoxs = R('lootbox_config');
    this.RewardBoxs = R('reward_box');
    this.TowerUpgrades = R('tower_upgrade');
    this.Droids = R('droid');
    this.BombUpgrades = R('bomb_upgrade');
    this.Heros = R('hero');
    this.HeroSkill = R('heroSkill');
    this.Buffs = R('buff');
    this.Events = R('event');
    this.ZhanYiLevels = [this.Level0, this.Level1, this.Level2, this.Level3, this.Level4, this.Level5];
    this.bInit = true;
  }

  /** 最后一条 wave <= e 的经济配置 */
  getEconomy(e) {
    let t = null;
    for (let a = 0; a < this.Economys.length && this.Economys[a].wave <= e; ++a) t = this.Economys[a];
    return t;
  }

  getTask(type) { return this.DailyQuests.find((t) => t.type === type); }

  getHeroBuyCost() { return 800; }

  getCityZenEneryPerMin() {
    return Math.min(2 * this.getEconomy(Data.user.curwave).tower_cost, 270);
  }

  getHeroUpgradeCost(e) {
    e++;
    return { dianchi: 2000, card: Math.floor(10 * e) };
  }

  getTowerConf(type, level) {
    if (level == null) level = Data.user.towerStrengthenLv[type] || 1;
    for (const o of this.Towers) if (o.type === type && o.level === level) return o;
    return null;
  }

  /** 伤害公式：1.5^(合成等级-1) * 基础伤害 * 类型强化系数 */
  getTowerDamage(type, lv, strengthenLv) {
    if (strengthenLv == null) strengthenLv = Data.user.towerStrengthenLv[type] || 1;
    const n = this.getTowerConf(type, strengthenLv);
    const M = [
      [1, 1.25, 1.555, 1.95, 1.42, 2.05, 2.9775, 4.319, 14.245, 23.5, 38.785, 64],
      [1, 1.25, 1.555, 1.95, 2.84, 4.1, 5.955, 8.638, 14.245, 23.5, 38.785, 64],
      [1, 1.25, 1.555, 1.95, 1.42, 2.05, 2.9775, 4.319, 7.127, 11.75, 19.385, 32],
      [1, 1.25, 1.555, 1.95, 2.84, 4.1, 5.955, 8.638, 14.245, 23.5, 38.785, 64],
      [1, 1.25, 1.555, 1.95, 2.84, 4.1, 5.955, 8.638, 14.245, 23.5, 38.785, 64],
    ];
    const o = Math.pow(1.5, lv - 1) * n.damage * M[n.type][strengthenLv - 1];
    return o < 10 ? Math.round(10 * o) / 10 : Math.round(o);
  }

  getTowerCfgByCard(card) {
    let t = -1;
    if (card === GameConst.ITEM_TYPE.CARD_YEL) t = GameConst.TOWER_TYPE.YEL;
    else if (card === GameConst.ITEM_TYPE.CARD_GRE) t = GameConst.TOWER_TYPE.GRE;
    else if (card === GameConst.ITEM_TYPE.CARD_RED) t = GameConst.TOWER_TYPE.RED;
    else if (card === GameConst.ITEM_TYPE.CARD_BLU) t = GameConst.TOWER_TYPE.BLU;
    else if (card === GameConst.ITEM_TYPE.CARD_PUR) t = GameConst.TOWER_TYPE.PUR;
    else {
      console.error('getTowerCfgByCard 错误类型', card);
      return null;
    }
    return this.getTowerCfg(Data.user.towerStrengthenLv[t] || 1, t);
  }

  getTowerCfg(level, towerType) {
    if (towerType === 4 && level < 5) level = 5; // 紫色闪电塔最低 5 级
    const a = this.TowerUpgrades.find((t) => t.lv === level);
    if (a) {
      const n = this.getTowerConf(towerType, level);
      const c = JSON.parse(JSON.stringify(a));
      c.type = towerType; c.spine = n.spine; c.skin = n.skin; c.name = n.name;
      return c;
    }
    return null;
  }

  getBombCfg(lv, type) { return this.BombUpgrades.find((a) => a.lv === lv && a.type === type); }
  getHeroCfg(id) { return this.Heros.find((t) => t.id === id); }
  getHeroSkillCfg(id) { return this.HeroSkill.find((t) => t.id === id); }
  getBuffCfg(id) { return this.Buffs.find((t) => t.id === id); }
  getEventCfg(id) { return this.Events.find((t) => t.id === id); }
}

ConfigManager.instance = null;
ConfigManager.Instance = function () {
  if (!ConfigManager.instance) ConfigManager.instance = new ConfigManager();
  return ConfigManager.instance;
};

/* ---- 硬编码表（原样搬运） ---- */
ConfigManager.zhanyi_skill = [
  { id: 0, name: '基地学习', desc: '基地等级+1', icon: 'Skill_increase-towers-cost-' },
  { id: 1, name: '重新加载技术', desc: '所有的塔会得到更高的射速,但伤害会降低', icon: 'Skill_x2-speed' },
  { id: 2, name: '真正的力量', desc: '所有的塔的伤害增加15%', icon: 'Skill_damage' },
  { id: 3, name: '迷你暴雪炸弹', desc: '小型暴风雪砸蛋,随机落在战区', icon: 'Skill_snow' },
  { id: 6, name: '迷你地狱炸弹', desc: '小型地狱炸弹,随机落在战区', icon: 'Skill_fire' },
  { id: 7, name: '联盟的帮助', desc: '立即给你1000能量', icon: 'Skill_Energy-Plus' },
  { id: 9, name: '迷你电磁炸弹', desc: '小型电磁炸弹,随机落在战区', icon: 'Skill_electric' },
  { id: 10, name: '迷你生化炸弹', desc: '小型生化炸弹,随机落在战区', icon: 'Skill_virus' },
  { id: 11, name: '自然能源', desc: '每5秒为你提供40能量', icon: 'Skill-naturalenegy' },
  { id: 13, name: '巨大的力量', desc: '英雄伤害提高50%', icon: 'Skill-Heroic-Strike-hero' },
  { id: 15, name: '机器学习', desc: '减少所有塔的特殊攻击冷却时间', icon: 'Skill_cooldown' },
  { id: 17, name: '改进雷达', desc: '所有塔的射程增加20%', icon: 'Skill_range' },
  { id: 20, name: '大爆炸', desc: '炸弹的伤害提高50%', icon: 'Skill-massivexplosion' },
  { id: 23, name: '伟大的责任', desc: '使英雄的技能冷却时间减少15%', icon: 'Skill-Fighting Spirit-heo' },
];
ConfigManager.zhanyi_exp = [100, 140, 165, 220, 280, 350, 415];
ConfigManager.zhanyi_max_level = [6, 6, 6, 6, 7, 7];
ConfigManager.zhanyi_max_wave = [6, 6, 6, 6, 7, 7];
ConfigManager.online_reward = [
  { id: 0, name: '在线2分钟可领取', time: 2, rewards: [{ type: 1, num: 5 }] },
  { id: 1, name: '在线10分钟可领取', time: 10, rewards: [{ type: 1, num: 25 }, { type: 3, num: 2 }] },
  { id: 2, name: '在线20分钟可领取', time: 20, rewards: [{ type: 1, num: 50 }, { type: 2, num: 10 }] },
  { id: 3, name: '在线30分钟可领取', time: 30, rewards: [{ type: 1, num: 75 }, { type: 2, num: 15 }, { type: 0, num: 500 }] },
  { id: 4, name: '在线60分钟可领取', time: 60, rewards: [{ type: 1, num: 150 }, { type: 2, num: 20 }, { type: 0, num: 1000 }, { type: 14, num: 1 }] },
  { id: 5, name: '在线120分钟可领取', time: 120, rewards: [{ type: 3, num: 10 }, { type: 2, num: 30 }, { type: 0, num: 2000 }, { type: 14, num: 1 }] },
];

window.ConfigManager = ConfigManager;
