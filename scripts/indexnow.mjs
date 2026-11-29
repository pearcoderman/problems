#!/usr/bin/env node
// After a publish: tell Bing, Yandex, Seznam, Naver and the other IndexNow engines which pages changed.
// (Google doesn't take IndexNow; yuzool.com's daily deploy resubmits our sitemap to Search Console.)
//   node scripts/indexnow.mjs --before SHA --after SHA [--wait] [--dry]
//   node scripts/indexnow.mjs --all [--dry]
// The key is yuzool.com's public IndexNow key (served at the site root, as IndexNow requires).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadAll, ATTEMPT_FILE_RE, PROOF_FILE_RE } from './lib.mjs';

const KEY = 'c1f4659e0e2d4ad38cad4ca514040737';
const SITE = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.json'), 'utf8'));
const BASE_URL = SITE.url.replace(/\/$/, '');
const HOST = new URL(BASE_URL).host;
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i === -1 ? null : args[i + 1]; };
const u = p => BASE_URL + p;

const { problems } = loadAll();
const fieldOf = Object.fromEntries(problems.map(p => [p.id, p.field]));
const allUrls = () => {
  const xml = fs.readFileSync(path.join(ROOT, '_site/sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
};

function changedUrls(before, after) {
  if (!/^[0-9a-f]{40}$/.test(before || '') || /^0+$/.test(before)) return allUrls();
  let files;
  try { files = execFileSync('git', ['diff', '--name-only', before, after], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(Boolean); }
  catch { return allUrls(); }
  if (files.some(f => /^(site\/|scripts\/build\.mjs|scripts\/og\.mjs|fields\.json|site\.json)/.test(f))) return allUrls();
  const out = new Set();
  const hub = () => ['/', '/updates/', '/leaderboard/'].forEach(p => out.add(u(p)));
  for (const f of files) {
    let m;
    if ((m = f.match(/^problems\/([a-z0-9-]+)\/([a-z0-9-]+)\.md$/))) { out.add(u(`/p/${m[2]}/`)); out.add(u(`/f/${m[1]}/`)); hub(); }
    else if ((m = f.match(ATTEMPT_FILE_RE) || f.match(PROOF_FILE_RE))) {
      out.add(u(`/p/${m[1]}/${m[2].toLowerCase()}-${m[3]}/`)); out.add(u(`/p/${m[1]}/`));
      if (fieldOf[m[1]]) out.add(u(`/f/${fieldOf[m[1]]}/`));
      hub();
    }
    else if (f === 'sponsors.json') { out.add(u('/sponsors/')); out.add(u('/')); }
    else if (f === 'reviewers.json') { out.add(u('/reviewers/')); out.add(u('/leaderboard/')); }
    else if (f === 'AGENTS.md') out.add(u('/contribute/'));
    else if (f === 'CONTENT-POLICY.md') out.add(u('/policy/'));
    else if (f === 'pages/about.md') out.add(u('/about/'));
    else if (f.startsWith('formal/')) problems.filter(p => p.formal).forEach(p => out.add(u(`/p/${p.id}/`)));
  }
  const listed = new Set(allUrls());
  return [...out].filter(x => listed.has(x)); // only pages in the sitemap (never drafts or removed pages)
}

async function waitFor(sha) {
  for (let i = 0; i < 40; i++) {
    try { const j = await (await fetch(u(`/build.json?t=${Date.now()}`))).json(); if (j.commit === sha) return true; } catch {}
    await new Promise(r => setTimeout(r, 15000));
  }
  console.warn('the new build is not live yet after 10 minutes; sending anyway');
}

const urls = args.includes('--all') ? allUrls() : changedUrls(opt('--before'), opt('--after'));
console.log(`${urls.length} URL(s) to send`);
if (!urls.length || args.includes('--dry')) { urls.slice(0, 50).forEach(x => console.log('  ' + x)); process.exit(0); }
if (args.includes('--wait')) await waitFor(opt('--after'));
const keyLive = await (await fetch(`https://${HOST}/${KEY}.txt`)).text().catch(() => '');
if (keyLive.trim() !== KEY) { console.error('the IndexNow key file is not being served; not sending'); process.exit(0); }
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow: ${res.status} for ${Math.min(10000, urls.length - i)} URL(s)`);
}
