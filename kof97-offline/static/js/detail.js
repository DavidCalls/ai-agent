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

function loadOthers(container) {
    let ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", "ca-pub-5726529758030593");
    ins.setAttribute("data-ad-slot", "3888614431");
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");

    container.appendChild(ins);
    (adsbygoogle = window.adsbygoogle || []).push({});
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

document.addEventListener('DOMContentLoaded', function () {
  const warning = document.getElementById('mobile-play-warning');
  const closeButton = document.getElementById('mobile-play-warning-close');
  const storageKey = '__mobilePlayWarningClosed__';

  if (!warning || !closeButton) {
    return;
  }

  // if (sessionStorage.getItem(storageKey) === '1') {
  //   warning.classList.add('mobile-play-warning--hidden');
  //   return;
  // }

  closeButton.addEventListener('click', function () {
    warning.classList.add('mobile-play-warning--hidden');
    sessionStorage.setItem(storageKey, '1');
  });
});
