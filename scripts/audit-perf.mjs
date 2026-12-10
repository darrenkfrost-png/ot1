/**
 * PERFORMANCE BUDGET — deterministic checks that stop the site getting heavier
 * one commit at a time. No timing, no flakiness: just sizes and hosts.
 *
 *   node scripts/audit-perf.mjs                  (exits 1 if the hotlink count rose)
 *   node scripts/audit-perf.mjs --write          (re-baseline the hotlink count)
 *
 * TWO PARTS
 *
 *  1. THE HOTLINK RATCHET (fails the run). The site still loads some images from
 *     images.unsplash.com and osteopathyandwellbeing.co.uk/wp-content — a
 *     stranger's host and the clinic's old WordPress, each sent every visitor's
 *     address and free to change or vanish. This counts those references in
 *     src/ against a committed baseline and FAILS if the count rises, so no new
 *     hotlink is ever added and every image self-hosted lowers the bar. (A
 *     separate item self-hosts the current ones; this stops new ones meanwhile.)
 *     The youtube-nocookie embed is deliberately exempt.
 *
 *  2. THE DIST REPORT (information, after a build). Entry JavaScript gzipped,
 *     the number of font files, and the largest asset. Printed, not failed on,
 *     until the numbers have been watched across a few real builds — a budget
 *     set from a figure nobody has confirmed is just a future false alarm.
 *
 * PLANT TEST: add a new `images.unsplash.com/...` string to any src file and the
 * ratchet rises by one, so the run exits 1. Proven before this was trusted.
 */

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');
const DIST = join(ROOT, 'dist');
const BASELINE = join(ROOT, 'scripts', 'perf-baseline.json');

const walk = (dir, test) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, test));
    else if (test.test(name)) out.push(p);
  }
  return out;
};

/* ---- part 1: the hotlink ratchet ---- */
const HOTLINKS = [
  { id: 'unsplash', re: /images\.unsplash\.com/g, why: "a stranger's image host" },
  { id: 'wp-content', re: /osteopathyandwellbeing\.co\.uk\/wp-content/g, why: "the clinic's old WordPress" },
];
const counts = {};
const samples = {};
for (const h of HOTLINKS) {
  let n = 0; const ex = [];
  for (const f of walk(SRC, /\.(tsx?|css)$/)) {
    const src = readFileSync(f, 'utf8');
    h.re.lastIndex = 0;
    const m = src.match(h.re);
    if (m) { n += m.length; if (ex.length < 4) ex.push(relative(ROOT, f)); }
  }
  counts[h.id] = n;
  samples[h.id] = ex;
}

if (process.argv.includes('--write') || !existsSync(BASELINE)) {
  writeFileSync(BASELINE, JSON.stringify({
    _note: 'Hotlink ratchet baseline. Counts may only go DOWN as images are self-hosted. Re-baseline with --write after lowering one, never to clear a rise.',
    _written: new Date().toISOString().slice(0, 10),
    hotlinks: counts,
  }, null, 2) + '\n');
  console.log('PERF: hotlink baseline written to scripts/perf-baseline.json');
  for (const h of HOTLINKS) console.log(`  ${String(counts[h.id]).padStart(3)}  ${h.id}`);
  process.exit(0);
}

const baseline = JSON.parse(readFileSync(BASELINE, 'utf8')).hotlinks || {};
let fails = 0;
console.log('\n▶ performance budget');
for (const h of HOTLINKS) {
  const now = counts[h.id], was = baseline[h.id] ?? 0;
  if (now > was) {
    fails += 1;
    console.log(`\n✗ hotlink ${h.id} rose ${was} → ${now} (${h.why})`);
    for (const s of samples[h.id]) console.log(`    e.g. ${s}`);
  } else if (now < was) {
    console.log(`  ✓ hotlink ${h.id} fell ${was} → ${now} — lower the baseline (--write) to lock it in.`);
  } else {
    console.log(`  · hotlink ${h.id}: ${now} (held)`);
  }
}

/* ---- part 2: the dist report (information only) ---- */
const kb = (bytes) => (bytes / 1024).toFixed(1) + 'KB';
if (existsSync(join(DIST, 'assets'))) {
  const assets = readdirSync(join(DIST, 'assets'));
  const js = assets.filter((n) => n.endsWith('.js'));
  const fonts = assets.filter((n) => /\.(woff2?|ttf|otf)$/.test(n));
  // The entry chunk is the largest index-*.js, as a proxy for first load.
  const entry = js.map((n) => ({ n, size: statSync(join(DIST, 'assets', n)).size }))
    .filter((f) => /^index-/.test(f.n)).sort((a, b) => b.size - a.size)[0]
    || js.map((n) => ({ n, size: statSync(join(DIST, 'assets', n)).size })).sort((a, b) => b.size - a.size)[0];
  console.log('\n  dist report (information, not a failing rule yet):');
  if (entry) {
    const gz = gzipSync(readFileSync(join(DIST, 'assets', entry.n))).length;
    console.log(`    entry JS ${entry.n}: ${kb(entry.size)} raw, ${kb(gz)} gzipped  (watching toward a 200KB gz budget)`);
  }
  console.log(`    font files in dist/assets: ${fonts.length}  (watching toward 3 on first load)`);
  const biggest = assets.map((n) => ({ n, size: statSync(join(DIST, 'assets', n)).size })).sort((a, b) => b.size - a.size)[0];
  if (biggest) console.log(`    largest asset: ${biggest.n} at ${kb(biggest.size)}`);
} else {
  console.log('\n  dist report skipped — no dist/assets (run after npm run build).');
}

console.log(`\n${'='.repeat(64)}`);
console.log(fails ? `PERF: ${fails} hotlink count(s) rose — do not add a new remote image.` : 'PERF: hotlink ratchet held');
process.exit(fails ? 1 : 0);
