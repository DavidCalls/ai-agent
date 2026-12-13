/*
  kaizhang-guardrail - 三道护栏在一次滚动里过一遍：横轨从左画到右，三个闸口依次亮起，
  每一道下面写清平台不做什么，最后落一个「审计已落链」。页面正常滚动，这一屏滚上来的时候
  场景在眼前搭起来，其余部分不动。没有脚本、减少动效和手机上，这一屏就是它的完成态：
  轨已画满，闸口全亮。

    <section class="section" id="guardrail" data-moment="kaizhang-guardrail">
      <div class="wrap">
        <div class="kz-guard">
          <div class="kz-guard__head"><h2>…</h2><p>…</p></div>
          <div class="kz-guard__stage">
            <div class="kz-rail" aria-hidden="true"><i class="kz-rail__line"></i></div>
            <ol class="kz-guards" role="list">
              <li class="kz-guard"><span class="kz-guard__node"><i class="kz-guard__dot"></i></span><h3>…</h3><p>…</p></li>
              …
            </ol>
          </div>
          <p class="kz-guard__end"><i></i>审计已落链</p>
        </div>
      </div>
    </section>

  GSAP + ScrollTrigger 只做这一件事：把滚动进度映射到「走到第几道闸」。场景不 pin，
  ScrollTrigger 只负责算进度。文字的灰度不动，只动颜色和形状。
*/
export default function (root, opts, lib) {
  const guards = [...root.querySelectorAll('.kz-guard')];
  const dots = [...root.querySelectorAll('.kz-guard__dot')];
  const line = root.querySelector('.kz-rail__line');
  const end = root.querySelector('.kz-guard__end');
  if (guards.length < 3 || !line) return {};

  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return {};
  const rq = matchMedia('(prefers-reduced-motion: reduce)');
  if (rq.matches) return {};                      // 减少动效：CSS 的默认态就是完成态
  gsap.registerPlugin(ScrollTrigger);

  gsap.set(line, { '--kz-c': 0 });
  guards.forEach(g => g.style.setProperty('--kz-c', '0'));
  dots.forEach(d => gsap.set(d, { opacity: 0.35, scale: 0.6, transformOrigin: '50% 50%' }));
  if (end) gsap.set(end, { opacity: 0.4 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: 'top bottom',
      end: 'top 35%',
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });
  tl.to(line, { '--kz-c': 1, duration: 3.2, ease: 'none' }, 0);
  guards.forEach((g, i) => {
    tl.to(g, { '--kz-c': 1, duration: 0.8, ease: 'power1.out' }, 0.6 + i * 1.05);
    tl.to(dots[i], { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.8)' }, 0.5 + i * 1.05);
  });
  if (end) tl.to(end, { opacity: 1, duration: 0.6, ease: 'power1.out' }, 3.4);

  const fonts = document.fonts?.ready;
  if (fonts) fonts.then(() => ScrollTrigger.refresh());

  return {
    destroy() {
      tl.scrollTrigger?.kill();
      tl.kill();
      line.style.removeProperty('--kz-c');
      guards.forEach(g => g.style.removeProperty('--kz-c'));
      dots.forEach(d => { d.style.opacity = ''; d.style.transform = ''; });
      if (end) end.style.opacity = '';
    },
  };
}
