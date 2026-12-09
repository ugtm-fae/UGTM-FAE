/* Replaces the old offline worker of ugtm-fae.github.io/UGTM-FAE/: removes itself and its cache, then opens the same page on the new address. */
const NEW='https://ugtm-fae-taounate.org';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'})){const u=new URL(c.url);c.navigate(NEW+(u.pathname.replace(/^\/UGTM-FAE/i,'')||'/')+u.search+u.hash)}
})())});
