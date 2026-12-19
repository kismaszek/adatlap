// Offline: az első megnyitás után az oldal a telefonon marad, és internet nélkül is megnyílik.
// Hálózat elsőként (így a frissítés is megérkezik), ha nincs net, a mentett példány.
const CACHE = 'adatlap-v2';
const FILES = ['./', './index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const page = e.request.mode === 'navigate';
  // gyenge térerőnél ne várjon sokat: 4 mp után a mentett példány
  const net = Promise.race([fetch(e.request), new Promise((_, no) => setTimeout(() => no(new Error('lassú')), 4000))]);
  e.respondWith(
    net.then(resp => {
      if (resp.ok) {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(page ? './' : e.request, copy));
      }
      return resp;
    }).catch(() => caches.match(page ? './' : e.request).then(r => r || caches.match('./index.html')))
  );
});
