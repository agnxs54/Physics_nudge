const CACHE="physrun-v14-0-0";
const FILES=["./","./index.html","./questions.js","./questions-plus.js","./extras.js","./patch.js","./design.css","./editorial.css","./concept-viz.js","./settings-ui.js","./motion.js","./subjects.js","./concept-viz2.js","./app-v14.js","./concept.js","./features.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).catch(()=>{})).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||e.request.url.includes("/api/"))return;
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{});return res})
    .catch(()=>caches.match(e.request).then(h=>h||caches.match("./index.html"))));
});
