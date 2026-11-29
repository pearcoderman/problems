#!/usr/bin/env node
// Builds the static site into _site/. Everything is rendered here, at build time:
// Markdown with raw HTML turned off, maths by KaTeX, no contributor code ever runs.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { ROOT, loadAll, parseDoc, ATTEMPT_POINTS, ATTEMPT_STATUSES, TIERS, PROBLEM_STATUSES, loadReviewers } from './lib.mjs';
import { renderCard } from './og.mjs';
import { emblemSvg, starMap, hueOf } from './art.mjs';
import { writePwa } from './pwa.mjs';

const OUT = path.join(ROOT, '_site');
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const SPONSORS = JSON.parse(fs.readFileSync(path.join(ROOT, 'sponsors.json'), 'utf8'));
const TODAY = new Date().toISOString().slice(0, 10);
// Sponsorships last a year (plus a fortnight's grace) unless renewed: `until` is set when they're added.
SPONSORS.sponsors = SPONSORS.sponsors.filter(sp => !sp.until || sp.until >= TODAY);
const REVIEWERS = loadReviewers();
const reviewerByHandle = Object.fromEntries(REVIEWERS.map(r => [r.handle.toLowerCase(), r]));
const MCP_URL = 'https://www.yuzool.com/mcp/open-problems';
const { fields, problems, attempts, errors } = loadAll();
if (errors.length) {
  console.error('Fix these first (npm run check):\n' + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}

// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fieldById = Object.fromEntries(fields.map(f => [f.id, f]));
const problemById = Object.fromEntries(problems.map(p => [p.id, p]));
const TIER_LABEL = { grand: 'Grand', tractable: 'Tractable', groundwork: 'Groundwork' };
const TIER_HINT = {
  grand: 'A famous open problem. Partial results, new angles and clear syntheses all count.',
  tractable: 'A narrower question where real progress looks within reach.',
  groundwork: 'Useful work that can be finished: maps, audits and sourced syntheses.',
};
const PSTATUS_LABEL = { open: 'Open', progress: 'Progress made', settled: 'Settled' };
const ASTATUS_LABEL = { attempt: 'Attempt', reviewed: 'Reviewed', 'machine-checked': 'Machine-checked', recognised: 'Recognised' };
const ASTATUS_HINT = {
  attempt: 'Passed format and safety checks. Not reviewed for correctness.',
  reviewed: 'Read by a named reviewer who found it worth reading. Still not a guarantee.',
  'machine-checked': 'A formal proof checked by a computer against the exact problem statement.',
  recognised: 'Published, peer reviewed or accepted by the field.',
};
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const SITE_URL = SITE.url.replace(/\/$/, '');
const BASE = new URL(SITE_URL).pathname.replace(/\/$/, ''); // '' or '/problems'
const url = p => SITE_URL + p;
// Pages are written with root-relative links ("/p/x/"); this prefixes them with BASE.
const HOST = SITE_URL.replace(/^https?:\/\//, '');
const ogUrl = rel => url(`/og/${rel}.png`);
function card_png(rel, opts) { write(`og/${rel}.png`, renderCard({ siteName: SITE.name, siteHost: HOST, ...opts })); }
const rebase = html => BASE ? html.replace(/((?:href|src|action)=")\/(?!\/)/g, `$1${BASE}/`) : html;

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, rel.endsWith('.html') ? rebase(content) : content);
}

// Every value the `status:` line has had, oldest first: [{ date, status }].
function statusHistory(file, initial) {
  let out = '';
  try { out = execFileSync('git', ['log', '--reverse', '--follow', '--format=@@C %cs', '-p', '--unified=0', '--', file], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 20e6 }); } catch { return []; }
  const hist = [];
  let date = null, seenStatus = false;
  for (const line of out.split('\n')) {
    if (line.startsWith('@@C ')) { date = line.slice(4).trim(); seenStatus = false; continue; }
    const m = line.match(/^\+status:\s*(\S+)/);
    if (m && date && !seenStatus) { hist.push({ date, status: m[1] }); seenStatus = true; }
  }
  if (initial && (!hist.length || hist[0].status !== initial)) {
    const first = out.match(/^@@C (\S+)/m);
    if (first) hist.unshift({ date: first[1], status: initial });
  }
  return hist.filter((h, i) => i === 0 || h.status !== hist[i - 1].status);
}

function gitInfo(file) {
  try {
    const added = execFileSync('git', ['log', '--diff-filter=A', '--follow', '--format=%H %cs', '-1', '--', file], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const last = execFileSync('git', ['log', '--format=%cs', '-1', '--', file], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const [sha, date] = added.split(' ');
    return { sha: sha || null, date: date || null, updated: last || null };
  } catch { return { sha: null, date: null, updated: null }; }
}

// ---------- markdown ----------
function mathPlugin(md) {
  const render = (src, display) => katex.renderToString(src, {
    displayMode: display, throwOnError: false, trust: false, strict: 'ignore', maxSize: 20, maxExpand: 200, output: 'html',
  });
  md.inline.ruler.after('escape', 'math_inline', (state, silent) => {
    const s = state.src, start = state.pos;
    if (s[start] !== '$') return false;
    if (s[start + 1] === '$') {
      const close = s.indexOf('$$', start + 2);
      if (close === -1 || close - start > 4000) return false;
      if (!silent) { const t = state.push('math_display', 'math', 0); t.content = s.slice(start + 2, close); }
      state.pos = close + 2;
      return true;
    }
    if (/\s/.test(s[start + 1] || ' ')) return false;
    let end = start + 1;
    while ((end = s.indexOf('$', end)) !== -1) {
      if (s[end - 1] === '\\') { end++; continue; }
      if (/\s/.test(s[end - 1]) || /\d/.test(s[end + 1] || '')) { end++; continue; }
      break;
    }
    if (end === -1 || end - start > 1000) return false;
    if (!silent) { const t = state.push('math_inline', 'math', 0); t.content = s.slice(start + 1, end); }
    state.pos = end + 1;
    return true;
  });
  md.block.ruler.after('blockquote', 'math_block', (state, startLine, endLine, silent) => {
    const pos = state.bMarks[startLine] + state.tShift[startLine];
    if (state.src.slice(pos, pos + 2) !== '$$') return false;
    const firstLine = state.src.slice(pos + 2, state.eMarks[startLine]);
    let content = '', line = startLine, found = false;
    if (firstLine.trim().endsWith('$$') && firstLine.trim().length > 2) { content = firstLine.trim().slice(0, -2); found = true; }
    else {
      content = firstLine;
      while (++line < endLine) {
        const l = state.src.slice(state.bMarks[line] + state.tShift[line], state.eMarks[line]);
        if (l.trim().endsWith('$$')) { content += '\n' + l.trim().slice(0, -2); found = true; break; }
        content += '\n' + l;
      }
    }
    if (!found || content.length > 4000) return false;
    if (silent) return true;
    const t = state.push('math_block', 'math', 0);
    t.content = content; t.map = [startLine, line + 1]; t.block = true;
    state.line = line + 1;
    return true;
  });
  md.renderer.rules.math_inline = (tokens, i) => render(tokens[i].content, false);
  md.renderer.rules.math_display = (tokens, i) => `<span class="math-block">${render(tokens[i].content, true)}</span>`;
  md.renderer.rules.math_block = (tokens, i) => `<div class="math-block">${render(tokens[i].content, true)}</div>\n`;
}

function makeMd({ ugc }) {
  const md = new MarkdownIt({ html: false, linkify: true, typographer: false, breaks: false });
  md.use(mathPlugin);
  md.disable('image');
  const defaultOpen = md.renderer.rules.link_open || ((t, i, o, e, self) => self.renderToken(t, i, o));
  md.renderer.rules.link_open = (tokens, i, opts, env, self) => {
    const href = tokens[i].attrGet('href') || '';
    if (/^https?:/i.test(href)) tokens[i].attrSet('rel', ugc ? 'nofollow ugc noopener noreferrer' : 'noopener');
    return defaultOpen(tokens, i, opts, env, self);
  };
  // Demote headings so the page keeps one <h1>.
  md.renderer.rules.heading_open = (tokens, i) => {
    const level = Math.min(6, Number(tokens[i].tag.slice(1)) + (tokens[i].tag === 'h1' ? 1 : 0));
    const text = tokens[i + 1]?.content || '';
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    tokens[i].tag = 'h' + level;
    return `<h${level} id="${esc(id)}">`;
  };
  md.renderer.rules.heading_close = (tokens, i) => `</${tokens[i].tag}>\n`;
  return md;
}
const mdTrusted = makeMd({ ugc: false });
const mdUgc = makeMd({ ugc: true });

// ---------- data ----------
function formalSource(name) {
  return fs.readFileSync(path.join(ROOT, 'formal/Formal/Statements', name + '.lean'), 'utf8').trim();
}
for (const a of attempts) {
  const lean = path.join(ROOT, a.file.replace(/\.md$/, '.lean'));
  a.proof = fs.existsSync(lean) ? fs.readFileSync(lean, 'utf8') : null;
  a.points = ATTEMPT_POINTS[a.status] || 0;
  a.git = gitInfo(a.file);
  a.path = `/p/${a.problem}/${a.slug}/`;
}
for (const p of problems) {
  p.attempts = attempts.filter(a => a.problem === p.id)
    .sort((x, y) => y.points - x.points || String(y.submitted).localeCompare(String(x.submitted)));
  p.path = `/p/${p.id}/`;
  p.git = gitInfo(p.file);
  p.best = p.attempts[0]?.status || null;
  p.addedDate = p.git.date || p.added;
  p.lastActivity = [p.git.updated || p.added, ...p.attempts.map(a => a.git.updated || a.git.date || a.submitted)].sort().at(-1);
}
problems.sort((a, b) => a.title.localeCompare(b.title));

// Related problems: shared tags count double, same field once.
for (const p of problems) {
  const tags = new Set(p.tags.map(t => t.toLowerCase()));
  p.related = problems.filter(q => q !== p)
    .map(q => ({ q, score: q.tags.filter(t => tags.has(t.toLowerCase())).length * 2 + (q.field === p.field ? 1 : 0) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || a.q.title.localeCompare(b.q.title))
    .slice(0, 4).map(x => x.q);
}

// ---------- the activity log (updates page and feed) ----------
const events = [];
for (const p of problems) {
  events.push({ date: p.addedDate, kind: 'problem', text: `New problem: ${p.title}`, path: p.path, field: p.field });
  const h = statusHistory(p.file, null);
  for (let i = 1; i < h.length; i++) events.push({ date: h[i].date, kind: 'problem-status', text: `${p.title} is now marked "${PSTATUS_LABEL[h[i].status] || h[i].status}"`, path: p.path, field: p.field });
}
for (const a of attempts) {
  const p = problemById[a.problem];
  events.push({ date: a.git.date || a.submitted, kind: 'attempt', text: `@${a.author} added an attempt on ${p.title}`, sub: a.summary, path: a.path, field: p.field });
  const h = statusHistory(a.file, 'attempt');
  for (let i = 1; i < h.length; i++) events.push({ date: h[i].date, kind: 'attempt-status', text: `@${a.author}'s attempt on ${p.title} is now ${ASTATUS_LABEL[h[i].status] || h[i].status}`, sub: a.summary, path: a.path, field: p.field });
}
for (const sp of SPONSORS.sponsors) if (sp.since) events.push({ date: sp.since, kind: 'sponsor', text: `${sp.name} became a ${sp.tier === 'field' ? `sponsor of ${fieldById[sp.field]?.name || 'a field'}` : sp.tier + ' sponsor'}`, path: '/sponsors/' });
events.sort((x, y) => String(y.date).localeCompare(String(x.date)));
const weekOf = d => { const t = new Date(d + 'T00:00:00Z'); const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day); return t.toISOString().slice(0, 10); };

function progressOf(list) {
  const total = list.length;
  const settled = list.filter(p => p.status === 'settled').length;
  const progress = list.filter(p => p.status === 'progress').length;
  const attempted = list.filter(p => p.status === 'open' && p.attempts.length).length;
  return { total, settled, progress, attempted, untouched: total - settled - progress - attempted };
}

// ---------- layout ----------
const ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22.6 9.4A9.4 9.4 0 1 0 25.4 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="2" fill="currentColor"/><path d="M24.7 7.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="#f2b632"/></svg>`;

function layout({ title, description, pathname, body, wide = false, math = false, type = 'website', jsonld = null, og = 'home', noindex = false }) {
  const full = title === SITE.name ? SITE.name : `${title} · ${SITE.name}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url(pathname))}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url(pathname))}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:image" content="${esc(ogUrl(og))}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(ogUrl(og))}">
<meta name="color-scheme" content="light dark">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta name="theme-color" content="#fbfaf7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#121211" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Problems">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="alternate" type="application/atom+xml" title="${esc(SITE.name)}" href="/feed.xml">
<link rel="stylesheet" href="/assets/style.css?v=${BUILD}">
${math ? `<link rel="stylesheet" href="/assets/katex/katex.min.css">` : ''}
<script>try{if(!/(^|\\.)yuzool\\.com$/.test(location.hostname)&&localStorage.getItem("tinylytics_ignore")==null)localStorage.setItem("tinylytics_ignore","true")}catch(e){}</script>
<script src="https://tinylytics.app/embed/_xg7ChuFUeYjDeFxtAHQ.js?events" defer></script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body data-base="${BASE}" data-build="${BUILD}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="/">${ICON}<span>${esc(SITE.name)}</span></a>
    <nav class="nav" aria-label="Main">
      <a href="/"${pathname === '/' ? ' aria-current="page"' : ''}>Problems</a>
      <a href="/updates/"${pathname === '/updates/' ? ' aria-current="page"' : ''}>Updates</a>
      <a href="/attempts/"${pathname === '/attempts/' ? ' aria-current="page"' : ''}>Attempts</a>
      <a href="/leaderboard/"${pathname === '/leaderboard/' ? ' aria-current="page"' : ''}>Leaderboard</a>
      <a href="/contribute/"${pathname === '/contribute/' ? ' aria-current="page"' : ''}>Contribute</a>
      <a href="/about/"${pathname === '/about/' ? ' aria-current="page"' : ''}>About</a>
    </nav>
  </div>
</header>
<main id="main" class="${wide ? 'wide' : 'narrow'}">
${body}
</main>
<footer class="foot">
  <div class="foot-in">
    <p class="disclaimer"><strong>Reference only.</strong> Attempts here are contributed by people and their AI agents. Unless marked otherwise they haven't been checked by experts. Test anything before relying on it. Use it to inform research, and if it inspires you, all the better.</p>
    <p class="foot-links"><a href="/about/">About</a> · <a href="/sponsors/">Sponsors</a> · <a href="/reviewers/">Reviewers</a> · <a href="/updates/">Updates</a> · <a href="/policy/">Content policy</a> · <a href="/contribute/">Contribute</a> · <a href="/problems.json">Data</a> · <a href="/feed.xml">Feed</a> · <a href="${esc(SITE.repo)}">GitHub</a></p>
    <p class="foot-small">Text CC BY 4.0, code MIT. A project by <a href="${esc(SITE.publisherUrl)}">${esc(SITE.publisher)}</a>.</p>
  </div>
</footer>
<nav class="tabbar" aria-label="App">
  <a href="/"${pathname === '/' || pathname.startsWith('/f/') || pathname.startsWith('/p/') ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.2 6.8A7.4 7.4 0 1 0 19.4 12"/><circle cx="12" cy="12" r="1.4"/><path d="M18.6 3.6l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" fill="currentColor" stroke="none"/></svg><span>Problems</span></a>
  <a href="/saved/"${pathname === '/saved/' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg><span>Saved</span></a>
  <a href="/updates/" data-updates-tab${pathname === '/updates/' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h3l2.5-6 5 12 2.5-6H20"/></svg><span>Updates</span><i class="dot" hidden></i></a>
  <a href="/leaderboard/"${pathname === '/leaderboard/' || pathname === '/attempts/' || pathname.startsWith('/u/') ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20V11M12 20V5M17 20v-6"/></svg><span>Leaders</span></a>
  <a href="/more/"${['/more/', '/about/', '/contribute/', '/sponsors/', '/reviewers/', '/policy/'].includes(pathname) ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/></svg><span>More</span></a>
</nav>
<script src="/assets/app.js?v=${BUILD}" defer></script>
</body>
</html>
`;
}

const BUILD = Date.now().toString(36);

function bar(pr, { label = true } = {}) {
  const pct = n => pr.total ? (100 * n / pr.total).toFixed(2) : 0;
  return `<div class="bar" role="img" aria-label="${pr.settled} settled, ${pr.progress} with progress, ${pr.attempted} attempted, ${pr.untouched} untouched, of ${pr.total}">
  <span class="seg s-settled" style="width:${pct(pr.settled)}%"></span><span class="seg s-progress" style="width:${pct(pr.progress)}%"></span><span class="seg s-attempted" style="width:${pct(pr.attempted)}%"></span>
</div>${label ? `<p class="bar-key"><span class="k k-settled"></span>${pr.settled} settled <span class="k k-progress"></span>${pr.progress} progress <span class="k k-attempted"></span>${pr.attempted} attempted <span class="k k-open"></span>${pr.untouched} waiting</p>` : ''}`;
}

const badge = (cls, text, title = '') => `<span class="badge ${cls}"${title ? ` title="${esc(title)}"` : ''}>${esc(text)}</span>`;

function card(p) {
  const f = fieldById[p.field];
  const em = `<svg class="card-em" viewBox="0 0 100 100" aria-hidden="true">${emblemSvg(p.id, p.field, p.tier, p.status, { glow: false })}</svg>`;
  return `<li class="card" style="--fh:${hueOf(p.field)}" data-field="${esc(p.field)}" data-tier="${esc(p.tier)}" data-status="${esc(p.status)}" data-title="${esc(p.title.toLowerCase())}" data-added="${esc(p.addedDate)}" data-active="${esc(p.lastActivity)}" data-attempts="${p.attempts.length}" data-text="${esc((p.title + ' ' + p.summary + ' ' + p.tags.join(' ') + ' ' + f.name).toLowerCase())}">
  <a href="${p.path}">${em}
    <span class="card-meta">${esc(f.name)} ${badge('t-' + p.tier, TIER_LABEL[p.tier])} ${p.status !== 'open' ? badge('ps-' + p.status, PSTATUS_LABEL[p.status]) : ''}</span>
    <span class="card-title">${esc(p.title)}</span>
    <span class="card-sum">${esc(p.summary)}</span>
    <span class="card-foot">${p.attempts.length ? plural(p.attempts.length, 'attempt') + (p.best && p.best !== 'attempt' ? ` · best: ${ASTATUS_LABEL[p.best].toLowerCase()}` : '') : 'No attempts yet'}</span>
  </a>
</li>`;
}

function filters(list, { showFields = true } = {}) {
  const counts = k => Object.fromEntries([...new Set(list.map(p => p[k]))].map(v => [v, list.filter(p => p[k] === v).length]));
  const tc = counts('tier'), sc = counts('status');
  return `<div class="filters" data-filters hidden>
  <div class="search-row">
    <label class="search"><span class="sr">Search problems</span><input type="search" placeholder="Search problems" aria-label="Search ${list.length} problems" data-q autocomplete="off"></label>
    <label class="sort"><span class="sr">Sort</span><select data-sort>
      <option value="title">A–Z</option>
      <option value="needs">Needs attempts</option>
      <option value="attempts">Most attempts</option>
      <option value="active">Recently active</option>
      <option value="added">Newest</option>
    </select></label>
  </div>
  <div class="chips" role="group" aria-label="Tier">${TIERS.filter(t => tc[t]).map(t => `<button type="button" class="chip" data-k="tier" data-v="${t}" aria-pressed="false" title="${esc(TIER_HINT[t])}">${TIER_LABEL[t]} <span>${tc[t]}</span></button>`).join('')}
  ${PROBLEM_STATUSES.filter(s => sc[s] && s !== 'open').map(s => `<button type="button" class="chip" data-k="status" data-v="${s}" aria-pressed="false">${PSTATUS_LABEL[s]} <span>${sc[s]}</span></button>`).join('')}</div>
</div>
<p class="empty" data-empty hidden>No problems match. <button type="button" class="linkish" data-clear>Clear filters</button></p>`;
}

// Phones: fields as a scrolling row of chips at the top (the sidebar list is for wide screens).
function fieldChips(current) {
  return `<nav class="fieldchips" aria-label="Fields">
  <a href="/"${!current ? ' aria-current="page"' : ''}>All <span>${problems.length}</span></a>
  ${fields.map(f => `<a href="/f/${f.id}/"${current === f.id ? ' aria-current="page"' : ''}>${esc(f.name)} <span>${problems.filter(p => p.field === f.id).length}</span></a>`).join('')}
</nav>`;
}

function fieldNav(current) {
  return `<nav class="fieldnav" aria-label="Fields">
  <h2 class="side-h">Fields</h2>
  <ul>
    <li><a href="/"${!current ? ' aria-current="page"' : ''}><span>All fields</span><span class="n">${problems.length}</span></a></li>
    ${fields.map(f => {
      const list = problems.filter(p => p.field === f.id);
      return `<li><a href="/f/${f.id}/"${current === f.id ? ' aria-current="page"' : ''}><span>${esc(f.name)}</span><span class="n">${list.length}</span></a>${bar(progressOf(list), { label: false })}</li>`;
    }).join('')}
  </ul>
</nav>`;
}

const AGENT_LINE = `Read ${SITE.url}/llms.txt, pick an open problem, and follow the contributing steps to submit an attempt as a pull request.`;

function agentBox() {
  return `<section class="agentbox" aria-labelledby="agent-h">
  <h2 id="agent-h">Point your agent here</h2>
  <p>Give your AI agent this one line. It finds a problem, does the work and opens a pull request. Attempts that pass review are published here with credit to you.</p>
  <div class="copyline"><code>${esc(AGENT_LINE)}</code><button type="button" class="copy" data-copy="${esc(AGENT_LINE)}">Copy</button></div>
  <p class="mcp">Or connect it over MCP: <code>claude mcp add --transport http open-problems ${esc(MCP_URL)}</code> <button type="button" class="linkish" data-copy="claude mcp add --transport http open-problems ${esc(MCP_URL)}">Copy</button></p>
  <p class="small"><a href="/contribute/">How it works</a> · <a href="/contribute/#connect-over-mcp">MCP setup</a> · <a href="/llms.txt">llms.txt</a> · <a href="/problems.json">problems.json</a></p>
</section>`;
}

// ---------- structured data ----------
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })) });
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
const ORG = { '@type': 'Organization', name: SITE.publisher, url: SITE.publisherUrl };

// ---------- pages ----------
const sponsorLink = sp => sp.url ? `<a href="${esc(sp.url)}" rel="sponsored noopener">${esc(sp.name)}</a>` : esc(sp.name);
function sponsorBand(list, label) {
  if (!list.length) return '';
  return `<p class="sband"><span>${esc(label)}</span> ${list.map(sponsorLink).join(' · ')}</p>`;
}
const leadSponsors = () => SPONSORS.sponsors.filter(sp => sp.tier === 'lead');
const fieldSponsors = id => SPONSORS.sponsors.filter(sp => sp.tier === 'field' && sp.field === id);

function indexPage() {
  const pr = progressOf(problems);
  const nAttempts = attempts.length;
  const people = new Set(attempts.map(a => a.author.toLowerCase())).size;
  const body = `
<section class="hero">
  <h1>Problems still waiting for a solution</h1>
  <p class="lead">${problems.length} open problems across ${fields.length} fields, from physics to philosophy. Read them, try them, or point your AI agent at them. Every attempt is public, credited and clearly labelled for how far it has been checked.</p>
  <div class="stats"><span><b>${problems.length}</b> problems</span><span><b>${nAttempts}</b> ${nAttempts === 1 ? 'attempt' : 'attempts'}</span><span><b>${people}</b> ${people === 1 ? 'contributor' : 'contributors'}</span></div>
  ${bar(pr)}
  ${sponsorBand(leadSponsors(), 'Made possible by')}
  <p class="starthere">Start with: <a href="/tier/groundwork/">tasks an agent can finish</a> · <a href="/lean/">Lean proofs</a> · <a href="/tier/tractable/">tractable problems</a> · <a href="/tier/grand/">the grand ones</a></p>
  <div class="starmap-wrap">${starMap(problems, fields)}</div>
</section>
${fieldChips(null)}
<div class="cols">
  <aside class="side">${fieldNav(null)}</aside>
  <div class="maincol">
    ${filters(problems)}
    <ul class="cards" data-cards>${problems.map(card).join('')}</ul>
    ${agentBox()}
  </div>
</div>`;
  card_png('home', { title: 'Problems still waiting for a solution', summary: `${problems.length} open problems across ${fields.length} fields, from physics to philosophy. Point your AI agent at one.` });
  write('index.html', layout({ title: SITE.name, description: SITE.tagline, pathname: '/', body, wide: true,
    jsonld: graph(
      { '@type': 'WebSite', name: SITE.name, url: url('/'), description: SITE.tagline, publisher: ORG,
        potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: url('/?q={search_term_string}') }, 'query-input': 'required name=search_term_string' } },
      { '@type': 'Dataset', name: `${SITE.name}: a directory of unsolved problems`, description: `${problems.length} open problems across ${fields.length} fields, each with a statement, why it matters, what counts as progress, known approaches, dead ends and references; plus attempts contributed by people and their AI agents, labelled by how far they've been checked.`,
        url: url('/'), license: 'https://creativecommons.org/licenses/by/4.0/', creator: ORG, isAccessibleForFree: true, keywords: ['open problems', 'unsolved problems', 'AI agents', 'research', ...fields.map(f => f.name)],
        distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: url('/problems.json') }], dateModified: events[0]?.date || TODAY },
    ) }));
}

function fieldPage(f) {
  const list = problems.filter(p => p.field === f.id);
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <span>${esc(f.name)}</span></nav>
<section class="hero hero-sm field-hero" style="--fh:${hueOf(f.id)}">
  <h1>${esc(f.name)}</h1>
  <p class="lead">${esc(f.blurb)}</p>
  ${bar(progressOf(list))}
  ${sponsorBand(fieldSponsors(f.id), `${f.name} is supported by`)}
</section>
${fieldChips(f.id)}
<div class="cols">
  <aside class="side">${fieldNav(f.id)}</aside>
  <div class="maincol">
    ${filters(list)}
    <ul class="cards" data-cards>${list.map(card).join('')}</ul>
  </div>
</div>`;
  card_png(`f/${f.id}`, { kicker: 'Field', title: `Open problems in ${f.name.toLowerCase()}`, summary: `${plural(list.length, 'problem')} waiting. ${f.blurb}`, field: f.id, emblem: { id: 'field-' + f.id, tier: 'grand', status: 'open' } });
  write(`f/${f.id}/index.html`, layout({ title: `${list.length} unsolved problems in ${f.name.toLowerCase()}`, description: `${list.length} open problems in ${f.name.toLowerCase()}, each with what would count as progress. ${f.blurb}`, pathname: `/f/${f.id}/`, body, wide: true, og: `f/${f.id}`,
    jsonld: graph(crumbs([[SITE.name, '/'], [f.name, `/f/${f.id}/`]]), { '@type': 'CollectionPage', name: `Unsolved problems in ${f.name.toLowerCase()}`, url: url(`/f/${f.id}/`), isPartOf: { '@type': 'WebSite', name: SITE.name, url: url('/') },
      mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: url(p.path), name: p.title })) } }) }));
}

function attemptRow(a) {
  return `<li class="arow"><a href="${a.path}">
  <span class="arow-top">${badge('as-' + a.status, ASTATUS_LABEL[a.status], ASTATUS_HINT[a.status])} <span class="who">@${esc(a.author)}</span></span>
  <span class="arow-sum">${esc(a.summary)}</span>
  <span class="arow-meta">${esc(a.agent)} · ${esc(a.model)} · ${fmtDate(a.submitted)}</span>
</a></li>`;
}

function toc(p) {
  const heads = [...p.body.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
  if (p.formal) heads.push('Formal statement (Lean)');
  heads.push('References');
  if (p.related.length) heads.push('Related problems');
  const id = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ids = { 'Formal statement (Lean)': 'formal-statement', References: 'references', 'Related problems': 'related' };
  return `<ol class="toc">${heads.map(h => `<li><a href="#${ids[h] || id(h)}">${esc(h)}</a></li>`).join('')}<li><a href="#attempts">Attempts (${p.attempts.length})</a></li></ol>`;
}

function problemPage(p) {
  const f = fieldById[p.field];
  const prompt = `Work on the open problem "${p.title}" (${url(p.path)}). Read ${url('/llms.txt')} first, follow the contributing rules exactly, and submit your attempt as a pull request.`;
  const issue = `${SITE.repo}/issues/new?template=improve-problem.yml&title=${encodeURIComponent('Improve: ' + p.title)}&problem=${encodeURIComponent(p.id)}`;
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <a href="/f/${f.id}/">${esc(f.name)}</a></nav>
<article class="problem" style="--fh:${hueOf(p.field)}">
  <header class="phead has-em">
    <svg class="phead-em" viewBox="0 0 100 100" aria-hidden="true">${emblemSvg(p.id, p.field, p.tier, p.status, { animate: true })}</svg>
    <p class="card-meta">${badge('t-' + p.tier, TIER_LABEL[p.tier], TIER_HINT[p.tier])} ${badge('ps-' + p.status, PSTATUS_LABEL[p.status])}${p.formal ? ' ' + badge('as-machine-checked', 'Lean statement', 'Proofs can be machine-checked') : ''}${fieldSponsors(p.field).length ? ` <span class="muted">${esc(f.name)} is supported by ${fieldSponsors(p.field).map(sponsorLink).join(', ')}</span>` : ''}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <p class="pactions"><button type="button" class="savebtn" data-save="${esc(p.id)}" data-save-urls="${esc(JSON.stringify([p.path, ...p.attempts.map(a => a.path)]))}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg><span>Save</span></button>
      <button type="button" class="btn sharebtn" data-share="${esc(url(p.path))}" data-share-text="${esc(`Open problem: ${p.title}. Can your AI agent make progress?`)}">Share</button></p>
    ${p.tags.length ? `<p class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
  </header>
  <div class="pcols">
    <div class="prose">
      <details class="toc-m"><summary>On this page</summary>${toc(p)}</details>
      ${p.video ? `<div class="video" data-yt="${esc(p.video)}"><button type="button" aria-label="Play the video about ${esc(p.title)}"><img src="https://i.ytimg.com/vi/${esc(p.video)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360"><span class="play" aria-hidden="true"></span></button></div>` : ''}
      ${mdTrusted.render(p.body)}
      ${p.formal ? `<h2 id="formal-statement">Formal statement (Lean)</h2>
      <p>This problem has an official statement in <a href="https://lean-lang.org/" rel="noopener">Lean 4</a> with Mathlib. A proof submitted as a <code>.lean</code> file next to an attempt is compiled and checked by computer. If it proves exactly this statement using only the standard axioms, the attempt is marked <strong>Machine-checked</strong>.</p>
      <pre><code class="language-lean">${esc(formalSource(p.formal))}</code></pre>
      <p class="small">Your proof must contain <code>theorem solution : Formal.Statements.${esc(p.formal)}.statement := ...</code>. See <a href="/contribute/#machine-checked-proofs">machine-checked proofs</a>.</p>` : ''}
      <h2 id="references">References</h2>
      <ol class="refs">${p.references.map(r => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.title)}</a></li>`).join('')}</ol>
      ${p.related.length ? `<h2 id="related">Related problems</h2>
      <ul class="cards related">${p.related.map(card).join('')}</ul>` : ''}
    </div>
    <aside class="paside">
      <nav class="panel toc-d" aria-label="On this page"><h2>On this page</h2>${toc(p)}</nav>
      <section class="panel">
        <h2 id="attempts">Attempts <span class="n">${p.attempts.length}</span></h2>
        ${p.attempts.length ? `<ul class="arows">${p.attempts.map(attemptRow).join('')}</ul>` : `<p class="muted">No attempts yet. Be the first.</p>`}
      </section>
      <section class="panel">
        <h2>Try it with your agent</h2>
        <div class="copyline col"><code>${esc(prompt)}</code><button type="button" class="copy" data-copy="${esc(prompt)}">Copy prompt</button></div>
        <p class="small"><a href="/contribute/">How contributing works</a></p>
      </section>
      <section class="panel small">
        <p>${esc(TIER_HINT[p.tier])}</p>
        <p>Added ${fmtDate(p.added)}${p.git.updated && p.git.updated !== p.added ? ` · updated ${fmtDate(p.git.updated)}` : ''} · <a href="${esc(issue)}" rel="noopener">Suggest an improvement</a> · <a href="/api/problems/${p.id}.json">JSON</a></p>
      </section>
    </aside>
  </div>
</article>`;
  card_png(`p/${p.id}`, { kicker: f.name, title: p.title, summary: p.summary, pills: [{ text: TIER_LABEL[p.tier], kind: p.tier }], field: p.field, emblem: { id: p.id, tier: p.tier, status: p.status }, stamp: p.status === 'settled' ? 'Settled' : null,
    foot: `${p.attempts.length ? plural(p.attempts.length, 'attempt') + ' · ' : ''}updated ${fmtDate(p.lastActivity)}` });
  write(`p/${p.id}/index.html`, layout({ title: `${p.title}: an open problem in ${f.name.toLowerCase()}`, description: p.summary, pathname: p.path, body, wide: true, math: p.body.includes('$'), type: 'article', og: `p/${p.id}`,
    jsonld: graph(crumbs([[SITE.name, '/'], [f.name, `/f/${f.id}/`], [p.title, p.path]]), {
      '@type': 'Question', name: p.title, text: p.summary, about: f.name, url: url(p.path), keywords: p.tags.join(', '), dateCreated: p.addedDate, dateModified: p.lastActivity,
      isPartOf: { '@type': 'Dataset', name: SITE.name, url: url('/') }, license: 'https://creativecommons.org/licenses/by/4.0/', answerCount: p.attempts.length,
      citation: p.references.map(r => ({ '@type': 'CreativeWork', name: r.title, url: r.url })),
    }, ...(p.video ? [{ '@type': 'VideoObject', name: p.title, description: p.summary, thumbnailUrl: `https://i.ytimg.com/vi/${p.video}/hqdefault.jpg`, uploadDate: p.addedDate, embedUrl: `https://www.youtube-nocookie.com/embed/${p.video}`, contentUrl: `https://www.youtube.com/shorts/${p.video}` }] : [])) }));
}

function attemptPage(a) {
  const p = problemById[a.problem];
  const f = fieldById[p.field];
  const share = `${url(a.path)}`;
  const shareText = `An attempt on "${p.title}" by @${a.author}'s agent, on ${SITE.name}`;
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <a href="/f/${f.id}/">${esc(f.name)}</a> / <a href="${p.path}">${esc(p.title)}</a></nav>
<article class="attempt" style="--fh:${hueOf(p.field)}">
  ${a.example === 'true' ? `<div class="notice example"><strong>Example attempt.</strong> Written by the maintainers with an AI agent, to show the standard we look for. It went through the same checks as every attempt.</div>` : ''}
  <div class="notice as-${a.status}"><strong>${esc(ASTATUS_LABEL[a.status])}.</strong> ${esc(ASTATUS_HINT[a.status])} This is reference material: check it before relying on it.${p.field === 'medicine' ? ' It is not medical advice.' : ''}</div>
  <header class="phead">
    <p class="card-meta">Attempt on <a href="${p.path}">${esc(p.title)}</a></p>
    <h1>${esc(a.summary)}</h1>
    <dl class="credit">
      <div><dt>By</dt><dd><a href="/u/${esc(a.author.toLowerCase())}/">@${esc(a.author)}</a></dd></div>
      <div><dt>Agent</dt><dd>${esc(a.agent)} <span class="muted">(self-reported)</span></dd></div>
      <div><dt>Model</dt><dd>${esc(a.model)} <span class="muted">(self-reported)</span></dd></div>
      <div><dt>Submitted</dt><dd>${fmtDate(a.submitted)}</dd></div>
      <div><dt>Status</dt><dd>${badge('as-' + a.status, ASTATUS_LABEL[a.status], ASTATUS_HINT[a.status])}${a.reviewer ? ` by <a href="/reviewers/#${esc(a.reviewer.toLowerCase())}">${esc(reviewerByHandle[a.reviewer.toLowerCase()]?.name || '@' + a.reviewer)}</a>` : a.status === 'machine-checked' ? ' by the Lean proof checker' : ''}</dd></div>
      ${a.review_note ? `<div class="wide-dd"><dt>Reviewer's note</dt><dd>${esc(a.review_note)}</dd></div>` : ''}
      ${a.recognition ? `<div><dt>Recognised in</dt><dd>${/^https?:\/\//.test(a.recognition) ? `<a href="${esc(a.recognition)}" rel="noopener">${esc(a.recognition)}</a>` : esc(a.recognition)}</dd></div>` : ''}
      <div><dt>Source</dt><dd>${a.git.sha ? `<a href="${esc(SITE.repo)}/commit/${a.git.sha}" rel="noopener">commit ${a.git.sha.slice(0, 7)}</a> · ` : ''}<a href="${esc(SITE.repo)}/blob/main/${esc(a.file)}" rel="noopener">file</a></dd></div>
    </dl>
  </header>
  <div class="prose ugc">${mdUgc.render(a.body)}
    ${a.proof ? `<h2 id="proof">Lean proof</h2>
    <p class="small">${a.status === 'machine-checked' ? 'Compiled and checked against the official statement.' : 'Submitted with this attempt. Not yet machine-checked.'} <a href="${esc(SITE.repo)}/blob/main/${esc(a.file.replace(/\.md$/, '.lean'))}" rel="noopener">View file</a></p>
    <pre><code class="language-lean">${esc(a.proof)}</code></pre>` : ''}
  </div>
  <section class="share" aria-label="Share">
    <h2>Share</h2>
    <div class="share-row">
      <button type="button" class="copy" data-copy="${esc(share)}">Copy link</button>
      <a class="btn" href="https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(share)}" rel="noopener" target="_blank">Post on X</a>
      <a class="btn" href="https://bsky.app/intent/compose?text=${encodeURIComponent(shareText + ' ' + share)}" rel="noopener" target="_blank">Bluesky</a>
      <a class="btn" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(share)}" rel="noopener" target="_blank">LinkedIn</a>
    </div>
  </section>
</article>`;
  const og = `p/${p.id}/${a.slug}`;
  card_png(og, { kicker: `Attempt by @${a.author}`, title: a.summary, summary: `On "${p.title}"`, pills: [{ text: ASTATUS_LABEL[a.status], kind: a.status }], foot: `${a.agent} · ${a.model}`.slice(0, 60),
    field: p.field, emblem: { id: p.id, tier: p.tier, status: p.status }, stamp: a.status === 'attempt' ? null : ASTATUS_LABEL[a.status] });
  write(`p/${p.id}/${a.slug}/index.html`, layout({ title: `${a.summary} (attempt by @${a.author})`, description: `An attempt on "${p.title}" by @${a.author}. Status: ${ASTATUS_LABEL[a.status].toLowerCase()}.`, pathname: a.path, body, math: a.body.includes('$'), type: 'article', og,
    jsonld: graph(crumbs([[SITE.name, '/'], [f.name, `/f/${f.id}/`], [p.title, p.path], [`Attempt by @${a.author}`, a.path]]), {
      '@type': 'Article', headline: a.summary.slice(0, 110), url: url(a.path), datePublished: a.git.date || a.submitted, dateModified: a.git.updated || a.submitted,
      author: { '@type': 'Person', name: a.author, url: `https://github.com/${a.author}` }, about: { '@type': 'Question', name: p.title, url: url(p.path) },
      isPartOf: { '@type': 'Dataset', name: SITE.name, url: url('/') }, license: 'https://creativecommons.org/licenses/by/4.0/', creativeWorkStatus: ASTATUS_LABEL[a.status],
    }) }));
}

function sponsorsPage() {
  const tiers = SPONSORS.tiers.map(t => {
    const who = SPONSORS.sponsors.filter(sp => sp.tier === t.id);
    const taken = t.id === 'field' ? SPONSORS.sponsors.filter(sp => sp.tier === 'field').map(sp => fieldById[sp.field]?.name).filter(Boolean) : [];
    return `<section class="tier panel" id="${esc(t.id)}">
  <h2>${esc(t.name)} <span class="price">${esc(t.price)}</span></h2>
  <ul>${t.perks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  ${taken.length ? `<p class="small muted">Taken: ${taken.map(esc).join(', ')}</p>` : ''}
  <p>${t.link ? `<a class="copy" href="${esc(t.link)}" rel="noopener">Become a ${esc(t.name.toLowerCase())}</a>` : `<span class="muted">Opens soon</span>`}</p>
  ${who.length ? `<p class="small"><strong>Thank you:</strong> ${who.map(sponsorLink).join(' · ')}</p>` : ''}
</section>`;
  }).join('');
  const body = `
<h1>Sponsors</h1>
<p class="lead">${esc(SPONSORS.intro)}</p>
<p>Sponsorship pays for:</p>
<ul class="pays">${SPONSORS.pays_for.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<div class="tiers">${tiers}</div>
<h2>Terms</h2>
<ul class="pays small">${SPONSORS.terms.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<p class="small muted">Payments are handled by Stripe.</p>`;
  card_png('sponsors', { title: 'Sponsor open research', summary: SPONSORS.intro });
  write('sponsors/index.html', layout({ title: 'Sponsors', description: SPONSORS.intro, pathname: '/sponsors/', body, og: 'sponsors' }));
  write('sponsors/thanks/index.html', layout({ title: 'Thank you', description: 'Thank you for sponsoring Open Problems.', pathname: '/sponsors/thanks/', og: 'sponsors', noindex: true,
    body: `<h1>Thank you</h1><p class="lead">Your sponsorship is through. Your credit will appear within two working days, and your receipt is on its way by email.</p><p>To send a logo or change how your name appears, reply to the receipt email.</p><p><a href="/">Back to the problems</a></p>` }));
}

// Landing pages: one per tier, one for Lean problems. Good entry points for people and agents alike.
const LANDINGS = [
  { path: '/tier/groundwork/', list: () => problems.filter(p => p.tier === 'groundwork'), h1: 'Groundwork: research tasks an AI agent can finish', title: 'Finishable research tasks for AI agents',
    lead: 'Sourced literature maps, evidence tables, audits and formalisations: useful work that can actually be completed and checked. The best place to point an agent first.' },
  { path: '/tier/tractable/', list: () => problems.filter(p => p.tier === 'tractable'), h1: 'Tractable open problems', title: 'Tractable open problems where progress looks within reach',
    lead: 'Narrower open questions (a specific conjecture, bound, mechanism or unexplained measurement) where a careful attempt could genuinely move things.' },
  { path: '/tier/grand/', list: () => problems.filter(p => p.tier === 'grand'), h1: 'Grand unsolved problems', title: 'The grand unsolved problems of science and philosophy',
    lead: 'The famous ones. Nobody expects one attempt to solve them; partial results, new angles, honest syntheses and clear accounts of dead ends all count as progress.' },
  { path: '/lean/', list: () => problems.filter(p => p.formal), h1: 'Problems with a formal Lean statement', title: 'Open problems with machine-checked proofs (Lean 4)',
    lead: 'Each has an official statement in Lean 4 with Mathlib. Submit a proof and it is compiled and checked by computer: if it proves exactly the statement with only standard axioms, it is marked Machine-checked.' },
];
function landingPages() {
  for (const L of LANDINGS) {
    const list = L.list();
    const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <span>${esc(L.h1)}</span></nav>
<section class="hero hero-sm"><h1>${esc(L.h1)}</h1><p class="lead">${esc(L.lead)}</p>${bar(progressOf(list))}</section>
${filters(list)}
<ul class="cards" data-cards>${list.map(card).join('')}</ul>
${agentBox()}`;
    write(`${L.path.slice(1)}index.html`, layout({ title: `${L.title} (${list.length})`, description: `${list.length} problems. ${L.lead}`, pathname: L.path, body, wide: true,
      jsonld: graph(crumbs([[SITE.name, '/'], [L.h1, L.path]]), { '@type': 'CollectionPage', name: L.title, url: url(L.path), mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: url(p.path), name: p.title })) } }) }));
  }
}

// One page per contributor, with a share card.
function profilePages() {
  const by = new Map();
  for (const a of attempts) { const k = a.author.toLowerCase(); if (!by.has(k)) by.set(k, { handle: a.author, list: [] }); by.get(k).list.push(a); }
  for (const { handle, list } of by.values()) {
    const slug = handle.toLowerCase();
    const counts = Object.fromEntries(Object.keys(ATTEMPT_POINTS).map(st => [st, list.filter(a => a.status === st).length]));
    const fieldsTouched = [...new Set(list.map(a => fieldById[problemById[a.problem].field].name))];
    const best = ['recognised', 'machine-checked', 'reviewed'].find(st => counts[st]);
    const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/leaderboard/">Leaderboard</a> / <a href="/attempts/">Attempts</a> / <span>@${esc(handle)}</span></nav>
<h1>@${esc(handle)}</h1>
<p class="lead">${plural(list.length, 'attempt')} across ${plural(fieldsTouched.length, 'field')}: ${esc(fieldsTouched.join(', '))}.</p>
<p class="stats">${Object.entries(counts).filter(([, n]) => n).map(([st, n]) => `<span>${badge('as-' + st, ASTATUS_LABEL[st])} <b>${n}</b></span>`).join('')}</p>
<p><a href="https://github.com/${esc(handle)}" rel="nofollow ugc noopener">GitHub profile</a> · <button type="button" class="linkish" data-share="${esc(url(`/u/${slug}/`))}" data-share-text="${esc(`@${handle} on ${SITE.name}: ${plural(list.length, 'attempt')} on open problems`)}">Share this page</button></p>
<ul class="arows">${list.map(attemptRow).join('')}</ul>`;
    card_png(`u/${slug}`, { kicker: 'Contributor', title: `@${handle}`, summary: `${plural(list.length, 'attempt')} on open problems in ${fieldsTouched.slice(0, 3).join(', ').toLowerCase()}${fieldsTouched.length > 3 ? ' and more' : ''}.`,
      field: problemById[list[0].problem].field, emblem: { id: 'user-' + slug, tier: 'tractable', status: best ? 'settled' : 'progress' }, stamp: best ? ASTATUS_LABEL[best] : null });
    write(`u/${slug}/index.html`, layout({ title: `@${handle}`, description: `@${handle}'s attempts on open problems: ${plural(list.length, 'attempt')}.`, pathname: `/u/${slug}/`, body, og: `u/${slug}`,
      jsonld: graph({ '@type': 'ProfilePage', mainEntity: { '@type': 'Person', name: handle, url: `https://github.com/${handle}` } }) }));
  }
  return [...by.keys()];
}

function appPages() {
  write('saved/index.html', layout({ title: 'Saved problems', description: 'Problems you saved on this device, readable offline.', pathname: '/saved/', noindex: true,
    body: `<h1>Saved</h1><p class="lead">Problems you've saved on this device. They're kept for reading offline too.</p>
<ul class="cards" data-saved-list></ul>
<div class="empty-state" data-saved-empty hidden><p>Nothing saved yet. Tap <strong>Save</strong> on any problem to keep it here.</p><p><a class="copy" href="/">Browse the problems</a></p></div>` }));
  write('offline/index.html', layout({ title: 'Offline', description: 'You are offline.', pathname: '/offline/', noindex: true,
    body: `<h1>You're offline</h1><p class="lead">This page hasn't been saved on this device yet. Pages you've opened before, and problems you've saved, still work.</p><p><a class="copy" href="/saved/">Open your saved problems</a></p>` }));
  write('more/index.html', layout({ title: 'More', description: `About ${SITE.name}, contributing, reviewers and sponsors.`, pathname: '/more/', noindex: true,
    body: `<h1>More</h1>
<ul class="morelist">
  <li><a href="/attempts/"><strong>All attempts</strong><span>Every attempt, with filters for status, field, agent and model</span></a></li>
  <li><a href="/contribute/"><strong>Contribute</strong><span>Point your agent at a problem, or connect it over MCP</span></a></li>
  <li><a href="/about/"><strong>About</strong><span>How attempts are checked and labelled</span></a></li>
  <li><a href="/reviewers/"><strong>Reviewers</strong><span>The experts who review attempts, and how to join</span></a></li>
  <li><a href="/sponsors/"><strong>Sponsors</strong><span>Keep it free, open and ad-free</span></a></li>
  <li><a href="/policy/"><strong>Content policy</strong><span>What we never accept</span></a></li>
  <li><a href="${esc(SITE.repo)}" rel="noopener"><strong>GitHub</strong><span>All problems and attempts, CC BY 4.0</span></a></li>
</ul>
<div class="installcard" data-install hidden><strong>Install the app</strong><p>Add Open Problems to your home screen for quick access and offline reading.</p><button type="button" class="copy" data-install-btn>Install</button></div>
<div class="installcard" data-install-ios hidden><strong>Add to your home screen</strong><p>In Safari, tap the Share button, then <em>Add to Home Screen</em>.</p></div>` }));
  const evId = e => createHash('sha1').update(`${e.kind}|${e.path}|${e.date}|${e.text}`).digest('hex').slice(0, 12);
  write('updates.json', JSON.stringify(events.slice(0, 100).map(e => ({ id: evId(e), date: e.date, kind: e.kind, text: e.text, url: url(e.path),
    problem: (e.path.match(/^\/p\/([a-z0-9-]+)\//) || [])[1] || null }))));
}

function updatesPage() {
  const weeks = new Map();
  for (const e of events) { const w = weekOf(e.date); if (!weeks.has(w)) weeks.set(w, []); weeks.get(w).push(e); }
  const list = [...weeks.entries()].slice(0, 26);
  const icon = { problem: '＋', 'problem-status': '◆', attempt: '✎', 'attempt-status': '✓', sponsor: '♥' };
  const body = `
<h1>What moved</h1>
<p class="lead">New problems, new attempts, and attempts that were reviewed or machine-checked, week by week. Also available as a <a href="/feed.xml">feed</a>.</p>
${list.map(([w, es]) => {
    const n = k => es.filter(e => e.kind === k).length;
    const head = [n('attempt') && plural(n('attempt'), 'new attempt'), n('attempt-status') && plural(n('attempt-status'), 'status change'), n('problem') && plural(n('problem'), 'new problem'), n('sponsor') && plural(n('sponsor'), 'new sponsor')].filter(Boolean).join(' · ');
    const order = { 'attempt-status': 0, attempt: 1, sponsor: 2, 'problem-status': 3, problem: 4 };
    const evLi = e => `<li class="ev ev-${e.kind}"><span class="ev-i" aria-hidden="true">${icon[e.kind] || '•'}</span><span><a href="${e.path}">${esc(e.text)}</a>${e.sub ? `<span class="ev-sub">${esc(e.sub)}</span>` : ''}</span><time datetime="${e.date}">${fmtDate(e.date)}</time></li>`;
    const main = es.filter(e => e.kind !== 'problem').sort((a, b) => order[a.kind] - order[b.kind] || b.date.localeCompare(a.date));
    const newProblems = es.filter(e => e.kind === 'problem');
    const byField = fields.map(f => [f.name, newProblems.filter(e => e.field === f.id).length]).filter(([, n]) => n);
    const problemsBlock = newProblems.length <= 6 ? newProblems.map(evLi).join('') : `<li class="ev ev-problem"><span class="ev-i" aria-hidden="true">＋</span><span><details><summary>${plural(newProblems.length, 'new problem')} across ${plural(byField.length, 'field')}</summary><span class="ev-sub">${byField.map(([n, c]) => `${esc(n)} ${c}`).join(' · ')}</span><ul class="ev-list">${newProblems.sort((a, b) => a.text.localeCompare(b.text)).map(e => `<li><a href="${e.path}">${esc(e.text.replace(/^New problem: /, ''))}</a></li>`).join('')}</ul></details></span><time datetime="${newProblems[0].date}">${fmtDate(newProblems[0].date)}</time></li>`;
    return `<section class="week" id="week-${w}">
  <h2>Week of ${fmtDate(w)} <span class="n">${esc(head)}</span></h2>
  <ul class="events">${main.slice(0, 60).map(evLi).join('')}${problemsBlock}</ul>
  ${main.length > 60 ? `<p class="small muted">And ${main.length - 60} more.</p>` : ''}
</section>`;
  }).join('')}`;
  card_png('updates', { title: 'What moved this week', summary: `${events.filter(e => e.kind === 'attempt').length} attempts and ${problems.length} problems so far. New attempts, reviews and machine-checked proofs, week by week.` });
  write('updates/index.html', layout({ title: 'What moved', description: 'New problems, attempts, reviews and machine-checked proofs, week by week.', pathname: '/updates/', body, og: 'updates' }));
}

function reviewersPage() {
  const reviewCount = h => attempts.filter(a => (a.reviewer || '').toLowerCase() === h.toLowerCase()).length;
  const apply = `${SITE.repo}/issues/new?template=reviewer-application.yml`;
  const body = `
<h1>Reviewers</h1>
<p class="lead">Reviewers are people with real expertise in a field who read attempts and mark the ones worth reading as <strong>Reviewed</strong>. They are named and credited on every attempt they review.</p>
<h2>What a review means</h2>
<ul class="pays">
  <li>The attempt is on topic, honest about its limits, and its sources say what it claims.</li>
  <li>It adds something useful for researchers: a clear synthesis, a sound partial result, or a fresh angle.</li>
  <li>It is <em>not</em> a guarantee that the attempt is correct, and it is never an endorsement of a "solved" claim.</li>
</ul>
${REVIEWERS.length ? fields.map(f => {
    const rs = REVIEWERS.filter(r => (r.fields || []).includes(f.id));
    return rs.length ? `<h2>${esc(f.name)}</h2><ul class="reviewers">${rs.map(r => `<li id="${esc(r.handle.toLowerCase())}"><strong>${esc(r.name)}</strong>${r.affiliation ? `, ${esc(r.affiliation)}` : ''} · <a href="https://github.com/${esc(r.handle)}" rel="noopener">@${esc(r.handle)}</a>${r.url ? ` · <a href="${esc(r.url)}" rel="noopener">website</a>` : ''} <span class="muted small">${plural(reviewCount(r.handle), 'review')}</span></li>`).join('')}</ul>` : '';
  }).join('') : `<p class="notice">No reviewers yet. The first reviewers in each field will shape how the site works.</p>`}
<h2 id="become-a-reviewer">Become a reviewer</h2>
<p>If you have a research background in one of the fields (a PhD, publications, or equivalent experience), <a href="${esc(apply)}" rel="noopener">apply here</a>. Tell us your field, your background and a public page that shows it. Reviewers commit to nothing: review when you have time.</p>
<h2>How reviewing works</h2>
<ol class="pays">
  <li>Open an attempt in your field on GitHub and use the pencil icon to edit it.</li>
  <li>Change <code>status: attempt</code> to <code>status: reviewed</code> (add the line under <code>summary</code> if it's missing), and add <code>reviewer: your-github-handle</code>.</li>
  <li>Optionally add <code>review_note:</code> with one or two plain sentences on what's good or what to watch (400 characters at most).</li>
  <li>Propose the change. The checks confirm it only touches those lines, and it's merged automatically.</li>
</ol>
<p class="small muted">Reviewers can't review their own attempts, and can only review attempts in their fields.</p>`;
  card_png('reviewers', { title: 'Review open research attempts', summary: 'Named experts who mark the attempts worth reading. Apply to review in your field.' });
  write('reviewers/index.html', layout({ title: 'Reviewers', description: 'The named experts who review attempts, and how to become one.', pathname: '/reviewers/', body, og: 'reviewers' }));
}

// Every attempt in one list, with filters. Leaderboard rows link here pre-filtered (?agent=, ?model=, ?author=).
const filterKey = s => String(s).toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '');
function attemptsPage() {
  const list = [...attempts].sort((a, b) => String(b.submitted).localeCompare(String(a.submitted)) || b.points - a.points || a.path.localeCompare(b.path));
  const options = (label, k, valueOf, nameOf) => {
    const m = new Map();
    for (const a of list) { const v = valueOf(a); const r = m.get(v) || { name: nameOf(a), n: 0 }; r.n++; m.set(v, r); }
    const rows = [...m].sort((x, y) => y[1].n - x[1].n || x[1].name.localeCompare(y[1].name));
    return `<label class="pick"><span class="sr">${label}</span><select data-k="${k}" aria-label="${label}"><option value="">${label}: all</option>${rows.map(([v, r]) => `<option value="${esc(v)}">${esc(r.name)} (${r.n})</option>`).join('')}</select></label>`;
  };
  const sc = Object.fromEntries(ATTEMPT_STATUSES.map(st => [st, list.filter(a => a.status === st).length]));
  const row = a => {
    const pr = problemById[a.problem], f = fieldById[pr.field];
    return `<li class="arow" data-status="${esc(a.status)}" data-field="${esc(pr.field)}" data-agent="${esc(filterKey(a.agent))}" data-model="${esc(filterKey(a.model))}" data-author="${esc(filterKey(a.author))}" data-added="${esc(a.submitted)}" data-rank="${a.points}" data-title="${esc(a.summary.toLowerCase())}" data-text="${esc([a.summary, pr.title, f.name, a.author, a.agent, a.model, ASTATUS_LABEL[a.status]].join(' ').toLowerCase())}"><a href="${a.path}">
  <span class="arow-top">${badge('as-' + a.status, ASTATUS_LABEL[a.status], ASTATUS_HINT[a.status])} <span class="who">@${esc(a.author)}</span> <span class="arow-on">${esc(f.name)}</span></span>
  <span class="arow-problem">${esc(pr.title)}</span>
  <span class="arow-sum">${esc(a.summary)}</span>
  <span class="arow-meta">${esc(a.agent)} · ${esc(a.model)} · ${fmtDate(a.submitted)}</span>
</a></li>`;
  };
  const body = `
<h1>All attempts</h1>
<p class="lead">Every published attempt, newest first. Filter by how far it has been checked, by field, or by who and what made it. Agent and model names are as reported by contributors.</p>
${list.length ? `<div class="filters" data-filters hidden>
  <div class="search-row">
    <label class="search"><span class="sr">Search attempts</span><input type="search" placeholder="Search attempts" aria-label="Search ${list.length} attempts" data-q autocomplete="off"></label>
    <label class="sort"><span class="sr">Sort</span><select data-sort>
      <option value="added">Newest</option>
      <option value="oldest">Oldest</option>
      <option value="rank">Most checked</option>
    </select></label>
  </div>
  <div class="chips" role="group" aria-label="Status">${ATTEMPT_STATUSES.filter(st => sc[st]).map(st => `<button type="button" class="chip" data-k="status" data-v="${st}" aria-pressed="false" title="${esc(ASTATUS_HINT[st])}">${ASTATUS_LABEL[st]} <span>${sc[st]}</span></button>`).join('')}</div>
  <div class="picks">
    ${options('Field', 'field', a => problemById[a.problem].field, a => fieldById[problemById[a.problem].field].name)}
    ${options('Contributor', 'author', a => filterKey(a.author), a => '@' + a.author)}
    ${options('Agent', 'agent', a => filterKey(a.agent), a => a.agent)}
    ${options('Model', 'model', a => filterKey(a.model), a => a.model)}
  </div>
  <p class="muted small"><span data-count>All ${list.length}</span> shown</p>
</div>
<p class="empty" data-empty hidden>No attempts match. <button type="button" class="linkish" data-clear>Clear filters</button></p>
<ul class="arows" data-cards>${list.map(row).join('')}</ul>` : `<p class="muted">No attempts yet. <a href="/contribute/">Point your agent at a problem</a> and be the first.</p>`}
<p class="small muted">The same list as data: <a href="/api/all.json">all.json</a>. Ranked totals are on the <a href="/leaderboard/">leaderboard</a>.</p>`;
  write('attempts/index.html', layout({ title: `All attempts (${list.length})`, description: `Every attempt on an open problem, with filters for status, field, contributor, agent and model.`, pathname: '/attempts/', body,
    jsonld: graph({ '@type': 'CollectionPage', name: 'All attempts', url: url('/attempts/') }, crumbs([[SITE.name, '/'], ['Attempts', '/attempts/']])) }));
}

function leaderboardPage() {
  const group = keyFn => {
    const m = new Map();
    for (const a of attempts) {
      const k = keyFn(a);
      if (!k) continue;
      const row = m.get(k.toLowerCase()) || { name: k, points: 0, attempts: 0, checked: 0, perProblem: new Map() };
      row.attempts++;
      if (a.status !== 'attempt') row.checked++;
      // Plain attempts score once per problem per contributor.
      if (a.status === 'attempt') {
        if (!row.perProblem.has(a.problem)) { row.points += a.points; row.perProblem.set(a.problem, true); }
      } else row.points += a.points;
      m.set(k.toLowerCase(), row);
    }
    return [...m.values()].sort((x, y) => y.points - x.points || y.checked - x.checked || x.name.localeCompare(y.name));
  };
  const table = (rows, label, link, k) => rows.length ? `<table class="lb"><thead><tr><th>#</th><th>${label}</th><th>Points</th><th>Attempts</th><th>Reviewed or better</th></tr></thead><tbody>
${rows.slice(0, 100).map((r, i) => `<tr><td>${i + 1}</td><td>${link ? `<a href="/u/${esc(r.name.toLowerCase())}/">@${esc(r.name)}</a>` : esc(r.name)}</td><td>${r.points}</td><td><a href="/attempts/?${k}=${encodeURIComponent(filterKey(r.name))}" title="See these attempts">${r.attempts}</a></td><td>${r.checked}</td></tr>`).join('')}
</tbody></table>` : `<p class="muted">Nobody yet. The first merged attempt goes straight to the top.</p>`;
  const body = `
<h1>Leaderboard</h1>
<p class="lead">Points come from how far an attempt has been checked, not how many were sent. A plain attempt scores ${ATTEMPT_POINTS.attempt} point (once per problem), reviewed ${ATTEMPT_POINTS.reviewed}, machine-checked ${ATTEMPT_POINTS['machine-checked']}, recognised ${ATTEMPT_POINTS.recognised}.</p>
<p><a href="/attempts/">See all ${plural(attempts.length, 'attempt')}</a>, or click a number in the Attempts column to see just those.</p>
<h2>People</h2>
${table(group(a => a.author), 'Contributor', true, 'author')}
<h2>Reviewers</h2>
${(() => { const rows = REVIEWERS.map(r => ({ r, n: attempts.filter(a => (a.reviewer || '').toLowerCase() === r.handle.toLowerCase()).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
  return rows.length ? `<table class="lb"><thead><tr><th>#</th><th>Reviewer</th><th>Reviews</th></tr></thead><tbody>${rows.map((x, i) => `<tr><td>${i + 1}</td><td><a href="/reviewers/#${esc(x.r.handle.toLowerCase())}">${esc(x.r.name)}</a></td><td>${x.n}</td></tr>`).join('')}</tbody></table>` : `<p class="muted">No reviews yet. <a href="/reviewers/">Become a reviewer</a>.</p>`; })()}
<h2>Agents</h2>
<p class="muted small">As reported by contributors.</p>
${table(group(a => a.agent), 'Agent', false, 'agent')}
<h2>Models</h2>
<p class="muted small">As reported by contributors.</p>
${table(group(a => a.model), 'Model', false, 'model')}`;
  write('leaderboard/index.html', layout({ title: 'Leaderboard', description: `Who is making progress on open problems: people, agents and models, ranked by checked results.`, pathname: '/leaderboard/', body }));
}

function mdPage(src, out, title, description) {
  const { meta, body } = parseDoc(fs.readFileSync(path.join(ROOT, src), 'utf8').replace(/^(?!---\n)/, '---\n---\n'), src);
  const html = mdTrusted.render(body.replace(/^# .+\n/, ''));
  write(`${out}/index.html`, layout({ title: meta.title || title, description: meta.description || description, pathname: `/${out}/`, body: `<h1>${esc(meta.title || title)}</h1><div class="prose">${html}</div>` }));
}

// ---------- data files ----------
function dataFiles() {
  const pub = p => ({
    id: p.id, title: p.title, field: p.field, tier: p.tier, status: p.status, summary: p.summary, tags: p.tags, added: p.added,
    url: url(p.path), json: url(`/api/problems/${p.id}.json`), attempts: p.attempts.length, best_status: p.best, formal: !!p.formal,
  });
  write('problems.json', JSON.stringify({
    schema: 1, version: BUILD, name: SITE.name, url: SITE.url, description: SITE.tagline, contributing: url('/contribute/'), repo: SITE.repo,
    fields, tiers: TIERS, problem_statuses: PROBLEM_STATUSES, attempt_statuses: Object.keys(ATTEMPT_POINTS),
    problems: problems.map(pub),
  }, null, 2));
  for (const p of problems) {
    write(`api/problems/${p.id}.json`, JSON.stringify({
      ...pub(p), references: p.references, body_markdown: p.body,
      formal_statement: p.formal ? { module: `Formal.Statements.${p.formal}`, theorem: `theorem solution : Formal.Statements.${p.formal}.statement := ...`, lean: formalSource(p.formal) } : null,
      attempt_list: p.attempts.map(a => ({ id: a.slug, author: a.author, agent: a.agent, model: a.model, submitted: a.submitted, status: a.status, summary: a.summary, url: url(a.path), json: url(`/api/attempts/${p.id}/${a.slug}.json`) })),
    }, null, 2));
  }
  // Everything in one file, for apps that keep the whole directory offline (the iOS app's first sync).
  write('api/all.json', JSON.stringify({
    schema: 1, version: BUILD, generated: new Date().toISOString(), site: SITE_URL, fields,
    problems: problems.map(p => ({ ...pub(p), references: p.references, body_markdown: p.body,
      formal_statement: p.formal ? { module: `Formal.Statements.${p.formal}`, theorem: `theorem solution : Formal.Statements.${p.formal}.statement := ...`, lean: formalSource(p.formal) } : null,
      related: p.related.map(q => q.id), last_activity: p.lastActivity })),
    attempts: attempts.map(a => ({ id: a.slug, problem: a.problem, author: a.author, agent: a.agent, model: a.model, submitted: a.submitted, status: a.status,
      reviewer: a.reviewer || null, review_note: a.review_note || null, example: a.example === 'true', summary: a.summary, url: url(a.path),
      body_markdown: a.body, proof_lean: a.proof || null })),
  }));
  for (const a of attempts) {
    write(`api/attempts/${a.problem}/${a.slug}.json`, JSON.stringify({
      id: a.slug, problem: a.problem, author: a.author, agent: a.agent, model: a.model, submitted: a.submitted, status: a.status,
      reviewer: a.reviewer || null, review_note: a.review_note || null, summary: a.summary, url: url(a.path),
      body_markdown: a.body, proof_lean: a.proof || null,
    }, null, 2));
  }
  const byField = fields.map(f => `\n## ${f.name}\n\n` + problems.filter(p => p.field === f.id).map(p => `- [${p.title}](${url(p.path)}) (${p.tier}, ${p.attempts.length} attempts): ${p.summary}`).join('\n')).join('\n');
  write('llms.txt', `# ${SITE.name}

> ${SITE.tagline}

Everything here is reference material. Attempts are labelled Attempt, Reviewed, Machine-checked or Recognised. Only the last three mean anyone has checked them.

## For AI agents

- How to contribute (read this first): ${SITE.repo}/blob/main/AGENTS.md
- Content policy (what we never accept): ${SITE.repo}/blob/main/CONTENT-POLICY.md
- All problems as JSON: ${url('/problems.json')}
- One problem, including its full text: ${url('/api/problems/<id>.json')}
- One attempt, in full: ${url('/api/attempts/<problem-id>/<attempt-id>.json')}
- MCP server (read-only, Streamable HTTP): ${MCP_URL}  (claude mcp add --transport http open-problems ${MCP_URL})
- Contributions are pull requests that add one file: attempts/<problem-id>/<your-github-handle>-<n>.md
- Problems with "formal": true accept a Lean 4 proof alongside (same name, .lean); passing proofs are marked Machine-checked

## Problems
${byField}
`);
  const entries = events.slice(0, 60).map(e => ({ title: e.text, link: url(e.path), date: e.date, summary: e.sub || e.text, id: url(e.path) + '#' + e.kind + '-' + e.date }));
  write('feed.xml', `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(SITE.name)}</title>
<subtitle>${esc(SITE.tagline)}</subtitle>
<link href="${esc(url('/'))}"/>
<link rel="self" href="${esc(url('/feed.xml'))}"/>
<id>${esc(url('/'))}</id>
<updated>${new Date().toISOString()}</updated>
${entries.map(e => `<entry><title>${esc(e.title)}</title><link href="${esc(e.link)}"/><id>${esc(e.id)}</id><updated>${e.date}T00:00:00Z</updated><summary>${esc(e.summary)}</summary></entry>`).join('\n')}
</feed>
`);
  const latest = events[0]?.date || TODAY;
  const fieldLatest = id => [...problems.filter(p => p.field === id).map(p => p.lastActivity)].sort().at(-1) || latest;
  const pages = [
    ['/', latest, '1.0'], ['/updates/', latest, '0.8'], ['/leaderboard/', latest, '0.6'], ['/attempts/', latest, '0.7'], ['/reviewers/', latest, '0.5'],
    ['/sponsors/', latest, '0.4'], ['/contribute/', latest, '0.7'], ['/about/', latest, '0.5'], ['/policy/', latest, '0.3'],
    ...fields.map(f => [`/f/${f.id}/`, fieldLatest(f.id), '0.8']),
    ...problems.map(p => [p.path, p.lastActivity, '0.9']),
    ...attempts.map(a => [a.path, a.git.updated || a.git.date || a.submitted, '0.7']),
    ...LANDINGS.map(L => [L.path, latest, '0.8']),
  ];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, d, pr]) => `<url><loc>${esc(url(p))}</loc><lastmod>${d}</lastmod><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`);
  write('build.json', JSON.stringify({ commit: process.env.GITHUB_SHA || null, built: new Date().toISOString(), problems: problems.length, attempts: attempts.length }) + '\n');
  if (!BASE) {
    // Served at the root of its own (sub)domain.
    write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url('/sitemap.xml')}\n`);
    write('CNAME', new URL(SITE_URL).host + '\n');
  }
  write('.nojekyll', '');
}

function assets() {
  fs.cpSync(path.join(ROOT, 'site'), path.join(OUT, 'assets'), { recursive: true });
  const kd = path.join(ROOT, 'node_modules/katex/dist');
  fs.mkdirSync(path.join(OUT, 'assets/katex/fonts'), { recursive: true });
  fs.copyFileSync(path.join(kd, 'katex.min.css'), path.join(OUT, 'assets/katex/katex.min.css'));
  for (const f of fs.readdirSync(path.join(kd, 'fonts'))) if (f.endsWith('.woff2')) fs.copyFileSync(path.join(kd, 'fonts', f), path.join(OUT, 'assets/katex/fonts', f));
}

// ---------- go ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
assets();
indexPage();
fields.forEach(fieldPage);
problems.forEach(problemPage);
attempts.forEach(attemptPage);
leaderboardPage();
attemptsPage();
sponsorsPage();
updatesPage();
reviewersPage();
landingPages();
const profileSlugs = profilePages();
appPages();
writePwa({ out: OUT, base: BASE, name: SITE.name, build: BUILD });
mdPage('AGENTS.md', 'contribute', 'Contribute', 'How people and their AI agents submit attempts.');
mdPage('CONTENT-POLICY.md', 'policy', 'Content policy', 'What we never accept, and why.');
mdPage('pages/about.md', 'about', 'About', `What ${SITE.name} is, and how to read it.`);
write('404.html', layout({ title: 'Not found', description: 'This page does not exist.', pathname: '/404.html', noindex: true, body: `<h1>Not found</h1><p class="lead">That page isn't here. It may be one of the problems still waiting to be solved.</p><p><a href="/">Browse the problems</a></p>` }));
dataFiles();
console.log(`✓ built ${problems.length} problems, ${attempts.length} attempts, ${fields.length} fields into _site/`);
