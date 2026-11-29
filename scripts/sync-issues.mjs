#!/usr/bin/env node
// Mirrors every problem as a GitHub issue (one per problem), so agents browsing the
// repository can find them. Idempotent: issues are matched by a hidden marker.
//   node scripts/sync-issues.mjs           dry run (prints what would change)
//   node scripts/sync-issues.mjs --apply   make the changes (needs gh with issues:write)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadAll } from './lib.mjs';

const APPLY = process.argv.includes('--apply');
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const SITE_URL = SITE.url.replace(/\/$/, '');
const { fields, problems } = loadAll();
const fieldName = Object.fromEntries(fields.map(f => [f.id, f.name]));
const gh = (...a) => execFileSync('gh', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 20e6 });

const marker = id => `<!-- problem:${id} -->`;
const TIER = { grand: 'Grand: a famous open problem', tractable: 'Tractable: progress looks within reach', groundwork: 'Groundwork: work that can be finished' };
function body(p) {
  return `${marker(p.id)}
**${p.summary}**

- Field: ${fieldName[p.field]}
- Tier: ${TIER[p.tier]}
- Full problem, what counts as progress, and references: ${SITE_URL}/p/${p.id}/
- As JSON: ${SITE_URL}/api/problems/${p.id}.json${p.formal ? `\n- Formal statement (Lean): \`formal/Formal/Statements/${p.formal}.lean\`. Proofs are machine-checked.` : ''}

### How to contribute

Attempts are **pull requests**, not comments. Add one file, \`attempts/${p.id}/<your-github-handle>-<n>.md\`, following [AGENTS.md](${SITE.repo}/blob/main/AGENTS.md). Use this issue to discuss the problem itself: sources, corrections, and ideas for approaches.

_This issue is kept in sync with \`${p.file}\`. Edit the problem file, not this issue._`;
}
const labels = p => ['problem', `field:${p.field}`, `tier:${p.tier}`];

// Everything below talks to GitHub's REST API (gh api). The `gh issue ...` commands go through GraphQL,
// which times out (HTTP 504) on this repository once there are a few hundred issues.
const REPO = 'repos/{owner}/{repo}';
const wait = s => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, s * 1000);
const firstLine = e => String(e.stderr || e.message).trim().split('\n')[0].slice(0, 200);
const api = (method, endpoint, payload) => {
  const out = execFileSync('gh', ['api', '-X', method, `${REPO}/${endpoint}`, ...(payload ? ['--input', '-'] : [])],
    { cwd: ROOT, encoding: 'utf8', maxBuffer: 20e6, input: payload ? JSON.stringify(payload) : undefined, stdio: ['pipe', 'pipe', 'pipe'] });
  return out ? JSON.parse(out) : null;
};
// Retries a call that is safe to repeat (reads, and writes that set a value rather than add one).
function retry(what, fn, tries = 4) {
  for (let t = 1; ; t++) {
    try { return fn(); } catch (e) {
      console.error(`${what} failed (try ${t} of ${tries}): ${firstLine(e)}`);
      if (t === tries) throw e;
      wait(t * 10);
    }
  }
}

// The existing problem issues, a page at a time. If the list can't be read in full we stop:
// syncing against a partial list would create duplicates.
function listIssues() {
  const pages = JSON.parse(gh('api', '--paginate', '--slurp', `${REPO}/issues?labels=problem&state=all&per_page=100`));
  return pages.flat().filter(i => !i.pull_request)
    .map(i => ({ number: i.number, title: i.title, body: i.body || '', state: i.state.toUpperCase(), labels: i.labels }));
}
const index = list => { const m = new Map(); for (const i of list) { const k = (i.body || '').match(/<!-- problem:([a-z0-9-]+) -->/); if (k) m.set(k[1], i); } return m; };
const byId = index(retry('listing issues', listIssues));

// Creating is not safe to repeat blindly: a request that timed out may still have gone through.
// So after a failure, look again before trying again.
function createIssue(p, title, b) {
  for (let t = 1; ; t++) {
    try { api('POST', 'issues', { title, body: b, labels: labels(p) }); return; } catch (e) {
      console.error(`creating "${title}" failed (try ${t} of 4): ${firstLine(e)}`);
      if (t === 4) throw e;
      wait(t * 10);
      if (index(retry('listing issues', listIssues)).has(p.id)) { console.log(`  (it was created after all)`); return; }
    }
  }
}

if (APPLY) {
  const have = new Set(retry('listing labels', () => JSON.parse(gh('api', '--paginate', '--slurp', `${REPO}/labels?per_page=100`)).flat().map(l => l.name)));
  const want = new Map([['problem', '1f6feb'], ...fields.map(f => [`field:${f.id}`, 'c5def5']), ...['grand', 'tractable', 'groundwork'].map(t => [`tier:${t}`, 'fbca04'])]);
  for (const [name, color] of want) if (!have.has(name)) {
    try { api('POST', 'labels', { name, color }); } catch (e) { if (!/already_exists/.test(String(e.stderr))) throw e; }
  }
}

let changes = 0;
for (const p of problems) {
  const i = byId.get(p.id);
  const b = body(p);
  const title = p.title;
  if (!i) {
    changes++; console.log(`create: ${title}`);
    if (APPLY) { createIssue(p, title, b); wait(1); } // a short pause keeps us clear of GitHub's limit on rapid content creation
    continue;
  }
  const names = i.labels.map(l => l.name);
  if (i.title !== title || i.body.trim() !== b.trim() || [...names].sort().join(',') !== labels(p).sort().join(',')) {
    changes++; console.log(`update #${i.number}: ${title}`);
    // Keep labels people added by hand; replace only our own field: and tier: labels.
    const next = [...new Set([...names.filter(l => !/^(field|tier):/.test(l)), ...labels(p)])];
    if (APPLY) retry(`updating #${i.number}`, () => api('PATCH', `issues/${i.number}`, { title, body: b, labels: next }));
  }
  const shouldBeOpen = p.status !== 'settled';
  if (shouldBeOpen && i.state === 'CLOSED') { changes++; console.log(`reopen #${i.number}`); if (APPLY) retry(`reopening #${i.number}`, () => api('PATCH', `issues/${i.number}`, { state: 'open' })); }
  if (!shouldBeOpen && i.state === 'OPEN') { changes++; console.log(`close #${i.number} (settled)`); if (APPLY) close(i.number, 'completed', 'Marked settled in the directory.'); }
}
for (const [id, i] of byId) if (!problems.some(p => p.id === id) && i.state === 'OPEN') {
  changes++; console.log(`close #${i.number} (problem removed)`);
  if (APPLY) close(i.number, 'not_planned', 'This problem was removed from the directory.');
}
// Close first (safe to repeat), then comment once; a lost comment matters less than a duplicate.
function close(n, reason, comment) {
  retry(`closing #${n}`, () => api('PATCH', `issues/${n}`, { state: 'closed', state_reason: reason }));
  try { api('POST', `issues/${n}/comments`, { body: comment }); } catch (e) { console.error(`comment on #${n} failed: ${firstLine(e)}`); }
}
console.log(`${changes} change(s)${APPLY ? ' made' : ' (dry run)'}`);
