// Chess Shelf offline cache. Bump VERSION when you change any file.
const VERSION = 'chess-shelf-v21';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'board.js', 'engine.js', 'scan.js', 'data.js', 'openings/vienna.json', 'openings/london.json', 'openings/hillbilly.json', 'openings/scandinavian.json', 'openings/caro.json', 'openings/modern.json', 'puzzles.json', 'pieces.css', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'vendor/chess.js', 'vendor/jszip.min.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js',
  'vendor/stockfish.js', 'vendor/stockfish.wasm',
  'pieces/merida.css', 'pieces/chessnut.css', 'pieces/fantasy.css', 'pieces/celtic.css', 'pieces/spatial.css', 'pieces/papercut.css'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  if (url.pathname.endsWith('/puzzles-xl.json')) return; // the optional pack is kept in IndexedDB, not here
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
