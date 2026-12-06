/* 坚守阵地 (cybersh) — 表现层
 *
 * 复刻原版的场景构成（来自 prefab 解析）：
 *   - bg{N}.png      外框背景（每 4 张地图一张，640x1136 的取景框）
 *   - map{N}.png     地图美术（640x1136，含路径与装饰）
 *   - frontgroundmap1 / frontgroudmap2  前景装饰（树丛等）
 *   - chipslot.png   合成区格子（3x3 圆角深色方块）
 *   - tower-slot.png 炮位（圆形底座）
 *   - chipslot-lock.png 合成区锁定态
 *   - tower-slotlock.png 炮位锁定态
 *
 * 坐标系与原版一致：世界原点在棋盘中心，Y 轴向上。
 */
'use strict';

const VIEW = {
  canvas: null,
  ctx: null,
  w: 0, h: 0,
  ox: 0, oy: 0,       // 世界原点（画布中心）
  scale: 1,
  dpr: 1,
  tipEl: null,
  tipActive: false,
  effects: [],
  damageNumbers: [],
};

const IMG = {};        // 预载图片缓存

function loadImage(src) {
  if (IMG[src]) return IMG[src];
  const img = new Image();
  img.src = src;
  IMG[src] = img;
  return img;
}

const View = {
  init(canvas) {
    VIEW.canvas = canvas;
    VIEW.ctx = canvas.getContext('2d');
    VIEW.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize();
    window.addEventListener('resize', () => this.resize());
    VIEW.tipEl = document.getElementById('tip');
  },

  resize() {
    const c = VIEW.canvas;
    const rect = c.parentElement.getBoundingClientRect();
    const w = rect.width, h = rect.height;
    c.width = Math.round(w * VIEW.dpr);
    c.height = Math.round(h * VIEW.dpr);
    c.style.width = w + 'px';
    c.style.height = h + 'px';
    VIEW.ctx.setTransform(VIEW.dpr, 0, 0, VIEW.dpr, 0, 0);
    VIEW.w = w; VIEW.h = h;
    // 世界坐标系：地图 640x1136，缩放到画布
    VIEW.scale = Math.min(w / 640, h / 1136);
    VIEW.ox = w / 2;
    VIEW.oy = h / 2;
  },

  /* 世界 -> 屏幕 */
  sx(x) { return VIEW.ox + x * VIEW.scale; },
  sy(y) { return VIEW.oy - y * VIEW.scale; },
  wx(sx) { return (sx - VIEW.ox) / VIEW.scale; },
  wy(sy) { return (VIEW.oy - sy) / VIEW.scale; },

  draw() {
    const ctx = VIEW.ctx;
    const gc = GameController.Instance();
    ctx.clearRect(0, 0, VIEW.w, VIEW.h);
    if (!gc) return;

    // 1) 外框背景
    if (gc.bgArt) {
      const bg = loadImage(gc.bgArt);
      if (bg.complete && bg.naturalWidth) {
        ctx.drawImage(bg, 0, 0, VIEW.w, VIEW.h);
      }
    }

    // 2) 地图美术（640x1136 世界坐标）
    if (gc.mapArt) {
      const mi = loadImage(gc.mapArt);
      if (mi.complete && mi.naturalWidth) {
        const w = 640 * VIEW.scale, h = 1136 * VIEW.scale;
        ctx.drawImage(mi, VIEW.ox - w / 2, VIEW.oy - h / 2, w, h);
      }
    }

    // 3) 路径（原版用 cc.Graphics 描边）
    if (gc.pathList && gc.pathList.length) {
      ctx.save();
      ctx.strokeStyle = 'rgba(60, 235, 175, 0.55)';
      ctx.lineWidth = Math.max(4, 30 * VIEW.scale);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      const p = gc.pathList;
      ctx.moveTo(this.sx(p[0][0]), this.sy(p[0][1]));
      for (let i = 1; i < p.length; i++) ctx.lineTo(this.sx(p[i][0]), this.sy(p[i][1]));
      ctx.stroke();
      ctx.restore();
    }

    // 4) 前景装饰（树丛等）
    if (gc.frontArt) {
      for (const a of gc.frontArt) {
        const fi = loadImage(a.src);
        if (!fi.complete || !fi.naturalWidth) continue;
        const w = a.w * VIEW.scale, h = a.h * VIEW.scale;
        ctx.drawImage(fi, this.sx(a.x) - w / 2, this.sy(a.y) - h / 2, w, h);
      }
    }

    // 5) 各实体层
    for (const layer of ['ground_layer', 'tower_layer', 'enemy_layer', 'bullet_layer',
      'effect_layer', 'hero_layer', 'damage_layer']) {
      const el = document.getElementById(layer);
      if (!el) continue;
      for (const child of Array.from(el.children)) this.drawEntity(child);
    }

    // 6) 闪电链
    this.drawLightning();

    // 7) 提示箭头
    this.drawTip();
  },

  drawEntity(el) {
    const ctx = VIEW.ctx;
    const st = el._state;
    if (!st) return;
    ctx.save();
    ctx.globalAlpha = st.alpha !== undefined ? st.alpha : 1;
    const px = this.sx(st.x), py = this.sy(st.y);
    if (st.spine) {
      // Spine 骨骼动画
      const sp = st.spine;
      ctx.translate(px, py);
      if (st.angle) ctx.rotate(st.angle * Math.PI / 180);
      ctx.scale(st.scale || 1, st.scale || 1);
      const r = new Spine.SpineRenderer(ctx, sp.skeleton, sp.regions);
      r.draw();
    } else if (st.img) {
      ctx.translate(px, py);
      if (st.angle) ctx.rotate(st.angle * Math.PI / 180);
      const w = st.width * (st.scale || 1);
      const h = st.height * (st.scale || 1);
      ctx.drawImage(st.img, -w / 2, -h / 2, w, h);
    } else if (st.shape) {
      ctx.translate(px, py);
      if (st.angle) ctx.rotate(st.angle * Math.PI / 180);
      ctx.beginPath();
      ctx.arc(0, 0, st.shape.radius * (st.scale || 1), 0, Math.PI * 2);
      ctx.fillStyle = st.shape.color || '#fff';
      ctx.globalAlpha *= (st.alpha !== undefined ? st.alpha : 1);
      ctx.fill();
    }
    ctx.restore();
    // 血条
    if (st.hpBar) {
      ctx.save();
      const w = 40 * VIEW.scale;
      const h = 4 * VIEW.scale;
      const x = px - w / 2, y = py - 26 * VIEW.scale;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = st.hpBar.color;
      ctx.fillRect(x, y, w * st.hpBar.fill, h);
      ctx.restore();
    }
  },

  drawTip() {
    const el = VIEW.tipEl;
    if (!el) return;
    if (!VIEW.tipActive) { el.style.display = 'none'; return; }
    el.style.display = 'block';
    el.style.left = this.sx(VIEW.tipTarget.x) + 'px';
    el.style.top = this.sy(VIEW.tipTarget.y) + 'px';
  },

  hideTip() {
    VIEW.tipActive = false;
    if (VIEW.tipEl) VIEW.tipEl.style.display = 'none';
  },

  tipMove(a, b) {
    VIEW.tipActive = true;
    VIEW.tipFrom = { x: a.x, y: a.y };
    VIEW.tipTo = { x: b.x, y: b.y };
    VIEW.tipTarget = { x: a.x, y: a.y };
    VIEW.tipT = 0;
  },

  updateEffects(dt) {
    if (VIEW.tipActive && VIEW.tipFrom) {
      VIEW.tipT = (VIEW.tipT + dt) % 2;
      const t = VIEW.tipT < 1 ? VIEW.tipT : 2 - VIEW.tipT;
      const e = t * t * (3 - 2 * t);
      VIEW.tipTarget = {
        x: VIEW.tipFrom.x + (VIEW.tipTo.x - VIEW.tipFrom.x) * e,
        y: VIEW.tipFrom.y + (VIEW.tipTo.y - VIEW.tipFrom.y) * e,
      };
    }
    for (let i = VIEW.damageNumbers.length - 1; i >= 0; i--) {
      const d = VIEW.damageNumbers[i];
      d.t += dt;
      if (d.t > 0.8) { VIEW.damageNumbers.splice(i, 1); continue; }
      d.el.style.opacity = String(Math.max(0, 1 - d.t / 0.8));
    }
  },

  makeState(x, y) {
    return { x, y, angle: 0, alpha: 1, scale: 1, hpBar: null };
  },

  /* ---- 实体工厂 ---- */
  createTower(layer, tower, x, y) {
    const el = document.createElement('div');
    el.className = 'entity tower';
    el._state = this.makeState(x, y);
    el._state.tower = tower;
    layer.appendChild(el);
    const st = el._state;
    tower.view = {
      el, x: st.x, y: st.y,
      get angle() { return st.angle; },
      set angle(v) { st.angle = v; },
      get alpha() { return st.alpha; },
      set alpha(v) { st.alpha = v; },
      get scale() { return st.scale; },
      set scale(v) { st.scale = v; },
      hit(p) {
        const r = 34;
        return Math.abs(p.x - st.x) <= r && Math.abs(p.y - st.y) <= r;
      },
      remove() { el.remove(); },
    };
    tower.spineAsset = null;
    if (tower.spine) {
      SpineAssets.load('assets/spine', tower.spine).then((a) => {
        const sk = new Spine.SpineSkeleton(a.skeleton, a.regions);
        sk.setSkin(String(tower.spineSkin || 1));
        sk.setAnimation('idle', true);
        st.spine = { skeleton: sk, regions: a.regions };
        tower.spineInstance = sk;
      }).catch(() => {});
    } else {
      st.shape = { radius: 22 };
      st.color = GameConst.towerColor(tower.id);
    }
    return tower.view;
  },

  /** 原版 SlotItem：合成区格子（chipslot），锁定时显示 chipslot-lock */
  createMergeSlot(layer, pos, index) {
    const el = document.createElement('div');
    el.className = 'entity merge-slot';
    el.style.left = this.sx(pos.x) + 'px';
    el.style.top = this.sy(pos.y) + 'px';
    layer.appendChild(el);
    const img = document.createElement('img');
    img.className = 'slot-img';
    img.src = 'assets/sprites/texture/chipslot.png';
    el.appendChild(img);
    const lock = document.createElement('img');
    lock.className = 'slot-lock';
    lock.src = 'assets/sprites/texture/chipslot-lock.png';
    el.appendChild(lock);
    const self = {
      index,
      state: GameConst.SLOT_STATE.HIDE,
      el, lock,
      tower: null,
      setData(idx) {
        this.index = idx;
        if (idx === 0) Data.user.openMergeSlots[0] = GameConst.SLOT_STATE.OPEN;
        this.state = Data.user.openMergeSlots[idx];
        this.setState(this.state);
      },
      setState(s) {
        this.state = s;
        el.classList.toggle('hidden', s === GameConst.SLOT_STATE.HIDE);
        el.classList.toggle('locked', s === GameConst.SLOT_STATE.LOCK);
        lock.style.display = s === GameConst.SLOT_STATE.LOCK ? '' : 'none';
      },
    };
    el.style.display = 'none';
    return self;
  },

  /** 原版 TowerSlot：炮位（item slot + tower-slot），锁定时显示 tower-slotlock */
  createTowerSlot(layer, pos, index) {
    const el = document.createElement('div');
    el.className = 'entity tower-slot';
    el.style.left = this.sx(pos.x) + 'px';
    el.style.top = this.sy(pos.y) + 'px';
    layer.appendChild(el);
    const base = document.createElement('img');
    base.className = 'slot-img';
    base.src = 'assets/sprites/texture/tower-slot.png';
    el.appendChild(base);
    const lock = document.createElement('img');
    lock.className = 'slot-lock';
    lock.src = 'assets/sprites/texture/tower-slotlock.png';
    el.appendChild(lock);
    const notice = document.createElement('div');
    notice.className = 'slot-notice';
    notice.textContent = '!';
    el.appendChild(notice);
    const self = {
      index,
      lock: true,
      expire: false,
      el, lockEl: lock, noticeEl: notice,
      valid() { return !this.lock && !this.expire; },
      setLock(v) {
        this.lock = v;
        el.classList.toggle('locked', v);
        lock.style.display = v ? '' : 'none';
        notice.style.display = v ? 'block' : 'none';
      },
      setExpire(v) {
        this.expire = v;
        el.classList.toggle('expired', v);
      },
      hit(p) {
        return Math.abs(p.x - pos.x) <= 34 && Math.abs(p.y - pos.y) <= 34;
      },
      view: {
        x: pos.x, y: pos.y,
        hit(p) { return self.hit(p); },
        remove() {},
      },
    };
    return self;
  },

  createEnemy(layer, enemy, cfg) {
    const el = document.createElement('div');
    el.className = 'entity enemy';
    el._state = this.makeState(0, 0);
    el._state.hpBar = { fill: 1, color: '#00FF00' };
    layer.appendChild(el);
    const st = el._state;
    enemy.view = {
      el, get x() { return st.x; }, set x(v) { st.x = v; },
      get y() { return st.y; }, set y(v) { st.y = v; },
      get angle() { return st.angle; }, set angle(v) { st.angle = v; },
      hpBar: st.hpBar,
      remove() { el.remove(); },
    };
    const spineName = cfg ? cfg.spine : null;
    if (spineName) {
      SpineAssets.load('assets/spine', spineName).then((a) => {
        const sk = new Spine.SpineSkeleton(a.skeleton, a.regions);
        sk.setSkin(enemy.skin || 'yel');
        sk.setAnimation('move', true);
        st.spine = { skeleton: sk, regions: a.regions };
        enemy.spineInstance = sk;
      }).catch(() => {
        st.shape = { radius: 14 };
        st.color = '#c8d8d0';
      });
    } else {
      st.shape = { radius: 14 };
      st.color = '#c8d8d0';
    }
    return enemy.view;
  },

  createBullet(layer, bullet, sprite) {
    const el = document.createElement('div');
    el.className = 'entity bullet';
    el._state = this.makeState(0, 0);
    layer.appendChild(el);
    const st = el._state;
    const img = new Image();
    img.onload = () => { st.img = img; st.width = 26; st.height = 14; };
    img.src = `assets/sprites/texture/${sprite}.png`;
    bullet.view = {
      el, get x() { return st.x; }, set x(v) { st.x = v; },
      get y() { return st.y; }, set y(v) { st.y = v; },
      get angle() { return st.angle; }, set angle(v) { st.angle = v; },
      remove() { el.remove(); },
    };
    return bullet.view;
  },

  createMissile(layer, missile) {
    const el = document.createElement('div');
    el.className = 'entity missile';
    el._state = this.makeState(0, 0);
    el._state.shape = { radius: 7, color: '#ff7a3d' };
    layer.appendChild(el);
    const st = el._state;
    missile.view = {
      el, get x() { return st.x; }, set x(v) { st.x = v; },
      get y() { return st.y; }, set y(v) { st.y = v; },
      remove() { el.remove(); },
    };
    return missile.view;
  },

  createGroundEffect(layer, ge, type) {
    const el = document.createElement('div');
    el.className = 'entity ground';
    el._state = this.makeState(0, 0);
    el._state.shape = { radius: type === GameConst.GROUND_TYPE.ICE ? 42 : 20 };
    el._state.color = type === GameConst.GROUND_TYPE.POISON ? '#7dff5a'
      : type === GameConst.GROUND_TYPE.BURNING ? '#ff8a3d' : '#7fdcff';
    el._state.alpha = 0.55;
    layer.appendChild(el);
    const st = el._state;
    ge.view = {
      el, get x() { return st.x; }, set x(v) { st.x = v; },
      get y() { return st.y; }, set y(v) { st.y = v; },
      get alpha() { return st.alpha; }, set alpha(v) { st.alpha = v; },
      get scale() { return st.scale; }, set scale(v) { st.scale = v; },
      remove() { el.remove(); },
    };
    return ge.view;
  },

  createHero(layer, hero) {
    const el = document.createElement('div');
    el.className = 'entity hero';
    el._state = this.makeState(0, -150);
    el._state.shape = { radius: 18, color: '#ffe36e' };
    layer.appendChild(el);
    const st = el._state;
    hero.view = {
      el, get x() { return st.x; }, set x(v) { st.x = v; },
      get y() { return st.y; }, set y(v) { st.y = v; },
      hit(p) { return Math.hypot(p.x - st.x, p.y - st.y) <= 26; },
      remove() { el.remove(); },
    };
    return hero.view;
  },

  createDamage(layer, towerType, delta, x, y) {
    const el = document.createElement('div');
    el.className = 'damage-num';
    el.textContent = (delta < 0 ? '' : '+') + Math.round(delta);
    el.style.color = GameConst.getDamageNumColor(towerType);
    el.style.left = View.sx(x) + 'px';
    el.style.top = View.sy(y) + 'px';
    layer.appendChild(el);
    VIEW.damageNumbers.push({ el, t: 0 });
    setTimeout(() => el.remove(), 900);
  },

  createLightning(layer, tower, target, duration, onTick) {
    const segs = [];
    const a = { x: tower.x, y: tower.y };
    const b = { x: target.x, y: target.y };
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const n = Math.max(1, Math.floor(len / 46));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      segs.push({
        x1: a.x + dx * t, y1: a.y + dy * t,
        x2: a.x + dx * ((i + 1) / n), y2: a.y + dy * ((i + 1) / n),
        jx: (Math.random() - 0.5) * 14, jy: (Math.random() - 0.5) * 14,
      });
    }
    const obj = { segs, t: 0, duration, onTick, tower, target, alive: true };
    VIEW.effects.push(obj);
    return obj;
  },

  updateLightning(dt) {
    for (let i = VIEW.effects.length - 1; i >= 0; i--) {
      const fx = VIEW.effects[i];
      fx.t += dt;
      if (fx.onTick) fx.onTick(fx.target, dt);
      if (fx.t >= fx.duration) VIEW.effects.splice(i, 1);
    }
  },

  drawLightning() {
    const ctx = VIEW.ctx;
    for (const fx of VIEW.effects) {
      ctx.save();
      ctx.strokeStyle = '#b58cff';
      ctx.shadowColor = '#c9a6ff';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (const s of fx.segs) {
        const mx = (s.x1 + s.x2) / 2 + s.jx;
        const my = (s.y1 + s.y2) / 2 + s.jy;
        ctx.moveTo(this.sx(s.x1), this.sy(s.y1));
        ctx.lineTo(this.sx(mx), this.sy(my));
        ctx.lineTo(this.sx(s.x2), this.sy(s.y2));
      }
      ctx.stroke();
      ctx.restore();
    }
  },
};

window.VIEW = VIEW;
window.View = View;
