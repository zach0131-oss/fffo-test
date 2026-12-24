const C = 'fffo-3d84adbe13';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "fonts.css", "home.webp", "title.png", "p0.js", "p1.js", "i0.webp", "i1.webp", "i2.webp", "i3.webp", "i4.webp", "i5.webp", "i6.webp", "i7.webp", "i8.webp", "i9.webp", "i10.webp", "i11.webp", "i12.webp", "i13.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
