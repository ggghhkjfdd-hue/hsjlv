/* static/js/sw.js - very small service worker for offline caching */
const CACHE_NAME = 'mashhadati-v1';
const ASSETS = [
    '/',
    '/static/css/variables.css',
    '/static/css/components.css',
    '/static/js/main.js'
];

self.addEventListener('install', (e) => {
    e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});
self.addEventListener('fetch', (e) => {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
