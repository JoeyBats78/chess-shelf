# Chess Shelf

A mobile-first chess library: read chess books (PDF, EPUB, TXT, HTML, Markdown, DOCX, CBZ), follow the games
on a built-in board, track progress on a 3D bookshelf, browse recommended books by rating, import PGNs.

Run locally: `python3 -m http.server` in this folder and open http://localhost:8000 (on a phone: "Add to Home Screen").
Libraries load from jsDelivr, with a fallback to `vendor/` when offline. Data stays in the browser (IndexedDB);
use Settings → Download backup to move progress and games.

Files: index.html (shell + loader), app.js (app), board.js (board, notation finder, PGN), data.js (book list),
app.css, pieces.css (cburnett pieces, CC BY-SA 3.0).

## Stockfish
Game analysis uses Stockfish 19 (single-threaded "lite" WebAssembly build from stockfish.js),
in `vendor/stockfish.js` and `vendor/stockfish.wasm`. Stockfish is free software under the GNU GPL v3:
see `vendor/STOCKFISH-COPYING.txt`. Source: https://github.com/official-stockfish/Stockfish and
https://github.com/nmrugg/stockfish.js. If the vendor files are missing, the app loads the same build from jsDelivr.
