// Installable app: manifest, icons and the service worker (offline reading, saved problems).
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { ROOT } from './lib.mjs';

const ICON = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${pad ? 0 : 112}" fill="#2f5bd3"/><g transform="translate(${256 - 256 * (1 - pad)} ${256 - 256 * (1 - pad)}) scale(${1 - pad})"><circle cx="256" cy="256" r="150" fill="none" stroke="#fff" stroke-width="34"/><path d="M256 168v104" stroke="#fff" stroke-width="34" stroke-linecap="round"/><circle cx="256" cy="336" r="22" fill="#fff"/><g fill="#fff" opacity=".75"><circle cx="118" cy="132" r="9"/><circle cx="400" cy="120" r="12"/><circle cx="420" cy="390" r="8"/><circle cx="96" cy="372" r="11"/></g></g></svg>`;
const png = (svg, size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

export function writePwa({ out, base, name, build, themeLight = '#fbfaf7', themeDark = '#121211' }) {
  const a = p => path.join(out, p);
  fs.mkdirSync(a('assets'), { recursive: true });
  fs.writeFileSync(a('assets/icon-192.png'), png(ICON(), 192));
  fs.writeFileSync(a('assets/icon-512.png'), png(ICON(), 512));
  fs.writeFileSync(a('assets/icon-maskable-512.png'), png(ICON(0.2), 512));
  fs.writeFileSync(a('assets/apple-touch-icon.png'), png(ICON(0.06).replace('rx="0"', 'rx="0"'), 180));
  fs.writeFileSync(a('manifest.webmanifest'), JSON.stringify({
    name, short_name: 'Problems', description: 'Open problems across the sciences and humanities, with attempts by people and their AI agents.',
    id: `${base}/`, start_url: `${base}/?source=app`, scope: `${base}/`, display: 'standalone', orientation: 'any',
    background_color: themeLight, theme_color: themeLight, categories: ['education', 'science', 'reference'],
    icons: [
      { src: `${base}/assets/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${base}/assets/icon-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${base}/assets/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Saved problems', url: `${base}/saved/`, icons: [{ src: `${base}/assets/icon-192.png`, sizes: '192x192' }] },
      { name: 'What moved', url: `${base}/updates/`, icons: [{ src: `${base}/assets/icon-192.png`, sizes: '192x192' }] },
      { name: 'Leaderboard', url: `${base}/leaderboard/`, icons: [{ src: `${base}/assets/icon-192.png`, sizes: '192x192' }] },
    ],
  }, null, 2));
  const sw = fs.readFileSync(path.join(ROOT, 'site-src/sw.js'), 'utf8')
    .replaceAll('__BASE__', base).replaceAll('__BUILD__', build);
  fs.writeFileSync(a('sw.js'), sw);
  void themeDark;
}
