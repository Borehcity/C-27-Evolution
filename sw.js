const CACHE="c27-evolution-v2-2";
const ASSETS=["./","./index.html","./style.css","./app.js","./manifest.webmanifest","./icon.svg",
"./assets/patentes/latao.png","./assets/patentes/bronze.png","./assets/patentes/prata.png","./assets/patentes/ouro.png","./assets/patentes/platina.png","./assets/patentes/ametista.png","./assets/patentes/safira.png","./assets/patentes/esmeralda.jpg","./assets/patentes/rubi.png","./assets/patentes/diamante.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match("./index.html")))}));
