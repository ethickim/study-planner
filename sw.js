// 인터넷이 있으면 새 버전을, 없으면 저장해 둔 버전을 보여 준다
const V='planner-74460581',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "jua-kr.woff2", "jua-latin.woff2", "plex-kr-400.woff2", "plex-kr-700.woff2", "plex-latin-400.woff2", "plex-latin-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('planner-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 if(q.mode==='navigate')e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(s=>s.put('./',c)))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
