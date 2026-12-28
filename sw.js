// Chess Shelf offline cache. Bump VERSION when you change any file.
const VERSION = 'chess-shelf-v52';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'board.js', 'engine.js', 'scan.js', 'tactics.js', 'data.js', 'famous/opera.json', 'famous/immortal.json', 'famous/mates.json', 'books/fischer60.json', 'books/capablanca.json', 'openings/vienna-gambit.json', 'openings/london.json', 'openings/hillbilly.json', 'openings/scandinavian.json', 'openings/caro.json', 'openings/modern.json', 'openings/french.json', 'openings/dutch.json', 'openings/antilondon.json', 'openings/kid.json', 'openings/english.json', 'sounds/futuristic/capture.mp3','sounds/futuristic/check.mp3','sounds/futuristic/move.mp3','sounds/mate/arcade.mp3','sounds/mate/boom.mp3','sounds/mate/futuristic.mp3','sounds/mate/piano.mp3','sounds/mate/retro.mp3','sounds/nes/capture.mp3','sounds/nes/check.mp3','sounds/nes/move.mp3','sounds/piano/capture.mp3','sounds/piano/check.mp3','sounds/piano/move.mp3','sounds/sfx/capture.mp3','sounds/sfx/check.mp3','sounds/sfx/move.mp3', 'puzzles.json', 'pieces.css', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'icon-apple.png', 'vendor/chess.js', 'vendor/jszip.min.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js',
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
