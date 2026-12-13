/*
  粒子网络：暗色带里那张自己画的「活的拓扑图」。
  点在慢慢漂，近邻之间连一条很淡的线——像一张铺开的网络拓扑图在呼吸。
  两样都不依赖外部资源：不下载视频、不加载图片，纯 canvas。
  省电规矩：离屏就停；开了「减少动效」就只画一帧，不动。
*/
const canvas = document.querySelector('[data-field]');

if (canvas) {
  const ctx = canvas.getContext('2d', { alpha: true });
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const COLORS = ['#4DA3FF', '#8B5CF6', '#22D3EE'];
  const LINK = 118;               // 连线的距离上限（px）
  const LINK2 = LINK * LINK;
  let w = 0, h = 0, pts = [];
  let raf = 0, seen = false, visible = false;

  const build = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(120, Math.max(34, (w * h) / 9000)));
    pts = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.17,
      vy: (Math.random() - 0.5) * 0.17,
      r: 0.9 + Math.random() * 1.7,
      c: COLORS[i % COLORS.length],
      a: 0.3 + Math.random() * 0.45
    }));
    return true;
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 > LINK2) continue;
        const d = Math.sqrt(d2);
        ctx.globalAlpha = (1 - d / LINK) * 0.2;
        ctx.strokeStyle = pts[i].c;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
    for (const p of pts) {
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const step = () => {
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4;
      if (p.y < -4) p.y = h + 4; else if (p.y > h + 4) p.y = -4;
    }
    draw();
    raf = requestAnimationFrame(step);
  };

  const run = () => {
    if (raf || still.matches || !visible || document.hidden) return;
    raf = requestAnimationFrame(step);
  };
  const halt = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  if (build()) {
    draw();
    if (!still.matches) run();

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => { if (build()) draw(); });
      ro.observe(canvas);
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        visible = es[0].isIntersecting;
        visible ? run() : halt();
      }, { rootMargin: '120px' });
      io.observe(canvas);
    }
    document.addEventListener('visibilitychange', () => document.hidden ? halt() : run());
    // 「减少动效」在系统里被打开时：停掉动画，只留一帧静态的网
    still.addEventListener?.('change', () => { still.matches ? halt() : run(); });
    // 背景上的暂停键：按住那片背景时，网也跟着停
    const mesh = document.querySelector(canvas.dataset.fieldMesh || '');   // 跟着那一段的暂停键走
    if (mesh && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => mesh.classList.contains('is-held') ? halt() : run());
      mo.observe(mesh, { attributes: true, attributeFilter: ['class'] });
    }
  }
}
