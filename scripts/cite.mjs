#!/usr/bin/env node
// Citation checker: finds every DOI, arXiv id and link in an attempt (or a problem's
// references), confirms each one exists, and checks the cited title matches the real one.
//
//   node scripts/cite.mjs --pr DIR --base SHA     attempts added in a pull request (CI)
//   node scripts/cite.mjs --problems              every problem's references
//   node scripts/cite.mjs FILE...                 specific Markdown files
//
// Errors (fail the check): a DOI or arXiv id that doesn't exist, a link that's gone (404/410),
// or a cited title that has nothing in common with the real title.
// Warnings: sources that refuse automated checks, or titles that only partly match.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, loadAll, parseDoc, parseRef, ATTEMPT_FILE_RE } from './lib.mjs';

const UA = 'OpenProblems-citation-check/1.0 (+https://www.yuzool.com/problems/)';
const MAX_REFS = 40;
const STOP = new Set('the and for with from that this into over under between about their there these those what which while where when were been being have has had its our your than then them they also such using based study analysis review approach paper journal letters proceedings volume issue press university new'.split(' '));

const tokens = s => new Set(String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !STOP.has(w) && !/^\d+$/.test(w)));

// ---------- finding references ----------
export function findRefs(markdown) {
  const refs = [];
  const seen = new Set();
  const add = (kind, id, cited, url) => {
    const key = kind + ':' + id.toLowerCase() + '|' + cited.trim().toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    refs.push({ kind, id, cited: cited.trim(), url });
  };
  // URLs may contain balanced parentheses (Wikipedia titles, Elsevier DOIs): read them with a depth count.
  const readUrl = (str, i) => {
    let depth = 0, j = i;
    for (; j < str.length; j++) {
      const ch = str[j];
      if (/\s/.test(ch)) break;
      if (ch === '(') depth++;
      else if (ch === ')') { if (depth === 0) break; depth--; }
    }
    return str.slice(i, j);
  };
  for (const rawLine of String(markdown).split('\n')) {
    const line = rawLine.replace(/`[^`]*`/g, ' ');
    const urls = [];
    const linkSpans = [];
    for (const m of line.matchAll(/\[([^\]]*)\]\((?=https?:\/\/)/g)) {
      const start = m.index + m[0].length;
      const url = readUrl(line, start);
      linkSpans.push([start, start + url.length]);
      urls.push({ url, text: m[1] });
    }
    const context = line.replace(/\[([^\]]*)\]\([^\s]*\)?/g, '$1').replace(/https?:\/\/\S+/g, ' ').replace(/[*_#>|-]/g, ' ');
    for (const m of line.matchAll(/https?:\/\//g)) {
      if (linkSpans.some(([a, b]) => m.index >= a && m.index < b)) continue;
      urls.push({ url: readUrl(line, m.index).replace(/[.,;:]+$/, ''), text: '' });
    }
    for (const u of urls) u.cited = u.text.length > 12 ? u.text : context;
    for (const { url, cited } of urls) {
      const doi = url.match(/^https?:\/\/(?:dx\.)?doi\.org\/(10\.\d{4,9}\/[^\s?#]+)/i);
      const ax = url.match(/^https?:\/\/arxiv\.org\/(?:abs|pdf)\/([a-z.-]+\/\d{7}|\d{4}\.\d{4,5})(?:v\d+)?/i);
      if (doi) add('doi', decodeURIComponent(doi[1]).replace(/[.,;]+$/, ''), cited, url);
      else if (ax) add('arxiv', ax[1], cited, url);
      else add('url', url, cited, url);
    }
    for (const m of line.matchAll(/\bdoi:\s*(10\.\d{4,9}\/\S+)/gi)) add('doi', m[1].replace(/[.,;)]+$/, ''), context, `https://doi.org/${m[1]}`);
    for (const m of line.matchAll(/\barXiv:\s*(\d{4}\.\d{4,5})(?:v\d+)?/gi)) add('arxiv', m[1], context, `https://arxiv.org/abs/${m[1]}`);
  }
  return refs;
}

// ---------- checking ----------
// Polite fetching: arXiv asks for one request every 3 seconds; Crossref and others get
// retries with back-off on 429. Answers are cached so a repeated id is fetched once.
const sleep = ms => new Promise(r => setTimeout(r, ms));
const lanes = new Map(); // host -> promise chain
const SPACING = { 'export.arxiv.org': 3100, 'arxiv.org': 1500, 'api.crossref.org': 250 };
function throttled(host, fn) {
  const prev = lanes.get(host) || Promise.resolve();
  const next = prev.then(fn, fn);
  lanes.set(host, next.then(() => sleep(SPACING[host] || 0), () => sleep(SPACING[host] || 0)));
  return next;
}
const cache = new Map();
async function get(url, accept) {
  if (cache.has(url)) return cache.get(url);
  const host = new URL(url).host;
  const p = (async () => {
    for (let attempt = 0; attempt < 4; attempt++) {
      const res = await throttled(host, () => fetch(url, { headers: { 'user-agent': UA, accept: accept || '*/*' }, redirect: 'follow', signal: AbortSignal.timeout(25000) }));
      if (res.status !== 429 && res.status !== 503) {
        const body = await res.text();
        return { status: res.status, ok: res.ok, text: async () => body, json: async () => JSON.parse(body) };
      }
      const wait = Math.min(30, Number(res.headers.get('retry-after')) || 4 * 2 ** attempt);
      await sleep(wait * 1000);
    }
    return { status: 429, ok: false, text: async () => '', json: async () => ({}) };
  })();
  cache.set(url, p);
  return p;
}

function compareTitle(cited, real) {
  const C = tokens(cited), R = tokens(real);
  if (C.size < 4 || R.size < 2) return { verdict: 'skip' };
  let inter = 0;
  for (const w of R) if (C.has(w)) inter++;
  const r = inter / R.size;
  if (r === 0 && C.size >= 5) return { verdict: 'mismatch', r };
  if (r < 0.34) return { verdict: 'weak', r };
  return { verdict: 'ok', r };
}

export async function checkRef(ref) {
  try {
    if (ref.kind === 'doi') {
      const res = await get(`https://api.crossref.org/works/${encodeURIComponent(ref.id)}`, 'application/json');
      if (res.status === 404) {
        // Not every DOI is registered with Crossref (DataCite, mEDRA...): ask doi.org itself.
        const h = await get(`https://doi.org/api/handles/${encodeURIComponent(ref.id)}`, 'application/json');
        const j = h.ok ? await h.json() : null;
        if (j && j.responseCode === 1) return { ...ref, status: 'warn', note: 'DOI exists but its title could not be read' };
        return { ...ref, status: 'error', note: `DOI ${ref.id} does not exist` };
      }
      if (!res.ok) return { ...ref, status: 'warn', note: `Crossref answered ${res.status}` };
      const m = (await res.json()).message || {};
      const title = [...(m.title || []), ...(m.subtitle || [])].join(': ');
      return withTitle(ref, title);
    }
    if (ref.kind === 'arxiv') {
      const res = await get(`https://export.arxiv.org/api/query?id_list=${encodeURIComponent(ref.id)}`, 'application/atom+xml');
      if (!res.ok) {
        // The API is rate-limited; the abstract page carries the title too.
        const page = await get(`https://arxiv.org/abs/${ref.id}`, 'text/html');
        if (page.status === 404) return { ...ref, status: 'error', note: `arXiv:${ref.id} does not exist` };
        const t = page.ok && (await page.text()).match(/<meta name="citation_title" content="([^"]*)"/);
        if (t) return withTitle(ref, t[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
        return { ...ref, status: 'warn', note: `arXiv answered ${res.status}` };
      }
      const xml = await res.text();
      const entry = xml.match(/<entry>([\s\S]*?)<\/entry>/);
      const title = entry && entry[1].match(/<title>([\s\S]*?)<\/title>/)?.[1].replace(/\s+/g, ' ').trim();
      if (!entry || !title || /^Error$/i.test(title) || /<id>http:\/\/arxiv\.org\/api\/errors/.test(entry[1])) return { ...ref, status: 'error', note: `arXiv:${ref.id} does not exist` };
      return withTitle(ref, title);
    }
    const res = await get(ref.url);
    if (res.status === 404 || res.status === 410) return { ...ref, status: 'error', note: `link is gone (${res.status})` };
    if (!res.ok) return { ...ref, status: 'warn', note: `couldn't check automatically (${res.status})` };
    return { ...ref, status: 'ok' };
  } catch (e) {
    return { ...ref, status: 'warn', note: `couldn't reach it (${e.cause?.code || e.name})` };
  }
}

function withTitle(ref, title) {
  const c = compareTitle(ref.cited, title);
  if (c.verdict === 'mismatch') return { ...ref, status: 'error', title, note: `cited as "${ref.cited.slice(0, 80)}" but it is "${title.slice(0, 100)}"` };
  if (c.verdict === 'weak') return { ...ref, status: 'warn', title, note: `title only partly matches: "${title.slice(0, 100)}"` };
  return { ...ref, status: 'ok', title };
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

// Check one Markdown document. Returns { results, errors, warnings }.
export async function checkCitations(markdown) {
  let refs = findRefs(markdown);
  const warnings = [];
  if (refs.length > MAX_REFS) { warnings.push(`only the first ${MAX_REFS} of ${refs.length} references were checked`); refs = refs.slice(0, MAX_REFS); }
  const results = await pool(refs, 4, checkRef);
  return {
    results,
    errors: results.filter(r => r.status === 'error').map(r => `${r.kind === 'url' ? r.url : r.kind + ':' + r.id}: ${r.note}`),
    warnings: [...warnings, ...results.filter(r => r.status === 'warn').map(r => `${r.kind === 'url' ? r.url : r.kind + ':' + r.id}: ${r.note}`)],
  };
}

// ---------- command line ----------
function summary(lines) {
  const text = lines.join('\n') + '\n';
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
}

async function main() {
  const args = process.argv.slice(2);
  const opt = k => { const i = args.indexOf(k); return i === -1 ? null : args[i + 1]; };
  const docs = []; // { name, markdown, minRefs }
  if (args[0] === '--pr') {
    const dir = path.resolve(opt('--pr')), base = opt('--base');
    if (!/^[0-9a-f]{7,40}$/.test(base || '')) throw new Error('--base must be a commit SHA');
    const parts = execFileSync('git', ['-C', dir, 'diff', '--name-status', '--no-renames', '-z', `${base}...HEAD`], { encoding: 'utf8' }).split('\0').filter(Boolean);
    for (let i = 0; i < parts.length; i += 2) {
      if (parts[i][0] !== 'A' || !ATTEMPT_FILE_RE.test(parts[i + 1])) continue;
      const full = path.join(dir, parts[i + 1]);
      if (!fs.lstatSync(full).isFile() || fs.statSync(full).size > 200_000) continue;
      docs.push({ name: parts[i + 1], markdown: parseDoc(fs.readFileSync(full, 'utf8')).body, minRefs: 1 });
    }
  } else if (args[0] === '--problems') {
    const only = args[1] ? new Set(args[1].split(',')) : null;
    for (const p of loadAll().problems.filter(p => !only || only.has(p.id))) docs.push({ name: p.file, markdown: p.references.map(r => `- [${r.title}](${r.url})`).join('\n') });
  } else {
    for (const f of args) {
      const { meta, body } = parseDoc(fs.readFileSync(f, 'utf8'));
      // A problem file keeps its sources in front matter; check those as well as the body.
      const refs = (Array.isArray(meta.references) ? meta.references : []).map(parseRef).filter(r => r.url).map(r => `- [${r.title}](${r.url})`);
      docs.push({ name: f, markdown: [body, ...refs].join('\n') });
    }
  }
  if (!docs.length) { summary(['No attempts to check citations for.']); return 0; }
  const lines = ['## Citation check', ''];
  let fail = 0;
  for (const d of docs) {
    const r = await checkCitations(d.markdown);
    const ok = r.results.filter(x => x.status === 'ok').length;
    const extra = d.minRefs && r.results.filter(x => x.kind !== 'url' || x.status === 'ok').length < d.minRefs ? [`no checkable references: cite at least one source by DOI, arXiv id or a working link`] : [];
    const errors = [...r.errors, ...extra];
    if (errors.length) fail++;
    lines.push(`### ${errors.length ? '✗' : '✓'} \`${d.name}\`: ${ok}/${r.results.length} verified`);
    for (const e of errors) lines.push(`- ✗ ${e}`);
    for (const w of r.warnings) lines.push(`- ? ${w}`);
    lines.push('');
  }
  summary(lines);
  return fail ? 1 : 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().then(code => process.exit(code), e => { console.error(e.message); process.exit(2); });
}
void ROOT;
