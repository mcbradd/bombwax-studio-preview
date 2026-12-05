import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const root = resolve('public');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate element IDs');
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('https:')) continue;
  if (url.startsWith('#')) { if (url !== '#') assert.ok(ids.includes(url.slice(1)), `Missing anchor ${url}`); continue; }
  assert.ok(existsSync(resolve(root, url)), `Missing asset ${url}`);
}
assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.match(html, /id="preview-submit"[^>]+disabled/);
assert.match(html, /Not completed BombWax commissions/);
const js = readFileSync(resolve(root, 'script.js'), 'utf8');
assert.ok(!/\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\b/.test(js), 'Demo must not send or persist user input');
console.log('PASS: assets, anchors, unique IDs, noindex, no-JS submit guard, mock labels, and no demo transmission/storage APIs.');
