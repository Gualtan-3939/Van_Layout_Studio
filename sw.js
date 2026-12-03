const CACHE='van-layout-v88-pwa-1';
const ROOT=new URL('./',self.location.href).href;
const KEY='van-layout-'+ROOT+'-';
const NAME=KEY+CACHE;
const ASSETS=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(ASSETS.map(x=>new Request(new URL(x,ROOT),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(KEY)&&k!==NAME)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;if(r.mode==='navigate'){e.respondWith(caches.open(NAME).then(c=>c.match(new URL('index.html',ROOT))).then(v=>v||fetch(r)));return;}if(ASSETS.some(x=>new URL(x,ROOT).href===r.url))e.respondWith(caches.open(NAME).then(c=>c.match(r)).then(v=>v||fetch(r)));});
