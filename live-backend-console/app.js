/* ============================================================
   直播事件中台 · 后端控制台（演示）
   纯前端模拟：事件源 → 去重 → 聚合 → 编排队列 → 下发网关 → 舞台
   交互按 apple-design：临界阻尼弹簧、指针按下即反馈、可打断
   ============================================================ */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     弹簧：临界阻尼逐帧积分；永远从当前值出发，可随时被打断
     --------------------------------------------------------- */
  class Spring {
    constructor(value, { stiffness = 190, damping = 26, mass = 1 } = {}) {
      this.x = value; this.v = 0; this.target = value;
      this.k = stiffness; this.c = damping; this.m = mass;
      this.onUpdate = null;
    }
    set(target) {
      if (target === this.target) return;
      this.target = target;
      if (REDUCED) { this.x = target; this.v = 0; this.onUpdate?.(this.x); return; }
      springs.add(this);
    }
  }

  const springs = new Set();
  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    for (const s of springs) {
      const force = -s.k * (s.x - s.target) - s.c * s.v;
      s.v += (force / s.m) * dt;
      s.x += s.v * dt;
      s.onUpdate?.(s.x);
      if (Math.abs(s.x - s.target) < 0.001 && Math.abs(s.v) < 0.01) {
        s.x = s.target; s.v = 0;
        s.onUpdate?.(s.x);
        springs.delete(s);
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------------------------------------------------------
     入场
     --------------------------------------------------------- */
  const revealTargets = $$('[data-reveal], .group, .display, .eyebrow, .lead, .hero__actions');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
  revealTargets.forEach((el) => io.observe(el));

  /* 跟着滚动走 */
  const progress = $('#scrollProgress');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${clamp(h > 0 ? window.scrollY / h : 0, 0, 1) * 100}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 打字机 */
  const typeLine = $('#typeLine');
  if (typeLine) {
    const text = '接入 → 去重 → 聚合 → 编排 → 下发 → 舞台（当前模拟中）';
    if (REDUCED) typeLine.textContent = text;
    else {
      let i = 0;
      const step = () => { typeLine.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 40); };
      setTimeout(step, 600);
    }
  }

  /* 聚光 */
  $$('[data-spotlight]').forEach((el) => {
    const mx = new Spring(50), my = new Spring(0);
    mx.onUpdate = (v) => el.style.setProperty('--mx', `${v}%`);
    my.onUpdate = (v) => el.style.setProperty('--my', `${v}%`);
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width) * 100);
      my.set(((e.clientY - r.top) / r.height) * 100);
    });
    el.addEventListener('pointerleave', () => my.set(0));
  });

  /* 3D 倾斜：每张管线卡片独立跟随指针，角度给足 */
  $$('.stage-card').forEach((card) => {
    const rx = new Spring(0, { stiffness: 210, damping: 22 });
    const ry = new Spring(0, { stiffness: 210, damping: 22 });
    rx.onUpdate = (v) => card.style.setProperty('--crx', `${v.toFixed(2)}deg`);
    ry.onUpdate = (v) => card.style.setProperty('--cry', `${v.toFixed(2)}deg`);
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry.set(px * 22);
      rx.set(-py * 18);
    });
    card.addEventListener('pointerleave', () => { rx.set(0); ry.set(0); });
  });

  /* 按钮：按压反馈走弹簧，不用 CSS 过渡 */
  $$('.btn, .segmented__btn').forEach((btn) => {
    const s = new Spring(1, { stiffness: 480, damping: 30 });
    s.onUpdate = (v) => { btn.style.transform = `scale(${v.toFixed(4)})`; };
    const down = () => s.set(0.94);
    const up = () => s.set(1);
    btn.addEventListener('pointerdown', down);
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((ev) => btn.addEventListener(ev, up));
  });

  /* 主题：自动（跟随系统）/ 浅色 / 深色 */
  const themeButtons = $$('.segmented--sm .segmented__btn');
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
  let themeMode = 'auto';
  try { themeMode = localStorage.getItem('lbc-theme') || 'auto'; } catch (e) { /* 隐私模式忽略 */ }

  /* 架构图 iframe 的主题跟着页面走；图里手动切换也同步回页面 */
  const diagram = document.querySelector('.diagram-frame iframe');
  let effectiveTheme = 'light';

  function syncDiagramTheme(theme) {
    const doc = diagram && diagram.contentDocument;
    if (!doc || !doc.documentElement) return;
    doc.documentElement.dataset.theme = theme;
  }

  function applyTheme(mode, { fromDiagram = false } = {}) {
    const effective = mode === 'auto' ? (colorScheme.matches ? 'dark' : 'light') : mode;
    effectiveTheme = effective;
    document.documentElement.dataset.theme = effective;
    document.documentElement.style.colorScheme = effective;   // 原生控件/滚动条跟随
    themeButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.themeMode === mode));
    syncDiagramTheme(effective);
    if (!fromDiagram) { try { localStorage.setItem('lbc-theme', mode); } catch (e) { /* 忽略 */ } }
  }

  themeButtons.forEach((b) => b.addEventListener('click', () => { themeMode = b.dataset.themeMode; applyTheme(themeMode); }));
  colorScheme.addEventListener('change', () => { if (themeMode === 'auto') applyTheme('auto'); });

  if (diagram) {
    diagram.addEventListener('load', () => {
      syncDiagramTheme(effectiveTheme);
      const doc = diagram.contentDocument;
      if (!doc) return;
      doc.addEventListener('click', (e) => {
        if (!e.target.closest('.sc-theme')) return;
        setTimeout(() => {
          const t = doc.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
          themeMode = t;
          applyTheme(t, { fromDiagram: true });
        }, 0);
      });
    });
  }

  applyTheme(themeMode);

  /* 分段控件：点击跳转 + 滚动时同步高亮 */
  const segButtons = $$('.segmented__btn[data-jump]');
  const setActiveSeg = (id) => segButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.jump === id));
  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveSeg(btn.dataset.jump);            // 先立刻高亮，不等滚动
      const target = document.getElementById(btn.dataset.jump);
      target?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    });
  });
  const spy = new IntersectionObserver((entries) => {
    const hit = entries.filter((e) => e.isIntersecting);
    if (!hit.length) return;
    // 取最靠近视口中线的那一段
    const best = hit.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    setActiveSeg(best.target.id);
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'stage', 'pipeline', 'runtime', 'config'].forEach((id) => {
    const el = document.getElementById(id); if (el) spy.observe(el);
  });

  /* ---------------------------------------------------------
     后端模拟
     --------------------------------------------------------- */
  const NAMES = ['小满', '阿壳', '老岩', '阿雾', '青禾', '阿桑', '岩匠', '阿姝', '禾叔', '阿秋', '云开', '阿萤'];
  const COMMENTS = ['这衣服真好看', '主播加油', '苗歌好听', '桥上风景绝了', '哈哈哈哈', '来点音乐',
    '这个银项圈好漂亮', '奶奶笑起来真好看', '湘西太美了', '桂花开了吗', '好想去凤凰',
    '阿婆加油', '镜头给近一点', '这油画感', '后面的山好壮观'];
  const GIFTS = ['小心心', '礼物跑车', '甜甜圈', '玫瑰', '麦克风', '彩虹'];
  const SOURCES = ['抖音直播', '视频号', '快手'];

  const config = { threshold: 30, duration: 8, queueMax: 8, merge: true };

  const state = {
    running: true,
    seen: new Set(), seenOrder: [],
    likes: 0, total: 0, deduped: 0,
    latencies: [],
    queue: [], current: null, currentEndsAt: 0,
    counters: { ingest: 0, dedupe: 0, aggregate: 0, orchestrate: 0, dispatch: 0, stage: 0 },
    recentTriggers: [],
  };

  function advance(stage) {
    const now = performance.now();
    const arr = state.counters[stage] || (state.counters[stage] = []);
    arr.push(now);
    while (arr.length && now - arr[0] > 2000) arr.shift();
    paintDepth();
  }

  function enqueue(effect) {
    const q = state.queue;
    if (config.merge) {
      const last = q[q.length - 1];
      if (last && last.type === effect.type && last.src === effect.src) {
        last.count = (last.count || 1) + 1;
        last.label = `${last.baseLabel || last.label} ×${last.count}`;
        paintQueue();
        return;
      }
    }
    q.push({ ...effect, count: 1, baseLabel: effect.label });
    while (q.length > config.queueMax) q.shift();
    paintQueue();
  }

  function handleEvent(ev) {
    state.total++;
    advance('ingest');

    if (state.seen.has(ev.msgId)) { state.deduped++; paintMetrics(); return; }
    state.seen.add(ev.msgId);
    state.seenOrder.push(ev.msgId);
    if (state.seenOrder.length > 10000) state.seen.delete(state.seenOrder.shift());
    advance('dedupe');

    let effect = null;
    if (ev.type === 'like') {
      state.likes += ev.count;
      advance('aggregate');
      if (state.likes >= config.threshold) {
        const times = Math.floor(state.likes / config.threshold);
        state.likes %= config.threshold;
        effect = { type: 'dance', label: `${times} 次`, src: ev.src };
      }
    } else if (ev.type === 'gift') {
      advance('aggregate');
      effect = { type: 'highlight', label: ev.gift, src: ev.src };
    } else if (ev.type === 'comment') {
      advance('aggregate');
      if (ev.text.includes('整活')) effect = { type: 'funny', label: '搞笑动作', src: ev.src };
    }
    if (!effect) { paintMetrics(); return; }

    enqueue(effect);
    advance('orchestrate');
  }

  /* ---------------------------------------------------------
     舞台：Canvas 机器人 + 舞蹈视频
     --------------------------------------------------------- */
  const canvas = $('#stageCanvas');
  const ctx = canvas.getContext('2d');
  const spot = $('#stageSpot');
  const caption = $('#stageCaption');
  const video = $('#stageVideo');
  const audioBtn = $('#stageAudio');

  /* 视频：两段舞段，常驻无缝循环，可交互切换 */
  const videoA = $('#stageVideoA');
  const videoB = $('#stageVideoB');
  const videoC = $('#stageVideoC');
  const laneButtons = $$('[data-lane]');
  const laneHint = $('#laneHint');
  const LANES = {
    1: { el: videoA, name: '舞段 1 · 热舞' },
    2: { el: videoB, name: '舞段 2 · 科目三' },
    3: { el: videoC, name: '舞段 3 · 宁聂离别' },
  };
  const VIDEOS = [videoA, videoB, videoC];
  let lane = 1;
  let laneMode = 'auto';                 // auto = 三段轮播
  let pinnedLane = 1;                    // 手动固定时的舞段

  function startVideo(v) {
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  }

  function setLane(id) {
    if (!LANES[id]) return;
    lane = id;
    Object.entries(LANES).forEach(([k, l]) => {
      const on = Number(k) === id;
      l.el.classList.toggle('is-on', on);
      if (on) startVideo(l.el);       // 当前舞段：播放并出声
      else l.el.pause();               // 其它舞段：暂停，避免两段 BGM 叠在一起
    });
    if (laneHint) laneHint.innerHTML = `当前舞段：<b>${id}</b> · ${LANES[id].name}`;
  }

  function setLaneMode(mode) {
    laneMode = mode;
    if (laneButtons.length) laneButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.lane === mode));
    if (mode === 'auto') nextLane();
    else setLane(pinnedLane);
  }

  function nextLane() {
    setLane(lane === 3 ? 1 : lane + 1);
  }

  laneButtons.forEach((b) => b.addEventListener('click', () => setLaneMode(b.dataset.lane)));

  // 键盘：1/2/3 切舞段；再按一次同一个键回到轮播
  window.addEventListener('keydown', (e) => {
    if (!['1', '2', '3'].includes(e.key)) return;
    const id = Number(e.key);
    if (laneMode === 'fixed' && pinnedLane === id) { setLaneMode('auto'); showDanmaku('已恢复轮播', { system: true }); }
    else switchToLane(id, true);
    e.preventDefault();
  });

  let audioUnlocked = false;
  function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    VIDEOS.forEach((v) => {
      v.muted = false;
      const p = v.play();
      if (p && p.catch) p.catch(() => audioBtn.classList.add('is-on'));
    });
  }
  VIDEOS.forEach((v) => {
    v.loop = true;                       // 无缝循环
    v.muted = true;                      // 首屏静音，用户交互后开声（浏览器策略）
    ['canplay', 'loadeddata'].forEach((ev) => v.addEventListener(ev, () => { if (v.classList.contains('is-on')) startVideo(v); }));
    setTimeout(() => { if (v.classList.contains('is-on')) startVideo(v); }, 600);
  });
  window.addEventListener('pointerdown', unlockAudio, { once: true });
  audioBtn.addEventListener('click', (e) => { e.stopPropagation(); unlockAudio(); });
  setLane(1);                             // 初始舞段：1（科目三为 2）

  const stage = {
    mode: 'idle', t0: performance.now(), particles: [],
    play(eff) {
      this.mode = eff.type;
      this.t0 = performance.now();
      spot.classList.toggle('is-on', eff.type === 'highlight' || eff.type === 'dance');
      if (eff.type === 'highlight') this.spawnParticles(26);
      if (eff.type === 'dance') {
        // 轮播模式下每次舞蹈切到另一段；固定模式保持当前舞段
        if (laneMode === 'auto') nextLane();
        else setLane(pinnedLane);
      }
      paintStageCaption(eff);
    },
    spawnParticles(n) {
      for (let i = 0; i < n; i++) {
        this.particles.push({
          x: rand(0.2, 0.8) * canvas.width, y: rand(-40, 20),
          vy: rand(40, 130), r: rand(2.5, 6), hue: randInt(0, 360), life: rand(0.8, 1.6),
        });
      }
    },
    draw(now) {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const g = ctx.createRadialGradient(w * 0.135, h * 0.86, 8, w * 0.135, h * 0.86, w * 0.22);
      g.addColorStop(0, 'rgba(255,255,255,0.13)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

      const t = (now - this.t0) / 1000;
      const dancing = this.mode === 'dance';
      const funny = this.mode === 'funny';
      const bob = REDUCED ? 0 : Math.sin(t * (dancing ? 7 : 2)) * (dancing ? 9 : 3);
      const jump = dancing && !REDUCED ? Math.abs(Math.sin(t * 3.6)) * 16 : 0;
      const tilt = funny && !REDUCED ? Math.sin(t * 9) * 0.16 : 0;

      ctx.save();
      const S = 0.42;                                  // 缩到左下角，做虚拟形象
      ctx.translate(w * 0.135, h * 0.80 - bob * 0.4 - jump * 0.3);
      ctx.scale(S, S);
      ctx.rotate(tilt);

      const body = '#f2f2f7', dark = '#1c1c1e', accent = dancing ? '#007aff' : '#30b0c7';

      ctx.strokeStyle = dark; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, -66); ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.arc(0, -70, 5, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = body;
      ctx.beginPath(); ctx.roundRect(-40, -52, 80, 56, 18); ctx.fill();
      ctx.strokeStyle = dark; ctx.lineWidth = 2.5; ctx.stroke();

      const blink = (Math.sin(t * 1.7) > 0.985) ? 0.12 : 1;
      ctx.fillStyle = dark;
      for (const ex of [-15, 15]) { ctx.beginPath(); ctx.ellipse(ex, -26, 7, 7 * blink, 0, 0, Math.PI * 2); ctx.fill(); }

      ctx.fillStyle = body;
      ctx.beginPath(); ctx.roundRect(-32, 6, 64, 70, 14); ctx.fill();
      ctx.strokeStyle = dark; ctx.stroke();
      ctx.fillStyle = accent;
      ctx.beginPath(); ctx.roundRect(-14, 24, 28, 8, 4); ctx.fill();

      const swing = dancing ? Math.sin(t * 7) * 0.9 : Math.sin(t * 2) * 0.12;
      ctx.save(); ctx.translate(-34, 24); ctx.rotate(0.28 + swing);
      ctx.fillStyle = body; ctx.strokeStyle = dark; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-7, -4, 14, 48, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(34, 24); ctx.rotate(-0.28 - swing);
      ctx.fillStyle = body; ctx.strokeStyle = dark; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(-7, -4, 14, 48, 7); ctx.fill(); ctx.stroke(); ctx.restore();

      ctx.restore();

      if (!REDUCED) {
        this.particles = this.particles.filter((p) => {
          p.y += p.vy * 0.016; p.life -= 0.016;
          if (p.life <= 0) return false;
          ctx.fillStyle = `hsla(${p.hue}, 85%, 68%, ${Math.max(0, p.life)})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
          return true;
        });
      }
    },
  };

  function paintStageCaption(eff) {
    const tag = $('#tagCurrent');
    if (!eff) {
      caption.textContent = '待命中';
      tag.textContent = '空闲'; tag.className = 'chip';
      return;
    }
    const map = { dance: '舞蹈', highlight: '高光', funny: '搞笑', test: '试播' };
    caption.textContent = eff.type === 'dance'
      ? LANES[lane].name
      : `${map[eff.type] || eff.type} · ${eff.label}`;
    tag.textContent = eff.type === 'dance' ? `舞段 ${lane}` : (map[eff.type] || '演出中');
    tag.className = 'chip chip--blue';
  }

  /* 下发网关 */
  function dispatchNext() {
    if (state.current || !state.queue.length) return;
    const eff = state.queue.shift();
    state.current = eff;
    state.currentEndsAt = performance.now() + config.duration * 1000;
    advance('dispatch');
    state.latencies.push(rand(18, 120));
    if (state.latencies.length > 200) state.latencies.shift();
    paintQueue();
    stage.play(eff);
    setTimeout(() => advance('stage'), rand(30, 90));
  }

  /* ---------------------------------------------------------
     事件源
     --------------------------------------------------------- */
  let msgCounter = 0;
  function makeEvent() {
    const r = Math.random();
    const src = pick(SOURCES);
    if (r < 0.52) return { type: 'comment', msgId: `c${++msgCounter}`, text: pick(COMMENTS), src, user: pick(NAMES) };
    if (r < 0.86) return { type: 'like', msgId: `l${++msgCounter}`, count: randInt(1, 9), src, user: pick(NAMES) };
    return { type: 'gift', msgId: `g${++msgCounter}`, gift: pick(GIFTS), src, user: pick(NAMES) };
  }

  function tickSource() {
    if (!state.running) return;
    const ev = makeEvent();
    if (Math.random() < 0.06) {                       // 模拟网络重试造成的重复推送
      const dup = { ...ev };
      handleEvent(ev);
      setTimeout(() => handleEvent(dup), rand(30, 120));
    } else handleEvent(ev);
    pushEventRow(ev);
    pushLog(ev);
  }

  /* ---------------------------------------------------------
     渲染
     --------------------------------------------------------- */
  const eventList = $('#eventList');
  const logBox = $('#logBox');
  const marqueeTrack = $('#marqueeTrack');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function pushEventRow(ev) {
    const li = document.createElement('li');
    li.className = 'row row--new';
    const kindText = { comment: '评论', like: '点赞', gift: '礼物' }[ev.type] || '事件';
    const body = ev.text ? esc(ev.text)
      : ev.gift ? `送出 ${esc(ev.gift)}`
      : `+${ev.count} 赞`;
    li.innerHTML = `
      <span class="row__time">${nowStr()}</span>
      <span class="row__kind row__kind--${ev.type}">${kindText}</span>
      <span class="row__text">${body}</span>
      <span class="row__src">${esc(ev.user)} · ${esc(ev.src)}</span>`;
    eventList.prepend(li);
    while (eventList.children.length > 40) eventList.lastElementChild.remove();
  }

  function pushLog(ev) {
    const payload = {
      msg_id: ev.msgId, room_id: 'R-20481', type: ev.type, user: ev.user, src: ev.src,
      ...(ev.text ? { content: ev.text } : {}),
      ...(ev.count ? { count: ev.count } : {}),
      ...(ev.gift ? { gift_name: ev.gift } : {}),
      ts: Date.now(),
    };
    logBox.insertAdjacentHTML('afterbegin', `${nowStr()}  <b>recv</b>  ${JSON.stringify(payload)}\n`);
    while (logBox.childNodes.length > 14) logBox.lastChild.remove();
  }

  function nowStr() {
    const d = new Date();
    return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
  }

  /* 乱码解码 */
  function scramble(el, target, duration = 420) {
    if (REDUCED) { el.textContent = target; return; }
    const t0 = performance.now();
    const step = (now) => {
      const p = clamp((now - t0) / duration, 0, 1);
      if (p >= 1) { el.textContent = target; return; }
      el.textContent = [...target].map((c, i) => {
        if (/\d/.test(c) && i % 2 === 0 && p < 0.8) return String(randInt(0, 9));
        if (/\d/.test(c) && p < 0.5) return String(randInt(0, 9));
        return c;
      }).join('');
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* 边缘流光 */
  function beam(metric) {
    $$('.metric').forEach((m) => m.classList.remove('is-beam'));
    metric.classList.add('is-beam');
    clearTimeout(metric._beamT);
    metric._beamT = setTimeout(() => metric.classList.remove('is-beam'), 4200);
  }

  let rateWindow = [];
  function paintMetrics() {
    const now = performance.now();
    rateWindow = rateWindow.filter((t) => now - t < 2000);
    const rate = Math.round(rateWindow.length / 2);
    rateWindow.push(now);

    const dedupRate = state.total ? Math.round((state.deduped / state.total) * 100) : 0;
    const p95 = state.latencies.length
      ? Math.round([...state.latencies].sort((a, b) => a - b)[Math.floor(state.latencies.length * 0.95)])
      : 0;

    const set = (el, val, unit) => {
      const next = unit ? `${val}${unit}` : `${val}`;
      if (el.textContent !== next) scramble(el, next);
    };
    set($('.metric:nth-child(1) [data-scramble]'), rate);
    set($('.metric:nth-child(2) [data-scramble]'), dedupRate, '%');
    set($('.metric:nth-child(3) [data-scramble]'), p95);
    set($('.metric:nth-child(4) [data-scramble]'), state.queue.length);

    $('#tagEventRate').textContent = `${rate} 条/秒`;
    $('#eventTotal').textContent = `已处理 ${state.total} 条`;
    $('#eventDedup').textContent = `去重 ${state.deduped} 条`;
    $('#queueCount').textContent = `${state.queue.length} / ${config.queueMax}`;

    $('#barConn').style.width = `${clamp(34 + rate * 8, 8, 96)}%`;
    $('#barOrch').style.width = `${clamp(state.queue.length * 12 + 6, 5, 96)}%`;
    $('#barBuf').style.width = `${clamp(rate * 7 + 10, 6, 92)}%`;

    const hot = state.queue.length >= config.queueMax;
    const health = $('#tagHealth');
    health.textContent = hot ? '队列接近上限' : '健康';
    health.className = hot ? 'chip chip--red' : 'chip';

    if (Math.random() < 0.25) beam($('.metric:nth-child(1)'));
  }

  function paintDepth() {
    const now = performance.now();
    $$('[data-depth]').forEach((el) => {
      const arr = state.counters[el.dataset.depth] || [];
      const v = arr.filter((t) => now - t < 1200).length;   // 近 1.2 秒内仍在该段的事件数
      el.textContent = v;
      el.classList.toggle('is-hot', v > 6);
    });
  }

  function paintQueue() {
    const ul = $('#queueList');
    ul.innerHTML = '';
    if (!state.queue.length) {
      const li = document.createElement('li');
      li.className = 'row';
      li.innerHTML = '<span class="row__text" style="color:var(--label-3)">队列为空</span>';
      ul.appendChild(li);
      return;
    }
    const map = { dance: '舞蹈', highlight: '高光', funny: '搞笑', test: '试播' };
    state.queue.forEach((e) => {
      const li = document.createElement('li');
      li.className = 'row row--new';
      li.innerHTML = `<span class="row__kind">${map[e.type] || e.type}</span>
        <span class="row__text">${esc(e.label)}</span>
        <span class="row__src">${esc(e.src)}</span>`;
      ul.appendChild(li);
    });
  }

  function paintMarquee() {
    const items = state.recentTriggers.slice(-8);
    if (!items.length) return;
    const html = items.map((t) => `<span>${esc(t.time)} <b>${esc(t.what)}</b> ${esc(t.detail)}</span>`).join('');
    marqueeTrack.innerHTML = html + html;
  }

  /* ---------------------------------------------------------
     设置
     --------------------------------------------------------- */
  const sliders = [
    { el: $('#cfgThreshold'), val: $('#valThreshold'), fmt: (v) => `${v}`, key: 'threshold' },
    { el: $('#cfgDuration'), val: $('#valDuration'), fmt: (v) => `${v} 秒`, key: 'duration' },
    { el: $('#cfgQueue'), val: $('#valQueue'), fmt: (v) => `${v} 个`, key: 'queueMax' },
  ];
  sliders.forEach(({ el, val, fmt, key }) => {
    const paint = () => {
      const v = +el.value;
      config[key] = v;
      val.textContent = fmt(v);
      const pct = ((v - el.min) / (el.max - el.min)) * 100;
      el.style.setProperty('--pct', `${pct}%`);
    };
    el.addEventListener('input', () => {
      paint();
      if (key === 'queueMax') {
        while (state.queue.length > config.queueMax) state.queue.shift();
        paintQueue();
      }
    });
    paint();
  });

  $('#cfgMerge').addEventListener('change', (e) => { config.merge = e.target.checked; });

  /* 弹幕：把消息打在舞台上 */
  const danmaku = $('#danmaku');
  function showDanmaku(text, { system = false } = {}) {
    const span = document.createElement('span');
    span.textContent = text;
    if (system) span.classList.add('is-system');
    span.style.top = `${6 + (danmaku.childElementCount % 3) * 30}px`;
    danmaku.appendChild(span);
    setTimeout(() => span.remove(), 6200);
    while (danmaku.childElementCount > 4) danmaku.firstElementChild.remove();
  }

  function switchToLane(id, announce = false) {
    pinnedLane = id;
    setLaneMode('fixed');
    setLane(id);
    if (announce) showDanmaku(`已切换到 ${LANES[id].name}`, { system: true });
  }

  /* 用户输入：指令或观众消息 */
  const userInput = $('#userInput');
  function sendUserMessage() {
    const raw = userInput.value.trim();
    if (!raw) return;
    userInput.value = '';

    // 指令：1 / 2 / 3 切换舞段；轮播 回到自动
    const laneCmd = raw.match(/^(?:舞段|切|换|播放)?\s*([123])$/);
    if (laneCmd) { switchToLane(Number(laneCmd[1]), true); return; }
    if (/^(轮播|自动|auto)$/i.test(raw)) {
      setLaneMode('auto');
      showDanmaku('已恢复轮播', { system: true });
      return;
    }

    // 其余当作观众评论送进管线（内容含「整活」会触发搞笑动作）
    const ev = { type: 'comment', msgId: `u${++msgCounter}`, text: raw, src: '控制台', user: '主播' };
    handleEvent(ev);
    pushEventRow(ev);
    pushLog(ev);
    showDanmaku(raw);
  }
  userInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sendUserMessage(); } });
  $('#btnSend').addEventListener('click', sendUserMessage);

  $('#btnSave').addEventListener('click', () => {
    const now = new Date();
    $('#cfgHint').textContent = `配置已下发 · ${nowStr()}`;
    state.recentTriggers.unshift({ time: nowStr(), what: '配置下发', detail: `门槛 ${config.threshold} · 时长 ${config.duration}s · 队列 ${config.queueMax}` });
    paintMarquee();
  });

  $('#btnTest').addEventListener('click', () => {
    enqueue({ type: 'test', label: '手动试播', src: '控制台' });
    state.recentTriggers.unshift({ time: nowStr(), what: '手动试播', detail: '控制台触发' });
    paintMarquee();
  });

  const btnToggle = $('#btnToggle');
  btnToggle.addEventListener('click', () => {
    state.running = !state.running;
    btnToggle.textContent = state.running ? '暂停事件流' : '恢复事件流';
  });

  $('#btnBurst').addEventListener('click', () => {
    for (let i = 0; i < 45; i++) {
      const ev = { type: 'gift', msgId: `burst${++msgCounter}`, gift: pick(GIFTS), src: '抖音直播', user: pick(NAMES) };
      handleEvent(ev);
      pushEventRow(ev);
    }
    state.recentTriggers.unshift({ time: nowStr(), what: '礼物洪峰', detail: '注入 45 条' });
    paintMarquee();
  });

  /* ---------------------------------------------------------
     主循环
     --------------------------------------------------------- */
  setInterval(() => { if (state.running) tickSource(); }, 340);
  setInterval(paintMetrics, 700);
  setInterval(() => {
    if (state.current && performance.now() > state.currentEndsAt) {
      state.current = null;
      paintStageCaption(null);
    }
    dispatchNext();
  }, 260);

  setInterval(() => { $('#statClock').textContent = nowStr(); }, 1000);

  function drawLoop(now) { stage.draw(now); requestAnimationFrame(drawLoop); }
  requestAnimationFrame(drawLoop);

  paintQueue(); paintDepth(); paintMetrics();
  window.__demo = { state, config };
  console.info('[演示] 纯前端模拟后端，无真实网络请求。');
})();
