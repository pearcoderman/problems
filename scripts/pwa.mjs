// Installable app: manifest, icons and the service worker (offline reading, saved problems).
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { ROOT } from './lib.mjs';

const BRAND = fs.readFileSync(path.join(ROOT, 'brand/icon.svg'), 'utf8');
// Full-bleed variants: the platform rounds or masks the corners itself.
const ICON = (pad = 0) => pad === 0 ? BRAND : BRAND
  .replace('<rect width="1024" height="1024" rx="228" fill="url(#bg)"/>', '<rect width="1024" height="1024" fill="url(#bg)"/>')
  .replace(/(<circle cx="512" cy="512" r="420")/, `<g transform="translate(${512 * pad} ${512 * pad}) scale(${1 - pad})">$1`)
  .replace('</svg>', '</g></svg>');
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
