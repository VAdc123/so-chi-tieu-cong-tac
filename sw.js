const CACHE="so-chi-tieu-v5";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}));
 }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(caches.open(CACHE).then(function(c){
  return c.match(e.request).then(function(hit){
   var net=fetch(e.request).then(function(r){
    if(r&&r.ok)c.put(e.request,r.clone()).catch(function(){});
    return r;
   }).catch(function(){return null});
   if(hit)return hit;
   return net.then(function(r){return r||Response.error()});
  });
 }));
});
