const cacheName='pdr-fog-1.8-'+self.registration.scope;
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./192.png','./512.png','./180.png'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 if(e.request.method==='GET' && e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
};