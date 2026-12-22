const V = 'ito-v46', F = ['./', 'index.html', 'three.module.js', 'OrbitControls.js', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.startsWith('ito-v')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith((async () => { const c = await caches.open(V);
    try { const t = new AbortController(), to = setTimeout(() => t.abort(), 6000); const r = await fetch(e.request, { signal: t.signal }); clearTimeout(to); if (r.ok) c.put('index.html', r.clone()); return r; } catch (x) { return (await c.match('index.html')) || Response.error(); } })()); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
