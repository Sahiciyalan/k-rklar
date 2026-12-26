/* Kırklar Meydanı — çevrimdışı çalışma (service worker) */
const ONBELLEK = "kirklar-v1";
const DOSYALAR = [
  "index.html",
  "oyun.html",
  "veri.js",
  "manifest.webmanifest",
  "ikon-180.png",
  "ikon-192.png",
  "ikon-512.png"
];

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(ONBELLEK)
      .then(function(c){ return c.addAll(DOSYALAR); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(anahtarlar){
      return Promise.all(anahtarlar
        .filter(function(k){ return k !== ONBELLEK; })
        .map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

/* Once onbellegi, yoksa agi kullan; yeni dosyalari onbellege ekle */
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function(kayıt){
      if(kayıt) return kayıt;
      return fetch(e.request).then(function(yanit){
        if(yanit && yanit.ok && yanit.type === "basic"){
          const kopya = yanit.clone();
          caches.open(ONBELLEK).then(function(c){
            c.put(e.request, kopya);
          });
        }
        return yanit;
      }).catch(function(){
        /* cevrimdisi + bilinmeyen adres: ana sayfaya yonlendir */
        if(e.request.mode === "navigate"){
          return caches.match("index.html");
        }
      });
    })
  );
});
