const C='apex-v19';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(self.registration.scope))return;
const model=q.url.includes('.glb')||q.url.endsWith('data.js');
e.respondWith(caches.open(C).then(async c=>{const old=await c.match(q,{ignoreSearch:true});if(model&&old)return old;
try{const r=await fetch(q,model?{}:{cache:'no-cache'});if(r.ok)c.put(q,r.clone());return r}catch(x){if(old)return old;throw x}}))});
