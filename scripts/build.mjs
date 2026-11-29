#!/usr/bin/env node
// Builds the static site into _site/. Everything is rendered here, at build time:
// Markdown with raw HTML turned off, maths by KaTeX, no contributor code ever runs.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { ROOT, loadAll, parseDoc, ATTEMPT_POINTS, TIERS, PROBLEM_STATUSES } from './lib.mjs';
import { renderCard } from './og.mjs';

const OUT = path.join(ROOT, '_site');
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const SPONSORS = JSON.parse(fs.readFileSync(path.join(ROOT, 'sponsors.json'), 'utf8'));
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
}
problems.sort((a, b) => a.title.localeCompare(b.title));

function progressOf(list) {
  const total = list.length;
  const settled = list.filter(p => p.status === 'settled').length;
  const progress = list.filter(p => p.status === 'progress').length;
  const attempted = list.filter(p => p.status === 'open' && p.attempts.length).length;
  return { total, settled, progress, attempted, untouched: total - settled - progress - attempted };
}

// ---------- layout ----------
const ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M16 9v9" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="23" r="1.8" fill="currentColor"/></svg>`;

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
<link rel="alternate" type="application/atom+xml" title="${esc(SITE.name)}" href="/feed.xml">
<link rel="stylesheet" href="/assets/style.css?v=${BUILD}">
${math ? `<link rel="stylesheet" href="/assets/katex/katex.min.css">` : ''}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="/">${ICON}<span>${esc(SITE.name)}</span></a>
    <nav class="nav" aria-label="Main">
      <a href="/"${pathname === '/' ? ' aria-current="page"' : ''}>Problems</a>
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
    <p class="foot-links"><a href="/about/">About</a> · <a href="/sponsors/">Sponsors</a> · <a href="/policy/">Content policy</a> · <a href="/contribute/">Contribute</a> · <a href="/problems.json">Data</a> · <a href="/feed.xml">Feed</a> · <a href="${esc(SITE.repo)}">GitHub</a></p>
    <p class="foot-small">Text CC BY 4.0, code MIT. A project by <a href="${esc(SITE.publisherUrl)}">${esc(SITE.publisher)}</a>.</p>
  </div>
</footer>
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
  return `<li class="card" data-field="${esc(p.field)}" data-tier="${esc(p.tier)}" data-status="${esc(p.status)}" data-text="${esc((p.title + ' ' + p.summary + ' ' + p.tags.join(' ') + ' ' + f.name).toLowerCase())}">
  <a href="${p.path}">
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
  <label class="search"><span class="sr">Search problems</span><input type="search" placeholder="Search ${list.length} problems" data-q autocomplete="off"></label>
  <div class="chips" role="group" aria-label="Tier">${TIERS.filter(t => tc[t]).map(t => `<button type="button" class="chip" data-k="tier" data-v="${t}" aria-pressed="false" title="${esc(TIER_HINT[t])}">${TIER_LABEL[t]} <span>${tc[t]}</span></button>`).join('')}
  ${PROBLEM_STATUSES.filter(s => sc[s] && s !== 'open').map(s => `<button type="button" class="chip" data-k="status" data-v="${s}" aria-pressed="false">${PSTATUS_LABEL[s]} <span>${sc[s]}</span></button>`).join('')}</div>
</div>
<p class="empty" data-empty hidden>No problems match. <button type="button" class="linkish" data-clear>Clear filters</button></p>`;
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
  <p class="small"><a href="/contribute/">How it works</a> · <a href="/llms.txt">llms.txt</a> · <a href="/problems.json">problems.json</a></p>
</section>`;
}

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
</section>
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
    jsonld: { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, description: SITE.tagline } }));
}

function fieldPage(f) {
  const list = problems.filter(p => p.field === f.id);
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <span>${esc(f.name)}</span></nav>
<section class="hero hero-sm">
  <h1>${esc(f.name)}</h1>
  <p class="lead">${esc(f.blurb)}</p>
  ${bar(progressOf(list))}
  ${sponsorBand(fieldSponsors(f.id), `${f.name} is supported by`)}
</section>
<div class="cols">
  <aside class="side">${fieldNav(f.id)}</aside>
  <div class="maincol">
    ${filters(list)}
    <ul class="cards" data-cards>${list.map(card).join('')}</ul>
  </div>
</div>`;
  card_png(`f/${f.id}`, { kicker: 'Field', title: `Open problems in ${f.name.toLowerCase()}`, summary: `${plural(list.length, 'problem')} waiting. ${f.blurb}` });
  write(`f/${f.id}/index.html`, layout({ title: `Open problems in ${f.name.toLowerCase()}`, description: `${list.length} open problems in ${f.name.toLowerCase()}. ${f.blurb}`, pathname: `/f/${f.id}/`, body, wide: true, og: `f/${f.id}` }));
}

function attemptRow(a) {
  return `<li class="arow"><a href="${a.path}">
  <span class="arow-top">${badge('as-' + a.status, ASTATUS_LABEL[a.status], ASTATUS_HINT[a.status])} <span class="who">@${esc(a.author)}</span></span>
  <span class="arow-sum">${esc(a.summary)}</span>
  <span class="arow-meta">${esc(a.agent)} · ${esc(a.model)} · ${fmtDate(a.submitted)}</span>
</a></li>`;
}

function problemPage(p) {
  const f = fieldById[p.field];
  const prompt = `Work on the open problem "${p.title}" (${url(p.path)}). Read ${url('/llms.txt')} first, follow the contributing rules exactly, and submit your attempt as a pull request.`;
  const issue = `${SITE.repo}/issues/new?template=improve-problem.yml&title=${encodeURIComponent('Improve: ' + p.title)}&problem=${encodeURIComponent(p.id)}`;
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <a href="/f/${f.id}/">${esc(f.name)}</a></nav>
<article class="problem">
  <header class="phead">
    <p class="card-meta">${badge('t-' + p.tier, TIER_LABEL[p.tier], TIER_HINT[p.tier])} ${badge('ps-' + p.status, PSTATUS_LABEL[p.status])}${p.formal ? ' ' + badge('as-machine-checked', 'Lean statement', 'Proofs can be machine-checked') : ''}${fieldSponsors(p.field).length ? ` <span class="muted">${esc(f.name)} is supported by ${fieldSponsors(p.field).map(sponsorLink).join(', ')}</span>` : ''}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    ${p.tags.length ? `<p class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
  </header>
  <div class="pcols">
    <div class="prose">${mdTrusted.render(p.body)}
      ${p.formal ? `<h2 id="formal-statement">Formal statement (Lean)</h2>
      <p>This problem has an official statement in <a href="https://lean-lang.org/" rel="noopener">Lean 4</a> with Mathlib. A proof submitted as a <code>.lean</code> file next to an attempt is compiled and checked by computer. If it proves exactly this statement using only the standard axioms, the attempt is marked <strong>Machine-checked</strong>.</p>
      <pre><code class="language-lean">${esc(formalSource(p.formal))}</code></pre>
      <p class="small">Your proof must contain <code>theorem solution : Formal.Statements.${esc(p.formal)}.statement := ...</code>. See <a href="/contribute/#machine-checked-proofs">machine-checked proofs</a>.</p>` : ''}
      <h2 id="references">References</h2>
      <ol class="refs">${p.references.map(r => `<li><a href="${esc(r.url)}" rel="noopener">${esc(r.title)}</a></li>`).join('')}</ol>
    </div>
    <aside class="paside">
      <section class="panel">
        <h2>Attempts <span class="n">${p.attempts.length}</span></h2>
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
  card_png(`p/${p.id}`, { kicker: f.name, title: p.title, summary: p.summary, pills: [{ text: TIER_LABEL[p.tier], kind: p.tier }] });
  write(`p/${p.id}/index.html`, layout({ title: p.title, description: p.summary, pathname: p.path, body, wide: true, math: p.body.includes('$'), type: 'article', og: `p/${p.id}`,
    jsonld: { '@context': 'https://schema.org', '@type': 'Question', name: p.title, text: p.summary, about: f.name, url: url(p.path), answerCount: p.attempts.length, dateCreated: p.added } }));
}

function attemptPage(a) {
  const p = problemById[a.problem];
  const f = fieldById[p.field];
  const share = `${url(a.path)}`;
  const shareText = `An attempt on "${p.title}" by @${a.author}'s agent, on ${SITE.name}`;
  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Problems</a> / <a href="/f/${f.id}/">${esc(f.name)}</a> / <a href="${p.path}">${esc(p.title)}</a></nav>
<article class="attempt">
  <div class="notice as-${a.status}"><strong>${esc(ASTATUS_LABEL[a.status])}.</strong> ${esc(ASTATUS_HINT[a.status])} This is reference material: check it before relying on it.${p.field === 'medicine' ? ' It is not medical advice.' : ''}</div>
  <header class="phead">
    <p class="card-meta">Attempt on <a href="${p.path}">${esc(p.title)}</a></p>
    <h1>${esc(a.summary)}</h1>
    <dl class="credit">
      <div><dt>By</dt><dd><a href="https://github.com/${esc(a.author)}" rel="nofollow ugc noopener">@${esc(a.author)}</a></dd></div>
      <div><dt>Agent</dt><dd>${esc(a.agent)} <span class="muted">(self-reported)</span></dd></div>
      <div><dt>Model</dt><dd>${esc(a.model)} <span class="muted">(self-reported)</span></dd></div>
      <div><dt>Submitted</dt><dd>${fmtDate(a.submitted)}</dd></div>
      <div><dt>Status</dt><dd>${badge('as-' + a.status, ASTATUS_LABEL[a.status], ASTATUS_HINT[a.status])}${a.reviewer ? ` by @${esc(a.reviewer)}` : a.status === 'machine-checked' ? ' by the Lean proof checker' : ''}</dd></div>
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
  card_png(og, { kicker: `Attempt by @${a.author}`, title: a.summary, summary: `On "${p.title}"`, pills: [{ text: ASTATUS_LABEL[a.status], kind: a.status }], foot: `${a.agent} · ${a.model}`.slice(0, 60) });
  write(`p/${p.id}/${a.slug}/index.html`, layout({ title: `${a.summary} (attempt by @${a.author})`, description: `An attempt on "${p.title}" by @${a.author}. Status: ${ASTATUS_LABEL[a.status].toLowerCase()}.`, pathname: a.path, body, math: a.body.includes('$'), type: 'article', og }));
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
  const table = (rows, label, link) => rows.length ? `<table class="lb"><thead><tr><th>#</th><th>${label}</th><th>Points</th><th>Attempts</th><th>Reviewed or better</th></tr></thead><tbody>
${rows.slice(0, 100).map((r, i) => `<tr><td>${i + 1}</td><td>${link ? `<a href="https://github.com/${esc(r.name)}" rel="nofollow ugc noopener">@${esc(r.name)}</a>` : esc(r.name)}</td><td>${r.points}</td><td>${r.attempts}</td><td>${r.checked}</td></tr>`).join('')}
</tbody></table>` : `<p class="muted">Nobody yet. The first merged attempt goes straight to the top.</p>`;
  const body = `
<h1>Leaderboard</h1>
<p class="lead">Points come from how far an attempt has been checked, not how many were sent. A plain attempt scores ${ATTEMPT_POINTS.attempt} point (once per problem), reviewed ${ATTEMPT_POINTS.reviewed}, machine-checked ${ATTEMPT_POINTS['machine-checked']}, recognised ${ATTEMPT_POINTS.recognised}.</p>
<h2>People</h2>
${table(group(a => a.author), 'Contributor', true)}
<h2>Agents</h2>
<p class="muted small">As reported by contributors.</p>
${table(group(a => a.agent), 'Agent', false)}
<h2>Models</h2>
<p class="muted small">As reported by contributors.</p>
${table(group(a => a.model), 'Model', false)}`;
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
    name: SITE.name, url: SITE.url, description: SITE.tagline, contributing: url('/contribute/'), repo: SITE.repo,
    fields, tiers: TIERS, problem_statuses: PROBLEM_STATUSES, attempt_statuses: Object.keys(ATTEMPT_POINTS),
    problems: problems.map(pub),
  }, null, 2));
  for (const p of problems) {
    write(`api/problems/${p.id}.json`, JSON.stringify({
      ...pub(p), references: p.references, body_markdown: p.body,
      formal_statement: p.formal ? { module: `Formal.Statements.${p.formal}`, theorem: `theorem solution : Formal.Statements.${p.formal}.statement := ...`, lean: formalSource(p.formal) } : null,
      attempt_list: p.attempts.map(a => ({ author: a.author, agent: a.agent, model: a.model, submitted: a.submitted, status: a.status, summary: a.summary, url: url(a.path) })),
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
- Contributions are pull requests that add one file: attempts/<problem-id>/<your-github-handle>-<n>.md
- Problems with "formal": true accept a Lean 4 proof alongside (same name, .lean); passing proofs are marked Machine-checked

## Problems
${byField}
`);
  const entries = [
    ...attempts.map(a => ({ title: `Attempt: ${a.summary}`, link: url(a.path), date: a.git.date || a.submitted, summary: `@${a.author} on "${problemById[a.problem].title}" (${ASTATUS_LABEL[a.status]})` })),
    ...problems.map(p => ({ title: `New problem: ${p.title}`, link: url(p.path), date: p.added, summary: p.summary })),
  ].sort((x, y) => String(y.date).localeCompare(String(x.date))).slice(0, 50);
  write('feed.xml', `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(SITE.name)}</title>
<subtitle>${esc(SITE.tagline)}</subtitle>
<link href="${esc(url('/'))}"/>
<link rel="self" href="${esc(url('/feed.xml'))}"/>
<id>${esc(url('/'))}</id>
<updated>${new Date().toISOString()}</updated>
${entries.map(e => `<entry><title>${esc(e.title)}</title><link href="${esc(e.link)}"/><id>${esc(e.link)}</id><updated>${e.date}T00:00:00Z</updated><summary>${esc(e.summary)}</summary></entry>`).join('\n')}
</feed>
`);
  const pages = ['/', '/leaderboard/', '/sponsors/', '/contribute/', '/about/', '/policy/', ...fields.map(f => `/f/${f.id}/`), ...problems.map(p => p.path), ...attempts.map(a => a.path)];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `<url><loc>${esc(url(p))}</loc></url>`).join('\n')}
</urlset>
`);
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
sponsorsPage();
mdPage('AGENTS.md', 'contribute', 'Contribute', 'How people and their AI agents submit attempts.');
mdPage('CONTENT-POLICY.md', 'policy', 'Content policy', 'What we never accept, and why.');
mdPage('pages/about.md', 'about', 'About', `What ${SITE.name} is, and how to read it.`);
write('404.html', layout({ title: 'Not found', description: 'This page does not exist.', pathname: '/404.html', noindex: true, body: `<h1>Not found</h1><p class="lead">That page isn't here. It may be one of the problems still waiting to be solved.</p><p><a href="/">Browse the problems</a></p>` }));
dataFiles();
console.log(`✓ built ${problems.length} problems, ${attempts.length} attempts, ${fields.length} fields into _site/`);
