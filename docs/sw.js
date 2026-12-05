// HintaTutka Storefront & Studio — Network-First Service Worker
const CACHE_NAME = 'hintatutka-store-v11-1';
const ASSETS = [
    './',
    './index.html',
    './studio.html',
    './manifest.webmanifest',
    './screenshots/01-price-verdict.svg',
    './screenshots/02-vehicle-charts.svg',
    './screenshots/03-eu-crossborder.svg',
    './screenshots/04-used-arbitrage.svg',
    './screenshots/05-pc-deconstructor.svg',
    './screenshots/06-price-alerts.svg',
    './screenshots/fi/01-price-verdict.svg',
    './screenshots/fi/02-vehicle-charts.svg',
    './screenshots/fi/03-eu-crossborder.svg',
    './screenshots/fi/04-used-arbitrage.svg',
    './screenshots/fi/05-pc-deconstructor.svg',
    './screenshots/fi/06-price-alerts.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        ))
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
                }
                return response;
            })
            .catch(() => caches.match(event.request))
    );
});
