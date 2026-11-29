// Service worker: permite abrir la app sin conexión.
// - Página y catálogo: primero la red y, sin conexión, la copia guardada.
// - Código, Cesium y tipografías (no cambian sin cambiar de nombre): primero la copia guardada.
// - Fotos de otras webs: la red y, sin conexión, la copia de las rutas descargadas (sendas-offline-v1).
const APP = 'sendas-app-v1';
const OFFLINE = 'sendas-offline-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(APP).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'])).catch(() => {}));
});

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin !== location.origin) {
    if (url.pathname.includes('/storage/v1/object/public/')) {
      e.respondWith(fetch(req).catch(() => caches.open(OFFLINE).then((c) => c.match(req.url)).then((r) => r || Response.error())));
    }
    return;
  }
  if (url.pathname.includes('/offline/')) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('/catalog/routes.json')) {
    // La app (raíz o index.html) se guarda siempre con la misma clave.
    const app = req.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
    const k = app ? './index.html' : req;
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(APP).then((c) => c.put(k, copy)); }
          return res;
        })
        .catch(() => caches.open(APP).then((c) => c.match(k, { ignoreSearch: true })).then((r) => r || Response.error())),
    );
    return;
  }

  e.respondWith(
    caches.open(APP).then((c) => c.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') c.put(req, res.clone());
      return res;
    }))),
  );
});
