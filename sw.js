// 앱 화면 파일만 저장해 둔다 (수입검사 데이터는 저장하지 않음, 데이터는 앱이 따로 보관)
var C = "iqc-v1";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function(e){ e.waitUntil(caches.open(C).then(function(c){ return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener("fetch", function(e){
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;   // 구글 데이터 요청은 건드리지 않음
  e.respondWith(fetch(e.request).then(function(r){
    var cp = r.clone(); caches.open(C).then(function(c){ c.put(e.request, cp); }); return r;
  }).catch(function(){ return caches.match(e.request).then(function(r){ return r || caches.match("index.html"); }); }));
});
