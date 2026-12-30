// Keeps the whole app on the device, one complete version at a time. A new version waits until the person taps "Use the new version" or closes the app.
const V = '717b7d338e24', NAME = 'dive-planner-' + V, FILES = ["./", "app.css", "app.js", "calc.js", "fonts/barlow-400.woff2", "fonts/barlow-500.woff2", "fonts/barlow-600.woff2", "fonts/barlow-semi-condensed-500.woff2", "fonts/barlow-semi-condensed-600.woff2", "fonts/barlow-semi-condensed-700.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask-512.png", "import.js", "logo.svg", "manifest.webmanifest", "vendor/fflate.js", "vendor/jspdf.js", "vendor/sql.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('dive-planner-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
