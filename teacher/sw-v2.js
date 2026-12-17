/* GDGS Teacher Studio V2 — teacher-only offline cache */
const CACHE='gdgs-teacher-studio-v2-2';
const HOME=new URL('./index.html',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.add(HOME);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('gdgs-teacher-studio-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL('./',self.location.href).pathname))return;if(e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok&&[new URL('./',self.location.href).pathname,new URL(HOME).pathname].includes(u.pathname)){const c=await caches.open(CACHE);await c.put(HOME,r.clone())}return r}catch{if([new URL('./',self.location.href).pathname,new URL(HOME).pathname].includes(u.pathname))return (await caches.match(HOME))||Response.error();return Response.error()}})())}});

