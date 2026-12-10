// SPDX-License-Identifier: AGPL-3.0-only
// Droneteori © 2026 Stian Ertvåg – https://droneteori.ertvag.no
// Service worker: gjør at Droneteori kan installeres og brukes uten nett.
// Henter alltid nyeste versjon når du er på nett, og bruker lagret kopi når du ikke er det.
const CACHE='droneteori-v1';
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png','icons/favicon.svg'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin) return;
  e.respondWith(
    fetch(req).then(res=>{
      if(res.ok){
        const copy=res.clone();
        caches.open(CACHE).then(async c=>{
          // Fjern eldre versjoner av samme fil (for eksempel questions.json?v=…)
          if(url.search) for(const k of await c.keys()){const u=new URL(k.url);if(u.pathname===url.pathname&&u.search!==url.search)c.delete(k)}
          c.put(req,copy);
        });
      }
      return res;
    }).catch(()=>caches.match(req).then(r=>r||caches.match(req,{ignoreSearch:true})).then(r=>r||(req.mode==='navigate'?caches.match('index.html'):Response.error())))
  );
});
