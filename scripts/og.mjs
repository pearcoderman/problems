// Share-card images (1200×630 PNG) rendered at build time from SVG with resvg.
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { ROOT } from './lib.mjs';
import { emblemSvg, hueOf } from './art.mjs';

const FONT_DIR = path.join(ROOT, 'og-fonts');
const fontFiles = fs.readdirSync(FONT_DIR).filter(f => f.endsWith('.ttf')).map(f => path.join(FONT_DIR, f));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));

// Rough word wrap: average glyph width as a fraction of font size.
function wrap(text, size, width, maxLines, k = 0.5) {
  const perLine = Math.max(8, Math.floor(width / (size * k)));
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > perLine && cur) { lines.push(cur); cur = w; }
    else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s,.;:]*\S*$/, '') + '…';
    return kept;
  }
  return lines;
}

const COLORS = {
  grand: ['#f1eafb', '#7a4bc2'], tractable: ['#fbefe3', '#b5601b'], groundwork: ['#e3f3ee', '#2e7d6a'],
  attempt: ['#ece8df', '#4a4740'], reviewed: ['#e8eefc', '#2f5bd3'], 'machine-checked': ['#e3f3ee', '#1f8a5b'], recognised: ['#e3f3ee', '#1f8a5b'],
};

export function renderCard({ kicker = '', title, summary = '', pills = [], foot = '', siteName, siteHost, emblem = null, field = null, stamp = null }) {
  const hue = field ? hueOf(field) : 222;
  const textW = emblem ? 700 : 1040;
  const titleSize = title.length > 70 ? 52 : title.length > 40 ? 60 : 72;
  const tLines = wrap(title, titleSize, textW, 3, 0.47);
  const sLines = summary ? wrap(summary, 29, textW, tLines.length > 2 ? 2 : 3, 0.43) : [];
  let y = 232;
  const titleSvg = tLines.map((l, i) => `<text x="80" y="${y + i * titleSize * 1.12}" font-family="Source Serif 4" font-weight="600" font-size="${titleSize}" fill="#1b1a17">${esc(l)}</text>`).join('');
  y += (tLines.length - 1) * titleSize * 1.12 + 60;
  const sumSvg = sLines.map((l, i) => `<text x="80" y="${y + i * 41}" font-family="Source Sans 3" font-size="29" fill="#4a4740">${esc(l)}</text>`).join('');
  let px = 80;
  const pillSvg = pills.map(({ text, kind }) => {
    const [bg, fg] = COLORS[kind] || COLORS.attempt;
    const w = Math.round(text.length * 13.5 + 36);
    const out = `<rect x="${px}" y="96" width="${w}" height="42" rx="21" fill="${bg}"/><text x="${px + w / 2}" y="124" text-anchor="middle" font-family="Source Sans 3" font-weight="600" font-size="22" fill="${fg}">${esc(text)}</text>`;
    px += w + 12;
    return out;
  }).join('');
  const em = emblem ? `<g>${emblemSvg(emblem.id, field, emblem.tier, emblem.status, { cx: 990, cy: 290, R: 190, glow: true })}</g>` : '';
  const stampSvg = stamp ? (() => {
    const w = Math.round(stamp.length * 19 + 60);
    return `<g transform="translate(${990 - w / 2} 470) rotate(-6 ${w / 2} 30)"><rect width="${w}" height="60" rx="12" fill="hsl(150 60% 96%)" stroke="hsl(150 55% 36%)" stroke-width="4"/><text x="${w / 2}" y="41" text-anchor="middle" font-family="Source Sans 3" font-weight="600" font-size="30" letter-spacing="2" fill="hsl(150 55% 30%)">${esc(stamp.toUpperCase())}</text></g>`;
  })() : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfaf7"/><stop offset="1" stop-color="hsl(${hue} 55% 94%)"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="10" fill="hsl(${hue} 60% 50%)"/>
  ${em}
  ${stampSvg}
  ${kicker ? `<text x="${px + (pills.length ? 8 : 0)}" y="125" font-family="Source Sans 3" font-size="26" fill="#77736a">${esc(kicker)}</text>` : ''}
  ${pillSvg}
  ${titleSvg}
  ${sumSvg}
  <line x1="80" y1="530" x2="1120" y2="530" stroke="hsl(${hue} 30% 82%)" stroke-width="2"/>
  <g transform="translate(78 551) scale(1.25)"><path d="M22.6 9.4A9.4 9.4 0 1 0 25.4 16" fill="none" stroke="#2f5bd3" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="#2f5bd3"/><path d="M24.7 7.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="#f2b632"/></g>
  <text x="128" y="581" font-family="Source Serif 4" font-weight="600" font-size="30" fill="#1b1a17">${esc(siteName)}</text>
  <text x="1120" y="581" text-anchor="end" font-family="Source Sans 3" font-size="25" fill="#77736a">${esc(foot || siteHost)}</text>
</svg>`;
  const r = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Source Sans 3' }, fitTo: { mode: 'width', value: 1200 } });
  return r.render().asPng();
}
