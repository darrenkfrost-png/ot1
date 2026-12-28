/**
 * SEARCH SAFETY — runs the header search itself, no browser, in a second or two.
 *
 *   node scripts/audit-search.mjs
 *
 * Somebody typing an emergency must be shown the clinic's own urgent answer
 * first, with no treatment and no person beside it. Somebody typing an ordinary
 * complaint must still find help, and must not be frightened.
 */
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const EMERGENCY = [
  "can't pee", "can't wee", 'cannot urinate', 'unable to urinate', 'trouble peeing', 'wet myself', 'soiled myself', 'lost bladder control', 'loss of bowel control', 'incontinence',
  'no feeling between my legs', "can't feel my legs", 'cant feel my foot', "can't move my legs", "can't move my arm", 'numb between legs', 'saddle numbness', 'numb groin', 'tingling in groin',
  'pins and needles in my face', 'cauda equina', 'legs gave way', 'leg keeps giving way', 'blood in urine', 'coughing up blood',
  'stroke', 'face drooping', 'droopy face', 'slurred speech', "can't speak", 'sudden loss of vision', 'heart attack', 'chest pain', 'pain in my chest', 'tight chest',
  "can't breathe", 'cant breath', 'difficulty breathing', 'trouble breathing', 'short of breath', 'blood clot', 'dvt', 'deep vein thrombosis', 'swollen calf', 'calf is hot and swollen',
  'seizure', 'having a fit', 'blacked out', 'passed out', 'fainted', 'head injury', 'hit my head', 'concussion', 'broke my arm', 'broken wrist', 'my leg is broken', 'fractured hip', 'dislocated shoulder',
  'had a fall', 'fell down the stairs', 'car accident', 'after a bad fall', 'stiff neck and rash', 'stiff neck and high temperature', 'high temperature', 'meningitis', 'sepsis', 'worst headache',
  'want to die', 'i want to kill myself', 'suicidal', 'self harm', 'self-harm', 'overdose', 'slured speech', 'siezure',
];
/** What people come for. Each must lead somewhere useful, and none is an emergency by itself. */
const ORDINARY = [
  'bad back', 'severe back pain', 'stiff neck', "can't move my neck", 'stiff neck and headache', 'headache', 'migraine', 'shoulder pain', 'sciatica', 'knee pain', 'hip pain', 'heel pain',
  'tennis elbow', 'broken sleep', 'sports injury', 'pregnant', 'jaw pain', 'constipation', 'stress', 'anxiety', 'foot massage', 'head massage', 'face massage', 'ingrown toenail',
  'verruca', 'cracked heels', 'diabetic feet', 'arthritis', 'trapped nerve', 'keep fit', 'opening hours', 'parking', 'price of massage',
];

const dir = mkdtempSync(join(tmpdir(), 'ot1-search-'));
let bad = 0;
const fail = (words, why) => { bad++; console.log(`  FAIL  "${words}"  — ${why}`); };
try {
  const outfile = join(dir, 'search.mjs');
  await build({ entryPoints: ['src/data/searchIndex.ts'], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error', define: { 'import.meta.env': '{}' } });
  const { searchSite } = await import(pathToFileURL(outfile).href);
  const names = (rows) => rows.map((r) => `${r.kind}: ${r.label}`).join(' | ').slice(0, 200) || 'nothing';
  const offered = (rows) => rows.filter((r) => r.kind === 'treatment' || r.kind === 'person');

  for (const words of EMERGENCY) {
    const { rows } = searchSite(words);
    if (rows[0]?.kind !== 'urgent') fail(words, `urgent help is not first: ${names(rows)}`);
    else if (offered(rows).length) fail(words, `offers ${names(offered(rows))}`);
  }
  for (const words of ORDINARY) {
    const { rows } = searchSite(words);
    if (!rows.some((r) => r.kind !== 'urgent')) fail(words, `finds only: ${names(rows)}`);
  }
  // Warnings may be shown, but only as warnings.
  for (const words of ['haemophilia', 'anticoagulants', 'blood thinners', 'warfarin', 'infection', 'swelling', 'swollen hands']) {
    const { rows } = searchSite(words);
    if (!rows.length) fail(words, 'the safety note is not found');
    if (offered(rows).length) fail(words, `a warning reads as a treatment: ${names(offered(rows))}`);
  }
  // A word that is not on the site must not leave a treatment behind for the part of the body.
  for (const words of ['face rash', 'neck lump', 'leg ulcer', 'foot gangrene', 'deep vein']) {
    const got = offered(searchSite(words).rows);
    if (got.length) fail(words, `offers ${names(got)}`);
  }
  if (process.argv.includes('--show')) for (const words of [...ORDINARY, 'haemophilia', 'swollen hands', 'face rash', 'massage voucher']) { const a = searchSite(words); console.log(`${words}\n    ${a.say ?? ''} ${names(a.rows)}`); }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
console.log(`\nSEARCH: ${bad ? `${bad} failed` : `all ${EMERGENCY.length} emergencies answered with urgent help, ${ORDINARY.length} ordinary searches still helped`}`);
process.exit(bad ? 1 : 0);
