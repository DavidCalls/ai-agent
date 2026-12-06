/* Exact MP3 files recovered from the selected local game cache; no oscillator substitutes. */
(function (root) {
  'use strict';
  const scriptURL = document.currentScript?.src || document.baseURI;
  const base = new URL('assets/audio/', scriptURL);
  const files = new Set(['music/main_music','music/game_begin','music/game_cycle','sound/clickBlock','sound/crush','sound/levelInit','sound/combo','sound/almost_fail','sound/meet_bottom','sound/danger_all_eliminate','sound/reveal_four','sound/block_bricks','sound/transitFont','sound/moveOut','sound/blockRandom']);
  const aliases = {moveOut:'sound/moveOut',blockRandom:'sound/blockRandom', click:'sound/clickBlock', clickBlock:'sound/clickBlock', crush:'sound/crush', match:'sound/crush', levelInit:'sound/levelInit', combo:'sound/combo', almost_fail:'sound/almost_fail', meet_bottom:'sound/meet_bottom', danger_all_eliminate:'sound/danger_all_eliminate', reveal_four:'sound/reveal_four', block_bricks:'sound/block_bricks', transitFont:'sound/transitFont' };
  const listeners = new Set(), effects = new Set();
  let enabled = true, unlocked = false, desired = null, current = null, version = 0, paused = false, crossFading = false, lastError = '', lastEffect = '', effectsStarted = 0;
  const status = () => ({ enabled, unlocked, paused, desiredMusic:desired, musicTrack:current?.dataset.track || null, musicPlaying:!!current && !current.paused && !current.ended, musicTime:current?.currentTime || 0, musicDuration:Number.isFinite(current?.duration) ? current.duration : 0, activeEffects:effects.size, effectsStarted, lastEffect, lastError });
  function emit() { const value = status(); for (const fn of listeners) { try { fn(value); } catch (e) { console.warn('音频状态回调失败', e); } } document.dispatchEvent(new CustomEvent('sheep-audio-status', { detail:value })); }
  function failure(name, error) { if (error?.name === 'AbortError') return false; lastError = error?.name === 'NotAllowedError' ? '浏览器暂未允许声音，请点击画面或音量按钮。' : '原版音频无法播放：' + name + (error?.message ? '（' + error.message + '）' : ''); emit(); return false; }
  function media(name, music = false) {
    const el = new Audio(new URL(name + '.mp3', base).href); el.preload = 'auto'; el.hidden = true; el.dataset.track = name; el.volume = music ? .65 : .85;
    if (music) el.dataset.sheepMusic = 'true';
    el.addEventListener('error', () => failure(name, new Error('媒体错误 ' + (el.error?.code || 'unknown'))));
    document.body.append(el); return el;
  }
  function discard(el) { if (!el) return; el.pause(); el.removeAttribute('data-sheep-music'); el.remove(); }
  async function attempt(el) { if (!enabled || paused) return false; try { await el.play(); emit(); return true; } catch (e) { return failure(el.dataset.track, e); } }
  function stopCurrent() { version++; discard(current); current = null; crossFading = false; }
  function startTrack(name, loop, stamp) {
    if (!enabled || !unlocked || paused || stamp !== version) return Promise.resolve(false);
    const el = media(name, true); el.loop = loop; current = el; crossFading = false;
    if (name === 'music/game_begin') {
      const switchToLoop = () => { if (current !== el || stamp !== version || crossFading || !enabled || paused) return; crossFading = true; const next = media('music/game_cycle', true); next.loop = true; next.volume = 0;
        attempt(next).then(ok => {
          if (!ok || stamp !== version || !enabled || paused) { discard(next); crossFading = false; return; }
          current = next; el.removeAttribute('data-sheep-music'); const start = performance.now();
          function fade(now) { if (stamp !== version || !enabled || paused) { discard(el); if (current !== next) discard(next); return; } const t = Math.min(1, (now - start) / 80); next.volume = .65 * t; el.volume = .65 * (1 - t); if (t < 1) requestAnimationFrame(fade); else { discard(el); crossFading = false; emit(); } }
          requestAnimationFrame(fade);
        });
      };
      el.addEventListener('ended', switchToLoop, { once:true });
      function tick() { if (current !== el || stamp !== version || !enabled) return; if (!paused && Number.isFinite(el.duration) && el.duration > 0 && el.duration - el.currentTime <= .08) switchToLoop(); if (current === el) requestAnimationFrame(tick); }
      requestAnimationFrame(tick);
    }
    return attempt(el);
  }
  function music(context) {
    if (context !== 'home' && context !== 'game' && context !== null) { lastError = '未知音乐场景：' + context; emit(); return Promise.resolve(false); }
    const changed = desired !== context; desired = context;
    if (!changed && current) return attempt(current);
    stopCurrent(); emit(); if (!context || !enabled || !unlocked || paused) return Promise.resolve(false);
    return startTrack(context === 'home' ? 'music/main_music' : 'music/game_begin', context === 'home', version);
  }
  function unlock() {
    if (!enabled) return Promise.resolve(false); unlocked = true; emit();
    if (current) return attempt(current);
    if (desired) return startTrack(desired === 'home' ? 'music/main_music' : 'music/game_begin', desired === 'home', version);
    return Promise.resolve(true);
  }
  function play(name) {
    name = aliases[name] || String(name).replace(/^audio\//, '').replace(/\.mp3$/, '');
    if (!files.has(name) || name.startsWith('music/')) { lastError = '此原版音效未恢复：' + name; emit(); return Promise.resolve(false); }
    if (!enabled || paused) return Promise.resolve(false);
    unlocked = true; const el = media(name); effects.add(el); lastEffect = name;
    function done() { effects.delete(el); discard(el); emit(); } el.addEventListener('ended', done, { once:true }); el.addEventListener('error', done, { once:true });
    // Keep rapid repeated clicks audible, while bounding concurrent decoder work.
    if (effects.size > 8) { const oldest = effects.values().next().value; effects.delete(oldest); discard(oldest); }
    return attempt(el).then(ok => { if (ok) { effectsStarted++; emit(); } else done(); return ok; });
  }
  function setEnabled(value) { const next = !!value; if (next === enabled) return; enabled = next;
    if (!enabled) { stopCurrent(); for (const el of effects) discard(el); effects.clear(); }
    else if (unlocked && desired && !paused) startTrack(desired === 'home' ? 'music/main_music' : 'music/game_begin', desired === 'home', version);
    emit();
  }
  function setPaused(value) { paused = !!value; if (current) current.volume = .65; if (paused) { current?.pause(); for (const el of effects) el.pause(); } else if (enabled && unlocked) { if (current) attempt(current); else if (desired) startTrack(desired === 'home' ? 'music/main_music' : 'music/game_begin', desired === 'home', version); } emit(); }
  document.addEventListener('pointerdown', () => { if (enabled && !unlocked) unlock(); }, { capture:true });
  document.addEventListener('keydown', () => { if (enabled && !unlocked) unlock(); }, { capture:true });
  root.SheepAudio = { setEnabled, unlock, music, play, setPaused, getStatus:status, onStatus(fn) { listeners.add(fn); fn(status()); return () => listeners.delete(fn); }, available:Object.freeze([...files]) };
})(globalThis);
