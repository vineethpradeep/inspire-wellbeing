/*
 * Offline fallback for public content only. Booking, account, membership and API
 * requests always use the network and are never written to a cache.
 */
const VERSION = 'iw-v3';
const OFFLINE_URL = '/offline';
const PUBLIC_PAGES = ['/', '/about', '/services', '/workshops', '/community', '/gallery'];
const isPublicPage = (path) => PUBLIC_PAGES.includes(path) || path.startsWith('/services/');
// Video is left to the browser: it is large and fetched in ranges, which a cache cannot store.
const isStaticAsset = ({ pathname, searchParams }) =>
  pathname.startsWith('/_next/static/') ||
  (pathname.startsWith('/assets/') && !pathname.startsWith('/assets/videos/')) ||
  // Resized copies of this site's own pictures.
  (pathname === '/_next/image' && (searchParams.get('url') || '').startsWith('/assets/'));

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(VERSION);
      const response = await fetch(OFFLINE_URL, { cache: 'reload' });
      const html = await response.clone().text();
      await cache.put(OFFLINE_URL, response);
      // Store the styles and scripts the offline page needs.
      const assets = [...new Set(html.match(/\/_next\/static\/[^"'\\ )]+\.(?:css|js|woff2)/g) || [])];
      await Promise.allSettled([...assets, '/assets/images/horizon.svg'].map((url) => cache.add(url)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('Authorization') || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(VERSION);
        try {
          const response = await fetch(request);
          if (response.ok && !url.search && isPublicPage(url.pathname)) await cache.put(url.pathname, response.clone());
          return response;
        } catch {
          const saved = isPublicPage(url.pathname) ? await cache.match(url.pathname) : undefined;
          return saved || (await cache.match(OFFLINE_URL)) || Response.error();
        }
      })(),
    );
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(VERSION);
        const saved = await cache.match(request);
        if (saved) return saved;
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      })(),
    );
  }
});
