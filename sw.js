const CACHE_NAME = 'bdc-vault-v5.0.0';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './login.html',
  './portal.html',
  './admin.html',
  './bills.html',
  './apply.html',
  './reset.html',
  './styles.css',
  './app.js',
  './pwa.js',
  './icon.svg',
  './manifest.json'
];

// Install Event
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

// Skip waiting message listener
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});

// Activate Event: purge all obsolete caches immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keyList) => Promise.all(
        keyList.map((key) => (key !== CACHE_NAME ? caches.delete(key) : Promise.resolve()))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch Event: Never cache version.json; Network-First for HTML/JS/CSS; Cache-First for icons/manifest
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Bypass all external origins (Google Apps Script, Firebase, Fonts, CDNs)
  if (url.origin !== self.location.origin) {
    return;
  }

  // NEVER cache version.json (prevents ?t= cache bloat and guarantees fresh version checks)
  if (url.pathname.endsWith('/version.json') || url.pathname === 'version.json') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  const isAppShellAsset =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css');

  // Normalize cache key by stripping query parameters for app shell assets
  const cleanCacheKey = new Request(url.origin + url.pathname, { method: 'GET' });

  if (isAppShellAsset) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanCacheKey, copy)).catch(() => {});
          }
          return networkResponse;
        })
        .catch(() => caches.match(cleanCacheKey))
    );
    return;
  }

  event.respondWith(
    caches.match(cleanCacheKey).then((cachedResponse) => {
      if (cachedResponse) {
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            caches.open(CACHE_NAME).then((cache) => cache.put(cleanCacheKey, networkResponse)).catch(() => {});
          }
        }).catch(() => {});
        return cachedResponse;
      }
      return fetch(event.request);
    })
  );
});
