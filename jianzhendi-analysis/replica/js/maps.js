/* 坚守阵地 (cybersh) — 地图与路径
 * 复刻原版 GameMap（16 张普通地图，48 波一循环）与 MapBattle（战役 6 关，双通道）。
 * 路径由控制点经二次贝塞尔（弧长重参数化）加密成密集折线，
 * 与原版 BezierUtil.init(p0,p1,p2,4) / getAnchorPoint 的输出格式一致：
 *   pathData[i] = [累计弧长, x, y]
 * 但敌人按 [x, y, 角度] 读取，故此处直接输出 [x, y, angleDeg]。
 */
'use strict';

const BezierUtil = {
  init(p0, p1, p2, o) {
    const ax = p0.x - 2 * p1.x + p2.x;
    const ay = p0.y - 2 * p1.y + p2.y;
    const bx = 2 * (p1.x - p0.x);
    const by = 2 * (p1.y - p0.y);
    const A = 4 * (ax * ax + ay * ay);
    const B = 4 * (ax * bx + ay * by);
    const C = bx * bx + by * by;
    const l = (t) => {
      const t2 = t * t, t3 = t2 * t;
      return ((A * t3 + B * t2 + C * t) / 3);
    };
    this.total_length = l(1);
    let step = Math.floor(this.total_length / o);
    if (this.total_length % o > o / 2) step++;
    this.ax = ax; this.ay = ay; this.bx = bx; this.by = by;
    this.A = A; this.B = B; this.C = C;
    this.p0 = p0; this.p1 = p1; this.p2 = p2;
    return step;
  },
  getAnchorPoint(t) {
    // 数值求解弧长参数 u，使 l(u) ≈ t * total_length
    const target = t / this.stepCount;
    let lo = 0, hi = 1;
    const l = (u) => ((this.A * u * u * u + this.B * u * u + this.C * u) / 3);
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (l(mid) < this.total_length * target) lo = mid; else hi = mid;
    }
    const u = (lo + hi) / 2;
    const x = (1 - u) * (1 - u) * this.p0.x + 2 * (1 - u) * u * this.p1.x + u * u * this.p2.x;
    const y = (1 - u) * (1 - u) * this.p0.y + 2 * (1 - u) * u * this.p1.y + u * u * this.p2.y;
    const dx = 2 * (1 - u) * (this.p1.x - this.p0.x) + 2 * u * (this.p2.x - this.p1.x);
    const dy = 2 * (1 - u) * (this.p1.y - this.p0.y) + 2 * u * (this.p2.y - this.p1.y);
    const angle = 180 * Math.atan2(dy, dx) / Math.PI;
    return [x, y, angle];
  },
  stepCount: 1,
};

/* 路径由控制点加密 */
function buildPath(control) {
  const out = [];
  for (let n = 0; n < control.length - 2; ++n) {
    const p0 = n === 0
      ? { x: control[0][0], y: control[0][1] }
      : { x: (control[n][0] + control[n + 1][0]) / 2, y: (control[n][1] + control[n + 1][1]) / 2 };
    const p1 = { x: control[n + 1][0], y: control[n + 1][1] };
    const p2 = n <= control.length - 4
      ? { x: (control[n + 1][0] + control[n + 2][0]) / 2, y: (control[n + 1][1] + control[n + 2][1]) / 2 }
      : { x: control[n + 2][0], y: control[n + 2][1] };
    const step = BezierUtil.init(p0, p1, p2, 4);
    BezierUtil.stepCount = step;
    for (let u = 1; u <= step; ++u) {
      out.push(BezierUtil.getAnchorPoint(u));
    }
  }
  return out;
}

const GameMap = {
  data: null,
  layouts: null,
  frontLayouts: null,

  async load() {
    if (this.data) return;
    const [maps, layouts, front] = await Promise.all([
      fetch('assets/maps.json').then((r) => r.json()),
      fetch('assets/slot-layouts.json').then((r) => r.json()),
      fetch('assets/front-layouts.json').then((r) => r.json()),
    ]);
    this.data = maps;
    this.layouts = layouts;
    this.frontLayouts = front;
    this._pathCache = new Map();
  },

  getPathData(mapIndex) {
    if (this._pathCache.has(mapIndex)) return this._pathCache.get(mapIndex);
    const ctl = (this.data.maps[String(mapIndex)] || []);
    const path = buildPath(ctl);
    this._pathCache.set(mapIndex, path);
    return path;
  },

  getSlotLayout(mapIndex) {
    const l = (this.layouts && this.layouts['map' + mapIndex]) || { merge: [], slots: [] };
    return { merge: l.merge, slots: l.slots };
  },
};

const MapBattle = {
  async load() {
    if (GameMap.data) return;
    await GameMap.load();
  },
  getPathData(stage) {
    const key = 'b' + stage;
    if (GameMap._pathCache.has(key)) return GameMap._pathCache.get(key);
    const lanes = (GameMap.data.battle[String(stage)] || []);
    const built = lanes.map((l) => buildPath(l));
    GameMap._pathCache.set(key, built);
    return built;
  },
  getSlotLayout(stage) {
    const l = (GameMap.layouts && GameMap.layouts['battle' + stage]) || { merge: [], slots: [] };
    return { merge: l.merge, 'slots': l.slots };
  },
};

window.GameMap = GameMap;
window.MapBattle = MapBattle;
window.BezierUtil = BezierUtil;
