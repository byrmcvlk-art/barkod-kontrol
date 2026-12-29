const AD='katilimci-v14';
const DOSYALAR=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',
'https://cdn.jsdelivr.net/npm/zxing-wasm@2.2.4/dist/iife/reader/index.js',
'https://fastly.jsdelivr.net/npm/zxing-wasm@2.2.4/dist/reader/zxing_reader.wasm'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(AD).then(c=>Promise.allSettled(DOSYALAR.map(d=>c.add(new Request(d,{mode:'cors',cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('katilimci-')&&x!==AD).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Önce internet, bağlantı yoksa kayıtlı kopya
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(y=>{
    if(y.ok){const k=y.clone();caches.open(AD).then(c=>c.put(e.request,k))}
    return y;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(y=>y||Response.error())));
});
