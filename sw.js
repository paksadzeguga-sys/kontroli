self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('kontroli').then(k=>k.add('./')).catch(()=>{}));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,G=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.exec(r.url);if(G&&r.method==='GET'&&r.mode==='cors'){e.respondWith(caches.open('kontroli-fonts').then(k=>k.match(r.url).then(c=>{const n=()=>fetch(r).then(x=>{if(x.ok)k.put(r.url,x.clone()).catch(()=>{});return x;});if(!c)return n();if(G[1]==='googleapis')e.waitUntil(n().catch(()=>{}));return c;})));return;}if(r.method!=='GET'||r.cache==='no-store'||new URL(r.url).origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
const u=r.url.split('?')[0],N=fetch(r.url,{cache:'no-cache'}),P=N.then(x=>{if(!x.ok)return;const c=x.clone();return caches.open('kontroli').then(k=>k.put(u,c));}).catch(()=>{});e.waitUntil(P);
e.respondWith(caches.match(u).then(c=>{if(!c)return N;if(/\/h\/[\w-]+\.webp$/.test(u))return c;const g=()=>N.then(x=>x.ok?x:c).catch(()=>c);
return r.mode==='navigate'?Promise.race([P.then(g),new Promise(ok=>setTimeout(()=>ok(c),400))]):g();}));});
