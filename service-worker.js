const CACHE_NAME = 'insearchof-v1';
const STATIC_ASSETS = [
  '/',
  '/favicon.svg',
  '/iso_mark.svg',
  '/qr_placeholder.svg',
  '/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      return caches.open(CACHE_NAME).then((cache) => { cache.put(e.request, res.clone()); return res; });
    })).catch(() => caches.match('/'))
  );
});