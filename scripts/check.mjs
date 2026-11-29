#!/usr/bin/env node
// node scripts/check.mjs                 check every problem and attempt in this repo
// node scripts/check.mjs --pr DIR --base SHA --author HANDLE
//      check a pull request checked out in DIR against this (trusted) copy of the rules

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { loadAll, checkChanges, loadReviewers } from './lib.mjs';

const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i === -1 ? null : args[i + 1]; };

const { problems, attempts, errors } = loadAll();

if (!args.includes('--pr')) {
  report(errors, `${problems.length} problems, ${attempts.length} attempts`);
} else {
  if (errors.length) report(errors, 'the base branch itself has errors');
  const dir = path.resolve(opt('--pr'));
  const base = opt('--base');
  const author = opt('--author');
  if (!/^[0-9a-f]{7,40}$/.test(base || '')) report(['--base must be a commit SHA']);
  const out = execFileSync('git', ['-C', dir, 'diff', '--name-status', '--no-renames', '-z', `${base}...HEAD`], { encoding: 'utf8' });
  const parts = out.split('\0').filter(Boolean);
  const changes = [];
  for (let i = 0; i < parts.length; i += 2) {
    const status = parts[i][0], p = parts[i + 1];
    const full = path.join(dir, p);
    let content = '';
    if (status === 'A' || status === 'M') {
      const st = fs.lstatSync(full);
      if (!st.isFile()) { changes.push({ status: 'X', path: p, content }); continue; }
      content = st.size > 200_000 ? 'x'.repeat(200_001) : fs.readFileSync(full, 'utf8');
    }
    changes.push({ status, path: p, content });
  }
  const formalById = Object.fromEntries(problems.filter(p => p.formal).map(p => [p.id, p.formal]));
  const ctx = {
    existing: attempts.map(a => ({ path: a.file, body: a.body })),
    problemBodies: Object.fromEntries(problems.map(p => [p.id, p.body])),
    reviewers: loadReviewers(),
    fieldOf: id => problems.find(p => p.id === id)?.field || null,
    oldContent: p => { try { return execFileSync('git', ['-C', dir, 'show', `${base}:${p}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } },
  };
  report(checkChanges(changes, new Set(problems.map(p => p.id)), author, formalById, ctx), `${changes.length} file(s) look good`);
}

function report(errs, okMsg) {
  if (errs.length) {
    console.error(`✗ ${errs.length} problem(s):\n` + errs.map(e => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(`✓ ${okMsg}`);
  process.exit(0);
}
