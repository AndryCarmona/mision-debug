// Vite supplies VERSION and FILES from the production output.
const prefix = `mision-debug:${self.registration.scope}:`
const cacheName = prefix + VERSION
const indexUrl = new URL('index.html', self.registration.scope).href

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(FILES.map(file => new Request(
      new URL(file, self.registration.scope), { cache: 'reload' },
    )))
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys
      .filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const key = event.request.mode === 'navigate' ? indexUrl : event.request
    return (await cache.match(key)) ?? fetch(event.request)
  })())
})
