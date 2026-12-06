const P='customers-egypt-',C=P+'v4',F=['./','./index.html','./manifest.webmanifest'],U=F.map(u=>new URL(u,self.location).href);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(hit=>{
const net=fetch(q).then(r=>{if(r&&r.ok&&U.indexOf(q.url.split('?')[0].split('#')[0])>=0){const cp=r.clone();caches.open(C).then(c=>c.put(q.url.split('?')[0],cp))}return r}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}
return net.then(r=>r||caches.match('./index.html'))}))});
