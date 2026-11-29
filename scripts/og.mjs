// Share-card images (1200×630 PNG) rendered at build time from SVG with resvg.
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { ROOT } from './lib.mjs';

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

export function renderCard({ kicker = '', title, summary = '', pills = [], foot = '', siteName, siteHost }) {
  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 64 : 76;
  const tLines = wrap(title, titleSize, 1040, 3, 0.47);
  const sLines = summary ? wrap(summary, 30, 1040, tLines.length > 2 ? 2 : 3, 0.42) : [];
  let y = 228;
  const titleSvg = tLines.map((l, i) => `<text x="80" y="${y + i * titleSize * 1.12}" font-family="Source Serif 4" font-weight="600" font-size="${titleSize}" fill="#1b1a17">${esc(l)}</text>`).join('');
  y += (tLines.length - 1) * titleSize * 1.12 + 62;
  const sumSvg = sLines.map((l, i) => `<text x="80" y="${y + i * 42}" font-family="Source Sans 3" font-size="30" fill="#4a4740">${esc(l)}</text>`).join('');
  let px = 80;
  const pillSvg = pills.map(({ text, kind }) => {
    const [bg, fg] = COLORS[kind] || COLORS.attempt;
    const w = Math.round(text.length * 13.5 + 36);
    const s = `<rect x="${px}" y="96" width="${w}" height="42" rx="21" fill="${bg}"/><text x="${px + w / 2}" y="124" text-anchor="middle" font-family="Source Sans 3" font-weight="600" font-size="22" fill="${fg}">${esc(text)}</text>`;
    px += w + 12;
    return s;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fbfaf7"/>
  <rect x="0" y="0" width="1200" height="10" fill="#2f5bd3"/>
  ${kicker ? `<text x="${px + (pills.length ? 8 : 0)}" y="125" font-family="Source Sans 3" font-size="26" fill="#77736a">${esc(kicker)}</text>` : ''}
  ${pillSvg}
  ${titleSvg}
  ${sumSvg}
  <line x1="80" y1="520" x2="1120" y2="520" stroke="#e7e3da" stroke-width="2"/>
  <g transform="translate(80 548)"><circle cx="18" cy="18" r="15" fill="none" stroke="#2f5bd3" stroke-width="3"/><path d="M18 10v10" stroke="#2f5bd3" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="26" r="2" fill="#2f5bd3"/></g>
  <text x="128" y="576" font-family="Source Serif 4" font-weight="600" font-size="30" fill="#1b1a17">${esc(siteName)}</text>
  <text x="1120" y="576" text-anchor="end" font-family="Source Sans 3" font-size="26" fill="#77736a">${esc(foot || siteHost)}</text>
</svg>`;
  const r = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: 'Source Sans 3' }, fitTo: { mode: 'width', value: 1200 } });
  return r.render().asPng();
}
