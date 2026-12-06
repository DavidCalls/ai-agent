/*
 * player.js — 离线复刻版页面运行时
 *
 * 下列函数全部逐字摘自 onlineclassicgame.com 的站点脚本，未做任何逻辑改写：
 *   - static/js/detail.js  → loadScript / loadCSS / switchTab / isMobileDevice /
 *                            isMobileDeviceAdvanced / isMobileIOS
 *   - static/js/app.js     → showToast
 * 仅剔除了与账号、登录、广告、收藏、评论相关的站点外围逻辑（离线不可用）。
 */

function loadScript(src, callback) {
  const script = document.createElement('script');
  script.src = src;
  script.onload = () => {
    callback && callback();
  };
  script.onerror = () => {
    console.error(`加载失败: ${src}`);
  };
  document.head.appendChild(script);
}

function loadCSS(href, callback) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;

  link.onload = () => {
    callback && callback();
  };

  link.onerror = () => {
    console.error(`加载失败：${href}`);
  };
  document.head.appendChild(link);
}

function switchTab(index) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById('tab' + index).classList.add('active');

    buttons[index].classList.add('active');
}

function isMobileDevice() {
  const ua = navigator.userAgent.toLowerCase();
  const mobileKeywords = [
    'android', 'iphone', 'ipad', 'ipod', 'blackberry',
    'windows phone', 'mobile', 'webos', 'opera mini'
  ];
  const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile/i;
  return mobileKeywords.some(keyword => ua.includes(keyword)) ||
         mobileRegex.test(navigator.userAgent);
}

function isMobileDeviceAdvanced() {
  const isMobileUA = isMobileDevice();
  const isSmallScreen = window.innerWidth <= 768;
  const hasTouchSupport = 'ontouchstart' in window ||
                         navigator.maxTouchPoints > 0 ||
                         navigator.msMaxTouchPoints > 0;
  return isMobileUA || (isSmallScreen && hasTouchSupport);
}

/**
 * 判断当前是否运行在移动端 iOS 系统（iPhone / iPad / iPod）下
 * 兼容 iPadOS 13+ 伪装成 Mac 桌面 UA 的情况
 * @returns {boolean}
 */
function isMobileIOS() {
  if (typeof navigator === 'undefined') return false;

  const ua = navigator.userAgent || navigator.vendor || '';

  // 1. 常规 iOS 设备 UA 检测：iPhone / iPad / iPod
  const isClassicIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;

  // 2. iPadOS 13+ 默认请求桌面网站，UA 中不再包含 iPad，
  //    伪装为 Macintosh，需要通过触摸点数量辅助判断
  const isIPadOS13Plus =
    ua.includes('Macintosh') &&
    typeof navigator.maxTouchPoints === 'number' &&
    navigator.maxTouchPoints > 1 &&
    typeof document !== 'undefined' &&
    'ontouchend' in document;

  return isClassicIOS || isIPadOS13Plus;
}

// 多语言文案与站点配置由 /i18n/{locale}.js 提供；加载失败时兜底为空对象，避免整个脚本报错
window.__L__ = window.__L__ || {};
window.__CONF__ = window.__CONF__ || {};

function showToast(message, type = "info") {
  const existingToast = document.querySelector(".search-toast");
  if (existingToast) {
    existingToast.remove();
  }

  const toast = document.createElement("div");
  toast.className = `search-toast fixed top-20 left-1/2 transform -translate-x-1/2 z-50 px-4 py-2 rounded-lg shadow-lg text-white text-sm font-medium transition-all duration-300`;

  switch (type) {
    case "success":
      toast.style.backgroundColor = "#10b981";
      break;
    case "error":
      toast.style.backgroundColor = "#ef4444";
      break;
    case "warning":
      toast.style.backgroundColor = "#f59e0b";
      break;
    default:
      toast.style.backgroundColor = "#3b82f6";
  }

  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translate(-50%, -100%)";
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 300);
  }, 3000);
}
