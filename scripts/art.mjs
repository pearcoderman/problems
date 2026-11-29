// Generative art: one emblem per problem, drawn from its id, coloured by its field, shaped by its tier.
// Used on cards, problem pages, share cards, the home page's star map and the videos.
// Pure functions returning SVG strings; no randomness at build time beyond the seeded generator.

export const FIELD_HUE = {
  mathematics: 228, 'computer-science': 200, physics: 262, astronomy: 245, chemistry: 168, biology: 140,
  ecology: 100, neuroscience: 300, medicine: 350, 'earth-and-climate': 190, engineering: 28, statistics: 210,
  linguistics: 40, economics: 52, psychology: 318, 'social-science': 12, history: 30, philosophy: 275,
};
export const hueOf = field => FIELD_HUE[field] ?? 220;
export const fieldColor = (field, l = 52, s = 62) => `hsl(${hueOf(field)} ${s}% ${l}%)`;

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rng(seed) {
  let a = typeof seed === 'number' ? seed : hash(String(seed));
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f1 = n => Math.round(n * 10) / 10;

// The emblem's geometry, shared by the SVG and the video renderer.
export function emblem(id, tier = 'grand', status = 'open') {
  const r = rng(id);
  const rings = tier === 'grand' ? 3 : tier === 'tractable' ? 2 : 2;
  const pts = [];
  const orbits = [];
  for (let k = 0; k < rings; k++) {
    const radius = 0.34 + k * (0.58 / rings) + r() * 0.04;
    const n = tier === 'groundwork' ? 4 + k * 2 : 3 + k * 2 + Math.floor(r() * 3);
    const phase = r() * Math.PI * 2;
    const tilt = (r() - 0.5) * 0.5;
    const speed = (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.8) / (k + 1);
    orbits.push({ radius, tilt, speed });
    for (let i = 0; i < n; i++) {
      const a = phase + (tier === 'groundwork' ? i / n * Math.PI * 2 : (i / n + (r() - 0.5) * 0.18) * Math.PI * 2);
      pts.push({ ring: k, a, size: 0.018 + r() * 0.03, bright: r() < 0.25 });
    }
  }
  const links = [];
  for (let i = 0; i < pts.length; i++) {
    const j = Math.floor(r() * pts.length);
    if (j !== i && Math.abs(pts[i].ring - pts[j].ring) <= 1) links.push([i, j]);
  }
  const gap = status === 'settled' ? 0 : status === 'progress' ? 0.18 : 0.32; // open problems: an unfinished ring
  const gapAt = r() * Math.PI * 2;
  return { orbits, pts, links, gap, gapAt, seed: hash(id) };
}

// Position of a point at time t (seconds); t = 0 for still images.
export function pointAt(e, p, t = 0) {
  const o = e.orbits[p.ring];
  const a = p.a + o.speed * t * 0.25;
  return [Math.cos(a) * o.radius, Math.sin(a) * o.radius * (1 - Math.abs(o.tilt) * 0.6)];
}

// SVG markup for an emblem centred at (cx, cy) with radius R. animate: adds CSS classes for slow motion.
export function emblemSvg(id, field, tier, status, { cx = 50, cy = 50, R = 46, t = 0, animate = false, dark = false, glow = true } = {}) {
  const e = emblem(id, tier, status);
  const h = hueOf(field);
  const stroke = dark ? `hsl(${h} 70% 72%)` : `hsl(${h} 58% 46%)`;
  const faint = dark ? `hsl(${h} 50% 60% / 0.35)` : `hsl(${h} 45% 50% / 0.28)`;
  const star = dark ? `hsl(${h} 90% 82%)` : `hsl(${h} 70% 40%)`;
  const P = p => { const [x, y] = pointAt(e, p, t); return [cx + x * R, cy + y * R]; };
  const orbits = e.orbits.map((o, k) => `<ellipse class="${animate ? 'em-orbit' : ''}" cx="${cx}" cy="${cy}" rx="${f1(o.radius * R)}" ry="${f1(o.radius * R * (1 - Math.abs(o.tilt) * 0.6))}" fill="none" stroke="${faint}" stroke-width="${f1(R * 0.012)}"/>`).join('');
  const links = e.links.map(([i, j]) => { const [x1, y1] = P(e.pts[i]); const [x2, y2] = P(e.pts[j]); return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${faint}" stroke-width="${f1(R * 0.012)}"/>`; }).join('');
  const dots = e.pts.map((p, i) => { const [x, y] = P(p); return `<circle class="${animate && p.bright ? 'em-star' : ''}" style="${animate && p.bright ? `animation-delay:${(i % 7) * 0.6}s` : ''}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(p.size * R * (p.bright ? 1.5 : 1))}" fill="${p.bright ? star : stroke}"/>`; }).join('');
  // The centre: a ring that's closed for settled problems, broken for open ones.
  const cr = R * 0.2;
  const ring = e.gap === 0
    ? `<circle cx="${cx}" cy="${cy}" r="${f1(cr)}" fill="none" stroke="${stroke}" stroke-width="${f1(R * 0.05)}"/><circle cx="${cx}" cy="${cy}" r="${f1(cr * 0.42)}" fill="${stroke}"/>`
    : (() => {
      const a0 = e.gapAt + e.gap * Math.PI, a1 = e.gapAt - e.gap * Math.PI + Math.PI * 2;
      const x0 = cx + Math.cos(a0) * cr, y0 = cy + Math.sin(a0) * cr, x1 = cx + Math.cos(a1) * cr, y1 = cy + Math.sin(a1) * cr;
      return `<path d="M${f1(x0)} ${f1(y0)} A${f1(cr)} ${f1(cr)} 0 1 1 ${f1(x1)} ${f1(y1)}" fill="none" stroke="${stroke}" stroke-width="${f1(R * 0.05)}" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${f1(cr * 0.3)}" fill="${stroke}"/>`;
    })();
  const halo = glow ? `<circle cx="${cx}" cy="${cy}" r="${f1(R * 0.95)}" fill="url(#emg-${e.seed})"/><defs><radialGradient id="emg-${e.seed}"><stop offset="0" stop-color="hsl(${h} 80% ${dark ? 60 : 70}%)" stop-opacity="${dark ? 0.22 : 0.18}"/><stop offset="1" stop-color="hsl(${h} 80% 60%)" stop-opacity="0"/></radialGradient></defs>` : '';
  return `${halo}<g class="${animate ? 'em-spin' : ''}" style="transform-origin:${cx}px ${cy}px">${orbits}${links}${dots}</g>${ring}`;
}

// The home page's star map: every problem as a point, clustered by field around a ring.
export function starMap(problems, fields, { w = 1200, h = 300 } = {}) {
  const r = rng('star-map');
  const n = fields.length, cols = Math.ceil(n / 2);
  const out = [], labels = [];
  fields.forEach((f, i) => {
    const row = i % 2, col = Math.floor(i / 2);
    const cx = w * ((col + 0.5 + (row ? 0.5 : 0)) / (cols + 0.5));
    const cy = h * (row ? 0.68 : 0.3);
    const list = problems.filter(p => p.field === f.id);
    const hue = hueOf(f.id);
    list.forEach((p, k) => {
      const a = k * 2.399963 + r() * 0.25; // golden-angle spiral
      const d = 4 + Math.sqrt(k + 1) * 7.5;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.8;
      const settled = p.status === 'settled', progress = p.status === 'progress', tried = p.attempts?.length;
      const size = settled ? 5.6 : progress || tried ? 4.2 : 3.1;
      out.push(`<a href="/p/${p.id}/" aria-label="${p.title.replace(/"/g, '&quot;')}"><circle class="sm-dot${settled || tried ? ' sm-live' : ''}" style="animation-delay:${(k % 9) * 0.45}s" cx="${f1(x)}" cy="${f1(y)}" r="${size}" fill="hsl(${hue} ${settled ? 78 : 62}% ${settled ? 46 : 56}%)" opacity="${settled ? 1 : progress || tried ? 0.92 : 0.7}"><title>${p.title.replace(/</g, '&lt;')}</title></circle></a>`);
    });
    const ly = row ? Math.min(h - 4, cy + 14 + Math.sqrt(list.length + 1) * 6.5) : Math.max(12, cy - 10 - Math.sqrt(list.length + 1) * 6.5);
    labels.push(`<a href="/f/${f.id}/"><text x="${f1(cx)}" y="${f1(ly)}" text-anchor="middle" class="sm-label">${f.name.replace(/ and .*/, '').replace(/&/g, '&amp;')}</text></a>`);
  });
  return `<svg class="starmap" viewBox="0 0 ${w} ${h}" role="img" aria-label="Every open problem as a star, grouped by field. Brighter stars have attempts or are settled.">${out.join('')}${labels.join('')}</svg>`;
}
