// Service worker 365PlayZone: hry a úvod fungují i bez internetu.
// Stránky (HTML) se berou přednostně ze sítě, aby se hned ukázala nová verze; bez spojení z cache.
// Ostatní soubory (ikony, manifest, skripty) se berou z cache a na pozadí se aktualizují.
// Při každé změně souborů zvyšte číslo verze v CACHE, aby se nová data nahrála všem uživatelům.
const CACHE = 'pz-v4';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './hry/sudoku.html',
  './hry/solitaire.html',
  './hry/hadi.html',
  './hry/pexeso.html',
  './hry/prsi.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  event.respondWith(isPage ? networkFirst(req) : staleWhileRevalidate(req));
});

// stránky: nejdřív síť (čerstvý obsah), bez spojení poslední uložená verze
function networkFirst(req) {
  return caches.open(CACHE).then(cache =>
    fetch(req)
      .then(res => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      })
      .catch(() => cache.match(req).then(hit => hit || cache.match('./index.html')))
  );
}

// ostatní soubory: nejdřív cache, na pozadí se stáhne novější verze
function staleWhileRevalidate(req) {
  return caches.open(CACHE).then(cache =>
    cache.match(req).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
}
