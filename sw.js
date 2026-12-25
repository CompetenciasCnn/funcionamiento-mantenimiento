// Cambiar VERSION en cada actualización de la app para que las tablets descarguen la nueva.
const VERSION = 'fym-1.0.0';
const FILES = ['./', './index.html', './bank.json', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './lib/jspdf.umd.min.js', './lib/jspdf.plugin.autotable.min.js', './lib/xlsx.full.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // el servidor de Google va directo a la red
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
