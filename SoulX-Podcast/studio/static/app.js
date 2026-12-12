'use strict';

/* ==========================================================================
   声间 Studio · 前端逻辑
   ========================================================================== */

const $ = (id) => document.getElementById(id);

const state = {
  voices: [], jobs: [], models: {}, settings: {},
  selected: ['', ''], dialogue: [],
  pendingSlot: 0, recording: null, stream: null, captureSession: 0,
  chunks: [], audioFile: null, previewURL: null,
  scriptBusy: false, pollBusy: false, currentJob: null,
  opener: null, recordTimer: null, recordStartedAt: 0,
  statsShown: false,
};

const accents = [['mandarin', '普通话'], ['sichuan', '四川话'], ['henan', '河南话'], ['cantonese', '粤语']];
const statusNames = { queued: '等待制作', running: '正在制作', completed: '已完成', failed: '生成失败' };


/* ---------- 自绘玻璃下拉 ---------- */

const CHEVRON = '<svg class="picker-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

let activePicker = null;   // 同时只开一个下拉

function closeActivePicker() {
  if (activePicker) activePicker.close();
}

function createPicker(select) {
  const host = select.parentElement;
  select.classList.add('picker-native');
  select.setAttribute('aria-hidden', 'true');
  select.tabIndex = -1;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'picker-button';
  button.setAttribute('role', 'combobox');
  button.setAttribute('aria-haspopup', 'listbox');
  button.setAttribute('aria-expanded', 'false');
  const value = document.createElement('span');
  value.className = 'picker-value';
  button.append(value);
  button.insertAdjacentHTML('beforeend', CHEVRON);

  const list = document.createElement('ul');
  list.className = 'picker-list';
  list.setAttribute('role', 'listbox');
  list.hidden = true;

  // 定位容器：列表相对它绝对定位
  const wrap = document.createElement('div');
  wrap.className = 'picker';
  wrap.append(button, list);
  host.append(wrap);

  let cursor = -1;
  let open = false;

  const options = () => [...select.options];

  const paint = () => {
    const current = select.value;
    value.textContent = select.selectedOptions[0]?.textContent || select.options[0]?.textContent || '';
    list.replaceChildren();
    const items = options();
    if (!items.length) {
      const empty = document.createElement('li');
      empty.className = 'picker-empty';
      empty.textContent = '暂无可选项';
      list.append(empty);
      return;
    }
    items.forEach((option, index) => {
      const item = document.createElement('li');
      item.className = 'picker-option';
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', option.selected ? 'true' : 'false');
      if (option.disabled) item.setAttribute('aria-disabled', 'true');
      item.textContent = option.textContent;
      item.addEventListener('click', () => {
        if (option.disabled) return;
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        close();
      });
      list.append(item);
    });
  };

  const move = (delta) => {
    const items = [...list.querySelectorAll('.picker-option:not([aria-disabled="true"])')];
    if (!items.length) return;
    items.forEach((item) => item.classList.remove('is-cursor'));
    cursor = (cursor + delta + items.length) % items.length;
    const target = items[cursor];
    target.classList.add('is-cursor');
    target.scrollIntoView({ block: 'nearest' });
  };

  const openList = () => {
    if (open) return;
    closeActivePicker();
    activePicker = api;
    open = true;
    cursor = Math.max(0, [...list.children].findIndex((item) => item.getAttribute('aria-selected') === 'true'));
    paint();
    list.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    // 空间不够就向上弹
    list.classList.toggle('is-up', list.getBoundingClientRect().bottom > window.innerHeight - 12);
  };

  const close = () => {
    if (!open) return;
    open = false;
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    list.classList.remove('is-up');
    if (activePicker === api) activePicker = null;
  };

  const api = { sync: () => { paint(); }, close, element: wrap };

  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (open) close(); else openList();
  });
  button.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) { openList(); move(event.key === 'ArrowDown' ? 1 : -1); }
      else move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (open) {
        const item = list.querySelector('.is-cursor');
        if (item) item.click();
      } else openList();
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') close();
  });
  select.addEventListener('change', () => paint());
  new MutationObserver(paint).observe(select, { childList: true, attributes: true, attributeFilter: ['disabled'] });

  paint();
  return api;
}

function mountPickers() {
  const pickers = new Map();
  document.querySelectorAll('select').forEach((select) => {
    pickers.set(select.id, createPicker(select));
  });
  // 全局只挂一个：点到别处关闭当前下拉
  document.addEventListener('pointerdown', (event) => {
    if (!activePicker) return;
    const wrap = activePicker.element;
    if (wrap && !wrap.contains(event.target)) closeActivePicker();
  });
  return pickers;
}

const pickers = mountPickers();

/* ---------- 通用工具 ---------- */

function node(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}

function icon(name, cls = 'icon') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

function errorAt(id, message = '') {
  const el = $(id);
  el.textContent = message;
  el.hidden = !message;
}

function announce(message) {
  const live = $('live-status');
  if (live) live.textContent = message;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ---------- 外观：浅色 / 苹果黑 ---------- */

const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');

function isDarkTheme() {
  const saved = document.documentElement.getAttribute('data-theme');
  return saved ? saved === 'dark' : themeQuery.matches;
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme) root.setAttribute('data-theme', theme);
  else root.removeAttribute('data-theme');
  const dark = isDarkTheme();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? '#131316' : '#F2F2F7');
  const toggle = $('theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    toggle.setAttribute('aria-label', dark ? '切换到浅色外观' : '切换到深色外观');
  }
}

function toggleTheme() {
  const root = document.documentElement;
  const next = isDarkTheme() ? 'light' : 'dark';
  // 淡入淡出，避免亮度硬跳
  root.classList.add('theme-fade');
  applyTheme(next);
  try { localStorage.setItem('studio-theme', next); } catch (error) { /* 隐私模式忽略 */ }
  setTimeout(() => root.classList.remove('theme-fade'), 380);
}

function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.hidden = false;
  el.classList.remove('is-leaving');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => {
      el.hidden = true;
      el.classList.remove('is-leaving');
    }, 220);
  }, 3200);
}

/* 乱码解码：数字先乱跳，再逐位定格成正确值 */
function scrambleTo(el, target, format) {
  if (!el) return;
  const final = String(format(target));
  if (prefersReducedMotion()) { el.textContent = final; return; }
  const cells = [...final];
  const numeric = cells.map((ch) => ch >= '0' && ch <= '9');
  const lockAt = cells.map((_, i) => 8 + i * 3);
  let frame = 0;
  const last = lockAt.length ? lockAt[lockAt.length - 1] : 0;
  const tick = () => {
    frame += 1;
    let out = '';
    for (let i = 0; i < cells.length; i += 1) {
      if (!numeric[i] || frame >= lockAt[i]) { out += cells[i]; continue; }
      out += '0123456789'[Math.floor(Math.random() * 10)];
    }
    el.textContent = out;
    if (frame < last + 2) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

function duration(seconds) {
  const n = Math.max(0, Math.round(Number(seconds) || 0));
  return n < 60 ? `${n} 秒` : `${Math.floor(n / 60)} 分 ${n % 60} 秒`;
}

function seconds(value) {
  const n = Number(value) || 0;
  return n < 10 ? `${n.toFixed(1)} 秒` : `${Math.round(n)} 秒`;
}

/* 每段耗时：合成到一半就能看到哪一段最慢 */
function timingRow(job) {
  const turns = Array.isArray(job.turn_timings) ? job.turn_timings : [];
  if (!turns.length) return null;
  const wrap = node('div', 'timing-row');
  const total = Number(job.synthesis_seconds) || turns.reduce((sum, t) => sum + (Number(t.total_s) || 0), 0);
  const head = node('div', 'timing-head');
  head.append(
    node('span', '', `合成耗时 ${duration(total)}`),
    node('span', '', `${turns.length} 段`),
  );
  wrap.append(head);

  const list = node('ol', 'timing-list');
  const legend = node('li', 'timing-item timing-legend');
  legend.append(
    node('span', 'timing-label', '段落 · LLM · 声码器'),
    node('span', 'timing-total', '合计'),
  );
  list.append(legend);
  for (const turn of turns) {
    const item = node('li', 'timing-item');
    const parts = [
      `${Number(turn.index) + 1}`,
      `LLM ${seconds(turn.llm_s)}`,
      `声码 ${seconds(turn.flow_s)}`,
    ];
    item.append(node('span', 'timing-label', parts.join(' · ')));
    item.append(node('span', 'timing-total', seconds(turn.total_s)));
    list.append(item);
  }
  wrap.append(list);
  return wrap;
}

async function api(path, options = {}) {
  const config = { ...options };
  if (config.body && !(config.body instanceof FormData)) {
    config.headers = { 'Content-Type': 'application/json' };
    config.body = JSON.stringify(config.body);
  }
  const response = await fetch(path, config);
  let data;
  try { data = await response.json(); } catch { throw new Error('本地服务返回了无法读取的结果，请检查服务状态。'); }
  if (!response.ok) {
    let detail = data.detail || data.error;
    if (Array.isArray(detail)) detail = detail.map((x) => x.msg || '').join('；');
    throw new Error(typeof detail === 'string' ? detail : `请求未完成（${response.status}），请重试。`);
  }
  return data;
}

function busy(button, active) {
  if (!button) return;
  button.classList.toggle('is-busy', active);
  button.setAttribute('aria-busy', active ? 'true' : 'false');
}

/* ---------- 弹窗 ---------- */

function openDialog(dialog, opener) {
  state.opener = opener || document.activeElement;
  dialog.showModal();
  const first = dialog.querySelector('input:not([type="hidden"])')
    || dialog.querySelector('select')
    || dialog.querySelector('textarea')
    || dialog.querySelector('button');
  if (first) first.focus();
}

function wireDialog(dialogId) {
  const dialog = $(dialogId);
  dialog.addEventListener('close', () => {
    const opener = state.opener;
    state.opener = null;
    if (opener && document.contains(opener)) opener.focus();
  });
}

/* 录音弹窗聚焦：部分 WebKit 内核在 showModal() 时不派发 open 事件，
   因此在 showModal() 之后同步聚焦一次。 */
function focusVoiceName() {
  const input = $('voice-name');
  if (input && typeof input.focus === 'function') input.focus();
}

/* ---------- 渲染：设置与模型 ---------- */

function applySettings(settings) {
  state.settings = settings || {};
  const hint = $('api-hint');
  hint.replaceChildren();
  if (state.settings.has_key && state.settings.base_url && state.settings.model) {
    hint.textContent = `文案模型已配置 · ${state.settings.model}`;
  } else {
    hint.append(document.createTextNode('尚未配置文案 API，可先手写对话，或 '));
    const button = node('button', '', '前往设置');
    button.type = 'button';
    button.onclick = () => openDialog($('settings-dialog'), button);
    hint.append(button);
  }
}

function renderModels() {
  for (let i = 0; i < 2; i += 1) {
    const select = $(`accent-s${i + 1}`);
    const selected = select.value || 'mandarin';
    select.replaceChildren();
    for (const [value, label] of accents) {
      const option = node('option', '', label + (value !== 'mandarin' && !state.models.dialect ? '（未安装）' : ''));
      option.value = value;
      option.disabled = value !== 'mandarin' && !state.models.dialect;
      select.append(option);
    }
    select.value = selected !== 'mandarin' && !state.models.dialect ? 'mandarin' : selected;
    pickers.get(select.id)?.sync();
  }
  const modelState = $('model-state');
  modelState.textContent = state.models.base
    ? `普通话模型就绪${state.models.dialect ? ' · 方言模型就绪' : ' · 方言模型未安装'}`
    : '普通话模型未就绪，请先安装模型后再生成。';
  modelState.classList.toggle('unavailable', !state.models.base);
  $('synthesize').disabled = !state.models.base;
}

/* ---------- 渲染：主播 ---------- */

function removeVoice(voice) {
  const index = state.voices.findIndex((v) => String(v.id) === String(voice.id));
  if (index >= 0) state.voices.splice(index, 1);
  state.selected = state.selected.map((id) => (String(id) === String(voice.id) ? '' : id));
  renderVoices();
}

function renderVoices() {
  const root = $('speaker-slots');
  root.replaceChildren();
  for (let i = 0; i < 2; i += 1) {
    const card = node('div', 'speaker-card' + (i ? ' slot-2' : ''));

    const top = node('div', 'speaker-top');
    top.append(node('span', 'avatar', i ? '二' : '一'));
    const title = node('div');
    title.append(node('strong', '', i ? '主播二' : '主播一'), node('small', '', i ? '回应、提问，让观点碰撞' : '开启话题，分享你的观点'));
    top.append(title);
    card.append(top);

    const select = node('select');
    select.setAttribute('aria-label', `选择主播${i + 1}的声音`);
    const empty = node('option', '', '选择一个声音');
    empty.value = '';
    select.append(empty);
    for (const voice of state.voices) {
      const option = node('option', '', voice.name);
      option.value = voice.id;
      select.append(option);
    }
    select.value = state.selected[i] || '';
    select.onchange = () => { state.selected[i] = select.value; renderVoices(); };
    card.append(select);
    pickers.set(select.id, createPicker(select));

    const voice = state.voices.find((v) => String(v.id) === String(state.selected[i]));
    if (voice) {
      card.classList.add('is-selected');
      const audio = node('audio');
      audio.controls = true;
      audio.preload = 'none';
      audio.src = voice.audio_url || `/api/voices/${encodeURIComponent(voice.id)}/audio`;
      audio.setAttribute('aria-label', `${voice.name}参考声音`);
      card.append(audio, node('p', 'voice-detail', `${duration(voice.duration)} · ${voice.transcript}`));

      const actions = node('div', 'voice-actions');
      const badge = node('span', 'voice-badge' + (i ? ' slot-2' : ''));
      badge.append(icon('check'), document.createTextNode('已选择'));
      actions.append(badge);
      if (!voice.builtin) {
        const remove = node('button', 'voice-remove');
        remove.type = 'button';
        remove.append(icon('trash'), document.createTextNode('删除'));
        remove.setAttribute('aria-label', `删除音色 ${voice.name}`);
        remove.onclick = async () => {
          if (!window.confirm(`删除音色「${voice.name}」？该操作不可撤销。`)) return;
          remove.disabled = true;
          try {
            await api(`/api/voices/${encodeURIComponent(voice.id)}`, { method: 'DELETE' });
            removeVoice(voice);
            toast('音色已删除');
          } catch (error) {
            remove.disabled = false;
            errorAt('connection-error', error.message);
          }
        };
        actions.append(remove);
      }
      card.append(actions);
    }

    const add = node('button', 'add-voice');
    add.type = 'button';
    add.append(icon('mic'), document.createTextNode('上传 / 录制声音'));
    add.onclick = () => { state.opener = add; openVoice(i); };
    card.append(add);

    // 聚光：光斑跟着指针走
    if (!prefersReducedMotion()) {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    }

    root.append(card);
  }
}

/* ---------- 渲染：编辑器 ---------- */

const LONG_TURN = 90;   // 单段超过这个字数，模型会赶着念完，语调会平掉

function updateCounts() {
  $('line-count').textContent = `${state.dialogue.length} 段对话`;
  $('char-count').textContent = `${state.dialogue.reduce((n, line) => n + line.text.trim().length, 0)} 字`;
  const long = state.dialogue.filter((line) => line.text.trim().length > LONG_TURN).length;
  const warning = $('script-warning');
  warning.hidden = !long;
  warning.textContent = long
    ? `有 ${long} 段超过 ${LONG_TURN} 字，长句会被赶着念完，语气会变平。拆短一点试试。`
    : '';
}

function renderEditor() {
  const editor = $('dialogue-editor');
  editor.replaceChildren();
  if (!state.dialogue.length) {
    const empty = node('div', 'empty-editor');
    const wave = node('div', 'empty-wave');
    wave.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 13; i += 1) wave.append(node('i'));
    empty.append(
      wave,
      node('div', '', '一段好对话，从一个话题开始。'),
      node('div', '', '生成对话，或点击下方添加，自己写下开场。'),
    );
    editor.append(empty);
  }
  state.dialogue.forEach((line, index) => {
    const row = node('div', 'dialogue-line');
    const speaker = node('button', `line-speaker${line.speaker === 'S2' ? ' s2' : ''}`, line.speaker);
    speaker.type = 'button';
    speaker.title = '点击切换发言主播';
    speaker.setAttribute('aria-label', `第 ${index + 1} 段，${line.speaker} 发言，点击切换主播`);
    speaker.onclick = () => { line.speaker = line.speaker === 'S1' ? 'S2' : 'S1'; renderEditor(); };

    const text = node('textarea', 'line-content');
    text.value = line.text;
    text.rows = 3;
    text.placeholder = '写下这位主播要说的话…';
    text.setAttribute('aria-label', `第 ${index + 1} 段对话`);
    text.oninput = () => { line.text = text.value; updateCounts(); };

    const tools = node('div', 'line-tools');
    const length = node('span', 'line-len');
    const remove = node('button', 'delete-line');
    remove.type = 'button';
    remove.setAttribute('aria-label', `删除第 ${index + 1} 段`);
    remove.append(icon('close'));
    remove.onclick = () => { state.dialogue.splice(index, 1); renderEditor(); };

    const paintLength = () => {
      const size = line.text.trim().length;
      length.textContent = size ? `${size} 字` : '';
      length.classList.toggle('is-long', size > LONG_TURN);
    };
    paintLength();
    text.addEventListener('input', paintLength);

    tools.append(length, remove);
    row.append(speaker, text, tools);
    editor.append(row);
  });
  updateCounts();
}

/* ---------- 渲染：作品 ---------- */

function progressPercent(value) {
  const n = Number(value) || 0;
  return Math.min(100, Math.max(0, n));
}

function progressRow(job) {
  const wrap = node('div', 'progress-row');
  const progress = node('progress', 'job-progress');
  progress.max = 100;
  if (job.progress !== null && job.progress !== undefined) progress.value = progressPercent(job.progress);
  progress.setAttribute('aria-label', '合成进度');
  const value = node('span', 'progress-value', job.progress === null || job.progress === undefined ? '—' : `${Math.round(progressPercent(job.progress))}%`);
  wrap.append(progress, value);
  return wrap;
}

function renderJobs() {
  const history = $('job-history');
  $('history-count').textContent = state.jobs.length;
  if (state.jobs.length) history.querySelector('.history-empty')?.remove();
  const existing = new Map([...history.querySelectorAll('.episode-card')].map((card) => [card.dataset.jobId, card]));
  for (const [id, card] of existing) if (!state.jobs.some((job) => String(job.id) === id)) card.remove();
  if (!state.jobs.length && !history.querySelector('.history-empty')) {
    const empty = node('div', 'history-empty');
    empty.append(node('div', 'disc'), node('div', '', '这里，留给你的第一期播客。'), node('div', '', '生成完成后，就能试听和下载。'));
    history.append(empty);
  }

  for (const [index, job] of state.jobs.entries()) {
    const signature = JSON.stringify(job);
    const previous = existing.get(String(job.id));
    if (previous?.dataset.signature === signature) continue;

    const card = node('article', 'episode-card');
    card.dataset.jobId = String(job.id);
    card.dataset.signature = signature;
    card.append(node('h3', '', job.title || '未命名的对话'));

    const meta = node('div', 'job-meta');
    const date = new Date(job.created_at);
    meta.append(
      node('span', '', Number.isNaN(date.valueOf()) ? '' : date.toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })),
      node('span', `job-status${job.status === 'failed' ? ' failed' : ''}`, statusNames[job.status] || job.status),
    );
    card.append(meta);

    if (job.status === 'running' || job.status === 'queued') {
      card.append(progressRow(job), node('p', 'helper', job.stage || statusNames[job.status]));
    }
    if (job.status === 'failed') card.append(node('p', 'job-error-detail', job.error || '生成未完成，请检查本地模型与参考声音后重试。'));
    const timing = timingRow(job);
    if (timing) card.append(timing);
    if (job.status === 'completed') {
      const audio = node('audio');
      audio.controls = true;
      audio.preload = 'metadata';
      audio.src = job.audio_url || `/api/jobs/${encodeURIComponent(job.id)}/audio`;
      audio.setAttribute('aria-label', `${job.title || '播客'}试听`);
      card.append(audio);
    }

    const actions = node('div', 'history-actions');
    if (job.status === 'completed') {
      const download = node('a', '');
      download.href = job.audio_url || `/api/jobs/${encodeURIComponent(job.id)}/audio`;
      download.download = `${job.title || '播客'}.wav`;
      download.append(icon('download'), document.createTextNode(`下载音频${job.duration ? ` · ${duration(job.duration)}` : ''}`));
      actions.append(download);
    }
    const load = node('button', '');
    load.type = 'button';
    load.append(icon('load'), document.createTextNode('载入文案'));
    load.onclick = () => {
      if (state.dialogue.some((x) => x.text.trim()) && !window.confirm('载入这期作品的文案？当前编辑内容会被替换。')) return;
      state.dialogue = (job.dialogue || []).map((line) => ({ speaker: line.speaker, text: line.text }));
      $('episode-title').value = job.title || '未命名的对话';
      if (Array.isArray(job.voice_ids)) state.selected = job.voice_ids.map(String);
      if (Array.isArray(job.accents)) {
        job.accents.forEach((value, i) => {
          if (value === 'mandarin' || state.models.dialect) $(`accent-s${i + 1}`).value = value;
        });
      }
      renderEditor();
      renderVoices();
      toast('已载入作品文案');
    };
    actions.append(load);
    card.append(actions);

    if (previous) previous.replaceWith(card);
    else history.insertBefore(card, history.children[index] || null);
  }
  history.style.setProperty('--grid-flow', '1');

  const current = state.jobs.find((job) => job.id === state.currentJob)
    || state.jobs.find((job) => ['queued', 'running'].includes(job.status));
  $('current-job').replaceChildren();
  $('current-job').hidden = !current;
  $('step-production').classList.toggle('is-running', state.jobs.some((job) => ['queued', 'running'].includes(job.status)));

  if (current) {
    const box = node('div', 'current-job-inner');
    const detail = current.status === 'failed'
      ? current.error
      : current.status === 'completed'
        ? '音频已保存，可在「我的作品」试听。'
        : current.stage || '任务已交给本地模型。你可以继续编辑下一期。';
    box.append(node('strong', '', statusNames[current.status] || current.status), node('p', '', detail));
    if (['running', 'queued'].includes(current.status)) box.append(progressRow(current));
    $('current-job').append(box);
  }
}

/* ---------- 启动数据 ---------- */

function applyBootstrap(data) {
  state.voices = data.voices || [];
  state.jobs = data.jobs || [];
  state.models = data.models || {};
  applySettings(data.settings);
  renderModels();
  renderVoices();
  renderJobs();
  scrambleTo($('stat-count'), data.stats?.completed || 0, (n) => String(n));
  scrambleTo($('stat-duration'), data.stats?.seconds || 0, (s) => `累计生成 ${duration(s)}`);
}

async function bootstrap() {
  try {
    applyBootstrap(await api('/api/bootstrap'));
    errorAt('connection-error');
  } catch (error) {
    errorAt('connection-error', `无法连接本地创作服务：${error.message}`);
  }
}

/* ==========================================================================
   录音区
   该区域会被 tests/recorder-race.cjs 抽取到无 document/window 的沙箱中执行，
   因此只能使用 $、state、URL、File、navigator、MediaRecorder 与标准内建对象。
   ========================================================================== */

function stopTracks(stream = state.stream) {
  if (stream) stream.getTracks().forEach((track) => track.stop());
  if (state.stream === stream) state.stream = null;
}

function clearPreview() {
  if (state.previewURL) URL.revokeObjectURL(state.previewURL);
  state.previewURL = null;
  $('voice-preview').removeAttribute('src');
  $('voice-preview').hidden = true;
}

function setAudio(file) {
  clearPreview();
  state.audioFile = file;
  state.previewURL = URL.createObjectURL(file);
  $('voice-preview').src = state.previewURL;
  $('voice-preview').hidden = false;
}

function beginRecordTimer() {
  endRecordTimer();
  state.recordStartedAt = Date.now();
  if (typeof setInterval !== 'function') return;
  state.recordTimer = setInterval(() => {
    const seconds = Math.max(0, Math.floor((Date.now() - state.recordStartedAt) / 1000));
    $('record-timer').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }, 500);
}

function endRecordTimer() {
  if (state.recordTimer && typeof clearInterval === 'function') clearInterval(state.recordTimer);
  state.recordTimer = null;
  $('record-timer').hidden = true;
}

function openVoice(slot) {
  invalidateCapture();
  state.pendingSlot = slot;
  state.audioFile = null;
  clearPreview();
  $('voice-form').reset();
  errorAt('voice-error');
  $('record-state').textContent = '上传清晰、连续的人声录音，建议 5–20 秒。';
  $('record-label').textContent = '开始录音';
  $('record-meter').classList.remove('is-recording');
  $('record-timer').hidden = true;
  $('voice-dialog').showModal();
  if (typeof focusVoiceName === 'function') focusVoiceName();
}

function stopRecording() {
  if (state.recording?.state === 'recording') state.recording.stop();
  stopTracks();
  $('record-label').textContent = '开始录音';
  $('record-button').classList.remove('recording');
  $('record-meter').classList.remove('is-recording');
  endRecordTimer();
}

function invalidateCapture() {
  state.captureSession += 1;
  stopRecording();
  state.recording = null;
  $('record-button').disabled = false;
}

$('voice-dialog').addEventListener('close', () => {
  invalidateCapture();
  clearPreview();
  state.audioFile = null;
});

$('choose-file').onclick = () => $('voice-file').click();

$('voice-file').onchange = () => {
  const file = $('voice-file').files[0];
  if (!file) return;
  invalidateCapture();
  setAudio(file);
  $('record-state').textContent = `已选择 ${file.name}，请试听并填写逐字文本。`;
  errorAt('voice-error');
};

$('record-button').onclick = async () => {
  if (state.recording?.state === 'recording') { stopRecording(); return; }
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    errorAt('voice-error', '当前浏览器不支持录音，请使用新版 Chrome / Safari，或上传音频文件。');
    return;
  }
  invalidateCapture();
  const session = state.captureSession;
  errorAt('voice-error');
  $('record-button').disabled = true;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (session !== state.captureSession || !$('voice-dialog').open) { stopTracks(stream); return; }
    state.stream = stream;
    const recorder = new MediaRecorder(stream);
    state.recording = recorder;
    const chunks = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
    recorder.onstop = () => {
      // A stopped recorder may finish after a file selection or another recording.
      // Always release its own tracks, and only publish audio for its active session.
      stopTracks(stream);
      if (session !== state.captureSession || !$('voice-dialog').open || !chunks.length) return;
      const type = recorder.mimeType || chunks[0].type || 'audio/webm';
      const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : 'webm';
      setAudio(new File(chunks, `recording.${ext}`, { type }));
      $('record-state').textContent = '录音已结束，请试听并填写刚才说的每一句话。';
    };
    recorder.onerror = () => {
      stopTracks(stream);
      if (session !== state.captureSession) return;
      invalidateCapture();
      errorAt('voice-error', '录音中断，请重新录音或选择音频文件。');
    };
    recorder.start();
    $('record-label').textContent = '结束录音';
    $('record-button').classList.add('recording');
    $('record-meter').classList.add('is-recording');
    $('record-timer').hidden = false;
    $('record-timer').textContent = '00:00';
    beginRecordTimer();
    $('record-state').textContent = '正在录音…说完后点击「结束录音」。';
  } catch (error) {
    if (stream) stopTracks(stream);
    if (session !== state.captureSession) return;
    errorAt('voice-error', error.name === 'NotAllowedError'
      ? '麦克风权限未开启。请在浏览器中允许麦克风访问，或上传音频文件。'
      : `无法开始录音：${error.message}`);
  } finally {
    if (session === state.captureSession) $('record-button').disabled = false;
  }
};

/* ==========================================================================
   录音区结束
   ========================================================================== */

$('voice-form').onsubmit = async (event) => {
  event.preventDefault();
  errorAt('voice-error');
  if (state.recording?.state === 'recording') { errorAt('voice-error', '请先结束录音，再试听并保存。'); return; }
  if (!state.audioFile) { errorAt('voice-error', '请先选择音频文件或录制一段声音。'); return; }
  const transcript = $('voice-transcript').value.trim();
  if (!transcript) { errorAt('voice-error', '请填写与录音一致的逐字文本。'); return; }
  const form = new FormData();
  form.append('file', state.audioFile);
  form.append('name', $('voice-name').value.trim());
  form.append('transcript', transcript);
  const button = $('save-voice');
  button.disabled = true;
  busy(button, true);
  button.querySelector('.button-label').textContent = '正在处理声音…';
  try {
    const voice = await api('/api/voices', { method: 'POST', body: form });
    state.voices.push(voice);
    state.selected[state.pendingSlot] = String(voice.id);
    renderVoices();
    $('voice-dialog').close();
    toast('声音已保存');
  } catch (error) {
    errorAt('voice-error', error.message);
  } finally {
    button.disabled = false;
    busy(button, false);
    button.querySelector('.button-label').textContent = '保存声音';
  }
};

/* ---------- 设置 ---------- */

function openSettings() {
  $('api-base').value = state.settings.base_url || 'https://api.openai.com/v1';
  $('api-model').value = state.settings.model || '';
  $('api-key').value = '';
  $('clear-key').checked = false;
  $('key-state').textContent = state.settings.has_key ? '已保存 Key，留空会保留现有值。' : '尚未保存 Key，填写后即可生成文案。';
  errorAt('settings-error');
  openDialog($('settings-dialog'), document.activeElement);
}

$('settings-open').onclick = openSettings;

$('settings-form').onsubmit = async (event) => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  busy(button, true);
  errorAt('settings-error');
  try {
    const result = await api('/api/settings', {
      method: 'POST',
      body: {
        base_url: $('api-base').value.trim(),
        model: $('api-model').value.trim(),
        api_key: $('api-key').value,
        clear_key: $('clear-key').checked,
      },
    });
    applySettings(result.settings || result);
    $('api-key').value = '';
    $('settings-dialog').close();
    toast('文案 API 设置已保存');
  } catch (error) {
    errorAt('settings-error', error.message);
  } finally {
    button.disabled = false;
    busy(button, false);
  }
};

$('settings-dialog').addEventListener('close', () => { $('api-key').value = ''; });

document.querySelectorAll('[data-close]').forEach((button) => {
  button.onclick = () => $(button.dataset.close).close();
});

/* ---------- 编辑器操作 ---------- */

$('add-line').onclick = () => {
  state.dialogue.push({ speaker: state.dialogue.at(-1)?.speaker === 'S1' ? 'S2' : 'S1', text: '' });
  renderEditor();
  const editor = $('dialogue-editor');
  editor.lastElementChild?.querySelector('textarea')?.focus();
};

$('demo-button').onclick = async () => {
  const button = $('demo-button');
  button.disabled = true;
  errorAt('connection-error');
  try {
    const voices = await api('/api/voices/demo', { method: 'POST' });
    for (const voice of voices) {
      const index = state.voices.findIndex((v) => String(v.id) === String(voice.id));
      if (index < 0) state.voices.push(voice);
      else state.voices[index] = voice;
    }
    state.selected = voices.slice(0, 2).map((v) => String(v.id));
    renderVoices();
    if (!state.dialogue.some((line) => line.text.trim())) {
      $('episode-title').value = '声间的第一句问候';
      state.dialogue = [
        { speaker: 'S1', text: '你好，欢迎收听今天的播客。' },
        { speaker: 'S2', text: '大家好，我们开始吧。' },
      ];
      renderEditor();
    }
    toast('示例声音已就绪，可以直接生成播客');
  } catch (error) {
    errorAt('connection-error', error.message);
  } finally {
    button.disabled = false;
  }
};

$('generate-script').onclick = async () => {
  errorAt('script-error');
  if (!state.settings.has_key || !state.settings.model || !state.settings.base_url) {
    errorAt('script-error', '请先在「文案 API 设置」中填写服务地址、模型和 Key；也可以直接手写对话。');
    openSettings();
    return;
  }
  const topic = $('topic').value.trim();
  if (!topic) { errorAt('script-error', '先写下这期想聊的话题。'); $('topic').focus(); return; }
  if (state.dialogue.some((line) => line.text.trim()) && !window.confirm('生成新对话会替换当前文案，继续吗？')) return;

  const button = $('generate-script');
  const label = button.querySelector('.button-label');
  button.disabled = true;
  busy(button, true);
  label.textContent = '正在写对话…';
  const original = JSON.stringify(state.dialogue);
  try {
    const result = await api('/api/script', {
      method: 'POST',
      body: {
        topic,
        minutes: Number($('minutes').value),
        style: $('style').value,
        speaker_names: ['主播一', '主播二'],
        accents: [$('accent-s1').value, $('accent-s2').value],
      },
    });
    if (!Array.isArray(result.dialogue) || !result.dialogue.length
      || result.dialogue.some((line) => !['S1', 'S2'].includes(line.speaker) || typeof line.text !== 'string' || !line.text.trim())) {
      throw new Error('写作服务没有返回有效对话，请调整话题后重试。');
    }
    if (JSON.stringify(state.dialogue) !== original && !window.confirm('等待期间文案已被编辑。是否用新生成的对话替换？')) return;
    state.dialogue = result.dialogue.map((line) => ({ speaker: line.speaker, text: line.text }));
    $('episode-title').value = result.title || '未命名的对话';
    renderEditor();
    toast('对话已生成，可以逐段修改');
  } catch (error) {
    errorAt('script-error', error.message);
  } finally {
    button.disabled = false;
    busy(button, false);
    label.textContent = '生成对话';
  }
};

$('synthesize').onclick = async () => {
  errorAt('job-error');
  if (!state.selected[0] || !state.selected[1]) { errorAt('job-error', '请先为两位主播各选择一个声音。'); return; }
  if (!state.dialogue.length || state.dialogue.some((line) => !line.text.trim())) {
    errorAt('job-error', '请填写对话内容，并删除空白段落。');
    return;
  }
  const button = $('synthesize');
  const label = button.querySelector('.button-label');
  button.disabled = true;
  busy(button, true);
  label.textContent = '正在提交…';
  try {
    const job = await api('/api/jobs', {
      method: 'POST',
      body: {
        title: $('episode-title').value.trim() || '未命名的对话',
        voice_ids: [...state.selected],
        accents: [$('accent-s1').value, $('accent-s2').value],
        dialogue: state.dialogue.map((line) => ({ ...line })),
        temperature: Number($('expressiveness').value),
      },
    });
    state.currentJob = job.id;
    state.jobs.unshift(job);
    renderJobs();
    announce(`《${job.title}》已提交制作`);
    toast('制作任务已提交，完成后可在作品中试听');
  } catch (error) {
    errorAt('job-error', error.message);
  } finally {
    button.disabled = !state.models.base;
    busy(button, false);
    label.textContent = '生成播客';
  }
};

/* ---------- 轮询 ---------- */

async function pollJobs() {
  if (state.pollBusy) return;
  state.pollBusy = true;
  try {
    const jobs = await api('/api/jobs');
    const oldActive = new Set(state.jobs.filter((job) => ['queued', 'running'].includes(job.status)).map((job) => job.id));
    const completed = jobs.some((job) => job.status === 'completed' && oldActive.has(job.id));
    const changed = JSON.stringify(state.jobs) !== JSON.stringify(jobs);
    state.jobs = jobs;
    if (changed) renderJobs();
    if (completed) {
      await bootstrap();
      announce('播客已完成，可以试听');
      toast('播客已完成，可以试听了');
    }
    errorAt('connection-error');
  } catch (error) {
    errorAt('connection-error', `无法更新制作状态：${error.message}`);
  } finally {
    state.pollBusy = false;
  }
}

/* ---------- 拖拽上传 ---------- */

function wireDropZone() {
  const box = $('recording-box');
  if (!box) return;
  const stop = (event) => { event.preventDefault(); event.stopPropagation(); };
  ['dragenter', 'dragover'].forEach((name) => box.addEventListener(name, (event) => {
    stop(event);
    box.classList.add('is-dragging');
  }));
  ['dragleave', 'dragend'].forEach((name) => box.addEventListener(name, (event) => {
    stop(event);
    box.classList.remove('is-dragging');
  }));
  box.addEventListener('drop', (event) => {
    stop(event);
    box.classList.remove('is-dragging');
    const file = event.dataTransfer?.files?.[0];
    if (!file) return;
    invalidateCapture();
    setAudio(file);
    $('record-state').textContent = `已选择 ${file.name}，请试听并填写逐字文本。`;
    errorAt('voice-error');
  });
}

/* ---------- 步骤导航 ---------- */

function setActiveStep(id) {
  document.querySelectorAll('.step-link').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.target === id);
  });
}

function wireSteps() {
  const links = [...document.querySelectorAll('.step-link')];
  links.forEach((link) => {
    link.onclick = () => {
      const target = document.getElementById(link.dataset.target);
      if (!target) return;
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      setActiveStep(link.dataset.target);
    };
  });

  // 滚动时高亮当前阶段：取"顶部已越过导航线"的最靠后一段
  const sections = [...document.querySelectorAll('.stage[data-step]')];
  if (!sections.length) return;
  const line = 168;   // 顶栏 + 步骤导航的高度
  let ticking = false;
  const update = () => {
    ticking = false;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= line) current = section;
    }
    setActiveStep(current.id);
  };
  const schedule = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
}

/* ---------- 快捷键 ---------- */

function wireShortcuts() {
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      const tag = document.activeElement?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      event.preventDefault();
      $('synthesize').click();
    }
  });
}

/* ---------- 启动 ---------- */

$('theme-toggle').onclick = toggleTheme;
themeQuery.addEventListener('change', () => {
  if (!document.documentElement.getAttribute('data-theme')) applyTheme(null);
});
applyTheme(document.documentElement.getAttribute('data-theme'));

wireDialog('settings-dialog');
wireDialog('voice-dialog');
wireSteps();
wireDropZone();
wireShortcuts();
renderEditor();
renderVoices();
renderJobs();
bootstrap();
setInterval(pollJobs, 2000);
// 折射在 DOM 就绪后自动接管；这里补一次，确保动态内容也被扫到
if (window.LiquidGlassRefraction) window.LiquidGlassRefraction.refresh();
