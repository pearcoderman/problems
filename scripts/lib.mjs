// Shared loading and validation for problems and attempts.
// No dependencies, so the pull-request check can run without installing anything.

import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

export const TIERS = ['grand', 'tractable', 'groundwork'];
export const PROBLEM_STATUSES = ['open', 'progress', 'settled'];
export const ATTEMPT_STATUSES = ['attempt', 'reviewed', 'machine-checked', 'recognised'];
export const ATTEMPT_POINTS = { attempt: 1, reviewed: 10, 'machine-checked': 25, recognised: 100 };

export const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const HANDLE_RE = /^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/;
export const ATTEMPT_FILE_RE = /^attempts\/([a-z0-9-]+)\/([A-Za-z0-9-]+)-(\d{1,3})\.md$/;
export const PROOF_FILE_RE = /^attempts\/([a-z0-9-]+)\/([A-Za-z0-9-]+)-(\d{1,3})\.lean$/;
export const FORMAL_RE = /^[A-Z][A-Za-z0-9]*$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const LIMITS = {
  attemptBytes: 40_000,
  attemptMinWords: 150,
  summaryChars: 200,
  metaChars: 80,
  filesPerPr: 3,
  proofBytes: 100_000,
  reviewNoteChars: 400,
  duplicateFail: 0.6,     // share of 5-word phrases in common with an existing attempt
  restateFail: 0.5,       // share of 5-word phrases copied from the problem itself
};

export const PROBLEM_SECTIONS = ['The problem', 'Why it matters', 'What counts as progress', 'Known approaches'];
export const ATTEMPT_SECTIONS = ['Approach', 'Evidence', 'Limitations', 'References'];

// ---------- front matter ----------
// A deliberately tiny format, not YAML:
//   key: value
//   key: "quoted value"
//   key: [a, b, c]
//   key:
//     - list item
// Anything else is an error. No anchors, no types, nothing clever to exploit.

export function parseDoc(text, where = 'file') {
  const errors = [];
  text = text.replace(/\r\n?/g, '\n');
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  if (!text.startsWith('---\n')) return { meta: {}, body: text, errors: [`${where}: must start with a --- front matter block`] };
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) return { meta: {}, body: text, errors: [`${where}: front matter is not closed with ---`] };
  const head = text.slice(4, end).split('\n');
  const body = text.slice(end + 5);
  const meta = Object.create(null);
  let listKey = null;
  head.forEach((line, i) => {
    const n = i + 2;
    if (!line.trim() || line.trim().startsWith('#')) return;
    const item = line.match(/^ {2}- (.*)$/);
    if (item) {
      if (!listKey) { errors.push(`${where}:${n}: list item without a key above it`); return; }
      meta[listKey].push(unquote(item[1].trim()));
      return;
    }
    const kv = line.match(/^([a-z][a-z0-9_]*):(?: (.*))?$/);
    if (!kv) { errors.push(`${where}:${n}: can't read this line: ${line.slice(0, 60)}`); listKey = null; return; }
    const [, key, raw = ''] = kv;
    if (key in meta) errors.push(`${where}:${n}: "${key}" appears twice`);
    const value = raw.trim();
    if (value === '') { meta[key] = []; listKey = key; return; }
    listKey = null;
    if (value.startsWith('[') && value.endsWith(']')) {
      meta[key] = value.slice(1, -1).split(',').map(s => unquote(s.trim())).filter(Boolean);
    } else {
      meta[key] = unquote(value);
    }
  });
  return { meta, body, errors };
}

function unquote(s) {
  if (s.length >= 2 && ((s[0] === '"' && s.at(-1) === '"') || (s[0] === "'" && s.at(-1) === "'"))) return s.slice(1, -1);
  return s;
}

export function sectionsOf(body) {
  return [...body.matchAll(/^## (.+)$/gm)].map(m => m[1].trim());
}

export function wordCount(s) {
  return (s.match(/[\p{L}\p{N}]+/gu) || []).length;
}

// "Title | https://url" -> { title, url }
export function parseRef(s) {
  const i = s.lastIndexOf(' | ');
  if (i === -1) return { title: s, url: '' };
  return { title: s.slice(0, i).trim(), url: s.slice(i + 3).trim() };
}

export function isSafeUrl(u) {
  try {
    const url = new URL(u);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch { return false; }
}

// ---------- loading ----------

export function loadFields() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'fields.json'), 'utf8'));
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : d.name.endsWith('.md') ? [p] : [];
  });
}

export function loadAll() {
  const fields = loadFields();
  const fieldIds = new Set(fields.map(f => f.id));
  const errors = [];
  const problems = [];
  for (const file of walk(path.join(ROOT, 'problems')).sort()) {
    const rel = path.relative(ROOT, file);
    const { meta, body, errors: e } = parseDoc(fs.readFileSync(file, 'utf8'), rel);
    errors.push(...e, ...validateProblem(meta, body, rel, fieldIds));
    problems.push({ ...meta, body, file: rel, references: (meta.references || []).map(parseRef), tags: meta.tags || [] });
  }
  const ids = new Set();
  for (const p of problems) {
    if (ids.has(p.id)) errors.push(`${p.file}: id "${p.id}" is used by another problem`);
    ids.add(p.id);
  }
  const attempts = [];
  for (const file of walk(path.join(ROOT, 'attempts')).sort()) {
    const rel = path.relative(ROOT, file);
    const { meta, body, errors: e } = parseDoc(fs.readFileSync(file, 'utf8'), rel);
    errors.push(...e, ...validateAttempt(meta, body, rel, ids, { trusted: true }));
    const m = rel.match(ATTEMPT_FILE_RE);
    attempts.push({ ...meta, status: meta.status || 'attempt', body, file: rel, slug: m ? `${m[2]}-${m[3]}`.toLowerCase() : path.basename(rel, '.md') });
  }
  const reviewers = loadReviewers();
  const handles = new Set(reviewers.map(r => r.handle.toLowerCase()));
  for (const r of reviewers) {
    if (!HANDLE_RE.test(r.handle || '') || !r.name) errors.push(`reviewers.json: each reviewer needs a GitHub handle and a name`);
    for (const f of r.fields || []) if (!fieldIds.has(f)) errors.push(`reviewers.json: ${r.handle} has unknown field "${f}"`);
  }
  for (const a of attempts) if (a.reviewer && !handles.has(String(a.reviewer).toLowerCase())) errors.push(`${a.file}: reviewer "${a.reviewer}" is not in reviewers.json`);
  return { fields, problems, attempts, errors };
}

// ---------- validation ----------

export function validateProblem(meta, body, where, fieldIds) {
  const e = [];
  const need = ['id', 'title', 'field', 'tier', 'status', 'summary', 'added'];
  for (const k of need) if (!meta[k] || typeof meta[k] !== 'string') e.push(`${where}: missing "${k}"`);
  if (meta.id && !ID_RE.test(meta.id)) e.push(`${where}: id must be lowercase words joined by hyphens`);
  if (meta.id && path.basename(where, '.md') !== meta.id) e.push(`${where}: file name must match id "${meta.id}"`);
  if (meta.field && !fieldIds.has(meta.field)) e.push(`${where}: unknown field "${meta.field}" (see fields.json)`);
  if (meta.field && path.basename(path.dirname(where)) !== meta.field) e.push(`${where}: must live in problems/${meta.field}/`);
  if (meta.tier && !TIERS.includes(meta.tier)) e.push(`${where}: tier must be one of ${TIERS.join(', ')}`);
  if (meta.status && !PROBLEM_STATUSES.includes(meta.status)) e.push(`${where}: status must be one of ${PROBLEM_STATUSES.join(', ')}`);
  if (meta.added && !DATE_RE.test(meta.added)) e.push(`${where}: added must be YYYY-MM-DD`);
  if (meta.summary && meta.summary.length > 240) e.push(`${where}: summary is over 240 characters`);
  if (meta.tags && !Array.isArray(meta.tags)) e.push(`${where}: tags must be a [list]`);
  if (meta.video !== undefined && !/^[A-Za-z0-9_-]{11}$/.test(meta.video)) e.push(`${where}: video must be a YouTube video id`);
  if (meta.formal !== undefined) {
    if (!FORMAL_RE.test(meta.formal)) e.push(`${where}: formal must be a Lean module name like RiemannHypothesis`);
    else if (!fs.existsSync(path.join(ROOT, 'formal/Formal/Statements', meta.formal + '.lean'))) e.push(`${where}: formal/Formal/Statements/${meta.formal}.lean is missing`);
  }
  const refs = meta.references;
  if (!Array.isArray(refs) || refs.length === 0) e.push(`${where}: needs at least one reference`);
  else for (const r of refs) {
    const { url } = parseRef(r);
    if (!isSafeUrl(url)) e.push(`${where}: reference needs "Title | https://link": ${r.slice(0, 60)}`);
  }
  const secs = sectionsOf(body);
  for (const s of PROBLEM_SECTIONS) if (!secs.includes(s)) e.push(`${where}: missing section "## ${s}"`);
  return e;
}

// trusted = already merged (maintainers may have set status/reviewer).
// untrusted = a contribution in a pull request.
export function validateAttempt(meta, body, where, problemIds, { trusted = false, author = null } = {}) {
  const e = [];
  const m = where.match(ATTEMPT_FILE_RE);
  if (!m) { e.push(`${where}: attempts go in attempts/<problem-id>/<your-github-handle>-<number>.md`); return e; }
  const [, problemId, handle] = m;
  if (!problemIds.has(problemId)) e.push(`${where}: no problem with id "${problemId}"`);
  for (const k of ['problem', 'author', 'agent', 'model', 'submitted', 'summary']) {
    if (!meta[k] || typeof meta[k] !== 'string') e.push(`${where}: missing "${k}"`);
  }
  if (meta.problem && meta.problem !== problemId) e.push(`${where}: "problem" must be "${problemId}", the folder it's in`);
  if (meta.author && !HANDLE_RE.test(meta.author)) e.push(`${where}: "author" must be a GitHub handle`);
  if (meta.author && meta.author.toLowerCase() !== handle.toLowerCase()) e.push(`${where}: file name must start with your handle "${meta.author}"`);
  if (author && meta.author && meta.author.toLowerCase() !== author.toLowerCase()) e.push(`${where}: "author" must be the account that opened the pull request (${author})`);
  if (meta.submitted && !DATE_RE.test(meta.submitted)) e.push(`${where}: submitted must be YYYY-MM-DD`);
  if (meta.summary && meta.summary.length > LIMITS.summaryChars) e.push(`${where}: summary is over ${LIMITS.summaryChars} characters`);
  for (const k of ['agent', 'model']) if (meta[k] && meta[k].length > LIMITS.metaChars) e.push(`${where}: "${k}" is over ${LIMITS.metaChars} characters`);
  if (meta.status && !ATTEMPT_STATUSES.includes(meta.status)) e.push(`${where}: unknown status "${meta.status}"`);
  if (meta.review_note && meta.review_note.length > LIMITS.reviewNoteChars) e.push(`${where}: review_note is over ${LIMITS.reviewNoteChars} characters`);
  if (meta.example !== undefined && meta.example !== 'true') e.push(`${where}: example must be true or left out`);
  if (!trusted) {
    if (meta.status && meta.status !== 'attempt') e.push(`${where}: leave "status" out; maintainers set it`);
    if (meta.reviewer) e.push(`${where}: leave "reviewer" out; maintainers set it`);
    if (meta.recognition) e.push(`${where}: leave "recognition" out; maintainers set it`);
    if (meta.review_note) e.push(`${where}: leave "review_note" out; reviewers set it`);
    if (meta.example) e.push(`${where}: leave "example" out; it marks the maintainers' own examples`);
  }
  const allowed = new Set(['problem', 'author', 'agent', 'model', 'submitted', 'summary', 'status', 'reviewer', 'review_note', 'recognition', 'example']);
  for (const k of Object.keys(meta)) if (!allowed.has(k)) e.push(`${where}: unknown front matter key "${k}"`);
  const secs = sectionsOf(body);
  for (const s of ATTEMPT_SECTIONS) if (!secs.includes(s)) e.push(`${where}: missing section "## ${s}"`);
  if (!trusted) {
    if (wordCount(body) < LIMITS.attemptMinWords) e.push(`${where}: too short to be useful (under ${LIMITS.attemptMinWords} words)`);
    if (/!\[[^\]]*\]\(/.test(body)) e.push(`${where}: images aren't accepted in attempts; describe figures in words or link to them`);
    if (/<\s*(script|iframe|object|embed|style|form|img|svg|link|meta)\b/i.test(body)) e.push(`${where}: HTML isn't accepted; use plain Markdown`);
    for (const [, url] of body.matchAll(/\]\(([^)\s]+)/g)) if (!isSafeUrl(url)) e.push(`${where}: links must be http(s): ${url.slice(0, 60)}`);
  }
  return e;
}

// ---------- pull request rules ----------
// changes: [{ status: 'A'|'M'|'D'|..., path, content }]
// ctx (optional): { existing: [{ path, body }], problemBodies: { id: body }, reviewers: [...] , oldContent: path => string|null }
export function checkChanges(changes, problemIds, author, formalById = {}, ctx = {}) {
  const e = [];
  // A named reviewer may change only the review fields of attempts in their fields.
  const reviewer = (ctx.reviewers || []).find(r => r.handle.toLowerCase() === String(author || '').toLowerCase());
  if (reviewer && changes.length && changes.every(c => c.status === 'M' && ATTEMPT_FILE_RE.test(c.path))) {
    for (const c of changes) e.push(...checkReviewChange(ctx.oldContent ? ctx.oldContent(c.path) : null, c.content, c.path, reviewer, ctx.fieldOf));
    return e;
  }
  const addedMd = new Set(changes.filter(c => c.status === 'A').map(c => c.path));
  if (!author || !HANDLE_RE.test(author)) e.push(`can't tell which account opened this pull request`);
  if (changes.length === 0) e.push('no files changed');
  if (changes.length > LIMITS.filesPerPr) e.push(`one pull request may add at most ${LIMITS.filesPerPr} attempt files`);
  for (const c of changes) {
    if (c.status !== 'A') { e.push(`${c.path}: pull requests may only add new attempt files (this one is ${c.status === 'D' ? 'deleted' : 'changed'}); open an issue for anything else`); continue; }
    const pm = c.path.match(PROOF_FILE_RE);
    if (pm) {
      const [, problemId, handle] = pm;
      const formal = formalById[problemId];
      if (!formal) { e.push(`${c.path}: "${problemId}" has no formal statement, so it doesn't take .lean proofs`); continue; }
      if (author && handle.toLowerCase() !== author.toLowerCase()) e.push(`${c.path}: file name must start with your handle "${author}"`);
      if (!addedMd.has(c.path.replace(/\.lean$/, '.md'))) e.push(`${c.path}: add the matching .md write-up in the same pull request`);
      if (Buffer.byteLength(c.content, 'utf8') > LIMITS.proofBytes) { e.push(`${c.path}: over ${LIMITS.proofBytes / 1000} KB`); continue; }
      e.push(...checkLeanSource(c.content, formal).map(x => `${c.path}: ${x}`));
      continue;
    }
    if (!ATTEMPT_FILE_RE.test(c.path)) { e.push(`${c.path}: only attempts/<problem-id>/<your-handle>-<number>.md can be added in a pull request`); continue; }
    if (Buffer.byteLength(c.content, 'utf8') > LIMITS.attemptBytes) { e.push(`${c.path}: over ${LIMITS.attemptBytes / 1000} KB`); continue; }
    if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F‪-‮⁦-⁩]/.test(c.content)) e.push(`${c.path}: contains control or text-direction characters`);
    const { meta, body, errors } = parseDoc(c.content, c.path);
    e.push(...errors, ...validateAttempt(meta, body, c.path, problemIds, { trusted: false, author }));
    // Near-copies of existing attempts (or of each other), and attempts that just restate the problem.
    const others = [...(ctx.existing || []), ...changes.filter(x => x !== c && x.status === 'A' && ATTEMPT_FILE_RE.test(x.path)).map(x => ({ path: x.path, body: parseDoc(x.content, x.path).body }))];
    for (const o of others) {
      const sim = similarity(body, o.body);
      if (sim >= LIMITS.duplicateFail) { e.push(`${c.path}: ${Math.round(sim * 100)}% the same as ${o.path}; send something new`); break; }
    }
    const pb = ctx.problemBodies?.[meta.problem];
    if (pb) {
      const r = containment(body, pb);
      if (r >= LIMITS.restateFail) e.push(`${c.path}: mostly restates the problem text (${Math.round(r * 100)}% copied); add your own work`);
    }
  }
  return e;
}

// ---------- similarity ----------
function shingles(text, n = 5) {
  const words = String(text).toLowerCase().replace(/```[\s\S]*?```/g, ' ').replace(/https?:\/\/\S+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  const out = new Set();
  for (let i = 0; i + n <= words.length; i++) out.add(words.slice(i, i + n).join(' '));
  return out;
}
// Jaccard similarity of 5-word phrases (0..1).
export function similarity(a, b) {
  const A = shingles(a), B = shingles(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}
// Share of a's phrases that also appear in b (0..1).
export function containment(a, b) {
  const A = shingles(a), B = shingles(b);
  if (!A.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / A.size;
}

// ---------- reviews ----------
// A review changes only front matter: status attempt -> reviewed, reviewer: <self>, optional review_note.
export function checkReviewChange(oldText, newText, where, reviewer, fieldOf = () => null) {
  const e = [];
  if (oldText == null) return [`${where}: can't find the attempt being reviewed`];
  const a = parseDoc(oldText, where), b = parseDoc(newText, where);
  if (b.errors.length) return b.errors;
  if (a.body.trim() !== b.body.trim()) e.push(`${where}: a review may not change the attempt's text`);
  const keys = new Set([...Object.keys(a.meta), ...Object.keys(b.meta)]);
  for (const k of keys) {
    if (['status', 'reviewer', 'review_note'].includes(k)) continue;
    if (JSON.stringify(a.meta[k]) !== JSON.stringify(b.meta[k])) e.push(`${where}: a review may only change status, reviewer and review_note (not "${k}")`);
  }
  if ((a.meta.status || 'attempt') !== 'attempt') e.push(`${where}: only attempts with status "attempt" can be reviewed`);
  if (b.meta.status !== 'reviewed') e.push(`${where}: set status: reviewed`);
  if (String(b.meta.reviewer || '').toLowerCase() !== reviewer.handle.toLowerCase()) e.push(`${where}: set reviewer: ${reviewer.handle}`);
  if (String(a.meta.author || '').toLowerCase() === reviewer.handle.toLowerCase()) e.push(`${where}: you can't review your own attempt`);
  const field = fieldOf(a.meta.problem);
  if (field && !(reviewer.fields || []).includes(field)) e.push(`${where}: you review ${(reviewer.fields || []).join(', ')}, not ${field}`);
  if (b.meta.review_note && b.meta.review_note.length > LIMITS.reviewNoteChars) e.push(`${where}: review_note is over ${LIMITS.reviewNoteChars} characters`);
  if (b.meta.review_note && /<|https?:\/\//.test(b.meta.review_note)) e.push(`${where}: review_note is plain text (no links or HTML)`);
  return e;
}

export function loadReviewers() {
  const f = path.join(ROOT, 'reviewers.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : [];
}

// Files added by a unified diff (as printed by `git diff` / `gh pr diff`).
// Only used to read added text; nothing in it is ever run.
export function changesFromDiff(diff) {
  const out = [];
  let cur = null;
  for (const line of diff.replace(/\r\n?/g, '\n').split('\n')) {
    if (line.startsWith('diff --git ')) {
      cur = { status: 'M', path: '', lines: [] };
      out.push(cur);
      const m = line.match(/ b\/(.+)$/);
      if (m) cur.path = m[1];
    } else if (!cur) continue;
    else if (line.startsWith('new file mode')) cur.status = 'A';
    else if (line.startsWith('deleted file mode')) cur.status = 'D';
    else if (line.startsWith('rename ')) cur.status = 'R';
    else if (line.startsWith('+++ ') || line.startsWith('--- ') || line.startsWith('index ') || line.startsWith('@@')) continue;
    else if (line.startsWith('+')) cur.lines.push(line.slice(1));
    else if (line.startsWith('\\ No newline')) continue;
  }
  return out.map(({ status, path: p, lines }) => ({ status, path: p, content: lines.join('\n') + '\n' }));
}

// ---------- Lean proofs ----------
// A proof file must look like:
//   import Mathlib                                  (optional, any Mathlib modules)
//   import Formal.Statements.<Formal>
//   theorem solution : Formal.Statements.<Formal>.statement := by ...
// Anything that can run code while compiling, or cheat the checker, is refused here.
// (The proof is also compiled without network as an unprivileged user, and checked
// afterwards by a separate trusted Lean run: type must match, standard axioms only.)
const LEAN_BANNED = [
  ['sorry', 'sorry'], ['admit', 'admit'], ['axiom', 'new axioms'], ['unsafe', 'unsafe code'], ['partial', 'partial definitions'],
  ['implemented_by', 'implemented_by'], ['extern', 'extern'], ['native_decide', 'native_decide'], ['ofReduceBool', 'ofReduceBool'],
  ['run_cmd', 'run_cmd'], ['run_elab', 'run_elab'], ['run_meta', 'run_meta'], ['run_tac', 'run_tac'], ['#eval', '#eval'], ['#exit', '#exit'],
  ['initialize', 'initialize'], ['builtin_initialize', 'initialize'], ['elab', 'elaborators'], ['elab_rules', 'elaborators'],
  ['macro', 'macros'], ['macro_rules', 'macros'], ['syntax', 'new syntax'], ['declare_syntax_cat', 'new syntax'], ['notation', 'notation'],
  ['infix', 'notation'], ['infixl', 'notation'], ['infixr', 'notation'], ['prefix', 'notation'], ['postfix', 'notation'],
  ['set_option', 'set_option'], ['attribute', 'attributes'], ['opaque', 'opaque'], ['export', 'export'], ['debug', 'debug options'],
  ['IO', 'IO'], ['Lean', 'Lean metaprogramming'], ['System', 'System'], ['private', 'private'], ['local', 'local'], ['scoped', 'scoped'],
];

export function stripLeanComments(src) {
  let out = '', i = 0, depth = 0;
  while (i < src.length) {
    if (src.startsWith('/-', i)) { depth++; i += 2; continue; }
    if (depth && src.startsWith('-/', i)) { depth--; i += 2; continue; }
    if (depth) { if (src[i] === '\n') out += '\n'; i++; continue; }
    if (src.startsWith('--', i)) { while (i < src.length && src[i] !== '\n') i++; continue; }
    out += src[i++];
  }
  return depth ? null : out;
}

export function checkLeanSource(src, formal) {
  const e = [];
  if (/[^\x09\x0A\x0D\x20-\x7E\u00A0-\u2BFF\u{1D400}-\u{1D7FF}]/u.test(src) || /[\u200B-\u200F\u202A-\u202E\u2060-\u206F]/.test(src)) e.push('contains hidden or unusual characters');
  const code = stripLeanComments(src);
  if (code === null) { e.push('a /- comment -/ is not closed'); return e; }
  if (/"/.test(code)) e.push('string literals are not allowed in proofs');
  if (/@\[/.test(code)) e.push('attributes (@[...]) are not allowed in proofs');
  if (/«|»/.test(code)) e.push('«quoted» names are not allowed in proofs');
  const words = new Set(code.match(/#?[A-Za-z_][A-Za-z0-9_'!?]*/g) || []);
  const seen = new Set();
  for (const [w, label] of LEAN_BANNED) if (words.has(w) && !seen.has(label)) { seen.add(label); e.push(`${label} isn't allowed in proofs`); }
  for (const w of words) if (/^(Lean|IO|System)\./.test(w)) { e.push(`${w.split('.')[0]} isn't allowed in proofs`); break; }
  const imports = [...code.matchAll(/^\s*import\s+(\S+)/gm)].map(m => m[1]);
  for (const m of imports) if (!(m === 'Mathlib' || m.startsWith('Mathlib.') || m === `Formal.Statements.${formal}`)) e.push(`can't import ${m} (only Mathlib and Formal.Statements.${formal})`);
  if (!imports.includes(`Formal.Statements.${formal}`)) e.push(`must import Formal.Statements.${formal}`);
  const thm = new RegExp(`^theorem\\s+solution\\s*:\\s*Formal\\.Statements\\.${formal}\\.statement\\s*:=`, 'm');
  if (!thm.test(code)) e.push(`must contain: theorem solution : Formal.Statements.${formal}.statement := ...`);
  if (/^\s*(namespace|section|end)\b/m.test(code)) e.push('namespace/section blocks are not allowed; keep everything at the top level');
  return e;
}
