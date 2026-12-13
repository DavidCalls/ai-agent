/*
  kaizhang-boot - 我们自己写的两个滚动场景的引导脚本。

  这两个场景不走 kit 的 moment 装载器（kit 的 assets/moments/index.json 只登记它自己的场景，
  自写的 id 进不了那张表，检查器会把它们判成「没发牌的 moment」）。所以这里自己挂载：
  场景模块的契约和 kit 的一样——默认导出一个 mount(root, opts, lib)，root 是带
  [data-scroll-moment] 的区块。

  挂载前先看两件事：
  - 开了「减少动效」：不动。CSS 的默认态就是场景的完成态（六步全亮、四盏灯全亮、横轨画满），
    不需要脚本再推一遍。
  - 手机上：照常跑。这是两个不占位的场景（不用 position: sticky 停住），滚上来的时候在
    眼前搭起来，手机上也讲得通。
*/
import deploy from './kaizhang-deploy/moment.js';
import guardrail from './kaizhang-guardrail/moment.js';

const lib = {
  reduced: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  still: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  phone: () => matchMedia('(max-width: 639px)').matches,
  coarse: () => matchMedia('(pointer: coarse)').matches,
};

function mount(id, mod) {
  const el = document.querySelector(`[data-scroll-moment="${id}"]`);
  if (!el) return null;
  try {
    return mod(el, {}, lib);
  } catch (err) {
    console.warn(`开张的场景 ${id} 没挂上：${err.message}`);
    return null;
  }
}

mount('kaizhang-deploy', deploy);
mount('kaizhang-guardrail', guardrail);
