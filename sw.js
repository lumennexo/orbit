/* ORBI PWA · service worker mínimo: cachea el cascarón para instalar y abrir rápido.
   No cachea la app de Apps Script (es dinámica y de otro dominio). */
var CACHE = 'orbi-shell-v1';
var ASSETS = ['./','index.html','manifest.webmanifest',
  'icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-180.png','icons/favicon-32.png'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ if(k!==CACHE) return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var url = new URL(e.request.url);
  // Solo servimos desde caché lo del propio cascarón (mismo origen). Todo lo demás va a la red.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(e.request).then(function(r){ return r || fetch(e.request); }));
  }
});
