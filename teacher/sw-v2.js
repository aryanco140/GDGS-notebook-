/* Teacher-only offline cache; external official paper files are not cached. */
const CACHE='gdgs-teacher-studio-v3-7';
const HOME=new URL('./index.html',self.location.href).href;
const ASSETS=['catalog-1.js','catalog-2.js','catalog-3.js','catalog-4.js','classroom-3d.js','studio-v3.js'].map(s=>new URL(s,self.location.href).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll([HOME,...ASSETS]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('gdgs-teacher-studio-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;const home=[new URL('./',self.location.href).pathname,new URL(HOME).pathname].includes(u.pathname);if(home&&e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await fetch(e.request);if(r.ok)(await caches.open(CACHE)).put(HOME,r.clone());return r}catch{return (await caches.match(HOME))||Response.error()}})())}else if(ASSETS.includes(u.href)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{return (await c.match(e.request))||Response.error()}})())}});
