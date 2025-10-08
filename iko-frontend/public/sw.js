const CACHE_NAME = 'iko-cache-v1'
const DYNAMIC_CACHE = 'iko-dynamic-v1'
const API_CACHE = 'iko-api-v1'

const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/logo-iko.jpg',
  '/pwa-192x192.png',
  '/pwa-512x512.png'
]

// Install SW
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache')
        return cache.addAll(urlsToCache)
      })
  )
})

// Listen for requests with dynamic caching
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Handle API requests
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      caches.open(API_CACHE).then(cache => {
        return cache.match(request).then(response => {
          const fetchPromise = fetch(request).then(networkResponse => {
            // Cache successful GET requests only
            if (request.method === 'GET' && networkResponse.status === 200) {
              cache.put(request, networkResponse.clone())
            }
            return networkResponse
          })
          return response || fetchPromise
        })
      })
    )
  }
  // Handle static assets
  else if (request.destination === 'image' || request.destination === 'style' || request.destination === 'script') {
    event.respondWith(
      caches.match(request).then(response => {
        return response || fetch(request).then(fetchResponse => {
          return caches.open(DYNAMIC_CACHE).then(cache => {
            cache.put(request, fetchResponse.clone())
            return fetchResponse
          })
        })
      })
    )
  }
  // Handle navigation requests
  else if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() => {
        return caches.match('/index.html')
      })
    )
  }
  // Default cache strategy
  else {
    event.respondWith(
      caches.match(request).then(response => {
        return response || fetch(request).then(fetchResponse => {
          // Cache successful GET responses only
          if (request.method === 'GET' && fetchResponse.status === 200) {
            return caches.open(DYNAMIC_CACHE).then(cache => {
              cache.put(request, fetchResponse.clone())
              return fetchResponse
            })
          }
          return fetchResponse
        })
      })
    )
  }
})

// Update SW with cache cleanup
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME, DYNAMIC_CACHE, API_CACHE]
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName)
          }
        })
      )
    })
  )
})

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync())
  }
})

async function doBackgroundSync() {
  // Implement background sync logic here
  // For example, retry failed API requests
  console.log('Background sync triggered')
}

// Message handling for cache management
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }

  if (event.data && event.data.type === 'CLEAN_CACHE') {
    cleanOldCache()
  }
})

async function cleanOldCache() {
  const cache = await caches.open(DYNAMIC_CACHE)
  const keys = await cache.keys()
  const maxAge = 24 * 60 * 60 * 1000 // 24 hours

  for (const request of keys) {
    const response = await cache.match(request)
    if (response) {
      const date = response.headers.get('date')
      if (date && (Date.now() - new Date(date).getTime()) > maxAge) {
        await cache.delete(request)
      }
    }
  }
}

// Push Notification Event
self.addEventListener('push', function(event) {
  let data = {}
  if (event.data) {
    data = event.data.json()
  }
  const title = data.title || 'IKO Notification'
  const options = {
    body: data.body || 'Vous avez une nouvelle notification.',
    icon: '/logo-iko.jpg',
    badge: '/favicon.ico',
    data: data.url || '/'
  }
  event.waitUntil(
    self.registration.showNotification(title, options)
  )
})

// Notification Click Event
self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(function(clientList) {
      for (const client of clientList) {
        if (client.url === event.notification.data && 'focus' in client) {
          return client.focus()
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data)
      }
    })
  )
})
