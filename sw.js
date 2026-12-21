// Rede primeiro; se cair a internet, usa a última versão guardada.
const C = 'poppi-v10'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return
  e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, y))) } return x })
    .catch(async () => (await caches.match(r)) || (r.mode === 'navigate' && (await caches.match('./'))) || Response.error()))
})
