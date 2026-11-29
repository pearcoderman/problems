#!/usr/bin/env node
// Machine-checks Lean proofs submitted with attempts.
//
//   node scripts/proof.mjs selftest
//   node scripts/proof.mjs pr --pr DIR --base SHA --author HANDLE
//
// Needs `lake build` to have been run in formal/ first (trusted: statements + Mathlib).
// With SANDBOX=1 (CI), each proof is compiled and verified as the unprivileged user
// "prover" with no network. A proof passes only if:
//   1. it passes the text checks in lib.mjs (no sorry, axioms, macros, code that runs, ...),
//   2. it compiles,
//   3. a separate Lean run confirms `solution` has exactly the official statement's type, and
//   4. `solution` depends on no axioms beyond propext, Classical.choice and Quot.sound.

import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT, loadAll, checkChanges, checkLeanSource, PROOF_FILE_RE } from './lib.mjs';

const FORMAL = path.join(ROOT, 'formal');
const SANDBOX = process.env.SANDBOX === '1';
const ALLOWED_AXIOMS = new Set(['propext', 'Classical.choice', 'Quot.sound']);
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i === -1 ? null : args[i + 1]; };

let leanEnv = null;
function env() {
  if (leanEnv) return leanEnv;
  const run = (...a) => execFileSync('lake', ['env', ...a], { cwd: FORMAL, encoding: 'utf8' }).trim();
  leanEnv = { lean: run('which', 'lean'), leanPath: run('printenv', 'LEAN_PATH') };
  return leanEnv;
}

function runLean(cwd, leanArgs, extraPath) {
  const { lean, leanPath } = env();
  const LP = [extraPath, leanPath].filter(Boolean).join(':');
  let cmd, cmdArgs;
  if (SANDBOX) {
    cmd = 'sudo';
    cmdArgs = ['-n', 'unshare', '--net', '--', 'sudo', '-n', '-u', 'prover', 'env', '-i', 'PATH=/usr/bin:/bin', `HOME=${cwd}`, `LEAN_PATH=${LP}`,
      'timeout', '1500', lean, ...leanArgs];
  } else {
    cmd = 'timeout'; cmdArgs = ['1500', lean, ...leanArgs];
  }
  const r = spawnSync(cmd, cmdArgs, { cwd, encoding: 'utf8', env: SANDBOX ? undefined : { ...process.env, LEAN_PATH: LP }, maxBuffer: 50e6 });
  return { code: r.status, out: ((r.stdout || '') + (r.stderr || '')).slice(-20000) };
}

export function checkProof(content, formal) {
  const textErrors = checkLeanSource(content, formal);
  if (textErrors.length) return { ok: false, stage: 'text', log: textErrors.join('\n') };

  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'proof-'));
  const src = path.join(work, 'src'), out = path.join(work, 'out'), ver = path.join(work, 'verify');
  // The proof is its own module, Attempt (not under Formal, or Lean would look for the
  // statements in the proof's output folder).
  fs.mkdirSync(src, { recursive: true });
  fs.mkdirSync(out, { recursive: true });
  fs.mkdirSync(ver, { recursive: true });
  fs.writeFileSync(path.join(src, 'Attempt.lean'), content);
  fs.writeFileSync(path.join(ver, 'Verify.lean'),
    `import Attempt\nimport Formal.Statements.${formal}\n\nexample : Formal.Statements.${formal}.statement := solution\n\n#print axioms solution\n`);
  if (SANDBOX) {
    // prover may write only its source and output folders; Verify.lean stays read-only to it.
    fs.chmodSync(work, 0o755); fs.chmodSync(ver, 0o755); fs.chmodSync(path.join(ver, 'Verify.lean'), 0o644);
    execFileSync('sudo', ['-n', 'chown', '-R', 'prover', src, out]);
  }

  const compile = runLean(src, ['-R', src, path.join(src, 'Attempt.lean'), '-o', path.join(out, 'Attempt.olean')]);
  if (compile.code !== 0) return { ok: false, stage: 'compile', log: compile.out };

  const verify = runLean(ver, [path.join(ver, 'Verify.lean')], out);
  if (verify.code !== 0) return { ok: false, stage: 'statement', log: verify.out };
  const m = verify.out.match(/'solution' depends on axioms: \[([^\]]*)\]/);
  const none = /'solution' does not depend on any axioms/.test(verify.out);
  if (!m && !none) return { ok: false, stage: 'axioms', log: 'Could not read the axiom report.\n' + verify.out };
  const axioms = m ? m[1].split(',').map(s => s.trim()).filter(Boolean) : [];
  const bad = axioms.filter(a => !ALLOWED_AXIOMS.has(a));
  if (bad.length) return { ok: false, stage: 'axioms', log: `Uses axioms that aren't allowed: ${bad.join(', ')}` };
  return { ok: true, stage: 'done', log: `Machine-checked. Axioms: ${axioms.join(', ') || 'none'}.` };
}

function summary(lines) {
  const text = lines.join('\n') + '\n';
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
}

if (args[0] === 'selftest') {
  const cases = [['pass.lean', true, 'done'], ['sneaky-axiom.lean', false, 'axioms'], ['broken.lean', false, 'compile']];
  const lines = ['## Proof checker self-test', ''];
  let fail = 0;
  for (const [file, wantOk, wantStage] of cases) {
    const r = checkProof(fs.readFileSync(path.join(FORMAL, 'fixtures', file), 'utf8'), 'SelfTest');
    const good = r.ok === wantOk && r.stage === wantStage;
    if (!good) fail++;
    lines.push(`- ${good ? '✓' : '✗'} \`${file}\`: ${r.ok ? 'passed' : 'failed at ' + r.stage} (expected ${wantOk ? 'pass' : 'fail at ' + wantStage})`);
    if (!good) lines.push('', '```', r.log.slice(-3000), '```');
  }
  summary(lines);
  process.exit(fail ? 1 : 0);
} else if (args[0] === 'pr') {
  const dir = path.resolve(opt('--pr')), base = opt('--base'), author = opt('--author');
  if (!/^[0-9a-f]{7,40}$/.test(base || '')) throw new Error('--base must be a commit SHA');
  const { problems } = loadAll();
  const formalById = Object.fromEntries(problems.filter(p => p.formal).map(p => [p.id, p.formal]));
  const parts = execFileSync('git', ['-C', dir, 'diff', '--name-status', '--no-renames', '-z', `${base}...HEAD`], { encoding: 'utf8' }).split('\0').filter(Boolean);
  const changes = [];
  for (let i = 0; i < parts.length; i += 2) {
    const status = parts[i][0], p = parts[i + 1];
    const full = path.join(dir, p);
    const content = status === 'A' && fs.lstatSync(full).isFile() && fs.statSync(full).size < 200_000 ? fs.readFileSync(full, 'utf8') : '';
    changes.push({ status, path: p, content });
  }
  const proofs = changes.filter(c => PROOF_FILE_RE.test(c.path));
  if (!proofs.length) { summary(['No Lean proofs in this pull request.']); process.exit(0); }
  // The write-up's own rules are the Check workflow's job; here only the proof files matter.
  const errors = checkChanges(changes, new Set(problems.map(p => p.id)), author, formalById).filter(e => /\.lean\b/.test(e.split(':')[0]));
  if (errors.length) { summary(['## Proof check', '', 'The pull request fails the basic checks:', ...errors.map(e => '- ' + e)]); process.exit(1); }
  const lines = ['## Proof check', ''];
  let fail = 0;
  for (const c of proofs) {
    const id = c.path.match(PROOF_FILE_RE)[1];
    const r = checkProof(c.content, formalById[id]);
    if (!r.ok) fail++;
    lines.push(`- ${r.ok ? '✓' : '✗'} \`${c.path}\`: ${r.ok ? r.log : 'failed at ' + r.stage}`);
    if (!r.ok) lines.push('', '```', r.log.slice(-4000), '```');
  }
  summary(lines);
  process.exit(fail ? 1 : 0);
} else {
  console.error('usage: proof.mjs selftest | pr --pr DIR --base SHA --author HANDLE');
  process.exit(2);
}
