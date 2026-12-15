// AeroTools offline cache. Network first, so a new aerotools.html always reaches visitors; cache only used offline.
var C='aerotools-v2',U=['/aerotools.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(U)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('aerotools-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname!=='/aerotools.html')return;
e.respondWith(fetch(e.request).then(function(r){var c2=r.clone();caches.open(C).then(function(c){c.put('/aerotools.html',c2)});return r}).catch(function(){return caches.match('/aerotools.html')}))});
