const C = 'mfarm-v1', FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const save = res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; };
  if (r.mode === 'navigate') e.respondWith(fetch(r).then(save).catch(() => caches.match('index.html')));
  else e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(save)));
});
