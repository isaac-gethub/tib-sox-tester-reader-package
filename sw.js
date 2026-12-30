/* Offline use has been removed. This clears saved lesson files from devices that installed the app. */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^(sox|sap)wa-/.test(k)}).map(function(k){return caches.delete(k)}))}).then(function(){return self.registration.unregister()}))});
