/* 坚守阵地 (cybersh) — 实体层
 * GameUnit（buff 机制）/ Tower / Enemy / Bullet / Missile / GroundEffect
 * 数值与行为逐字复刻原版。
 */
'use strict';

const B = GameConst.BUFF_TYPE;

/* ---------- EffectController（原版：buff 特效帧的创建与回收） ---------- */
const EffectController = {
  create(aniName, unit) {
    // 原版：aniName 为 "POSION" / "Ice"，创建 effectFrame 特效
    const gc = GameController.Instance();
    if (!gc) return null;
    const el = document.createElement('div');
    el.className = 'entity buff-effect';
    el.style.left = unit.x + 'px';
    el.style.top = unit.y + 'px';
    gc.effectLayer.appendChild(el);
    const fx = {
      el,
      ani: aniName,
      data: null,
      remove() { el.remove(); },
    };
    return fx;
  },
};

/* ---------- BuffData ---------- */
class BuffData {
  constructor(type, lastTime, interval, val, ani = null, override = 1, val2 = 0, aidTime = 0) {
    this.aidTime = 0;
    this.id = 0;
    this.override = 1;
    this.type = type;
    this.lastTime = lastTime;
    this.interval = interval;
    this.val = val;
    this.ani = ani;
    this.override = override;
    this.val2 = val2;
    this.aidTime = aidTime;
  }
}

/* ---------- GameUnit ---------- */
class GameUnit {
  constructor() {
    this.buffVal = new Array(18).fill(0);
    this.crit = 0;
    this.cdRate = 1;
    this.buffID = 0;
    this.buffList = [];
    this.buffAnims = {};
    this._moveSpeed = 0;
    this._fireDelay = 0;
    this._attackRange = 0;
    this._skillCD = 0;
    this._damage = 0;
  }
  get moveSpeed() { return this._moveSpeed * (1 + this.buffVal[B.SLOW]); }
  get fireDelay() { return this._fireDelay * (1 + this.buffVal[B.ATTACK_SPEED]); }
  get attackRange() { return this._attackRange * (1 + this.buffVal[B.ATTACK_RANGE]); }
  get skillCD() { return this._skillCD * (1 + this.buffVal[B.FIRE_DELAY]); }

  checkHasBuff(type) { return this.buffList.find((b) => b && b.type === type); }

  addBuff(buff) {
    const t = this.checkHasBuff(buff.type);
    if (t) {
      if (buff.override === 1) t.lastTime = buff.lastTime;
      else if (buff.override === 2) { t.lastTime = buff.lastTime; t.val += buff.val2; }
    } else {
      this.buffID++;
      buff.id = this.buffID;
      if (buff.ani != null) {
        const fx = EffectController.create(buff.ani, this);
        this.buffAnims[buff.id] = fx;
      }
      this.buffList.push(buff);
      this.checkBuffEff(buff);
    }
  }

  removeBuffEff(buff) {
    this.buffVal[buff.type] = 0;
    if (this.buffAnims[buff.id]) {
      const a = this.buffAnims[buff.id];
      if (a && a.remove) a.remove();
      delete this.buffAnims[buff.id];
    }
  }

  removeAllBuff() {
    for (const id in this.buffAnims) {
      const a = this.buffAnims[id];
      if (a && a.remove) a.remove();
    }
    this.buffAnims = {};
    this.buffList = [];
    this.buffVal = new Array(18).fill(0);
  }

  checkBuffEff(buff) {
    switch (buff.type) {
      case B.BURNING:
      case B.POISON:
        this.offsetHP(-1 * buff.val);
        break;
      default:
        this.buffVal[buff.type] = buff.val;
        break;
    }
  }

  updateBuff(dt) {
    for (let t = this.buffList.length - 1; t >= 0; t--) {
      const a = this.buffList[t];
      if (!a) continue;
      a.aidTime += dt;
      if (a.aidTime >= a.interval) {
        a.aidTime = 0;
        a.lastTime--;
        this.checkBuffEff(a);
        if (a.lastTime <= 0) { this.removeBuffEff(a); this.buffList.splice(t, 1); }
      }
    }
  }

  fixedUpdate(dt) { this.updateBuff(dt); }
  offsetHP() {}
}

/* ---------- 表现层基类：所有实体都由 GameView 绘制 ---------- */
class Entity extends GameUnit {
  constructor(view) {
    super();
    this.view = view;          // {x, y, angle, ...} 由渲染层维护
    this.alive = true;
  }
  get x() { return this.view ? this.view.x : 0; }
  get y() { return this.view ? this.view.y : 0; }
}

/* ---------- Tower ---------- */
class Tower extends Entity {
  constructor(id) {
    super();
    this.id = id;
    this.lv = 1;
    this.sLv = 1;
    this.index = -1;
    this.area = GameConst.AREA.MERGE;
    this.conf = null;
    this.enemyInRange = [];
    this.checkEnemyTime = 0;
    this.reloadTime = 0;
    this.skillTime = 0;
    this.attacking = false;
    this.merging = false;
    this.dragData = null;
    this.canDrag = false;
    this.spine = null;
    this.spineAnim = 'idle';
  }

  setData(id, lv = 1, inMerge = false, isNew = false) {
    this.id = id;
    this.lv = lv;
    this.sLv = Data.user.towerStrengthenLv[id] || 1;
    if (id === -1) { this.conf = null; this.spine = null; this.lv = -1; this.merging = false; return; }
    // 原版：getTowerConf(e) 只传类型，强化等级取 user.towerStrengthenLv[e] || 1
    this.conf = ConfigManager.Instance().getTowerConf(id);
    if (!this.conf) {
      // 紫色闪电塔在原版最低 5 级（towercfg 没有 1-4 级行）
      this.conf = ConfigManager.Instance().getTowerConf(id, Math.max(5, this.sLv));
    }
    this.reloadTime = this.conf.fire_rate;
    this._attackRange = 130 * this.conf.range;
    this.canDrag = false;
    this._skillCD = this.conf.cooldown;
    this.skillTime = this.conf.cooldown;
    this.attacking = false;
    this.shootPos = { x: 0, y: -40 };
    // 原版：getTowerDamage(conf.type, this.lv)，强化等级内部取 user.towerStrengthenLv
    this._damage = ConfigManager.Instance().getTowerDamage(this.conf.type, this.lv);
    this._fireDelay = this.conf.fire_rate;
    if (Data.user.towerMaxLv[this.conf.type] < lv) {
      Data.user.towerMaxLv[this.conf.type] = lv;
      if (lv !== 1) GameEvent.Instance().dispatch(GameConst.UPGRADE_TOWER, this.conf.type, lv);
    }
    this.updateSpine();
  }

  setLevel(lv) {
    this.lv = lv;
    this._damage = ConfigManager.Instance().getTowerDamage(this.conf.type, lv);
  }

  updateSpine() {
    if (!this.conf || !this.conf.spine) { this.spine = null; return; }
    this.spine = this.conf.spine;
    this.spineSkin = this.conf.skin;
  }

  initTower(id) {
    this.setData(id, 1);
  }

  get damage() { return this._damage * (1 + this.buffVal[B.HARM]); }

  get fireDelay() {
    const base = Data.user.isDoubleFireRate() ? 0.5 * this.conf.fire_rate : this.conf.fire_rate;
    return base * (1 + this.buffVal[B.FIRE_DELAY]);
  }

  canUseSkill() { return this.conf.cooldown > 0; }

  isEmpty() { return this.id === undefined || this.id < 0; }

  fixedUpdate(dt) {
    GameUnit.prototype.fixedUpdate.call(this, dt);
    this.checkEnemyInRange(dt);
    this.aim();
    // 原版 attacking 由 Spine 动画完成回调复位；此处用等价的计时器实现
    if (this.attacking) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.attacking = false;
        this.playIdleAnim();
      }
    }
    if (this.canUseSkill()) {
      if (this.skillTime >= this.skillDealy && !this.attacking && this.enemyInRange.length > 0) {
        this.skillTime = 0;
        this.attacking = true;
        this.reloadTime = 0;
        this.useSkill(this.enemyInRange[0]);
      } else {
        this.skillTime += dt;
      }
    }
    if (this.reloadTime >= this.fireDelay && !this.attacking && this.enemyInRange.length > 0) {
      this.reloadTime = 0;
      this.attacking = true;
      this.attack(this.enemyInRange[0]);
    } else {
      this.reloadTime += dt;
    }
  }

  /** 原版 playIdleAnim：2 阶以上黄塔/轰炸机叠加 boost 循环动画 */
  playIdleAnim() {
    if (!this.spineInstance) return;
    const boost = (this.id === GameConst.TOWER_TYPE.YEL && this.conf.star > 1)
      || (this.id === GameConst.TOWER_TYPE.RED && this.conf.star > 1);
    try {
      this.spineInstance.setAnimation(0, boost ? 'boost' : 'idle', true);
    } catch (e) { /* 动画名不存在时忽略 */ }
  }

  /** 原版 getSkillActName / getNoramlActName */
  getSkillActName() {
    return (this.id === GameConst.TOWER_TYPE.YEL && this.conf.star === 3)
      || (this.id === GameConst.TOWER_TYPE.RED && this.conf.star === 2) ? 'launch' : 'shoot';
  }
  getNoramlActName() {
    return this.id === GameConst.TOWER_TYPE.PUR && this.conf.star === 2 ? 'shoot-loop' : 'shoot';
  }

  /** 原版 playShootSound：按塔类型播放射击音效 */
  playShootSound() {
    switch (this.id) {
      case GameConst.TOWER_TYPE.YEL: AudioMgr.playSFX('sfx_turret_shot'); break;
      case GameConst.TOWER_TYPE.GRE: AudioMgr.playSFX('sfx_acid_shot'); break;
      case GameConst.TOWER_TYPE.RED: AudioMgr.playSFX('sfx_rocket_shot'); break;
      case GameConst.TOWER_TYPE.BLU: AudioMgr.playSFX('sfx_slow_shot'); break;
      default: break;
    }
  }

  get skillDealy() { return this.conf ? this.conf.cooldown : 0; }

  checkEnemyInRange(dt) {
    this.checkEnemyTime += dt;
    if (this.attacking || this.checkEnemyTime <= 0.02) return;
    this.enemyInRange = [];
    const gc = GameController.Instance();
    const type = GameConst.getTowerFindTargetType(this.id);
    const range = this.attackRange;
    const list = gc.enemys;
    if (type === GameConst.FIND_TARGET.NEAR) {
      for (let a = 0; a < list.length; a++) {
        const c = list[a];
        if (!c.alive || c.isKilling) continue;
        if (this.dist(c) <= range) this.enemyInRange.push(c);
      }
    } else {
      for (let i = list.length - 1; i >= 0; i--) {
        const c = list[i];
        if (!c.alive || c.isKilling) continue;
        if (this.dist(c) <= range) this.enemyInRange.push(c);
      }
    }
    this.checkEnemyTime = 0;
  }

  dist(e) { return Math.hypot(this.x - e.x, this.y - e.y); }

  aim() {
    if (!this.enemyInRange.length) return;
    const e = this.enemyInRange[0];
    this.targetAngle = Math.atan2(e.y - this.y, e.x - this.x);
  }

  attack(enemy) {
    const e = enemy;
    // 原版：播放 "shoot" 动画，动画结束回调复位 attacking
    this.attackTimer = this.attackDuration();
    this.playShootSound();
    this.createBullet(e);
  }

  /** 射击动画时长（秒）：与原版 Spine shoot 动画长度一致 */
  attackDuration() {
    return 0.3;
  }

  useSkill(enemy) {
    this.attackTimer = this.skillDuration();
    // 原版 Tower.useSkill：播放技能动作后发射技能子弹
    this.createBullet(enemy, null, GameConst.BULLET_TYPE.TRACKING, true);
  }

  skillDuration() { return 0.5; }

  /** 原版 Tower.attackToHurt：单目标伤害 */
  attackToHurt(e) {
    e.damage(this.damage, this.conf.type);
  }

  /** 原版 Tower.skillToHurt：单目标伤害 */
  skillToHurt(e) {
    e.damage(this.damage, this.conf.type);
  }

  createBullet(enemy, targetPos = null, bulletType = GameConst.BULLET_TYPE.TRACKING, isSkill = false, offset = null) {
    const gc = GameController.Instance();
    const ang = Math.atan2(enemy.y - this.y, enemy.x - this.x);
    const off = offset || { x: 35 * Math.cos(ang), y: -35 * Math.sin(ang) };
    const sprite = isSkill ? this.conf.skillBullet : this.conf.bullet;
    if (!sprite) return;
    gc.addBullet(sprite, bulletType, enemy, targetPos, isSkill, this, off);
  }

  remove() { if (this.view && this.view.remove) this.view.remove(); }
}

/* ---------- 各类塔的特殊行为 ---------- */

/* 剧毒塔：普攻附加中毒；2 阶范围毒伤；3 阶大范围 + 毒地
 * 原版 GreenTower 不覆写 attack/useSkill/checkEnemyInRange：
 * - 目标选择走基类的 getTowerFindTargetType(GRE) → FAR
 * - 普攻/技能都发射普通/技能子弹，由基类的 useSkill 处理 */
class GreenTower extends Tower {
  attackToHurt(e) {
    const v1 = this.conf.value1 || 0;
    const perTick = Utils.fixFloat(this.damage * v1 / 12, 1);
    const val2 = this.damage / (v1 + 1) * 0.1;
    e.addBuff(new BuffData(B.POISON, 12, 0.5, perTick, GameConst.EffectConst.Posion, 2, val2, 9999));
  }
  skillToHurt(e) {
    const gc = GameController.Instance();
    const star = this.conf.star;
    if (star === 2) {
      const dmg = this.damage * ((this.conf.value1 || 0) - 1);
      for (const en of gc.getEnemysByRange(this.x, this.y, this.attackRange)) en.damage(dmg, this.id);
    } else if (star === 3) {
      const dmg = 2.31 * this.damage;
      for (const en of gc.getEnemysByRange(this.x, this.y, this.attackRange)) en.damage(dmg, this.id);
      gc.addGroundEffect(GameConst.GROUND_TYPE.POISON, e.x, e.y, this.conf.value3,
        new BuffData(B.POISON, 2, 0.5, 0.5 * this.damage, GameConst.EffectConst.Posion, 1, 50));
    }
  }
  attack(enemy) {
    this.attackTimer = this.attackDuration();
    this.playShootSound();
    this.createBullet(enemy);
  }
}

/* 轰炸机：范围伤害；2 阶燃烧地；3 阶导弹 */
class RedTower extends Tower {
  attackToHurt(e) {
    const gc = GameController.Instance();
    for (const en of gc.getEnemysByRange(e.x, e.y, this.attackRange)) en.damage(this.damage, this.id);
    AudioMgr.playSFX('sfx_rocket_explode');
  }
  skillToHurt(e, t) {
    if (this.conf.star === 2) {
      GameController.Instance().addGroundEffect(GameConst.GROUND_TYPE.BURNING, t ? t.x : e.x, t ? t.y : e.y,
        this.conf.value2, new BuffData(B.BURNING, 4, 0.5, 0.5 * this.damage, null, 1, 20));
    }
  }
  attack(enemy) {
    this.attackTimer = this.attackDuration();
    this.playShootSound();
    const star = this.conf.star;
    if (star === 1) {
      this.createBullet(enemy);
    } else {
      // 原版：2 阶起双弹道，炮口偏移 ±(38,38)
      const offsets = [{ x: 38, y: 38 }, { x: -38, y: -38 }];
      const ang = Math.atan2(enemy.y - this.y, enemy.x - this.x);
      for (const a of offsets) {
        const off = {
          x: a.x * Math.cos(Math.PI / 2 - ang),
          y: a.y * Math.sin(Math.PI / 2 - ang),
        };
        this.createBullet(enemy, null, GameConst.BULLET_TYPE.TRACKING, false, off);
      }
    }
  }
  useSkill(enemy) {
    this.attackTimer = this.skillDuration();
    const gc = GameController.Instance();
    if (this.conf.star === 2) {
      // 原版：只发 1 发 DIRECTION 弹，目标是路径上 pathIndex-10 处，炮口偏移取 o[0]
      const pathList = gc.pathList || [];
      const e = this.enemyInRange[0];
      if (!e) return;
      const i = e.x - this.x, j = e.y - this.y;
      const s = Math.atan2(j, i);
      const o = [{ x: 38, y: 38 }, { x: -38, y: -38 }];
      const r = [Math.max(0, e.pathIndex - 10), e.pathIndex, Math.min(pathList.length - 1, e.pathIndex + 10)];
      const a = 0;
      const u = {
        x: o[a].x * Math.cos(Math.PI / 2 - s),
        y: o[a].y * Math.sin(Math.PI / 2 - s),
      };
      const p = pathList[r[a]];
      if (p) this.createBullet(e, { x: p[0], y: p[1] }, GameConst.BULLET_TYPE.DIRECTION, true, u);
    } else if (this.conf.star === 3) {
      this.attackByMissile(enemy);
    }
  }
  attackByMissile(enemy) {
    const gc = GameController.Instance();
    const ang = Math.atan2(enemy.y - this.y, enemy.x - this.x);
    const offsets = [{ x: 38, y: 38 }, { x: -38, y: -38 }];
    for (let i = 0; i < 2; i++) {
      const a = offsets[i];
      const start = {
        x: this.x + a.x * Math.cos(Math.PI / 2 - ang),
        y: this.y + a.y * Math.sin(Math.PI / 2 - ang),
      };
      gc.addMissile(1.25 * this.damage, start, { x: enemy.x, y: enemy.y }, { x: this.x, y: this.y }, i, () => {
        for (const en of gc.getEnemysByRange(enemy.x, enemy.y, 50)) en.damage(this.damage, GameConst.TOWER_TYPE.RED);
      });
    }
  }
}

/* 冰塔：普攻纯伤害；技能减速 + 冰地 */
class BlueTower extends Tower {
  skillToHurt(e) {
    const star = this.conf.star;
    const v1 = this.conf.value1, v2 = this.conf.value2;
    e.damage(this.damage, this.id);
    e.addBuff(new BuffData(B.SLOW, v2, 1, -1 * v1, GameConst.EffectConst.Ice, 1));
    if (star === 2) {
      GameController.Instance().addGroundEffect(GameConst.GROUND_TYPE.ICE2, e.x, e.y, v2,
        new BuffData(B.SLOW, v1, 1, -v1, null, 1));
    } else if (star === 3) {
      GameController.Instance().addGroundEffect(GameConst.GROUND_TYPE.ICE, e.x, e.y, v2,
        new BuffData(B.SLOW, 1, 1, -1 * v1, null, 1));
    }
  }
  attack(enemy) {
    this.attackTimer = this.attackDuration();
    this.playShootSound();
    this.createBullet(enemy);
  }
}
class PurpleTower extends Tower {
  attack(enemy) {
    if (this.conf.star === 2) this.attackByLightning(enemy);
    else if (this.conf.star === 3) this.attackByLightning2(enemy);
  }
  useSkill(enemy) {
    this.attackTimer = this.skillDuration();
    const gc = GameController.Instance();
    // 原版：主目标同步结算 1 倍伤害，闪电链只负责特效
    enemy.damage(this.damage, GameConst.TOWER_TYPE.PUR);
    const neighbours = gc.getEnemyNeighbourByRange(enemy, this.attackRange);
    let s = 0;
    for (const h of neighbours) {
      if (h === enemy) continue;
      if (s >= 2) break;
      s++;
      // 倍率在注册瞬间确定（原版是同步结算，不是闭包延迟读取）
      const mul = s === 1 ? 0.75 : 0.5;
      gc.addLightningChain(enemy, h, 0.4, null);
      h.damage(mul * this.damage, GameConst.TOWER_TYPE.PUR);
    }
  }
  attackByLightning(enemy) {
    const gc = GameController.Instance();
    let tick = 0.4, count = 0;
    this.attackTimer = 3.0;
    const fx = gc.addLightningChain(this, enemy, 3.0, (target, elapsed) => {
      // 原版：目标失效或超出射程时移除链特效并复位 attacking
      if (!target.alive || target.isKilling || this.dist(target) > this.attackRange) {
        if (fx && fx.remove) fx.remove();
        this.attacking = false;
        this.playIdleAnim();
        return;
      }
      tick += elapsed;
      if (tick > 0.4) {
        count++;
        tick = 0;
        const r = Math.min(Math.floor(count / 3), 3);
        target.damage(this.damage * (1 + 0.15 * r), GameConst.TOWER_TYPE.PUR);
        AudioMgr.playSFX('sfx_electric_loop');
      }
    });
  }
  attackByLightning2(enemy) {
    const gc = GameController.Instance();
    this.attackTimer = 0.2;
    // 原版：3 阶普攻同步结算 1 倍伤害，链特效 0.2 秒
    enemy.damage(this.damage, GameConst.TOWER_TYPE.PUR);
    gc.addLightningChain(this, enemy, 0.2, null);
  }
  attackDuration() { return this.conf.star === 2 ? 3.0 : 0.2; }
}

/* ---------- Enemy ---------- */
class Enemy extends Entity {
  constructor() {
    super();
    this.cfg = null;
    this.pathList = [];
    this.pathIndex = 0;
    this.totalHp = 0;
    this._hp = 0;
    this.isBoss = false;
    this.isKilling = false;
    this.bossMoveStep = 0;
    this.skin = 'yel';
  }

  get hp() { return this._hp; }
  set hp(v) {
    this._hp = v;
    if (this.view && this.view.hpBar) {
      const t = v / this.totalHp;
      this.view.hpBar.fill = t;
      this.view.hpBar.color = t > 0.7 ? '#00FF00' : t > 0.2 ? '#FFFF00' : '#FF0000';
    }
  }

  setData(enemyId, skinColor, isBossWave, fixedHp, pathList) {
    const gc = GameController.Instance();
    this.cfg = ConfigManager.Instance().Enemys[enemyId];
    this.pathList = pathList || gc.pathList || [];
    this.pathIndex = 0;
    this.skin = skinColor || 'yel';
    const waveData = ConfigManager.Instance().WaveDatas[(Data.user.curwave - 1) % 48];
    const levelData = ConfigManager.Instance().LevelDatas[Math.floor((Data.user.curwave - 1) / 48)];
    const basehp = levelData ? levelData.basehp : 1;
    this.totalHp = waveData.hp_mul * basehp;
    this._hp = this.totalHp;
    this.isBoss = Data.user.curwave % 4 === 0;
    if (Data.user.subBossHp && this.isBoss) {
      this.totalHp = 0.75 * this.totalHp;
      this._hp = this.totalHp;
      Data.user.subBossHp = false;
    }
    if (fixedHp != null) { this.totalHp = fixedHp; this._hp = fixedHp; }
    this._moveSpeed = 220 * this.cfg.c_speed;
    if (this.pathList.length) {
      this.view.x = this.pathList[0][0];
      this.view.y = this.pathList[0][1];
      this.view.angle = 90 + this.pathList[0][2];
    }
    this.removeAllBuff();
  }

  get moveSpeed() { return this._moveSpeed * (1 + this.buffVal[B.SLOW]); }

  updateMove(dt) {
    const p = this.pathList[this.pathIndex];
    if (!p) return;
    const dx = p[0] - this.view.x, dy = p[1] - this.view.y;
    const d = Math.hypot(dx, dy);
    // 原版：使用含减速 buff 的 moveSpeed
    const step = this.moveSpeed * dt;
    if (d < step) {
      this.view.x = p[0]; this.view.y = p[1];
      this.pathIndex++;
      if (this.pathIndex >= this.pathList.length) {
        GameController.Instance().moveEnd();
        this.remove();
      } else {
        this.view.angle = 90 + this.pathList[this.pathIndex][2];
      }
    } else {
      this.view.x += (dx / d) * step;
      this.view.y += (dy / d) * step;
    }
    if (this.isBoss) {
      this.bossMoveStep += dt;
      if (this.bossMoveStep > 0.8) { this.bossMoveStep = 0; AudioMgr.playSFX('sfx_boss_step'); }
    }
  }

  fixedUpdate(dt) {
    GameUnit.prototype.fixedUpdate.call(this, dt);
    if (!this.alive || this.isKilling) return;
    this.updateMove(dt);
  }

  damage(dmg, towerType) {
    if (this.isKilling) return;
    this.damageTowerType = towerType;
    dmg = Math.ceil(dmg * Data.user.fanyindui_damage_multiple());
    this.offsetHP(-1 * dmg, towerType);
  }

  offsetHP(delta, towerType) {
    if (towerType === undefined) towerType = 0;
    this.hp = this.hp + delta;
    GameController.Instance().addDamage(towerType, delta, this.view.x, this.view.y);
    if (this.hp < 0) this.dead();
  }

  dead() {
    if (this.isKilling) return;
    if (Data.user.maxWave % 4 === 0) Data.user.task_statistics.KILL_BOSS++;
    else Data.user.task_statistics.KILL_ENEMY++;
    AudioMgr.playSFX(this.isBoss ? 'sfx_boss_die' : 'sfx_creep_die');
    if (Data.user.selectedBattleMode !== GameConst.BATTALE_MODE['战役']) {
      const econ = ConfigManager.Instance().getEconomy(Data.user.curwave);
      let e = econ ? econ.enemy_cost : 1;
      e = Math.ceil(e * Data.user.fanyindui_enery_multiple());
      Data.user.enery += e;
      GameEvent.Instance().dispatch(GameConst.ADD_ENERY_TIP, Math.floor(e));
    } else {
      Data.zhanyi.engry += 35;
      Data.zhanyi.exp += 20 * Data.zhanyi.wave;
      Data.zhanyi.kill_enemy++;
      const cm = ConfigManager.Instance();
      if (Data.zhanyi.exp > cm.zhanyi_exp[Data.zhanyi.skill_lv]
        && Data.zhanyi.skill_lv < cm.zhanyi_max_level[Data.zhanyi.index]) {
        Data.zhanyi.skill_lv++;
        Data.zhanyi.exp = 0;
        GameController.Instance().pause = true;
        // 原版：技能选择窗回调 checkSkill 后恢复战斗
        UI.open('ZhanYiSkillUI', {
          onChoose: (id) => {
            const gc = GameController.Instance();
            if (gc && gc.handler) gc.handler.checkSkill(id);
            if (gc) gc.pause = false;
          },
        });
      }
    }
    this.remove();
  }

  remove() {
    this.isKilling = true;
    this.removeAllBuff();
    GameController.Instance().removeEnemy(this);
    this.alive = false;
    if (this.view && this.view.remove) this.view.remove();
  }

  kill() {
    this.isKilling = true;
    this.removeAllBuff();
    this.alive = false;
    GameController.Instance().removeEnemy(this);
    if (this.view && this.view.remove) this.view.remove();
  }
}

/* ---------- Bullet ---------- */
class Bullet extends Entity {
  constructor() {
    super();
    this._moveSpeed = 900;
    this.target = null;
    this.targetPos = null;
    this.bulletType = GameConst.BULLET_TYPE.TRACKING;
    this.sprite = '';
    this.callback = null;
  }
  flyTo(sprite, bulletType, target, targetPos, callback) {
    this.sprite = sprite;
    this.bulletType = bulletType;
    this.target = target;
    this.targetPos = targetPos;
    this.callback = callback;
  }
  update(dt) {
    if (!this.alive) return;
    const t = this.bulletType === GameConst.BULLET_TYPE.TRACKING && this.target
      ? { x: this.target.x, y: this.target.y }
      : this.targetPos;
    if (!t) return;
    const dx = t.x - this.view.x, dy = t.y - this.view.y;
    const d = Math.hypot(dx, dy);
    if (d < this._moveSpeed * dt) {
      this.view.x = t.x; this.view.y = t.y;
      // 原版：命中时回调，传入被击中的敌人
      if (this.callback) this.callback(this.target);
      this.remove();
    } else {
      this.view.x += (dx / d) * this._moveSpeed * dt;
      this.view.y += (dy / d) * this._moveSpeed * dt;
      this.view.angle = Math.atan2(dy, dx);
    }
  }
  remove() { this.alive = false; if (this.view && this.view.remove) this.view.remove(); }
}

/* ---------- Missile ---------- */
class Missile extends Entity {
  constructor() {
    super();
    this._moveSpeed = 1000;
    this.state = 0;
    this.r = 0;
    this.radians = 0;
    this.radians0 = 0;
    this.damage = 0;
    this.center = { x: 0, y: 0 };
    this.start = { x: 0, y: 0 };
    this.dir = 0;
    this.callback = null;
  }
  setData2(damage, startPos, targetPos, centerPos, dir, callback) {
    this.damage = damage;
    this.start = { x: startPos.x, y: startPos.y };
    this.view.x = startPos.x; this.view.y = startPos.y;
    this.center = { x: centerPos.x, y: centerPos.y };
    this.dir = dir;
    this.r = 200 + 80 * dir + 80 * Math.random();
    this.radians0 = Math.atan2(targetPos.y - startPos.y, targetPos.x - startPos.x);
    this.radians = 0;
    this.state = 1;
    this.callback = callback;
  }
  update(dt) {
    if (!this.alive) return;
    if (this.state === 1) {
      // 原版：直线飞行 300px（注意角度取负）
      this.view.x += Math.cos(-this.radians0) * this._moveSpeed * dt;
      this.view.y += Math.sin(-this.radians0) * this._moveSpeed * dt;
      if (Math.hypot(this.view.x - this.start.x, this.view.y - this.start.y) >= 300) {
        this.radians0 = Math.atan2(this.view.y - this.center.y, this.view.x - this.center.x);
        this.state = 2;
      }
    } else if (this.state === 2) {
      // 原版：绕 center 画圆，dir=0 且 start.x<0 转 2π，否则转 π
      const ex = Math.cos(this.radians0) * this.r + this.center.x;
      const ey = Math.sin(this.radians0) * this.r + this.center.y;
      this.view.x = ex;
      this.view.y = ey;
      this.radians0 += this.dir === 0 ? 0.08 : -0.08;
      const limit = this.start.x < 0 ? 2 * Math.PI : Math.PI;
      if (this.radians0 >= limit || this.radians0 <= -limit) {
        this.state = 3;
        this.radians0 = 0;
      }
    } else if (this.state === 3) {
      // 原版：追踪 enemies[0]，速度为 moveSpeed
      const gc = GameController.Instance();
      if (!gc.enemys.length) return;
      const target = gc.enemys[0];
      const dx = target.x - this.view.x, dy = target.y - this.view.y;
      const d = Math.hypot(dx, dy);
      const step = this._moveSpeed * dt;
      if (d < step) {
        this.view.x = target.x; this.view.y = target.y;
        if (this.callback) this.callback();
        this.remove();
      } else {
        this.view.x += (dx / d) * step;
        this.view.y += (dy / d) * step;
      }
    }
  }
  remove() { this.alive = false; if (this.view && this.view.remove) this.view.remove(); }
}

/* ---------- GroundEffect ---------- */
class GroundEffect extends Entity {
  constructor() {
    super();
    this.id = 0;
    this.duration = 0;
    this.elapse = 0;
    this.interval = 0;
    this.buff = null;
  }
  setData(type, duration, buff) {
    this.id = type;
    this.duration = duration;
    this.buff = buff;
    this.elapse = 0;
    this.interval = 0;
  }
  update(dt) {
    if (!this.alive) return;
    this.interval += dt;
    if (this.interval > 0.1) {
      const radius = this.id === GameConst.GROUND_TYPE.ICE ? 42 : 20;
      const gc = GameController.Instance();
      for (const e of gc.getEnemysByRange(this.view.x, this.view.y, radius)) {
        if (this.buff) e.addBuff(Object.assign(new BuffData(
          this.buff.type, this.buff.lastTime, this.buff.interval, this.buff.val,
          this.buff.ani, this.buff.override, this.buff.val2), {}));
      }
      this.interval = 0;
    }
    this.elapse += dt;
    if (this.elapse > this.duration) { this.remove(); return; }
    if (this.view) {
      if (this.id === GameConst.GROUND_TYPE.POISON) {
        this.view.alpha = 255 - 255 / this.duration * this.elapse;
      } else if (this.id === GameConst.GROUND_TYPE.ICE) {
        this.view.scale = 0.1 / this.duration * this.elapse + 0.9;
        this.view.alpha = 255 - 180 / this.duration * this.elapse;
      }
    }
  }
  remove() { this.alive = false; if (this.view && this.view.remove) this.view.remove(); }
}

/* ---------- 塔工厂 ---------- */
function createTower(id) {
  switch (id) {
    case GameConst.TOWER_TYPE.GRE: return new GreenTower(id);
    case GameConst.TOWER_TYPE.RED: return new RedTower(id);
    case GameConst.TOWER_TYPE.BLU: return new BlueTower(id);
    case GameConst.TOWER_TYPE.PUR: return new PurpleTower(id);
    default: return new Tower(id);
  }
}

window.BuffData = BuffData;
window.GameUnit = GameUnit;
window.Tower = Tower;
window.GreenTower = GreenTower;
window.RedTower = RedTower;
window.BlueTower = BlueTower;
window.PurpleTower = PurpleTower;
window.Enemy = Enemy;
window.Bullet = Bullet;
window.Missile = Missile;
window.GroundEffect = GroundEffect;
window.createTower = createTower;
