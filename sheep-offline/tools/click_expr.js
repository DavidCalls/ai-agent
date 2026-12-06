(() => {
  // Click one tile by id, waiting for the game's busy lock to clear.
  const id = window.__pickId;
  const sel = '.tile[data-id="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]';
  const el = document.querySelector(sel);
  if (!el) return { ok: false, reason: 'tile not found', id, present: [...document.querySelectorAll('.tile')].map(e => e.dataset.id) };
  if (el.disabled) return { ok: false, reason: 'tile disabled (blocked)', id };
  el.click();
  return { ok: true, id };
})()
