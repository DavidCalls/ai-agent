/* 坚守阵地 (cybersh) — 工具类
 * 逐字复刻原版 Utils 的方法集。
 */
'use strict';

const Utils = {
  seed: 5,
  timeOffset: 0,

  checkIsToDay(t) {
    const d = new Date(t);
    const n = new Date(Utils.getServerTime());
    return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
  },

  getRandom(min, max) { return Math.random() * (max - min) + min; },
  getRandomInt(min, max) { return Math.floor(Math.random() * (max - min)) + min; },
  seedRandom() { return Utils.getRandom(0, 1); },
  seedRandomInt(min, max) { return Utils.getRandomInt(min, max); },

  rnd(seed) {
    seed = (9301 * seed + 49297) % 233280;
    return seed / 233280;
  },

  formatNumber(n) { return BigNumber.getLargeString(n); },
  getPowNum(n) { return Math.pow(10, n); },

  setServerTime(t) {
    Utils.timeOffset = t - Date.now();
  },
  getServerTime() { return Date.now() + Utils.timeOffset; },

  formatDate(ms) {
    const d = new Date(ms);
    const p = (n) => (n < 10 ? '0' + n : '' + n);
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  },
  getDate(ms) { return Utils.formatDate(ms); },

  getTimeStrByS(s) {
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (d > 0) return `${d}天${h}时${m}分`;
    const p = (n) => (n < 10 ? '0' + n : '' + n);
    return `${p(h)}:${p(m)}:${p(Math.floor(s % 60))}`;
  },

  getClockStrByS(s, showSec = true, showHour = true) {
    const p = (n) => (n < 10 ? '0' + n : '' + n);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = Math.floor(s % 60);
    return (showHour ? p(h) + ':' : '') + p(m) + (showSec ? ':' + p(sec) : '');
  },

  checkObjEmpty(o) { return Object.keys(o).length === 0; },
  checkOrderOver(ms) { return !Utils.checkIsToDay(ms); },

  cloneObj(o) { return JSON.parse(JSON.stringify(o)); },
  copy(o) { return Object.assign(Object.create(o), o); },
  count(o) { return Object.keys(o).length; },

  fixFloat(n, digits = 2) {
    const p = Math.pow(10, digits);
    return Math.floor(n * p) / p;
  },

  formatString(template, ...args) {
    let s = template;
    for (let i = 0; i < args.length; i++) {
      s = s.replace(new RegExp('\\{' + i + '\\}', 'gm'), args[i]);
    }
    return s;
  },

  goldCrarryBit(n) {
    const table = [[1e8, 'N'], [1e7, 'T'], [1e6, 'G'], [1e5, 'M'], [1e4, 'K'], [1e3, 'B']];
    for (const [v, s] of table) if (n >= v) return (n / v).toFixed(1) + s;
    return String(n);
  },

  /** 加权随机，返回索引 */
  weight(weights) {
    let total = 0;
    for (const w of weights) total += w;
    if (total <= 0) return -1;
    let r = Math.random() * total;
    for (let i = 0; i < weights.length; i++) {
      r -= weights[i];
      if (r < 0) return i;
    }
    return weights.length - 1;
  },

  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  },

  isMiniGame() { return !!(window.wx || window.tt || window.qq); },

  /** 复刻原版 cocos 的 addSeparators */
  addSeparators(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },
};

/* ---------- BigNumber（原版后缀表） ---------- */
const BigNumber = (function () {
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const pairs = [['K', 3], ['M', 6], ['B', 9], ['T', 12]];
  let a = 0;
  for (let n = 15; n < 400; n += 3) {
    const o = Math.floor(a / 26) + 2;
    const i = letters[a % 26].repeat(o);
    pairs.push([i, n]);
    a++;
  }
  function getLargeString(e, a0 = 'K', n = true) {
    if (e < 1000) return String(Math.floor(e));
    for (const [suffix, exp] of pairs) {
      const v = Math.pow(10, exp);
      if (e >= v) {
        const num = e / v;
        const s = num >= 100 ? num.toFixed(0) : num >= 10 ? num.toFixed(1) : num.toFixed(2);
        return s + (n ? suffix : '');
      }
    }
    return String(e);
  }
  function getN(e, suffix = 'K') {
    const p = pairs.find((x) => x[0] === suffix);
    return Math.pow(10, p ? p[1] : 3);
  }
  function getStringOfNumber(e) {
    if (e < 1000) return String(Math.floor(e));
    const table = [
      [1e3, 'K'], [1e6, 'M'], [1e9, 'B'], [1e12, 'T'],
    ];
    for (const [v, s] of table) if (e >= v) return (e / v).toFixed(2) + ' ' + s;
    return String(e);
  }
  return { pairs, getLargeString, getN, getStringOfNumber };
})();

window.Utils = Utils;
window.BigNumber = BigNumber;
