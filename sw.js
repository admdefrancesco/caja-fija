var C='caja-fija-1',F=['./', 'index.html', 'compat.js', 'juego.js', 'pixel.woff', 'barlow.woff', 'barlow-b.woff', 'barlow-c.woff', 'icono-180.png', 'icono-512.png', 'manifest.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('caja-fija-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
  var red=fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r});
  red.catch(function(){});
  e.respondWith(caches.match(e.request).then(function(g){return g||red}))});
