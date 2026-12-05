const CACHE='van-layout-v98-pwa-1';
const ROOT=new URL('./',self.location.href).href;
const KEY='van-layout-'+ROOT+'-';
const NAME=KEY+CACHE;
const ASSETS=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable.png'];
const SIZES={"index.html": 125370, "manifest.json": 624, "icon-192.png": 8594, "icon-512.png": 18737, "icon-maskable.png": 18737};
let loaded=0,total=Object.values(SIZES).reduce((a,b)=>a+b,0);
async function report(type='UPDATE_PROGRESS'){for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(c.url.startsWith(ROOT))c.postMessage({type,loaded,total});}
self.addEventListener('install',e=>e.waitUntil((async()=>{try{const cache=await caches.open(NAME);await report();for(const asset of ASSETS){const req=new Request(new URL(asset,ROOT),{cache:'reload'});const res=await fetch(req);if(!res.ok)throw Error('HTTP '+res.status);const copy=res.clone();const reader=res.body?.getReader();let count=0;if(reader){while(true){const {done,value}=await reader.read();if(done)break;count+=value.byteLength;loaded+=value.byteLength;await report();}}else{count=(await res.arrayBuffer()).byteLength;loaded+=count;await report();}await cache.put(req,copy);total+=count-SIZES[asset.slice(2)];await report();} loaded=total;await report(); }catch(err){await caches.delete(NAME);await report('UPDATE_FAILED');throw err;}})()));
self.addEventListener('message',e=>{if(e.data?.type==='GET_PROGRESS')e.source?.postMessage({type:'UPDATE_PROGRESS',loaded,total});});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(KEY)&&k!==NAME)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;if(r.mode==='navigate'){e.respondWith(caches.open(NAME).then(c=>c.match(new URL('index.html',ROOT))).then(v=>v||fetch(r)));return;}if(ASSETS.some(x=>new URL(x,ROOT).href===r.url))e.respondWith(caches.open(NAME).then(c=>c.match(r)).then(v=>v||fetch(r)));});
