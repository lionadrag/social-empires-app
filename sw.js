// Service worker minimo: solo deja pasar todo por internet (nunca guarda copias, asi el enlace siempre es el nuevo).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request)); });
