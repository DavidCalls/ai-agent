/* 坚守阵地 (cybersh) — 音频
 * 复刻原版 AudioMgr：4 首 BGM、36 个音效、300ms 节流、fps<20 时不播。
 */
'use strict';

const DOMAudio = window.Audio;
const AudioMgr = {
  DEFAULT_VOLUME: 0.3,
  bgmVolume: 0.3,
  sfxVolume: 0.3,
  lastplaysfxtime: {},
  musicIndex: 0,
  currentBgm: null,
  _audio: {},
  _unlocked: false,

  init() {
    this.bgmVolume = parseFloat(localStorage.getItem('bgmVolume')) || this.DEFAULT_VOLUME;
    this.sfxVolume = parseFloat(localStorage.getItem('sfxVolume')) || this.DEFAULT_VOLUME;
    this.musicIndex = Utils.getRandomInt(0, 4);
  },

  unlock() {
    if (this._unlocked) return;
    this._unlocked = true;
    this.playBgSeq();
  },

  _get(name) {
    if (this._audio[name]) return this._audio[name];
    const a = new DOMAudio(`assets/audio/${name}.mp3`);
    a.preload = 'auto';
    this._audio[name] = a;
    return a;
  },

  playBgm(name) {
    if (this.currentBgm === name) return;
    this.stopBgm();
    const a = this._get(name);
    a.loop = true;
    a.volume = this.bgmVolume;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
    this.currentBgm = name;
  },

  stopBgm() {
    if (this.currentBgm) {
      const a = this._audio[this.currentBgm];
      if (a) { a.pause(); a.currentTime = 0; }
      this.currentBgm = null;
    }
  },

  playBgSeq() {
    this.playBgm('music' + (this.musicIndex % 4 + 1));
  },

  playSFX(name) {
    const now = Utils.getServerTime();
    if (now - (this.lastplaysfxtime[name] || 0) < 300) return;
    const gc = GameController.Instance();
    if (gc && gc.fps && gc.fps < 20) return;
    this.lastplaysfxtime[name] = now;
    const a = this._get(name);
    a.currentTime = 0;
    a.volume = this.sfxVolume;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
  },

  setBgmVolume(v) {
    this.bgmVolume = v;
    localStorage.setItem('bgmVolume', String(v));
    if (this.currentBgm) this._audio[this.currentBgm].volume = v;
  },
  setSfxVolume(v) {
    this.sfxVolume = v;
    localStorage.setItem('sfxVolume', String(v));
  },
};

window.AudioMgr = AudioMgr;
