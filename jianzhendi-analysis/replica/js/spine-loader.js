/* 坚守阵地 (cybersh) — Spine 资源加载
 *
 * Cocos Creator 3.x 的 sp.SkeletonData 使用一个精简过的 Spine JSON 变体：
 *   顶层： {skeleton:{...}, bones:[], slots:[], skins:[{name,attachments:{slot:{att:{...}}}}],
 *           events:[], animations:{name:{slots:{slot:{color:[],attachment:[]}},
 *                                   bones:{bone:{rotate:[],translate:[],scale:[],shear:[]}}}}}
 *   - 颜色用 "rrggbbaa" 十六进制字符串
 *   - 动画帧用 {time, ...} 对象表示，帧数组的第一项是初始帧
 *
 * 本模块把它转成精简运行时的数据结构。
 */
'use strict';

const SpineAssets = {
  cache: new Map(),   // path -> {skeleton, regions, images}

  async load(baseUrl, name) {
    const key = baseUrl + '/' + name;
    if (this.cache.has(key)) return this.cache.get(key);

    const atlasText = await (await fetch(`${key}.atlas`)).text();
    const skelRaw = await (await fetch(`${key}.json`)).json();

    const { regions, pages } = parseAtlas(atlasText);
    const images = {};
    for (const pageName in pages) {
      const img = new Image();
      img.src = `${key}.png`;
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; });
      images[pageName] = img;
    }

    const regionTable = {};
    for (const r of regions) {
      regionTable[r.name] = {
        name: r.name,
        page: r.page,
        x: r.x, y: r.y, w: r.width, h: r.height,
        origX: r.origX, origY: r.origY, origW: r.origW, origH: r.origH,
        offsetX: r.offsetX, offsetY: r.offsetY,
        rotate: r.rotate,
        img: images[r.page],
      };
    }
    // Cocos 的 attachment.path 与 atlas region 名字并不一致（path 指向图集内的另一套命名），
    // 因此按「原始尺寸」建立索引，用于把附件解析到正确的 atlas region。
    const bySize = new Map();
    for (const r of regions) {
      const key = (r.origW || r.width) + 'x' + (r.origH || r.height);
      if (!bySize.has(key)) bySize.set(key, []);
      bySize.get(key).push(regionTable[r.name]);
    }

    const skeleton = buildSkeleton(skelRaw, regionTable, bySize);
    const entry = { skeleton, regions: regionTable, images };
    this.cache.set(key, entry);
    return entry;
  },
};

function parseAtlas(text) {
  const lines = text.split(/\r\n|\n|\r/);
  const regions = [];
  const pages = {};
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (!line.includes(':')) {
      const pageName = line;
      pages[pageName] = true;
      i++;
      while (i < lines.length && lines[i].trim()) {
        const h = lines[i].trim();
        if (h.startsWith('size:')) {
          const [w, hh] = h.slice(5).split(',').map(Number);
          pages[pageName] = { width: w, height: hh };
        }
        i++;
      }
      continue;
    }
    const regionName = line;
    i++;
    const r = {
      name: regionName, page: Object.keys(pages)[0],
      x: 0, y: 0, width: 0, height: 0,
      origX: 0, origY: 0, origW: 0, origH: 0,
      offsetX: 0, offsetY: 0, rotate: false, index: -1,
    };
    while (i < lines.length && lines[i].trim()) {
      const h = lines[i].trim();
      const parts = h.split(':');
      const key = parts[0];
      const val = parts.slice(1).join(':');
      switch (key) {
        case 'rotate': r.rotate = val === 'true'; break;
        case 'xy': { const [x, y] = val.split(',').map(Number); r.x = x; r.y = y; break; }
        case 'size': { const [w, hh] = val.split(',').map(Number); r.width = w; r.height = hh; break; }
        case 'orig': { const [w, hh] = val.split(',').map(Number); r.origW = w; r.origH = hh; break; }
        case 'offset': { const [x, y] = val.split(',').map(Number); r.offsetX = x; r.offsetY = y; break; }
        case 'index': r.index = Number(val); break;
        default: break;
      }
      i++;
    }
    regions.push(r);
  }
  return { regions, pages };
}

/* 颜色字符串 "rrggbbaa" -> {r,g,b,a} 0..1 */
function parseColor(c) {
  if (typeof c !== 'string') return null;
  const hex = c.length === 6 ? c + 'ff' : c;
  return {
    r: parseInt(hex.slice(0, 2), 16) / 255,
    g: parseInt(hex.slice(2, 4), 16) / 255,
    b: parseInt(hex.slice(4, 6), 16) / 255,
    a: parseInt(hex.slice(6, 8), 16) / 255,
  };
}

/** Cocos 动画帧数组 -> 统一帧对象 */
function frames(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map((f, idx) => {
    const o = { time: idx === 0 ? 0 : (f.time !== undefined ? f.time : 0) };
    if (f && typeof f === 'object') {
      for (const k in f) if (k !== 'time') o[k] = f[k];
    }
    return o;
  });
}

function buildSkeleton(skelRaw, regionTable, bySize) {
  const skel = skelRaw && typeof skelRaw === 'object' ? skelRaw : {};

  const data = {
    bones: (skel.bones || []).map((b) => ({
      name: b.name, parent: b.parent, length: b.length,
      x: b.x || 0, y: b.y || 0, rotation: b.rotation || 0,
      scaleX: b.scaleX !== undefined ? b.scaleX : 1,
      scaleY: b.scaleY !== undefined ? b.scaleY : 1,
      shearX: b.shearX || 0, shearY: b.shearY || 0,
    })),
    slots: (skel.slots || []).map((s) => ({
      name: s.name, bone: s.bone, color: s.color, attachment: s.attachment,
    })),
    skins: [],
    animations: [],
  };

  // ---- skins: [{name, attachments:{slotName:{attName:{...}}}}] ----
  const skinList = skel.skins;
  if (Array.isArray(skinList)) {
    for (const s of skinList) {
      const atts = [];
      const bySlot = s.attachments || {};
      for (const slotName in bySlot) {
        const slotAtts = bySlot[slotName] || {};
        for (const attName in slotAtts) {
          atts.push(Object.assign({}, slotAtts[attName], {
            name: attName,
            slot: slotName,
            type: slotAtts[attName].type || (slotAtts[attName].vertices ? 'mesh' : 'region'),
          }));
        }
      }
      data.skins.push({ name: s.name, attachments: atts });
    }
  } else if (skinList && typeof skinList === 'object') {
    for (const name in skinList) {
      const atts = [];
      const s = skinList[name];
      if (Array.isArray(s)) {
        for (const a of s) atts.push(Object.assign({}, a, { name: a.name, slot: a.slot }));
      } else if (s && typeof s === 'object') {
        for (const slotName in s) {
          const slotAtts = s[slotName] || {};
          for (const attName in slotAtts) {
            atts.push(Object.assign({}, slotAtts[attName], {
              name: attName, slot: slotName,
              type: slotAtts[attName].type || (slotAtts[attName].vertices ? 'mesh' : 'region'),
            }));
          }
        }
      }
      data.skins.push({ name, attachments: atts });
    }
  }

  // ---- 收集所有附件，按 name 建立索引 ----
  const allAttachments = [];
  for (const skin of data.skins) {
    // 注意：不能边遍历边 push（会导致无限增长），先复制再写回
    const atts = skin.attachments.slice();
    for (const att of atts) {
      const a = Object.assign({}, att);
      // 解析 atlas region：先按名字，再按原始尺寸
      let region = regionTable[att.path] || regionTable[att.name];
      if (!region && bySize) {
        const key = (att.width || 0) + 'x' + (att.height || 0);
        const list = bySize.get(key);
        if (list && list.length) region = list[0];
      }
      if (region) {
        a.width = att.width !== undefined ? att.width : (region.origW || region.w);
        a.height = att.height !== undefined ? att.height : (region.origH || region.h);
        a.path = region.name;
        // Cocos 把 region 的 pivot 偏移编码在 attachment 的 x/y 上
        a.x = (a.x || 0) + (region.offsetX || 0) - (region.origW || region.w) / 2;
        a.y = (a.y || 0) + (region.offsetY || 0) - (region.origH || region.h) / 2;
      } else {
        a.path = att.path || att.name;
      }
      a.type = a.type || 'region';
      allAttachments.push(a);
    }
    skin.attachments = atts;
  }

  // ---- animations ----
  const anims = skel.animations || {};
  for (const name in anims) {
    const src = anims[name];
    const a = { name, duration: 0, timelines: [] };
    const bones = src.bones || {};
    for (const boneName in bones) {
      const tl = bones[boneName];
      const entry = { type: 'bone', bone: boneName };
      if (tl.rotate) entry.rotate = new Spine.RotateTimeline({ type: 'rotate', bone: boneName, frames: frames(tl.rotate).map((f) => ({ time: f.time, angle: f.angle !== undefined ? f.angle : (f.value !== undefined ? f.value : 0) })) });
      if (tl.translate) entry.translate = new Spine.TranslateTimeline({ type: 'translate', bone: boneName, frames: frames(tl.translate) });
      if (tl.scale) entry.scale = new Spine.ScaleTimeline({ type: 'scale', bone: boneName, frames: frames(tl.scale) });
      if (tl.shear) entry.shear = new Spine.ShearTimeline({ type: 'shear', bone: boneName, frames: frames(tl.shear) });
      a.timelines.push(entry);
    }
    const slots = src.slots || {};
    for (const slotName in slots) {
      const tl = slots[slotName];
      if (tl.attachment) {
        a.timelines.push({
          type: 'slot', slot: slotName,
          attachment: new Spine.SlotAttachmentTimeline({
            type: 'attachment', slot: slotName,
            frames: frames(tl.attachment).map((f) => ({ time: f.time, attachment: f.name !== undefined ? f.name : null })),
          }),
        });
      }
      if (tl.color) {
        a.timelines.push({
          type: 'slot', slot: slotName,
          color: new Spine.SlotColorTimeline({
            type: 'color', slot: slotName,
            frames: frames(tl.color).map((f) => {
              const c = parseColor(f.color) || { r: 1, g: 1, b: 1, a: 1 };
              return { time: f.time, r: c.r, g: c.g, b: c.b, a: c.a };
            }),
          }),
        });
      }
    }
    // 原版 Cocos 构建没有 drawOrder 动画数据
    data.animations.push(a);
  }

  // 动画时长：取所有帧的最大 time
  for (const anim of data.animations) {
    let max = 0;
    for (const tl of anim.timelines) {
      const list = tl.rotate && tl.rotate.frames ? tl.rotate.frames
        : tl.translate && tl.translate.frames ? tl.translate.frames
          : tl.scale && tl.scale.frames ? tl.scale.frames
            : tl.shear && tl.shear.frames ? tl.shear.frames
              : tl.color && tl.color.frames ? tl.color.frames
                : tl.attachment && tl.attachment.frames ? tl.attachment.frames : null;
      if (!list) continue;
      for (const f of list) if (f.time > max) max = f.time;
    }
    anim.duration = max || 1;
  }

  return data;
}

window.SpineAssets = SpineAssets;
window.SpineBuildSkeleton = buildSkeleton;
