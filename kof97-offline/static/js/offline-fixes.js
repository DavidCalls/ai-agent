/*
 * offline-fixes.js —— 离线版专属补丁（与站点原始脚本分离，便于对比）
 *
 * 解决的问题：EmulatorJS 把 keydown/keyup 绑定在「玩家容器」(#game) 上，
 * 而浏览器把按键事件派发给当前焦点元素。点击「开始游戏」后：
 *   - 该按钮被 header.classList.toggle('hidden') 隐藏 → 焦点掉回 <body>
 *   - 之后只要焦点不在 #game 内部，按键事件就不会冒泡到 #game
 *   → 游戏收不到任何按键（Enter / V / 方向键全部失灵），表现就是「按什么都没反应」。
 * 另外 EmulatorJS 的 keyChange() 在「设置菜单 / 弹窗打开」时会直接 return，
 * 也会造成整体失灵。
 *
 * 这里做三件事：
 *   1. focusKeeper：焦点守护，把焦点持续交还给游戏容器
 *   2. rescueKeyboard()：一键关闭菜单/弹窗、复位 keyboardInput、收回焦点
 *   3. refreshStatus()：把当前「为什么按键没反应」显示在页面上
 */
(function () {
  'use strict';

  var FORM_TAGS = { INPUT: 1, SELECT: 1, TEXTAREA: 1 };

  function gameEl() {
    return document.getElementById('game');
  }

  function isFormControl(el) {
    return !!(el && FORM_TAGS[el.tagName]);
  }

  /* ── 1. 焦点守护 ───────────────────────────────────────────── */
  function focusKeeper() {
    var g = gameEl();
    if (!g) { return; }
    var a = document.activeElement;
    // 用户正在操作滑杆/下拉框时不抢焦点
    if (isFormControl(a)) { return; }
    // 焦点已经在游戏容器里（或其子元素）就不动
    if (a === g || (a && g.contains && g.contains(a))) { return; }
    g.setAttribute('tabindex', '-1');
    try { g.focus({ preventScroll: true }); } catch (e) { try { g.focus(); } catch (e2) {} }
  }

  /* ── 2. 键盘救援 ───────────────────────────────────────────── */
  function rescueKeyboard() {
    var em = window.EJS_emulator;
    if (em) {
      try { em.closeSettingsMenu && em.closeSettingsMenu(); } catch (e) {}
      try { em.closePopup && em.closePopup(); } catch (e) {}
      ['settingsMenu', 'cheatMenu', 'netplayMenu', 'controlMenu'].forEach(function (k) {
        try {
          if (em[k]) { em[k].style.display = 'none'; em[k].setAttribute('hidden', ''); }
        } catch (e) {}
      });
      try { em.currentPopup = null; } catch (e) {}
      // 若之前在「设置」里把键盘输入关掉了，这里恢复
      try { em.settings['keyboardInput'] = 'disabled'; } catch (e) {}
      try { em.allSettings['keyboardInput'] = 'disabled'; } catch (e) {}
      try { em.saveSettings && em.saveSettings(); } catch (e) {}
    }
    var a = document.activeElement;
    if (a && a.blur && !isFormControl(a)) { try { a.blur(); } catch (e) {} }
    focusKeeper();
    var t = typeof showToast === 'function'
      ? function (m) { showToast(m, 'success'); }
      : function (m) { console.log(m); };
    t('已恢复：已关闭模拟器菜单，焦点已回到游戏画面');
  }

  /* ── 3. 状态自检 ───────────────────────────────────────────── */
  function refreshStatus() {
    var el = document.getElementById('game-status');
    if (!el) { return; }
    var em = window.EJS_emulator;
    if (!em) { el.textContent = '正在加载模拟器运行时…'; return; }
    var msg = '';
    try {
      var menuOpen = em.settingsMenu && 'none' !== em.settingsMenu.style.display;
      var popupOpen = em.isPopupOpen && em.isPopupOpen();
      var kbOff = 'enabled' === (em.getSettingValue ? em.getSettingValue('keyboardInput') : null);
      var a = document.activeElement;
      var g = gameEl();
      var focusBad = !(a === g || (a && g && g.contains && g.contains(a)));
      if (!em.started) {
        msg = '正在解压核心并载入 ROM（首次可能需要 20~90 秒），期间按键无效属正常现象。';
      } else if (menuOpen || popupOpen) {
        msg = '⚠️ 模拟器菜单/弹窗处于打开状态，此时键盘输入被整体禁用 —— 点「键盘没反应？点这里」复位。';
      } else if (kbOff) {
        msg = '⚠️ 设置里把「键盘输入」关掉了 —— 点「键盘没反应？点这里」复位。';
      } else if (focusBad) {
        msg = '提示：焦点不在游戏画面上，正在自动交还；也可以直接点一下游戏画面。';
      } else {
        msg = '已就绪：V 投币 → Enter 开始 → ← → 选模式 → Enter 确认 → 选 3 名角色（Z）→ Enter 确认队伍。';
      }
    } catch (e) { msg = ''; }
    el.textContent = msg;
  }

  /* ── 启动绑定 ─────────────────────────────────────────────── */
  function init() {
    var g = gameEl();
    if (g) { g.setAttribute('tabindex', '-1'); }

    var btn = document.getElementById('fix-keyboard');
    if (btn) { btn.addEventListener('click', rescueKeyboard); }

    // 窗口重新获得焦点时把焦点交还游戏
    window.addEventListener('focus', focusKeeper);
    // 在游戏画面内点击时立即聚焦
    if (g) {
      g.addEventListener('mousedown', focusKeeper);
      g.addEventListener('touchstart', focusKeeper);
    }
    // 兜底轮询：即使焦点跑掉也能在 1.5 秒内自愈
    setInterval(focusKeeper, 1500);
    setInterval(refreshStatus, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.rescueKeyboard = rescueKeyboard;
  window.focusGame = focusKeeper;
})();
