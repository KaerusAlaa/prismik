const V='prismik-1798729120327',J=['index.html'],L=['manifest.webmanifest','icon-192.png','icon-180.png','icon-512.png'],T='text/html; charset=utf-8',ATTENTE="<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><meta name=\"theme-color\" content=\"#17131f\"><title>Prismik</title><style>html{background:#17131f;color:#f4f1f8;font:17px/1.5 -apple-system,system-ui,sans-serif}body{min-height:92vh;margin:0;display:grid;place-content:center;justify-items:center;text-align:center;gap:22px;padding:24px;box-sizing:border-box}p{margin:0;max-width:300px}button{font:inherit;font-weight:700;border:0;border-radius:12px;padding:14px 24px;background:#fff;color:#17131f}</style></head><body><p id=\"p\"></p><button id=\"b\" onclick=\"location.reload()\"></button><script>var f=/^fr/i.test(navigator.language);p.textContent=f?\"Pas de réseau pour l'instant. Le jeu s'ouvrira tout seul dès qu'il revient.\":\"No connection right now. The game will open by itself as soon as it is back.\";b.textContent=f?\"Réessayer\":\"Try again\";addEventListener(\"online\",function(){location.reload()});setTimeout(function(){location.reload()},5000)</script></body></html>";
const txt=t=>{const m=/name="prismik" content="(\d+)"/.exec(t.slice(0,3000));if(m)return+m[1];const v=/Prismik, version (\d+)\.(\d+)(?:\.(\d+))?/.exec(t);return v?v[1]*1e4+v[2]*100+ +(v[3]||0):0};
const lire=async b=>txt(await b.slice(0,3000).text())||txt(await b.text());
const num=async r=>+r.headers.get('x-n')||lire(await r.blob());
const page=(b,n)=>new Response(b,{headers:{'Content-Type':T,'x-n':String(n)}});
const W=ms=>new Promise(r=>setTimeout(r,ms)),vite=(p,ms)=>Promise.race([p.catch(()=>null),W(ms).then(()=>null)]);
// La copie la plus récente, dans quelque cache qu'elle soit
const kept=async()=>{let o=null;for(const k of await caches.keys()){const c=await caches.open(k);for(const u of['index.html','./']){const r=await c.match(u,{ignoreSearch:true});if(!r)continue;const n=await num(r.clone());if(!o||n>o.n)o={r,n}}}return o};
self.addEventListener('install',e=>{const neuf=u=>new Request(u,{cache:'reload'});e.waitUntil(caches.open(V).then(async c=>{await c.addAll(J.map(neuf));await Promise.all(L.map(u=>c.add(neuf(u)).catch(()=>{})))}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(vite((async()=>{const o=await kept(),c=await caches.open(V);if(o)await c.put('index.html',page(await o.r.blob(),o.n));for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})(),8000))});
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  const jeu=q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname),mine=()=>caches.open(V);
  // de : ce qu'on a déjà. essai : la réponse du réseau, comparée à ce qu'on a. net : la même, avec un deuxième essai
  const de=vite(jeu?kept():mine().then(async c=>{const r=await c.match(q.url,{ignoreSearch:true})||await caches.match(q.url,{ignoreSearch:true});return r?{r}:null}),5000);
  const compare=async r=>{if(!r.ok)throw new Error(r.status);const b=await r.blob();if(!jeu){const t=r.headers.get('Content-Type')||'';return{n:1,f:()=>new Response(b,{headers:{'Content-Type':t}})}}const n=await lire(b),o=await vite(de,1000);return o&&o.n>n?{n:0,f:()=>o.r.clone()}:{n,f:()=>page(b,n)}};
  const direct=()=>fetch(u.href,{cache:'no-cache'}),essai=(/^(force-cache|only-if-cached)$/.test(q.cache)?direct():fetch(q)).then(compare),net=essai.catch(()=>W(700).then(direct).then(compare));
  e.waitUntil(net.then(async x=>{if(!x.n)return;const o=jeu&&await de;if(o&&o.n>x.n)return;const c=await mine();await c.put(jeu?'index.html':q.url,x.f())}).catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{
    const garde=()=>de.then(o=>{if(o)ok(o.r.clone())}),t=setTimeout(garde,1500);
    essai.then(x=>{clearTimeout(t);ok(x.f())},()=>{clearTimeout(t);garde()});
    net.then(x=>ok(x.f()),()=>de.then(o=>o?ok(o.r.clone()):jeu?ok(new Response(ATTENTE,{headers:{'Content-Type':T}})):no(new Error('hors ligne'))));
  }));
});
