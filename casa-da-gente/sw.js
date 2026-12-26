/* Guarda o jogo no aparelho. Com internet, busca a versão nova; sem internet, usa a guardada. */
const C='casa-da-gente',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(e.request,{ignoreSearch:true}),net=fetch(e.request).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!old)return net;
  e.waitUntil(net.catch(()=>{}));
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})())});
