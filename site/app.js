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

// ---------- app features: offline, saved problems, updates dot, install, share ----------
(() => {
  const BASE = document.body.dataset.base || '';
  const store = {
    get(k, d) { try { const v = localStorage.getItem('op:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('op:' + k, JSON.stringify(v)); } catch {} },
  };

  // Service worker (offline reading). Scope is this site's folder only.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register(`${BASE}/sw.js`, { scope: `${BASE}/` }).catch(() => {});
  }
  const toWorker = msg => navigator.serviceWorker?.ready.then(r => r.active?.postMessage(msg)).catch(() => {});

  // Save / unsave a problem.
  const saved = () => store.get('saved', []);
  document.querySelectorAll('[data-save]').forEach(b => {
    const id = b.dataset.save;
    const urls = (() => { try { return JSON.parse(b.dataset.saveUrls).map(u => BASE + u); } catch { return []; } })();
    const paint = () => { const on = saved().includes(id); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('span').textContent = on ? 'Saved' : 'Save'; };
    paint();
    b.addEventListener('click', () => {
      const list = saved();
      const on = list.includes(id);
      store.set('saved', on ? list.filter(x => x !== id) : [id, ...list]);
      toWorker({ type: on ? 'unsave' : 'save', urls });
      paint();
    });
  });

  // The Saved page: built here from problems.json.
  const listEl = document.querySelector('[data-saved-list]');
  if (listEl) {
    const ids = saved();
    const empty = document.querySelector('[data-saved-empty]');
    if (!ids.length) empty.hidden = false;
    else fetch(`${BASE}/problems.json`).then(r => r.json()).then(data => {
      const byId = Object.fromEntries(data.problems.map(p => [p.id, p]));
      const fieldName = Object.fromEntries(data.fields.map(f => [f.id, f.name]));
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const items = ids.map(id => byId[id]).filter(Boolean);
      if (!items.length) { empty.hidden = false; return; }
      listEl.innerHTML = items.map(p => `<li class="card"><a href="${BASE}/p/${esc(p.id)}/"><span class="card-meta">${esc(fieldName[p.field] || p.field)} <span class="badge t-${esc(p.tier)}">${esc(p.tier[0].toUpperCase() + p.tier.slice(1))}</span></span><span class="card-title">${esc(p.title)}</span><span class="card-sum">${esc(p.summary)}</span><span class="card-foot">${p.attempts ? p.attempts + (p.attempts === 1 ? ' attempt' : ' attempts') : 'No attempts yet'}</span></a></li>`).join('');
    }).catch(() => { empty.hidden = false; });
  }

  // A dot on Updates when something moved since the last visit to that page.
  const tab = document.querySelector('[data-updates-tab]');
  if (location.pathname.startsWith(`${BASE}/updates/`)) store.set('seenUpdates', new Date().toISOString().slice(0, 10));
  else if (tab) {
    const seen = store.get('seenUpdates', null);
    if (seen) fetch(`${BASE}/updates.json`).then(r => r.json()).then(list => { if (list.some(e => e.date > seen)) tab.querySelector('.dot').hidden = false; }).catch(() => {});
    else store.set('seenUpdates', new Date().toISOString().slice(0, 10));
  }

  // Install: Android/desktop Chrome gives a prompt; iPhone needs Share → Add to Home Screen.
  let deferred = null;
  const card = document.querySelector('[data-install]');
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; if (card) card.hidden = false; });
  document.querySelector('[data-install-btn]')?.addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; card.hidden = true; });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone;
  if (ios) document.querySelectorAll('[data-install-ios]').forEach(el => { el.hidden = false; });

  // Share: the phone's share sheet where there is one, otherwise copy the link.
  document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', async () => {
    const url = b.dataset.share, text = b.dataset.shareText || document.title;
    if (navigator.share) { try { await navigator.share({ title: document.title, text, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); const t = b.textContent; b.textContent = 'Link copied'; setTimeout(() => { b.textContent = t; }, 1600); } catch {}
  }));
})();

// Videos load only when tapped (privacy-enhanced YouTube).
document.querySelectorAll('[data-yt]').forEach(box => box.querySelector('button')?.addEventListener('click', () => {
  const id = box.dataset.yt;
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = 'Video';
  box.replaceChildren(f);
}));
