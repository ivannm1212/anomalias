const C = 'anomalias-v1'
const A = ['./', './index.html', './manifest.webmanifest', './icon.svg']
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(A))); self.skipWaiting() })
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))))
  self.clients.claim()
})
// Red primero (siempre la versión nueva); sin internet, usa lo guardado.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(
    fetch(e.request).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); return res })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  )
})
