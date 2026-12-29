const V='prismik-1798582672196',L=['index.html','manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const key=q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)?'index.html':q.url;
  const kept=()=>caches.match(key,{ignoreSearch:true});
  const net=fetch(q).then(async r=>{if(!r.ok)throw new Error(r.status);const b=await r.blob();return()=>new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'text/html; charset=utf-8'}})});
  e.waitUntil(net.then(f=>caches.open(V).then(c=>c.put(key,f()))).catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{
    const t=setTimeout(()=>kept().then(r=>r&&ok(r)).catch(()=>{}),1500);
    net.then(f=>{clearTimeout(t);ok(f())},()=>{clearTimeout(t);kept().then(r=>r?ok(r):no(new Error('hors ligne')),no)});
  }));
});
