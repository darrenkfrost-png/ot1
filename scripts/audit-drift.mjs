/**
 * DESIGN-DRIFT RATCHET — counts the arbitrary, one-off values that quietly
 * undermine a design system, and fails the run if any count has RISEN above a
 * committed baseline.
 *
 *   node scripts/audit-drift.mjs                 (exits 1 if any count rose)
 *   node scripts/audit-drift.mjs --write         (re-baseline to today's counts)
 *
 * WHY A RATCHET AND NOT A BAN
 *
 * Consistency is not decided once; it erodes one pasted class string at a time.
 * A hard ban would force a single giant rewrite and block every other change
 * until it lands. A ratchet instead freezes today's counts and only ever lets
 * them go DOWN: a new `text-[11px]` or a fresh raw `#1e293b` fails the gate,
 * while each token migration that removes one locks in its gain (the script
 * prints a reminder to lower the baseline whenever a count falls).
 *
 * Every number here was counted from the source when the baseline was written,
 * not remembered. The baseline lives in scripts/drift-baseline.json so the
 * ratchet is reviewable in a diff.
 *
 * NEW GUARD, PLANT-TESTED: paste a `text-[9px]` or a raw `#abcdef` into any
 * .tsx file and the matching count rises by one, so the run exits 1. Proven
 * before this was trusted (see the report that shipped it).
 */

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');
const BASELINE = join(ROOT, 'scripts', 'drift-baseline.json');

const walk = (dir) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.tsx$/.test(name)) out.push(p);
  }
  return out;
};

/* Each counter is a regex applied to the whole of every .tsx file. `distinct`
   counts unique matched values (how many different hex colours exist) instead
   of every use; the rest count every occurrence. `label` is what a rise means
   in plain words. */
const COUNTERS = [
  {
    id: 'tiny-text',
    label: 'text-[Npx] under 12px (too small for a patient to read comfortably)',
    re: /text-\[(\d+)px\]/g,
    keep: (m) => Number(m[1]) < 12,
  },
  {
    id: 'arbitrary-tracking',
    label: 'tracking-[..em] one-off letter-spacing values',
    re: /tracking-\[[^\]]+\]/g,
  },
  {
    id: 'arbitrary-radius',
    label: 'rounded-[..] one-off corner radii',
    re: /rounded-(?:[a-z]+-)?\[[^\]]+\]/g,
  },
  {
    id: 'arbitrary-shadow',
    label: 'shadow-[...] one-off box-shadows',
    re: /shadow-\[[^\]]+\]/g,
  },
  {
    id: 'raw-hex',
    label: 'distinct raw #rrggbb / #rgb hex colours written in TSX (not through a token)',
    re: /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,
    distinct: true,
    normalise: (s) => s.toLowerCase(),
  },
  {
    id: 'raw-rgba',
    label: 'rgba()/rgb() colour literals written in TSX',
    re: /\brgba?\(\s*\d/g,
  },
  {
    id: 'arbitrary-z',
    label: 'z-[n] arbitrary stacking values',
    re: /\bz-\[\d+\]/g,
  },
  {
    id: 'arbitrary-blur',
    label: 'blur-[Npx] raw blur radii (migrate to the GlowOrb token)',
    re: /blur-\[[^\]]+\]/g,
  },
];

const files = walk(SRC);
const counts = {};
const samples = {};

for (const c of COUNTERS) {
  const seen = new Set();
  let total = 0;
  const examples = [];
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    c.re.lastIndex = 0;
    for (const m of src.matchAll(c.re)) {
      if (c.keep && !c.keep(m)) continue;
      const value = c.normalise ? c.normalise(m[0]) : m[0];
      if (c.distinct) {
        if (!seen.has(value)) { seen.add(value); if (examples.length < 6) examples.push(value); }
      } else {
        total += 1;
        if (examples.length < 6) examples.push(`${relative(ROOT, f)}: ${m[0]}`);
      }
    }
  }
  counts[c.id] = c.distinct ? seen.size : total;
  samples[c.id] = examples;
}

const writing = process.argv.includes('--write');

if (writing || !existsSync(BASELINE)) {
  const payload = {
    _note: 'Design-drift ratchet baseline. Counts may only go DOWN. Re-baseline with: node scripts/audit-drift.mjs --write — and only after a migration that lowered a count, never to clear a rise.',
    _written: new Date().toISOString().slice(0, 10),
    counts,
  };
  writeFileSync(BASELINE, JSON.stringify(payload, null, 2) + '\n');
  console.log(`DRIFT: baseline ${existsSync(BASELINE) ? 'rewritten' : 'written'} to scripts/drift-baseline.json`);
  for (const c of COUNTERS) console.log(`  ${String(counts[c.id]).padStart(4)}  ${c.id}`);
  process.exit(0);
}

const baseline = JSON.parse(readFileSync(BASELINE, 'utf8')).counts || {};
let rose = 0, fell = 0;

console.log('\n▶ design-drift ratchet');
for (const c of COUNTERS) {
  const now = counts[c.id];
  const was = baseline[c.id];
  if (was === undefined) {
    console.log(`\n  NEW counter "${c.id}" at ${now} — add it to the baseline with --write.`);
    continue;
  }
  if (now > was) {
    rose += 1;
    console.log(`\n✗ ${c.id} rose ${was} → ${now}`);
    console.log(`  ${c.label}`);
    for (const s of samples[c.id]) console.log(`    e.g. ${s}`);
  } else if (now < was) {
    fell += 1;
    console.log(`  ✓ ${c.id} fell ${was} → ${now} — lower the baseline (run with --write) to lock this in.`);
  }
}

console.log(`\n${'='.repeat(64)}`);
if (rose) {
  console.log(`DRIFT: ${rose} counter(s) rose — a one-off value crept back in. Use a shared token or lower the count.`);
} else {
  console.log(`DRIFT: held or improved — ${COUNTERS.length} counters checked${fell ? `, ${fell} fell (re-baseline to lock in)` : ''}`);
}
process.exit(rose ? 1 : 0);
