// Heartlingz Photobooth service worker (v5): runs the whole booth with no internet.
const VERSION = 'heartlingz-v5-live3s-30fps';
const SHELL = ['./', './index.html'];
const EXTRA = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
// Optional local copies of libraries (drop files into /vendor to bundle them; missing files are simply skipped)
const OPTIONAL = [];
// Online-only assets we keep after the first visit
const CROSS = [
  'https://cdn.jsdelivr.net/npm/qrious@4.0.2/dist/qrious.min.js',
  'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js',
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
];
const CROSS_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

async function precache() {
  const cache = await caches.open(VERSION);
  await cache.addAll(SHELL);
  await Promise.allSettled(EXTRA.map(u => cache.add(u)));   // a missing icon never blocks installing the offline worker
  await Promise.allSettled(OPTIONAL.map(u => cache.add(u)));
  await Promise.allSettled(CROSS.map(async u => {
    const res = await fetch(u, { mode: 'no-cors' });
    if (res && (res.ok || res.type === 'opaque')) await cache.put(u, res);
  }));
}

self.addEventListener('install', e => {
  e.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'precache') e.waitUntil(precache().catch(() => {}));
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fonts + library CDNs: cache first, remember on first successful load
  if (url.origin !== location.origin) {
    if (!CROSS_HOSTS.includes(url.hostname)) return;
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      } catch {
        return Response.error();
      }
    })());
    return;
  }

  // The app itself: open instantly from cache, refresh quietly in the background
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const isNav = req.mode === 'navigate';
    const key = isNav ? './index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res && res.ok) cache.put(key, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(network); return cached; }
    const res = await network;
    if (res) return res;
    return isNav ? (await cache.match('./index.html')) || Response.error() : Response.error();
  })());
});
