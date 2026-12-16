/* Souverain — service worker, mise a jour automatique.
   IMPORTANT pour chaque future version : changer le nom du cache
   ci-dessous (ex. souverain-v86, souverain-v87...). C'est ce changement
   qui declenche la mise a jour automatique dans l'appli installee. */
const CACHE = 'souverain-v85-embleme-1';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FICHIERS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const estNavigation = e.request.mode === 'navigate';
  e.respondWith(
    fetch(e.request, estNavigation ? { cache: 'no-store' } : undefined)
      .then((reponse) => {
        const copie = reponse.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copie)).catch(() => {});
        return reponse;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
  );
});
