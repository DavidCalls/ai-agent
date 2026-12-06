// A humpback calf learns bubble-net feeding, one panel at a time.
const ABOUT = '一格一个画面，配语音讲解';
const COLS = [[72, 486], [506, 902], [922, 1328]], ROWS = [[262, 566], [588, 892], [914, 1218]];
const IDS = ['surface', 'dark', 'school', 'circle', 'call', 'early', 'net', 'lunge', 'blow'];
const CAPS = {
  surface: '海面换气', dark: '跟着下潜', school: '发现鲱鱼',
  circle: '开始吐气泡', call: '母亲发信号', early: '冲得太早',
  net: '气泡网合拢', lunge: '向上吞鱼', blow: '吃饱再换气',
};
const NAMES = {
  surface: '海面换气', dark: '下潜', school: '鱼群', circle: '气泡圈还开着', call: '母亲的信号',
  early: '冲早了', net: '网合上了', lunge: '向上冲', blow: '吃饱了',
};
const LINES = {
  surface: '那是气，不是水。', dark: '跟着母亲潜。', school: '一群鲱鱼。',
  circle: '先别冲。', call: '等圈合上。', early: '太早了。',
  net: '就是现在。', lunge: '张大嘴。', blow: '吃饱了。',
};
function cw(str, size) {
  let w = 0;
  for (const ch of str) w += size * (ch.codePointAt(0) > 255 ? 1.05 : 0.56);
  return w;
}
let AT = 'surface';
let V = { closed: false, marked: false };

function frame(id) {
  const i = IDS.indexOf(id), [x0, x1] = COLS[i % 3], [y0, y1] = ROWS[Math.floor(i / 3)], k = (i * 7) % 5 - 2;
  return [[x0, y0 + k], [x1, y0 - k], [x1 - k, y1], [x0 + k, y1]];
}
const mid = id => { const f = frame(id); return [(f[0][0] + f[1][0]) / 2, (f[0][1] + f[3][1]) / 2]; };

function whale(sx, sy, { s = 1, flip = 1, tilt = 0, mouth = false, calf = false } = {}) {
  const sc = (calf ? 0.58 : 1) * s, col = calf ? '#6f97ab' : '#3d647c', belly = '#d5e3ea';
  out.push(`<g class="whale" transform="translate(${n1(sx)} ${n1(sy)}) rotate(${tilt}) scale(${n1(flip * sc)} ${n1(sc)})">`);
  shape(spline([[-70, 2], [-40, -16], [10, -18], [52, -6], [62, 4], [40, 14], [-8, 16], [-62, 10]], true, 2), col, { w: 1.1 });
  shape(spline([[-20, 6], [24, 4], [36, 10], [8, 13], [-24, 11]], true, 2), belly, { w: 0.7 });
  out.push('<g class="fluke">');
  shape([[-68, 0], [-108, -16], [-82, -1], [-108, 15], [-66, 3]], col, { w: 1 });
  out.push('</g>');
  shape([[-6, 8], [28, 34], [8, 38], [-24, 12]], '#2c4e62', { w: 0.8 });
  out.push(`<circle cx="30" cy="-4" r="1.7" fill="${INK}"/>`);
  if (mouth) {
    line([[46, 2], [16, 12]], { w: 1.3, over: 0 });
    for (let k = 0; k < 5; k++) line([[40 - k * 5, 4], [26 - k * 4, 11]], { w: 0.7, col: '#e6d3a4', over: 0 });
  }
  out.push('</g>');
}

function spout(sx, sy) {
  out.push('<g class="spout">');
  line([[sx, sy], [sx - 8, sy - 26]], { w: 1.3, col: '#7fa8be', over: 0 });
  line([[sx, sy], [sx + 1, sy - 34]], { w: 1.2, col: '#9fc0d0', over: 0 });
  line([[sx, sy], [sx + 10, sy - 24]], { w: 1.3, col: '#7fa8be', over: 0 });
  out.push('</g>');
}

function herring(sx, sy, flip = 1) {
  out.push(`<g transform="translate(${n1(sx)} ${n1(sy)}) scale(${flip} 1)">`);
  shape([[-9, 0], [4, -3], [10, 0], [4, 3]], '#d5e0c8', { w: 0.55 });
  out.push('</g>');
}

function fishSchool(sx, sy, n = 14, spread = 54) {
  out.push('<g class="school">');
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, r = 8 + rnd() * spread;
    herring(sx + Math.cos(a) * r, sy + Math.sin(a) * r * 0.55, rnd() > 0.5 ? 1 : -1);
  }
  out.push('</g>');
}

function bubbleRing(sx, sy, r, n, open = false) {
  out.push('<g class="rise">');
  const last = open ? Math.floor(n * 0.62) : n;
  for (let i = 0; i < last; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    out.push(`<circle cx="${n1(sx + Math.cos(a) * r)}" cy="${n1(sy + Math.sin(a) * r * 0.5)}" r="${2.4 + (i % 3)}" fill="none" stroke="#e7f6fb" stroke-width="1.35"/>`);
  }
  out.push('</g>');
}

function bubble(x, y, text, tx, ty) {
  const w = cw(text, 16) + 26, h = 34;
  out.push(`<path d="${pathOf([[x - 8, y + h / 2 - 2], [tx, ty], [x + 8, y + h / 2 - 2]], true)}" fill="#fffdf6" stroke="${INK}" stroke-width="1"/>`);
  out.push(`<rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${h}" rx="16" fill="#fffdf6" stroke="${INK}" stroke-width="1.1"/>`);
  out.push(`<rect x="${n1(x - 9)}" y="${n1(y + h / 2 - 3)}" width="18" height="4" fill="#fffdf6"/>`);
  _text(x, y + 6, text, { size: 16, anchor: 'middle' });
}

function sea(dark) {
  flat([P(-36, -16), P(260, -16), P(260, 236), P(-36, 236)], dark ? '#1a3048' : '#8fb8cc');
  flat([P(-36, -16, 6), P(260, -16, 6), P(260, 42, 6), P(-36, 42, 6)], dark ? '#274862' : '#d7f1f4');
  out.push('<g class="rise">');
  rule([0, 1, 2].map(k => [P(-20, 18 + k * 10, 8), P(246, 18 + k * 10, 8)]), dark ? '#3d627c' : '#f4fbfd', 1.15);
  out.push('</g>');
}

function skiff(x, y) {
  put(160, 0, () => {
    box(x, y, 4, 76, 26, 12, { left: '#d7c4a3', top: '#f3ead8', marks: false });
    who(x + 46, y + 6, { shirt: PAL.mustard, pants: PAL.navy, hair: 'cap', arm: 'wave', look: 1, size: 0.7 });
  });
}

function pair(x, y, o = {}) {
  put(420, 0, () => {
    const [mx, my] = P(x, y, 0);
    whale(mx, my, { s: 0.7, ...o });
    const [cx, cy] = P(x + 36, y + 34, 0);
    whale(cx, cy, { s: 0.7, calf: true, flip: -1, tilt: o.calfTilt || 0, mouth: !!o.calfMouth });
  });
}

const say = (wx, wy, text) => bubble(...P(wx, wy, 78), text, ...P(wx, wy, 36));

const SCENES = {
  surface() {
    sea(false);
    skiff(18, 16);
    pair(96, 108);
    put(80, 0, () => bird(188, 28, 46, PAL.sky));
    flush();
    const [sx, sy] = P(118, 100, 18);
    spout(sx, sy - 8);
    say(64, 22, LINES.surface);
  },
  dark() {
    sea(true);
    skiff(16, 12);
    put(430, 0, () => {
      const [mx, my] = P(120, 130, -10);
      whale(mx, my, { s: 0.68, tilt: -28 });
      const [cx, cy] = P(150, 168, -6);
      whale(cx, cy, { s: 0.66, calf: true, tilt: -24 });
    });
    flush();
    bubbleRing(...P(140, 150), 36, 10, true);
    say(62, 18, LINES.dark);
  },
  school() {
    sea(false);
    skiff(14, 14);
    pair(78, 128);
    flush();
    fishSchool(...P(168, 96), 16, 46);
    say(60, 20, LINES.school);
  },
  circle() {
    sea(false);
    skiff(16, 14);
    put(400, 0, () => { const [mx, my] = P(100, 120); whale(mx, my, { s: 0.66, tilt: -18 }); });
    put(430, 0, () => { const [cx, cy] = P(168, 150); whale(cx, cy, { s: 0.64, calf: true, flip: -1 }); });
    flush();
    bubbleRing(...P(132, 124), 48, 14, true);
    say(62, 20, LINES.circle);
  },
  call() {
    sea(false);
    skiff(14, 12);
    pair(90, 124, { tilt: -8 });
    flush();
    bubbleRing(...P(150, 110), 50, 16, true);
    say(60, 18, LINES.call);
  },
  early() {
    sea(false);
    skiff(14, 14);
    put(400, 0, () => { const [mx, my] = P(70, 120); whale(mx, my, { s: 0.62, tilt: 8 }); });
    put(460, 0, () => { const [cx, cy] = P(150, 150); whale(cx, cy, { s: 0.7, calf: true, tilt: -70, mouth: true }); });
    flush();
    fishSchool(...P(200, 70), 8, 28);
    say(160, 168, LINES.early);
  },
  net() {
    sea(false);
    skiff(12, 12);
    pair(84, 150, { tilt: -12 });
    flush();
    bubbleRing(...P(150, 108), 52, 18, false);
    fishSchool(...P(150, 108), 12, 24);
    say(58, 18, LINES.net);
  },
  lunge() {
    sea(false);
    skiff(12, 10);
    put(470, 0, () => {
      const [mx, my] = P(120, 150);
      whale(mx, my, { s: 0.74, tilt: -78, mouth: true });
      const [cx, cy] = P(156, 172);
      whale(cx, cy, { s: 0.7, calf: true, tilt: -74, mouth: true });
    });
    flush();
    bubbleRing(...P(138, 108), 40, 14, false);
    fishSchool(...P(138, 96), 10, 22);
    say(58, 16, LINES.lunge);
  },
  blow() {
    sea(false);
    skiff(20, 16);
    pair(100, 112);
    put(90, 0, () => bird(200, 24, 40, '#e7eef2'));
    put(100, 0, () => bird(150, 36, 52, PAL.sky));
    flush();
    spout(...P(124, 104, 16));
    say(66, 22, LINES.blow);
  },
};

function panel(id, faint) {
  const f = frame(id), [x0, y0] = f[0], i = IDS.indexOf(id);
  group(`data-state="${id}"`, () => {
    if (faint) out.push('<g opacity=".42">');
    fill(f, id === 'dark' ? '#1a2740' : '#e7f3f4', { amp: 0.2 });
    clipped(f, () => {
      OX = mid(id)[0] + 6; OY = y0 + 92;
      SCENES[id]();
      OX = 700; OY = 0;
    });
    rim(f, 1.8);
    const w = cw(CAPS[id], 15) + 52;
    out.push(`<rect x="${n1(x0 + 10)}" y="${n1(y0 + 10)}" width="${n1(w)}" height="30" fill="#fffdf6" stroke="${INK}" stroke-width="1"/>`);
    _text(x0 + 22, y0 + 31, String(i + 1), { size: 15, col: RED });
    _text(x0 + 38, y0 + 31, CAPS[id], { size: 15 });
    if (faint) out.push('</g>');
    out.push('<g class="on">');
    line([...f, f[0], f[1]], { w: 4, col: RED, amp: 0.4, over: 0 });
    const nx = f[1][0] - 34, ny = f[1][1] - 6, nw = 52, nh = 22;
    out.push(`<g class="now"><path d="${pathOf([[nx - nw / 2, ny - nh], [nx + nw / 2, ny - nh], [nx + nw / 2, ny], [nx + 5, ny], [nx, ny + 7], [nx - 5, ny], [nx - nw / 2, ny]], true)}" fill="${RED}"/>` +
      `<text class="cap" x="${n1(nx)}" y="${n1(ny - 6)}" font-size="14" fill="${PAPER}" text-anchor="middle">现在</text></g>`);
    out.push('</g>');
  });
}

function gutters() {
  const g = (a, b, dashed = false) => flowArrow([a, b], { dashed, w: 2 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const y = (ROWS[r][0] + ROWS[r][1]) / 2 + 60, x = (COLS[c][1] + COLS[c + 1][0]) / 2;
    if (IDS[r * 3 + c] === 'call') continue;
    g([x - 8, y], [x + 10, y]);
  }
  for (const r of [0, 1]) {
    const y = (ROWS[r][1] + ROWS[r + 1][0]) / 2;
    if (r === 1) continue;
    out.push(`<path d="M${COLS[2][0] + 200} ${y}H${COLS[0][0] + 200}" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>`);
  }
  const cy = (ROWS[1][0] + ROWS[1][1]) / 2 + 60, gx = (COLS[1][1] + COLS[2][0]) / 2;
  g([gx - 8, cy], [gx + 10, cy]);
  const by = (ROWS[1][1] + ROWS[2][0]) / 2;
  flowArrow([[COLS[1][0] + 60, ROWS[1][1] - 2], [COLS[1][0] + 60, by], [COLS[0][0] + 200, by], [COLS[0][0] + 200, ROWS[2][0] + 2]], { w: 2 });
  flowArrow([[COLS[2][0] + 120, ROWS[1][1] + 2], [COLS[2][0] + 120, by + 2], [COLS[1][0] + 260, by + 2], [COLS[1][0] + 260, ROWS[1][1] + 4]], { dashed: true, w: 2 });
}

function draw(seed) {
  begin(seed);
  out.push('<style>text.it,text.tt,text.cap{font-family:"PingFang SC","Hiragino Sans GB","Noto Sans SC","Songti SC",sans-serif !important;font-size-adjust:none !important;letter-spacing:0 !important;text-transform:none !important}</style>');
  OX = 700; OY = 0;
  const now = IDS.indexOf(AT);
  for (const id of IDS) panel(id, IDS.indexOf(id) > now);
  gutters();
  group('id="token"', () => { const f = frame(AT); whale(f[2][0] - 34, f[2][1] - 30, { s: 0.26, calf: true }); });
  title('连环画', '座头鲸学围猎');
  subtitle('幼崽跟着母亲，学会用气泡网捕鱼');
  status(NAMES[AT], `气泡圈${V.closed ? '已合上' : '还开着'} · 鱼群${V.marked ? '已标出' : '还没标'}`);
  const by = (ROWS[1][1] + ROWS[2][0]) / 2;
  for (const [x, t] of [[COLS[0][0] + 268, '[鱼群已标出]'], [(COLS[1][0] + COLS[2][0] + 380) / 2, '再试一次']]) {
    out.push(`<rect x="${n1(x - cw(t, 13) / 2 - 6)}" y="${n1(by - 9)}" width="${n1(cw(t, 13) + 12)}" height="18" fill="${PAPER}"/>`);
    _text(x, by + 5, t, { size: 13, col: RED, anchor: 'middle' });
  }
  _text(72, 1286, '美国海洋和大气管理局：成年座头鲸大约十五到十六米。幼崽出生时大约四米，跟着母亲十个月左右。', { size: 14.5, col: '#5c5650' });
  _text(72, 1308, '气泡网是真实的围猎。这一页里的等待是示意。', { size: 14.5, col: '#5c5650' });
  finish();
}

function init(ctx) {
  const $ = id => document.getElementById(id);
  const redraw = () => { draw(20); ctx.state(AT); };
  const audio = new Audio();
  let voiceJob = null;
  const voiceKey = id => (id === 'call' && V.marked ? 'call2' : id);
  const narrate = (file, hold) => {
    if (ctx.still || !file) return;
    if (voiceJob) { ctx.idle(voiceJob); voiceJob = null; }
    audio.pause();
    const mine = {};
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (voiceJob === mine) { ctx.idle(mine); voiceJob = null; }
    };
    if (hold) { voiceJob = mine; ctx.busy(mine); }
    audio.onended = finish;
    audio.onerror = finish;
    audio.src = 'voice/' + file + '.m4a';
    const played = audio.play();
    if (played && played.catch) played.catch(finish);
    setTimeout(finish, 45000);
  };
  const go = (to, change = () => {}, voice = true) => {
    if (voice) narrate(voiceKey(to), true);
    const a = frame(AT), b = frame(to), A = at(a[2][0] - 34, a[2][1] - 30), B = at(b[2][0] - 34, b[2][1] - 30);
    const via = IDS.indexOf(to) === IDS.indexOf(AT) + 1 && Math.floor(IDS.indexOf(to) / 3) !== Math.floor(IDS.indexOf(AT) / 3) ? [A, at(a[2][0] - 34, a[3][1] + 10), at(b[0][0] + 40, b[0][1] - 10), B] : [A, B];
    walk(ctx, $('token'), via.map(p => [...p, 0]), { ms: via.length > 2 ? 2600 : 1700, follow: 980, then: () => {
      change(); AT = to; crossfade(ctx, redraw, 800);
      ctx.focus(...mid(to), 2.3);
    } });
  };
  const refuse = (file, text) => { narrate(file, false); return ctx.no(text); };
  const NEXT = { surface: 'dark', dark: 'school', school: 'circle', net: 'lunge', lunge: 'blow' };
  ctx.button('下一步', () => {
    if (AT === 'circle') {
      if (!V.closed) return refuse('no-circle', '气泡圈还没合上。先等一等。');
      ctx.say(CAPS.call); return go('call');
    }
    if (AT === 'call') return refuse('no-call', '先标出鱼群，或者不标就冲一次。');
    if (AT === 'early') { ctx.say('回到母亲身边。鱼还在。'); return go('call'); }
    if (AT === 'blow') { ctx.say('再找一群鱼。'); return go('surface', () => { V = { closed: false, marked: false }; }); }
    const to = NEXT[AT]; ctx.say(CAPS[to]); go(to);
  });
  ctx.button('等气泡圈', () => {
    if (AT !== 'circle') return refuse(AT === 'call' ? 'no-shut' : 'no-wait', AT === 'call' ? '圈已经合上了，母亲在喊。' : '这一格不用等。');
    if (V.closed) return refuse('no-shut', '圈已经合上了，可以往前走。');
    V.closed = true; crossfade(ctx, redraw); ctx.say('最后几个气泡连上了。'); narrate('wait', false);
  });
  ctx.button('标出鱼群', () => {
    if (AT !== 'call') return refuse('no-mark', '等母亲发信号时，再标鱼群。');
    if (V.marked) return refuse('no-marked', '鱼已经标好了，就在圈里。');
    V.marked = true; crossfade(ctx, redraw); ctx.say('鲱鱼挤在圈里。'); narrate('mark', false);
  });
  ctx.button('冲', () => {
    if (AT !== 'call') return refuse(AT === 'early' ? 'no-back' : 'no-lunge', AT === 'early' ? '先回到母亲身边。' : '等母亲喊你，再冲。');
    if (!V.marked) { ctx.say('嘴张开，吞到的是空水。'); return go('early'); }
    ctx.say('两张嘴一起向上。'); go('net');
  });
  ctx.hint('按「播放」听讲解。在母亲发信号时直接按「冲」，会扑空。');
  redraw();

  const STORY = ['surface', 'dark', 'school', 'circle', 'call', 'early', 'call', 'net', 'lunge', 'blow'];
  let si = 0;
  return {
    goto(id, play) {
      let j = play ? STORY.indexOf(id, si + 1) : -1;
      if (j < 0) j = STORY.indexOf(id);
      si = j;
      V = { closed: j >= 4, marked: j >= 6 };
      ctx.say(CAPS[id]);
      if (play) narrate(voiceKey(id), true);
      if (play && id !== AT) go(id, () => {}, false);
      else { AT = id; redraw(); }
    },
    tick(t) {
      document.querySelectorAll('.fluke').forEach((g, i) => g.setAttribute('transform', `rotate(${n1(Math.sin(t * 2.2 + i) * 7)} -78 0)`));
      document.querySelectorAll('.spout').forEach((g, i) => g.setAttribute('transform', `translate(0 ${n1(Math.sin(t * 3 + i) * -4)})`));
      document.querySelectorAll('.rise').forEach((g, i) => g.setAttribute('transform', `translate(0 ${n1(Math.sin(t * 1.3 + i) * -5)})`));
      document.querySelectorAll('.school').forEach((g, i) => g.setAttribute('transform', `translate(${n1(Math.sin(t * 1.6 + i) * 3)} 0)`));
    },
    story: STORY,
  };
}
