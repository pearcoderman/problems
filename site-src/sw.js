// Open Problems service worker: works offline for pages you've visited and problems you've saved.
// Scope: __BASE__/ only. (yuzool.com's own worker never touches /problems/.)
const BASE = '__BASE__';
const VERSION = 'op-__BUILD__';
const SAVED = 'op-saved';
const SHELL = [`${BASE}/`, `${BASE}/offline/`, `${BASE}/saved/`, `${BASE}/updates/`, `${BASE}/assets/style.css?v=__BUILD__`, `${BASE}/assets/app.js?v=__BUILD__`,
  `${BASE}/assets/icon.svg`, `${BASE}/assets/icon-192.png`, `${BASE}/problems.json`, `${BASE}/manifest.webmanifest`];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('op-') && k !== VERSION && k !== SAVED).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const timeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

async function page(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await timeout(fetch(req), 5000);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true })) || (await cache.match(`${BASE}/offline/`)) || Response.error();
  }
}
async function asset(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) (await caches.open(VERSION)).put(req, res.clone());
  return res;
}
async function data(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE + '/')) return;
  if (url.pathname === `${BASE}/sw.js`) return;
  if (req.mode === 'navigate') return e.respondWith(page(req));
  if (/\/(assets|og)\//.test(url.pathname)) return e.respondWith(asset(req));
  if (url.pathname.endsWith('.json')) return e.respondWith(data(req));
});

// Saved problems: keep their pages (and their attempts' pages) for offline reading.
self.addEventListener('message', e => {
  const { type, urls } = e.data || {};
  if (!Array.isArray(urls)) return;
  const safe = urls.filter(u => { try { const x = new URL(u, location.origin); return x.origin === location.origin && x.pathname.startsWith(BASE + '/'); } catch { return false; } });
  if (type === 'save') e.waitUntil(caches.open(SAVED).then(c => Promise.all(safe.map(u => c.add(u).catch(() => {})))));
  if (type === 'unsave') e.waitUntil(caches.open(SAVED).then(c => Promise.all(safe.map(u => c.delete(u)))));
});
