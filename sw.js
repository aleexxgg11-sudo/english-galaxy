/* Офлайн-оболочка: страница открывается и без интернета. Сначала сеть (чтобы
   новые уроки приходили сразу), при её отсутствии — сохранённая копия. */
/* Поменялись картинки в img/ — увеличить номер, иначе телефоны покажут старые. */
const C='eg-v3',FILES=['./','index.html','firebase-config.js','manifest.webmanifest','icon-192.png','icon-512.png',
 ...['star','coin','arm_mint','body_mint','l1','l2','l3','l4','l5','l6'].map(x=>'img/'+x+'.webp')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/img/')){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r})));return}
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
