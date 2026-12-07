// Silent Mittens ULTIMATE server.
// Serves the game plus the full Stockfish 19 engine with the security headers
// browsers require before they let a page use multiple CPU threads.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const ENGINE = path.join(path.dirname(require.resolve('stockfish/package.json')), 'bin');
const ENGINE_FILES = new Set(['stockfish-19.js', 'stockfish-19.wasm', 'stockfish-19-single.js', 'stockfish-19-single.wasm']);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.wasm': 'application/wasm', '.png': 'image/png', '.ico': 'image/x-icon' };

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file;
  if (url.startsWith('/engine/')) {
    const name = path.basename(url);
    if (ENGINE_FILES.has(name)) file = path.join(ENGINE, name);
  } else {
    const rel = url === '/' ? 'index.html' : url.replace(/^\/+/, '');
    // look in public/ first, then next to server.js (GitHub web uploads often drop the folder)
    for (const dir of [PUBLIC, __dirname]) {
      const p = path.normalize(path.join(dir, rel));
      if (p.startsWith(dir) && fs.existsSync(p) && !fs.statSync(p).isDirectory() && !/server\.js$|package(-lock)?\.json$/.test(p)) { file = p; break; }
    }
  }
  if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
  const headers = {
    'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'Content-Length': fs.statSync(file).size,
  };
  if (url.startsWith('/engine/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  res.writeHead(200, headers);
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Silent Mittens ULTIMATE running at http://localhost:${PORT}`));
