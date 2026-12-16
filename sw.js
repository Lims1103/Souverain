const CACHE='souverain-v95-3';
const FICHIERS=['./','./index.html','./manifest.webmanifest','./embleme-v85-192.png','./embleme-v85-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(e.request,nav?{cache:'no-store'}:undefined).then(r=>{
   const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie)).catch(()=>{});return r;
 }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
