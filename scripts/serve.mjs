#!/usr/bin/env node
// Tiny static server for previewing _site/ (local use only).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';
const OUT = path.join(ROOT, '_site');
const BASE = new URL(JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8')).url).pathname.replace(/\/$/, '');
const port = Number(process.env.PORT || 8080);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (BASE && p === '/') { res.writeHead(302, { location: BASE + '/' }).end(); return; }
  if (BASE) { if (!p.startsWith(BASE + '/') && p !== BASE) { res.writeHead(404).end(); return; } p = p.slice(BASE.length) || '/'; }
  let file = path.join(OUT, p);
  if (!file.startsWith(OUT)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404, { 'content-type': types['.html'] }); fs.createReadStream(path.join(OUT, '404.html')).pipe(res); return; }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}${BASE}/`));
