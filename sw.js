// Atlas Personalizare – aduce pozele din Google Drive (prin scriptul Apps Script, cu parolă).
// Nu păstrează nimic pentru offline: pozele stau doar în memorie cât timp aplicația e deschisă.
const DIRS = /\/(img|thumb|slides|mine)\/([A-Za-z0-9_-]+)\.(webp|jpg)$/;
const BATCH = 12, PARALLEL = 4;
let cfg; const mem = new Map(); let queue = [], timer = null, running = 0;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);   // golește cache-ul versiunii vechi offline
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'cfg') { cfg = undefined; mem.clear(); } });

const readCfg = () => new Promise(res => {
  const q = indexedDB.open('atlas-cfg', 1);
  q.onupgradeneeded = () => q.result.createObjectStore('kv');
  q.onerror = () => res(null);
  q.onsuccess = () => { const r = q.result.transaction('kv').objectStore('kv').get('cfg'); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); };
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  const m = u.pathname.match(DIRS);
  if (m) e.respondWith(pic(m[1] + '/' + m[2]));
});

function pic(key) {
  if (mem.has(key)) return Promise.resolve(new Response(mem.get(key)));
  return new Promise(resolve => { queue.push({ key, resolve }); if (!timer) timer = setTimeout(pump, 25); });
}
function pump() {
  timer = null;
  while (queue.length && running < PARALLEL) {
    const part = queue.splice(0, BATCH); running++;
    load(part).finally(() => { running--; if (queue.length) pump(); });
  }
}
const fail = (status, text) => new Response(text || '', { status: status || 404 });
async function load(part) {
  if (cfg === undefined) cfg = await readCfg();
  if (!cfg || !cfg.api || !cfg.p) return part.forEach(x => x.resolve(fail(401)));
  const keys = [...new Set(part.map(x => x.key))];
  try {
    const r = await fetch(cfg.api, { method: 'POST', body: JSON.stringify({ a: 'pics', p: cfg.p, keys }) });
    const j = await r.json();
    if (j.err) return part.forEach(x => x.resolve(fail(j.err === 'auth' ? 401 : 500)));
    for (const x of part) {
      const f = j.files && j.files[x.key];
      if (!f) { x.resolve(fail(404)); continue; }
      const bin = atob(f.b64), a = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      const blob = new Blob([a], { type: f.type || 'image/webp' });
      if (mem.size > 400) mem.delete(mem.keys().next().value);
      mem.set(x.key, blob);
      x.resolve(new Response(blob, { headers: { 'Content-Type': blob.type, 'Cache-Control': 'no-store' } }));
    }
  } catch (e) { part.forEach(x => x.resolve(fail(503))); }
}
