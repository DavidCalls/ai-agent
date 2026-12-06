/* 坚守阵地 (cybersh) — Spine 3.8 运行时（精简实现）
 * 支持：skeleton / slot / bone / skin / attachment(region, mesh, boundingbox, point, clipping) /
 *       animation timeline(rotate, translate, scale, shear, color, attachment, deform, drawOrder) /
 *       skeleton draw order / mesh triangle strip 渲染。
 * 目标：还原原版塔与敌人的骨骼动画表现。
 */
'use strict';

/* ---------- 数学 ---------- */
function sp_deform(a) {
  const out = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) out[i] = a[i];
  return out;
}

class SpineVec2 {
  constructor(x = 0, y = 0) { this.x = x; this.y = y; }
  set(x, y) { this.x = x; this.y = y; return this; }
  copy(v) { this.x = v.x; this.y = v.y; return this; }
  clone() { return new SpineVec2(this.x, this.y); }
  length() { return Math.sqrt(this.x * this.x + this.y * this.y); }
  lengthSq() { return this.x * this.x + this.y * this.y; }
  normalize() {
    const len = this.length();
    if (len !== 0) { this.x /= len; this.y /= len; }
    return this;
  }
  static normalize(v) { return new SpineVec2(v.x, v.y).normalize(); }
  static dot(a, b) { return a.x * b.x + a.y * b.y; }
  static cross(a, b) { return a.x * b.y - a.y * b.x; }
  static distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
}

class SpineMatrix {
  constructor() {
    this.a = 1; this.b = 0; this.c = 0; this.d = 1; this.tx = 0; this.ty = 0;
    this.worldX = 0; this.worldY = 0; this.worldAlpha = 1;
    this.cx = 0; this.cy = 0; this.cw = 0; this.cx1 = 0; this.cy1 = 0; this.cx2 = 0; this.cy2 = 0;
  }
  set(a, b, c, d, tx, ty) {
    this.a = a; this.b = b; this.c = c; this.d = d; this.tx = tx; this.ty = ty;
    return this;
  }
  identity() { return this.set(1, 0, 0, 1, 0, 0); }
  translate(x, y) { this.tx += x; this.ty += y; return this; }
  scale(x, y) {
    this.a *= x; this.b *= y; this.c *= x; this.d *= y; this.tx *= x; this.ty *= y;
    return this;
  }
  rotate(rad) {
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const a = this.a, b = this.b, c = this.c, d = this.d, tx = this.tx, ty = this.ty;
    this.a = a * cos - b * sin;
    this.b = a * sin + b * cos;
    this.c = c * cos - d * sin;
    this.d = c * sin + d * cos;
    this.tx = tx * cos - ty * sin;
    this.ty = tx * sin + ty * cos;
    return this;
  }
  concat(other, nx, ny, ox, oy) {
    const a = this.a, b = this.b, c = this.c, d = this.d, tx = this.tx, ty = this.ty;
    const m = nx * ox + ny * oy;
    const p = nx * c + ny * d;
    const q = nx * a + ny * b;
    this.a = a * m + p * ox;
    this.b = b * m + q * ox;
    this.c = c * m + p * oy;
    this.d = d * m + q * oy;
    this.tx = tx * m + p * ox + ox;
    this.ty = ty * m + q * ox + oy;
    return this;
  }
  /** 逆矩阵，用于把顶点变换回骨骼局部空间 */
  invert() {
    const det = this.a * this.d - this.b * this.c;
    if (det === 0) return false;
    const id = 1 / det;
    const a = this.d * id, b = -this.b * id, c = -this.c * id, d = this.a * id;
    const tx = (this.c * this.ty - this.d * this.tx) * id;
    const ty = (this.b * this.tx - this.a * this.ty) * id;
    this.a = a; this.b = b; this.c = c; this.d = d; this.tx = tx; this.ty = ty;
    return true;
  }
  transformPoint(x, y, out) {
    out.x = this.a * x + this.c * y + this.tx;
    out.y = this.b * x + this.d * y + this.ty;
    return out;
  }
}

class SpineColor {
  constructor(r = 1, g = 1, b = 1, a = 1) { this.r = r; this.g = g; this.b = b; this.a = a; }
  set(r, g, b, a) { this.r = r; this.g = g; this.b = b; this.a = a; return this; }
  setFromColor(c) { return this.set(c.r, c.g, c.b, c.a); }
  copy(c) { return this.set(c.r, c.g, c.b, c.a); }
}

/* ---------- 骨骼 / 插槽 ---------- */
class SpineBone {
  constructor(data, parent) {
    this.data = data;
    this.parent = parent || null;
    this.name = data.name;
    this.length = data.length || 0;
    this.x = data.x || 0; this.y = data.y || 0;
    this.rotation = data.rotation || 0;
    this.scaleX = data.scaleX !== undefined ? data.scaleX : 1;
    this.scaleY = data.scaleY !== undefined ? data.scaleY : 1;
    this.shearX = data.shearX || 0;
    this.shearY = data.shearY || 0;
    this.worldX = 0; this.worldY = 0; this.worldRotation = 0;
    this.worldScaleX = 1; this.worldScaleY = 1;
    this.worldShearX = 0; this.worldShearY = 0;
    this.a = 1; this.b = 0; this.c = 0; this.d = 1;
    this.matrix = new SpineMatrix();
    this.worldMatrix = new SpineMatrix();
  }
  updateWorldTransform() {
    if (!this.parent) {
      this.worldX = this.x; this.worldY = this.y;
      this.worldRotation = this.rotation;
      this.worldScaleX = this.scaleX; this.worldScaleY = this.scaleY;
      this.worldShearX = this.shearX; this.worldShearY = this.shearY;
    } else {
      const p = this.parent;
      let rad = p.worldRotation - p.worldShearX * 0;
      rad += this.rotation;
      const sx = p.worldScaleX, sy = p.worldScaleY;
      const wx = p.worldX + p.worldMatrix.a * this.x + p.worldMatrix.c * this.y;
      const wy = p.worldY + p.worldMatrix.b * this.x + p.worldMatrix.d * this.y;
      this.worldX = wx; this.worldY = wy;
      this.worldRotation = rad;
      this.worldScaleX = sx * this.scaleX;
      this.worldScaleY = sy * this.scaleY;
      this.worldShearX = p.worldShearX + this.shearX;
      this.worldShearY = p.worldShearY + this.shearY;
    }
    this.updateMatrix();
  }
  updateMatrix() {
    const sx = this.worldScaleX, sy = this.worldScaleY;
    const rad = this.worldRotation * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const shearX = this.worldShearX * Math.PI / 180;
    const shearY = this.worldShearY * Math.PI / 180;
    this.matrix.set(
      cos * sx, sin * sx,
      -sin * sy, cos * sy,
      this.worldX, this.worldY
    );
    // 应用 shear 到世界矩阵
    if (shearX || shearY) {
      const m = this.matrix;
      const a = m.a, b = m.b, c = m.c, d = m.d;
      m.a = a + c * shearY; m.b = b + d * shearY;
      m.c = c + a * shearX; m.d = d + b * shearX;
    }
    this.worldMatrix.set(this.matrix.a, this.matrix.b, this.matrix.c, this.matrix.d,
      this.matrix.tx, this.matrix.ty);
    this.a = this.matrix.a; this.b = this.matrix.b; this.c = this.matrix.c; this.d = this.matrix.d;
  }
}

class SpineSlot {
  constructor(data, bone) {
    this.data = data;
    this.name = data.name;
    this.bone = bone;
    this.color = new SpineColor();
    this.attachment = null;
    this._color = new SpineColor();
  }
  setColor(r, g, b, a) {
    if (r === undefined) { this._color.setFromColor(r); }
    else this._color.set(r, g, b, a);
  }
  getColor() { return this._color; }
}

/* ---------- 附件 ---------- */
class SpineRegion {
  constructor(data) {
    this.type = 'region';
    this.name = data.name;
    this.path = data.path || data.name;
    this.x = data.x || 0; this.y = data.y || 0;
    this.rotation = data.rotation || 0;
    this.scaleX = data.scaleX !== undefined ? data.scaleX : 1;
    this.scaleY = data.scaleY !== undefined ? data.scaleY : 1;
    this.width = data.width || 0;
    this.height = data.height || 0;
    this.color = new SpineColor();
    this._color = new SpineColor();
  }
  computeWorldUV(px, py, u, v, tmp) {
    u = u !== undefined ? u : 0;
    v = v !== undefined ? v : 0;
    const m = this._matrix;
    const ux = u * this.width;
    const uy = v * this.height;
    tmp.x = this.x + ux * this.scaleX * Math.cos(this.rotation * Math.PI / 180) - uy * this.scaleY * Math.sin(this.rotation * Math.PI / 180);
    tmp.y = this.y + ux * this.scaleX * Math.sin(this.rotation * Math.PI / 180) + uy * this.scaleY * Math.cos(this.rotation * Math.PI / 180);
    return tmp;
  }
  computeWorldVertex(x, y, world) {
    const m = this._matrix;
    const cos = Math.cos(this.rotation * Math.PI / 180);
    const sin = Math.sin(this.rotation * Math.PI / 180);
    const lx = x * this.scaleX * cos - y * this.scaleY * sin + this.x;
    const ly = x * this.scaleX * sin + y * this.scaleY * cos + this.y;
    world.x = m.a * lx + m.c * ly + m.tx;
    world.y = m.b * lx + m.d * ly + m.ty;
    return world;
  }
  setColor(r, g, b, a) {
    if (r === undefined) this._color.setFromColor(r);
    else this._color.set(r, g, b, a);
  }
  getColor() { return this._color; }
}

class SpineMesh extends SpineRegion {
  constructor(data) {
    super(data);
    this.type = 'mesh';
    this.vertices = sp_deform(data.vertices || []);
    this.triangles = data.triangles || [];
    this.uvs = data.uvs || [];
    this.parent = null;
    this._worldVerticesLength = 0;
    this._worldVertices = [];
    this._worldVerticesUint8 = null;
  }
  computeWorldVertices(slot, vertices) {
    const bone = slot.bone;
    const matrix = bone.worldMatrix;
    const wv = this._worldVertices;
    const uvs = this.uvs;
    const verticesLength = uvs.length / 2;
    if (wv.length !== verticesLength) {
      this._worldVertices = wv = new Array(verticesLength);
      for (let i = 0; i < verticesLength; i++) wv[i] = new SpineVec2();
    }
    for (let i = 0; i < verticesLength; i++) {
      const x = vertices[i * 2];
      const y = vertices[i * 2 + 1];
      wv[i].x = matrix.a * x + matrix.c * y + matrix.tx;
      wv[i].y = matrix.b * x + matrix.d * y + matrix.ty;
    }
    return wv;
  }
}

class SpinePoint extends SpineRegion {
  constructor(data) { super(data); this.type = 'point'; }
}
class SpineBoundingBox extends SpineRegion {
  constructor(data) { super(data); this.type = 'boundingbox'; }
}
class SpinePath {
  constructor(data) {
    this.type = 'clipping';
    this.name = data.name;
    this.x = data.x || 0; this.y = data.y || 0;
    this.rotation = data.rotation || 0;
    this.scaleX = data.scaleX !== undefined ? data.scaleX : 1;
    this.scaleY = data.scaleY !== undefined ? data.scaleY : 1;
    this.width = data.width || 0;
    this.height = data.height || 0;
    this.vertices = sp_deform(data.vertices || []);
  }
  computeWorldVertices(slot, vertices) {
    const bone = slot.bone;
    const matrix = bone.worldMatrix;
    const wv = this._worldVertices = [];
    for (let i = 0; i < this.vertices.length; i += 2) {
      const x = this.vertices[i], y = this.vertices[i + 1];
      wv.push(new SpineVec2(
        matrix.a * x + matrix.c * y + matrix.tx,
        matrix.b * x + matrix.d * y + matrix.ty
      ));
    }
    return wv;
  }
}

/* ---------- 动画 ---------- */
class SpineAnimation {
  constructor(data) {
    this.name = data.name;
    this.duration = data.duration || 0;
    this.timelines = [];
    this.bones = {};
    this.slots = {};
    this.deform = {};
    this.drawOrder = [];
    this.events = [];
    this._lastFrame = -1;
    // 建立索引
    for (const t of data.timelines || []) {
      this.timelines.push(t);
      const type = t.type;
      if (type === 'bone') {
        (this.bones[t.bone] = this.bones[t.bone] || []).push(t);
      } else if (type === 'slot') {
        (this.slots[t.slot] = this.slots[t.slot] || []).push(t);
      } else if (type === 'deform') {
        (this.deform[t.slot] = this.deform[t.slot] || []).push(t);
      } else if (type === 'drawOrder') {
        this.drawOrder.push(t);
      } else if (type === 'event') {
        this.events.push(t);
      }
    }
  }
  apply(skeleton, time, loop) {
    let t = time;
    if (loop) t = t % this.duration;
    else t = Math.min(t, this.duration);
    for (const boneName in this.bones) {
      const bone = skeleton.bones[boneName];
      if (!bone) continue;
      for (const tl of this.bones[boneName]) {
        if (tl.rotate) tl.rotate.apply(bone, t);
        if (tl.translate) tl.translate.apply(bone, t);
        if (tl.scale) tl.scale.apply(bone, t);
        if (tl.shear) tl.shear.apply(bone, t);
      }
    }
    for (const slotName in this.slots) {
      const slot = skeleton.slots[slotName];
      if (!slot) continue;
      for (const tl of this.slots[slotName]) {
        if (tl.attachment) tl.attachment.apply(slot, t);
        if (tl.color) tl.color.apply(slot, t);
      }
    }
    for (const slotName in this.deform) {
      const slot = skeleton.slots[slotName];
      if (!slot) continue;
      for (const tl of this.deform[slotName]) {
        tl.apply(slot, t);
      }
    }
  }
  applyDrawOrder(skeleton, time, loop) {
    let t = time;
    if (loop) t = t % this.duration; else t = Math.min(t, this.duration);
    for (const tl of this.drawOrder) {
      if (tl && typeof tl.apply === 'function') tl.apply(skeleton, t);
    }
  }
}

class SpineTimeline {
  constructor(data) {
    this.type = data.type;
    this.frames = data.frames || [];
  }
}
class BoneTimeline extends SpineTimeline {
  apply(bone, time) {
    const frames = this.frames;
    if (!frames.length) return;
    let i = 0;
    while (i < frames.length - 1 && frames[i + 1].time <= time) i++;
    const f = frames[i];
    const prev = i > 0 ? frames[i - 1] : null;
    const next = i < frames.length - 1 ? frames[i + 1] : null;
    let alpha = 0, mix = 0;
    if (next) {
      const total = next.time - f.time;
      alpha = total === 0 ? 0 : (time - f.time) / total;
      mix = alpha;
    }
    this._apply(bone, f, prev, next, alpha, mix);
  }
  _apply() {}
}
class RotateTimeline extends BoneTimeline {
  constructor(d) { super(d); this.bone = d.bone; }
  _apply(bone, f, prev, next, alpha, mix) {
    let v = f.angle !== undefined ? f.angle : (prev ? prev.angle : 0);
    if (next) {
      const pv = f.angle !== undefined ? f.angle : (prev ? prev.angle : 0);
      const nv = next.angle !== undefined ? next.angle : pv;
      v = pv + (nv - pv) * mix;
    }
    bone.rotation = v;
  }
}
class TranslateTimeline extends BoneTimeline {
  constructor(d) { super(d); this.bone = d.bone; }
  _apply(bone, f, prev, next, alpha, mix) {
    const px = prev && prev.x !== undefined ? prev.x : (f.x || 0);
    const py = prev && prev.y !== undefined ? prev.y : (f.y || 0);
    const nx = next ? (next.x !== undefined ? next.x : px) : px;
    const ny = next ? (next.y !== undefined ? next.y : py) : py;
    bone.x = px + (nx - px) * mix;
    bone.y = py + (ny - py) * mix;
  }
}
class ScaleTimeline extends BoneTimeline {
  constructor(d) { super(d); this.bone = d.bone; }
  _apply(bone, f, prev, next, alpha, mix) {
    const px = prev && prev.x !== undefined ? prev.x : (f.x !== undefined ? f.x : 1);
    const py = prev && prev.y !== undefined ? prev.y : (f.y !== undefined ? f.y : 1);
    const nx = next ? (next.x !== undefined ? next.x : px) : px;
    const ny = next ? (next.y !== undefined ? next.y : py) : py;
    bone.scaleX = px + (nx - px) * mix;
    bone.scaleY = py + (ny - py) * mix;
  }
}
class ShearTimeline extends BoneTimeline {
  constructor(d) { super(d); this.bone = d.bone; }
  _apply(bone, f, prev, next, alpha, mix) {
    const px = prev && prev.x !== undefined ? prev.x : (f.x || 0);
    const py = prev && prev.y !== undefined ? prev.y : (f.y || 0);
    const nx = next ? (next.x !== undefined ? next.x : px) : px;
    const ny = next ? (next.y !== undefined ? next.y : py) : py;
    bone.shearX = px + (nx - px) * mix;
    bone.shearY = py + (ny - py) * mix;
  }
}
class SlotAttachmentTimeline extends SpineTimeline {
  constructor(d) { super(d); this.slot = d.slot; this.attachment = d.attachment; }
  apply(slot, time) {
    const frames = this.frames;
    if (!frames.length) return;
    let i = 0;
    while (i < frames.length - 1 && frames[i + 1].time <= time) i++;
    const name = frames[i].attachment;
    slot.attachment = name === null ? null : (slot.data.attachments[name] || null);
  }
}
class SlotColorTimeline extends SpineTimeline {
  constructor(d) { super(d); this.slot = d.slot; }
  apply(slot, time) {
    const frames = this.frames;
    if (!frames.length) return;
    let i = 0;
    while (i < frames.length - 1 && frames[i + 1].time <= time) i++;
    const f = frames[i];
    let r = f.r !== undefined ? f.r : 1, g = f.g !== undefined ? f.g : 1;
    let b = f.b !== undefined ? f.b : 1, a = f.a !== undefined ? f.a : 1;
    const next = i < frames.length - 1 ? frames[i + 1] : null;
    if (next) {
      const pr = f.r !== undefined ? f.r : 1, pg = f.g !== undefined ? f.g : 1;
      const pb = f.b !== undefined ? f.b : 1, pa = f.a !== undefined ? f.a : 1;
      const nr = next.r !== undefined ? next.r : pr, ng = next.g !== undefined ? next.g : pg;
      const nb = next.b !== undefined ? next.b : pb, na = next.a !== undefined ? next.a : pa;
      const mix = next.time === f.time ? 0 : (time - f.time) / (next.time - f.time);
      r = pr + (nr - pr) * mix; g = pg + (ng - pg) * mix;
      b = pb + (nb - pb) * mix; a = pa + (na - pa) * mix;
    }
    slot.setColor(r, g, b, a);
  }
}
class DeformTimeline extends SpineTimeline {
  constructor(d) { super(d); this.slot = d.slot; this.skin = d.skin; this.curve = d.curve; }
  apply(slot, time) {
    const frames = this.frames;
    if (!frames.length) return;
    let i = 0;
    while (i < frames.length - 1 && frames[i + 1].time <= time) i++;
    const att = slot.attachment;
    if (!att || !att.vertices) return;
    const frame = frames[i];
    if (!frame.curve || !frame.curve.length) return;
    const deform = frame.curve;
    if (deform.length === 0) {
      const original = att._originalVertices || (att._originalVertices = sp_deform(att.vertices));
      att.vertices.set(original);
      return;
    }
    const original = att._originalVertices || (att._originalVertices = sp_deform(att.vertices));
    const start = i > 0 && frames[i - 1].curve ? frames[i - 1].curve : null;
    const next = i < frames.length - 1 ? frames[i + 1] : null;
    let mix = 0;
    const f = frames[i];
    const total = next ? next.time - f.time : 0;
    mix = next ? (time - f.time) / (total || 1) : 0;
    for (let v = 0; v < original.length; v++) {
      let a = 0, b = 0;
      if (start && start.length === deform.length) { a = start[v]; b = deform[v]; }
      else if (deform.length === original.length) { a = deform[v]; b = deform[v]; }
      att.vertices[v] = original[v] + (b - a) * mix + (a - original[v]);
    }
  }
}
class DrawOrderTimeline extends SpineTimeline {
  constructor(d) { super(d); this.offsetArray = d.offsets; }
  apply(skeleton, time) {
    const frames = this.frames;
    if (!frames.length) return;
    let i = 0;
    while (i < frames.length - 1 && frames[i + 1].time <= time) i++;
    const offsets = this.offsetArray && this.offsetArray[i];
    if (!offsets) return;
    const drawOrder = skeleton.drawOrder;
    let slotIndex = 0;
    for (let n = drawOrder.length - 1; n >= 0; n--) {
      const slot = drawOrder[n];
      if (!offsets[slotIndex]) continue;
      const copy = slot;
      drawOrder[n] = drawOrder[n - offsets[slotIndex]];
      drawOrder[n - offsets[slotIndex]] = copy;
    }
  }
}

/* ---------- 骨架 ---------- */
class SpineSkeleton {
  constructor(data, atlas) {
    this.data = data;
    this.atlas = atlas;
    this.bones = {};
    this.slots = {};
    this.drawOrder = [];
    this.skins = {};
    this.animations = {};
    this.events = {};
    this.timeScale = 1;
    this._animationState = null;

    for (const b of data.bones || []) {
      const bone = new SpineBone(b, b.parent ? this.bones[b.parent] : null);
      this.bones[b.name] = bone;
    }
    for (const s of data.slots || []) {
      const slot = new SpineSlot(s, this.bones[s.bone]);
      slot.data.attachments = {};
      this.slots[s.name] = slot;
    }
    // 附件
    for (const skin of data.skins || []) {
      // skinObj: { slotName: [attachmentObj, ...] }
      const skinObj = {};
      for (const att of skin.attachments || []) {
        let obj;
        switch (att.type) {
          case 'region': case 'mesh': {
            const isMesh = att.type === 'mesh';
            obj = isMesh ? new SpineMesh(att) : new SpineRegion(att);
            obj._matrix = new SpineMatrix();
            break;
          }
          case 'boundingbox': obj = new SpineBoundingBox(att); obj._matrix = new SpineMatrix(); break;
          case 'point': obj = new SpinePoint(att); obj._matrix = new SpineMatrix(); break;
          case 'clipping': obj = new SpinePath(att); break;
          default: obj = null;
        }
        if (!obj) continue;
        obj.path = att.path || att.name;
        obj.name = att.name;
        obj.slot = att.slot;
        obj._slot = this.slots[att.slot];
        (skinObj[att.slot] = skinObj[att.slot] || []).push(obj);
        // 附件也挂到 slot 上（默认皮肤）
        const slot = this.slots[att.slot];
        if (slot && !slot.data.attachments[att.name]) slot.data.attachments[att.name] = obj;
        if (att.type === 'mesh' && att.parent) {
          const parentList = skinObj[att.parent];
          if (parentList && parentList.length) obj.parent = parentList[0];
        }
      }
      this.skins[skin.name] = skinObj;
    }
    // 骨骼顺序
    this.bonesList = Object.values(this.bones);
    for (const slot of Object.values(this.slots)) this.drawOrder.push(slot);
    // 动画
    for (const anim of data.animations || []) {
      this.animations[anim.name] = new SpineAnimation(anim);
    }
    this.setToSetupPose();
  }

  setToSetupPose() {
    for (const b of this.bonesList) {
      const d = b.data;
      b.x = d.x || 0; b.y = d.y || 0; b.rotation = d.rotation || 0;
      b.scaleX = d.scaleX !== undefined ? d.scaleX : 1;
      b.scaleY = d.scaleY !== undefined ? d.scaleY : 1;
      b.shearX = d.shearX || 0; b.shearY = d.shearY || 0;
    }
    for (const s of Object.values(this.slots)) {
      s.color.set(1, 1, 1, 1);
      s.attachment = null;
    }
    this.updateWorldTransform();
  }

  setSkin(skinName) {
    const skin = this.skins[skinName] || this.skins['default'];
    if (!skin) return;
    this._skin = skin;
    this.applySkin(skin);
  }

  /** 把一个 skin 的附件绑定到对应插槽上 */
  applySkin(skin) {
    for (const slot of Object.values(this.slots)) {
      const list = skin[slot.data.name];
      if (!list || !list.length) {
        slot.attachment = null;
        continue;
      }
      slot.attachment = list[0];
    }
  }

  setAnimation(name, loop = true, hold = -1) {
    const anim = this.animations[name];
    if (!anim) return null;
    this._animationState = { anim, time: 0, loop, hold, mix: 1 };
    this.setToSetupPose();
    if (this._skin) this.applySkin(this._skin);
    return anim;
  }

  update(dt) {
    const st = this._animationState;
    if (!st) { this.updateWorldTransform(); return; }
    st.time += dt * this.timeScale * 1000 / 1000;
    st.anim.apply(this, st.time, st.loop);
    st.anim.applyDrawOrder(this, st.time, st.loop);
    this.updateWorldTransform();
  }

  updateWorldTransform() {
    for (const b of this.bonesList) b.updateWorldTransform();
    // 计算插槽的世界矩阵
    for (const slot of Object.values(this.slots)) {
      const bm = slot.bone.worldMatrix;
      if (slot.attachment && slot.attachment._matrix) {
        const m = slot.attachment._matrix;
        m.set(bm.a, bm.b, bm.c, bm.d, bm.tx, bm.ty);
        // 附加自身偏移
        if (slot.attachment.x || slot.attachment.y || slot.attachment.rotation) {
          m.translate(slot.attachment.x, slot.attachment.y);
          m.rotate((slot.attachment.rotation || 0) * Math.PI / 180);
          m.scale(slot.attachment.scaleX || 1, slot.attachment.scaleY || 1);
        }
      }
    }
  }
}

/* ---------- 渲染器（Canvas 2D） ---------- */
class SpineRenderer {
  /**
   * @param {CanvasRenderingContext2D} ctx  目标 2D 上下文
   * @param {SpineSkeleton} skeleton
   * @param {object} atlasImages  region 名 -> {img,x,y,w,h,...}
   */
  constructor(ctx, skeleton, atlasImages) {
    this.ctx = ctx;
    this.skeleton = skeleton;
    this.images = atlasImages || {};
  }
  draw() {
    const ctx = this.ctx;
    const sk = this.skeleton;
    if (!ctx) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 4096, 4096);
    ctx.clip();
    for (const slot of sk.drawOrder) {
      const att = slot.attachment;
      if (!att) continue;
      if (att.type === 'region' || att.type === 'mesh') {
        this.drawAttachment(att, slot);
      }
    }
    ctx.restore();
  }
  drawAttachment(att, slot) {
    const ctx = this.ctx;
    const color = slot.getColor();
    const attColor = att.getColor();
    const r = color.r * attColor.r, g = color.g * attColor.g, b = color.b * attColor.b;
    const a = color.a * attColor.a;
    if (a <= 0) return;
    const region = this.images[att.path] || this.images[att.name];
    if (!region) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = `rgb(${Math.round(r * 255)},${Math.round(g * 255)},${Math.round(b * 255)})`;
    const m = att._matrix;
    if (att.type === 'region') {
      const img = region.img;
      ctx.save();
      ctx.transform(m.a, m.b, m.c, m.d, m.tx, m.ty);
      ctx.rotate((att.rotation || 0) * Math.PI / 180);
      ctx.scale(att.scaleX || 1, att.scaleY || 1);
      // region 在图集中的位置 + attachment 的 pivot 偏移
      ctx.drawImage(img, region.x, region.y, region.w, region.h,
        att.x - att.width / 2, att.y - att.height, att.width, att.height);
      ctx.restore();
    } else {
      // mesh: 三角带
      const wv = att.computeWorldVertices(slot, att.vertices);
      const uvs = att.uvs;
      const tris = att.triangles;
      ctx.save();
      for (let i = 0; i < tris.length; i += 3) {
        const i0 = tris[i] * 2, i1 = tris[i + 1] * 2, i2 = tris[i + 2] * 2;
        const p0 = wv[tris[i]], p1 = wv[tris[i + 1]], p2 = wv[tris[i + 2]];
        if (!p0 || !p1 || !p2) continue;
        ctx.beginPath();
        ctx.moveTo(p0.x, -p0.y);
        ctx.lineTo(p1.x, -p1.y);
        ctx.lineTo(p2.x, -p2.y);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
}

window.Spine = {
  SpineVec2, SpineMatrix, SpineColor, SpineBone, SpineSlot,
  SpineRegion, SpineMesh, SpinePoint, SpineBoundingBox, SpinePath,
  SpineSkeleton, SpineRenderer, SpineAnimation,
  RotateTimeline, TranslateTimeline, ScaleTimeline, ShearTimeline,
  SlotAttachmentTimeline, SlotColorTimeline, DeformTimeline, DrawOrderTimeline,
};
