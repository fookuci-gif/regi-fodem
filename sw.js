// Offline gyorsítótár + frissítés: online mindig a legújabb index.html (hálózat először), offline a tárolt
const CACHE='regi-fodem-v1499';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const doc=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  if(doc){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp)).catch(()=>{});return res;}).catch(()=>caches.match('./index.html')));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)));});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();});
