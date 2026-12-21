// Renders frames of the film with headless Chromium.
// node tools/render.mjs --w 3840 --h 2160 --n 6 --frames 0-1439 --out /path/to/frames
// Frames that already exist are skipped, so an interrupted render can be resumed.
import { createRequire } from 'module';
import { execSync } from 'child_process';
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }

const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? a.push([v.slice(2), arr[i + 1] && !arr[i + 1].startsWith('--') ? arr[i + 1] : true]) : 0, a), []));
const W = +(args.w || 960), H = +(args.h || 540), N = +(args.n || 4), Q = +(args.q || 0.95);
const out = args.out || 'frames';
const exp = args.exp || '';
fs.mkdirSync(out, { recursive: true });
const frames = [];
for (const part of String(args.frames || '0').split(',')) { const [a, b] = part.split('-').map(Number); for (let f = a; f <= (b ?? a); f++) frames.push(f); }

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, s) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root)) { s.writeHead(403); return s.end(); }
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); s.end(d); });
});
await new Promise(r => srv.listen(0, r));
const port = srv.address().port;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', '--disable-features=GpuProcessHighPriority'] });
const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
page.on('console', m => { const t = m.text(); if (!/GPU stall|GL Driver Message/.test(t)) console.log('[page]', t); });
page.on('pageerror', e => console.log('[pageerror]', e.message));
page.setDefaultTimeout(0);
await page.goto(`http://localhost:${port}/index.html?w=${W}&h=${H}${exp ? '&exp=' + exp : ''}${args.qs ? '&' + args.qs : ''}`);
await page.waitForFunction('window.ME && window.ME.ready', null, { timeout: 0 });
console.log('setup ms', await page.evaluate('ME.setupMs'));
const t0 = Date.now(); let done = 0;
for (const f of frames) {
  const file = path.join(out, `f${String(f).padStart(5, '0')}.jpg`);
  if (fs.existsSync(file) && !args.force) continue;
  const ms = await page.evaluate(([f, n]) => ME.renderFrame(f, n), [f, N]);
  const b64 = await page.evaluate(q => ME.grab(q), Q);
  fs.writeFileSync(file + '.tmp', Buffer.from(b64, 'base64')); fs.renameSync(file + '.tmp', file);
  done++;
  const el = (Date.now() - t0) / 1000;
  console.log(`frame ${f} ${Math.round(ms)}ms  avg ${(el / done).toFixed(1)}s`);
}
await browser.close(); srv.close();
