const C='apex-v13';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:true}),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(old){net.catch(()=>{});return old}return net}))});
