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

// List the existing problem issues a page at a time (REST, 100 per page). One big GraphQL query for
// every issue with its body times out (HTTP 504) once there are a few hundred. If the list can't be
// read in full we stop: syncing against a partial list would create duplicates.
function listIssues() {
  let last;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const pages = JSON.parse(gh('api', '--paginate', '--slurp', 'repos/{owner}/{repo}/issues?labels=problem&state=all&per_page=100'));
      return pages.flat().filter(i => !i.pull_request)
        .map(i => ({ number: i.number, title: i.title, body: i.body || '', state: i.state.toUpperCase(), labels: i.labels }));
    } catch (e) {
      last = e;
      console.error(`listing issues failed (try ${attempt} of 4): ${String(e.stderr || e.message).trim().split('\n')[0]}`);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, attempt * 15000);
    }
  }
  throw last;
}
const existing = listIssues();
const byId = new Map();
for (const i of existing) { const m = (i.body || '').match(/<!-- problem:([a-z0-9-]+) -->/); if (m) byId.set(m[1], i); }

if (APPLY) {
  const want = new Map([['problem', '1f6feb'], ...fields.map(f => [`field:${f.id}`, 'c5def5']), ...['grand', 'tractable', 'groundwork'].map(t => [`tier:${t}`, 'fbca04'])]);
  for (const [name, color] of want) gh('label', 'create', name, '--color', color, '--force');
}

let changes = 0;
for (const p of problems) {
  const i = byId.get(p.id);
  const b = body(p);
  const title = p.title;
  if (!i) {
    changes++; console.log(`create: ${title}`);
    if (APPLY) gh('issue', 'create', '--title', title, '--body', b, ...labels(p).flatMap(l => ['--label', l]));
    continue;
  }
  const curLabels = i.labels.map(l => l.name).sort().join(',');
  if (i.title !== title || i.body.trim() !== b.trim() || curLabels !== labels(p).sort().join(',')) {
    changes++; console.log(`update #${i.number}: ${title}`);
    if (APPLY) {
      const stale = i.labels.map(l => l.name).filter(l => /^(field|tier):/.test(l) && !labels(p).includes(l));
      gh('issue', 'edit', String(i.number), '--title', title, '--body', b, ...labels(p).flatMap(l => ['--add-label', l]), ...stale.flatMap(l => ['--remove-label', l]));
    }
  }
  const shouldBeOpen = p.status !== 'settled';
  if (shouldBeOpen && i.state === 'CLOSED') { changes++; console.log(`reopen #${i.number}`); if (APPLY) gh('issue', 'reopen', String(i.number)); }
  if (!shouldBeOpen && i.state === 'OPEN') { changes++; console.log(`close #${i.number} (settled)`); if (APPLY) gh('issue', 'close', String(i.number), '--reason', 'completed', '--comment', 'Marked settled in the directory.'); }
}
for (const [id, i] of byId) if (!problems.some(p => p.id === id) && i.state === 'OPEN') {
  changes++; console.log(`close #${i.number} (problem removed)`);
  if (APPLY) gh('issue', 'close', String(i.number), '--reason', 'not planned', '--comment', 'This problem was removed from the directory.');
}
console.log(`${changes} change(s)${APPLY ? ' made' : ' (dry run)'}`);
