const CACHE = 'toyrace-v1'

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(['./', 'manifest.webmanifest']))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

// Serve from cache right away and refresh the cache in the background, so a
// reload without reception still works and a redeploy shows up on the next load.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(event.request, { ignoreSearch: true })
      const fresh = fetch(event.request)
        .then(response => {
          if (response.ok) cache.put(event.request, response.clone())
          return response
        })
        .catch(() => cached)
      return cached ?? fresh
    })
  )
})
