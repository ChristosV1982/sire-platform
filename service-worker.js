const CACHE_NAME = 'sire2-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './app.js',
  './style.css',
  './sire_questions_all_columns_named.json',
  './print.js',
  './icon-192.png',
  './icon-512.png'
  // add any other assets you need to cache!
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
