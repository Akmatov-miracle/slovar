/* страница и иконки открываются из памяти устройства; файлы словаря сохраняет сама страница */
const V='slovar-shell-4f681cece0', SHELL=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('slovar-shell-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request, u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/dict/'))return;
  e.respondWith((async()=>{ const c=await caches.open(V); return (await c.match(r.mode==='navigate'?'./':r))||fetch(r) })()) });
