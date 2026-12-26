// Version hébergée : garde l'app dans le téléphone pour l'utiliser sans réseau.
const C = 'paris-pub-1';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(async c => { const l = await (await fetch('data/photos.json')).json(); await c.addAll(['./', 'app.css', 'app.js', 'carte.js', 'trajets.js', 'icone.png', 'manifest.json', 'lib/maplibre-gl.js', 'lib/maplibre-gl.css', 'lib/pmtiles.js', 'data/lieux.json', 'data/photos.json', 'data/metro.json', 'data/rues.json', 'data/rues_sympa.json', 'data/carte.json', 'img/_vignettes.jpg']); await Promise.allSettled(l.map(p => c.add(`img/${p.p}.jpg`))); }).then(() => skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
