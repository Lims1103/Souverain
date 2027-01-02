/* Souverain v11.9 (carte fluide et lisible, ligne de front claire) — service worker minimal.
   Sa présence (avec un gestionnaire fetch) fait partie des critères
   d'installabilité de Chrome. Il ne met rien en cache : le jeu reste
   toujours servi en version fraîche depuis le réseau. Le nom de
   cache change à chaque version pour purger tout ancien cache. */
var SOUVERAIN_CACHE = "souverain-v11.9-carte-fluide-front";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        return name === SOUVERAIN_CACHE ? null : caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function () {
  /* Pas de respondWith : le navigateur va chercher la ressource
     normalement sur le réseau, comme sans service worker. */
});
