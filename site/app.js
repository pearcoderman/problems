// Small progressive enhancements. Every page works without this file.
(() => {
  // Copy buttons
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const text = b.getAttribute('data-copy');
    const done = () => { const t = b.textContent; b.textContent = 'Copied'; b.classList.add('done'); setTimeout(() => { b.textContent = t; b.classList.remove('done'); }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => {});
  });

  // Filters on list pages
  const box = document.querySelector('[data-filters]');
  const list = document.querySelector('[data-cards]');
  if (!box || !list) return;
  box.hidden = false;
  const cards = [...list.children];
  const q = box.querySelector('[data-q]');
  const chips = [...box.querySelectorAll('.chip')];
  const empty = document.querySelector('[data-empty]');
  const sortSel = box.querySelector('[data-sort]');
  const state = { q: '', tier: new Set(), status: new Set(), sort: 'title' };
  const SORTS = {
    title: (a, b) => a.dataset.title.localeCompare(b.dataset.title),
    needs: (a, b) => (+a.dataset.attempts - +b.dataset.attempts) || a.dataset.title.localeCompare(b.dataset.title),
    attempts: (a, b) => (+b.dataset.attempts - +a.dataset.attempts) || a.dataset.title.localeCompare(b.dataset.title),
    active: (a, b) => b.dataset.active.localeCompare(a.dataset.active) || a.dataset.title.localeCompare(b.dataset.title),
    added: (a, b) => b.dataset.added.localeCompare(a.dataset.added) || a.dataset.title.localeCompare(b.dataset.title),
  };

  try {
    const p = new URLSearchParams(location.search);
    state.q = p.get('q') || '';
    (p.get('tier') || '').split(',').filter(Boolean).forEach(v => state.tier.add(v));
    (p.get('status') || '').split(',').filter(Boolean).forEach(v => state.status.add(v));
    if (SORTS[p.get('sort')]) state.sort = p.get('sort');
  } catch {}
  q.value = state.q;
  if (sortSel) sortSel.value = state.sort;

  function apply() {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    [...cards].sort(SORTS[state.sort]).forEach(c => list.appendChild(c));
    let shown = 0;
    for (const c of cards) {
      const ok = (!state.tier.size || state.tier.has(c.dataset.tier))
        && (!state.status.size || state.status.has(c.dataset.status))
        && words.every(w => c.dataset.text.includes(w));
      c.hidden = !ok;
      if (ok) shown++;
    }
    chips.forEach(ch => ch.setAttribute('aria-pressed', state[ch.dataset.k].has(ch.dataset.v) ? 'true' : 'false'));
    empty.hidden = shown > 0;
    const p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.tier.size) p.set('tier', [...state.tier].join(','));
    if (state.status.size) p.set('status', [...state.status].join(','));
    if (state.sort !== 'title') p.set('sort', state.sort);
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  q.addEventListener('input', () => { state.q = q.value.trim(); apply(); });
  sortSel?.addEventListener('change', () => { state.sort = sortSel.value; apply(); });
  chips.forEach(ch => ch.addEventListener('click', () => {
    const set = state[ch.dataset.k];
    set.has(ch.dataset.v) ? set.delete(ch.dataset.v) : set.add(ch.dataset.v);
    apply();
  }));
  document.querySelector('[data-clear]')?.addEventListener('click', () => {
    state.q = ''; q.value = ''; state.tier.clear(); state.status.clear(); apply();
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== q && !/input|textarea/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); q.focus(); }
  });
  apply();
})();
