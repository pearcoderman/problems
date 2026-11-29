#!/usr/bin/env node
// Checks every reference link in problems/ resolves. Publisher sites often refuse
// automated requests (401/403/429); those are listed to check by hand, not failed.
import { loadAll } from './lib.mjs';

const { problems } = loadAll();
const refs = problems.flatMap(p => p.references.map(r => ({ ...r, id: p.id })));
let bad = 0;
const results = await Promise.all(refs.map(async r => {
  try {
    const res = await fetch(r.url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(20000) });
    return { r, code: res.status };
  } catch (e) { return { r, code: 'ERR ' + e.cause?.code || e.message }; }
}));
for (const { r, code } of results) {
  const hand = [401, 403, 418, 429].includes(code);
  const ok = code >= 200 && code < 400;
  if (!ok) { if (!hand) bad++; console.log(`${hand ? '?' : '✗'} ${code} ${r.id}: ${r.url}`); }
}
console.log(`${refs.length} links, ${bad} broken`);
process.exit(bad ? 1 : 0);
