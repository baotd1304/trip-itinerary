const CACHE_VERSION = 'v3';
const APP_CACHE = `trip-iti-app-${CACHE_VERSION}`;
const DATA_CACHE = `trip-iti-data-${CACHE_VERSION}`;
const ASSET_CACHE = `trip-iti-assets-${CACHE_VERSION}`;
const OFFLINE_URL = '/offline.html';
const CACHEABLE_EXTENSIONS = [
    '.css',
    '.js',
    '.jpg',
    '.jpeg',
    '.png',
    '.svg',
    '.webp',
    '.woff',
    '.woff2',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(APP_CACHE).then((cache) =>
            cache.addAll([
                OFFLINE_URL,
                '/manifest.webmanifest',
                '/favicon.svg',
                '/apple-touch-icon.png',
                '/icons/icon-192.png',
                '/icons/icon-512.png',
            ]),
        ),
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) =>
            Promise.all(
                cacheNames
                    .filter((cacheName) => {
                        return cacheName.startsWith('trip-iti-')
                            && ![APP_CACHE, DATA_CACHE, ASSET_CACHE].includes(cacheName);
                    })
                    .map((cacheName) => caches.delete(cacheName)),
            ),
        ),
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    if (url.origin !== self.location.origin) {
        return;
    }

    if (request.method !== 'GET') {
        event.respondWith(
            fetch(request)
                .then(async (response) => {
                    if (url.pathname === '/logout' || url.pathname === '/login') {
                        await clearPrivateCaches();
                    }

                    return response;
                })
                .catch(() =>
                    new Response(
                    JSON.stringify({
                        message: 'Offline: writing data is unavailable.',
                        offline: true,
                    }),
                    {
                        status: 503,
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    },
                    ),
                ),
        );
        return;
    }

    if (request.mode === 'navigate') {
        event.respondWith(networkFirstNavigation(request));
        return;
    }

    const isAsset = CACHEABLE_EXTENSIONS.some((extension) => url.pathname.endsWith(extension))
        || url.pathname.startsWith('/build/');

    if (isAsset) {
        event.respondWith(cacheFirst(request, ASSET_CACHE));
        return;
    }

    event.respondWith(networkFirstData(request));
});

self.addEventListener('push', (event) => {
    let payload = {};

    try {
        payload = event.data ? event.data.json() : {};
    } catch (error) {
        payload = {};
    }

    const title = payload.title || 'Trip Iti';
    const options = {
        body: payload.body || 'Ban co thong bao moi.',
        icon: payload.icon || '/icons/icon-192.png',
        badge: payload.badge || '/icons/icon-192.png',
        data: {
            ...(payload.data || {}),
            url: payload.data?.url || '/',
        },
        tag: payload.tag || 'trip-iti',
        renotify: payload.renotify,
        requireInteraction: payload.requireInteraction,
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    const targetUrl = event.notification.data?.url || '/';

    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
            const matchingClient = windowClients.find((client) => client.url.includes(targetUrl));

            if (matchingClient) {
                return matchingClient.focus();
            }

            return clients.openWindow(targetUrl);
        }),
    );
});

async function networkFirstNavigation(request) {
    try {
        const response = await fetch(request);

        if (response.ok) {
            const cache = await caches.open(DATA_CACHE);
            await cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        const cache = await caches.open(DATA_CACHE);
        const cached = await cache.match(request);

        if (cached) {
            return cached;
        }

        const offlineCache = await caches.open(APP_CACHE);
        return await offlineCache.match(OFFLINE_URL);
    }
}

async function networkFirstData(request) {
    try {
        const response = await fetch(request);

        if (response.ok) {
            const cache = await caches.open(DATA_CACHE);
            await cache.put(request, response.clone());
        }

        return response;
    } catch (error) {
        const cache = await caches.open(DATA_CACHE);
        const cached = await cache.match(request);

        if (cached) {
            return cached;
        }

        throw error;
    }
}

async function clearPrivateCaches() {
    await caches.delete(DATA_CACHE);
}

async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);

    if (cached) {
        return cached;
    }

    const response = await fetch(request);

    if (response.ok) {
        await cache.put(request, response.clone());
    }

    return response;
}
