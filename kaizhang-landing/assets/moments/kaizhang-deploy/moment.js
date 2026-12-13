/*
  kaizhang-deploy - 部署的六步在一次滚动里走完：左边的六步一行行点亮，右边站点窗口里的
  四盏状态灯跟着亮，最后证书链完整。页面正常滚动，这一屏滚上来的时候场景在眼前搭起来，
  其余部分不动。没有脚本、减少动效和手机上，这一屏就是它的完成态：六步全亮，四盏灯全亮。

    <section class="section" id="deploy" data-moment="kaizhang-deploy">
      <div class="wrap">
        <div class="kz-deploy">
          <div class="kz-deploy__text">
            <h2>…</h2>
            <ol class="kz-steps" role="list"><li class="kz-step">…</li> …</ol>
          </div>
          <div class="kz-deploy__site"><div class="kz-site">…</div></div>
        </div>
      </div>
    </section>

  GSAP + ScrollTrigger 只做这一件事：把滚动进度映射到「走到第几步」。场景不 pin（kit 的规矩：
  场景只用 position: sticky，而这一屏不占位），所以 ScrollTrigger 只负责算进度。

  只动颜色，不动文字的透明度：文字的灰度一旦被压下去，对比度就掉到不合格；进度改用
  --kz-c 一个变量，从 0（未走到）走到 1（走到），颜色在两套都合规的色之间插值。
*/
export default function (root, opts, lib) {
  const steps = [...root.querySelectorAll('.kz-step')];
  const chips = [...root.querySelectorAll('.kz-site__chip')];
  const lock = root.querySelector('.kz-site__lock');
  if (steps.length < 6 || !chips.length) return {};

  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return {};          // 没有 GSAP 就保持完成态
  const rq = matchMedia('(prefers-reduced-motion: reduce)');
  if (rq.matches) return {};                      // 减少动效：CSS 的默认态就是完成态
  gsap.registerPlugin(ScrollTrigger);

  // 完成态是 CSS 的默认值；脚本把进度推回起点，再由滚动带着走
  gsap.set(steps, { '--kz-c': 0 });
  gsap.set(chips, { '--kz-c': 0 });
  if (lock) gsap.set(lock, { '--kz-c': 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: 'top bottom',
      end: 'top 35%',
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });
  steps.forEach((s, i) => {
    tl.to(s, { '--kz-c': 1, duration: 0.9, ease: 'power1.out' }, i * 0.85);
  });
  chips.forEach((c, i) => {
    tl.to(c, { '--kz-c': 1, duration: 0.9, ease: 'power1.out' }, 0.9 + i * 0.85);
  });
  if (lock) tl.to(lock, { '--kz-c': 1, duration: 0.9, ease: 'power1.out' }, 5.1);

  const fonts = document.fonts?.ready;
  if (fonts) fonts.then(() => ScrollTrigger.refresh());

  return {
    destroy() {
      tl.scrollTrigger?.kill();
      tl.kill();
      steps.forEach(s => { s.style.removeProperty('--kz-c'); });
      chips.forEach(c => { c.style.removeProperty('--kz-c'); });
      if (lock) lock.style.removeProperty('--kz-c');
    },
  };
}
