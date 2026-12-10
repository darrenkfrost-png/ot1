/**
 * PLAIN-ENGLISH CHANGE LOG — writes docs/CHANGES.md from the git history so the
 * clinic has a readable record of when patient-visible wording and facts changed.
 *
 *   node scripts/changelog.mjs            (rewrites docs/CHANGES.md)
 *   node scripts/changelog.mjs --check    (exits 1 if CHANGES.md is out of date)
 *
 * WHY THIS EXISTS
 *
 * Advertising complaints turn on exactly one question: what did the page say,
 * and when. The clinic had no record of that. The commit subjects on this
 * project are already written in plain English ("content: treatment copy held
 * to what the clinic's own pages say"), so this turns them into one line each,
 * grouped by month, newest first.
 *
 * WHAT IT LEAVES OUT. Commits that touch only scripts, audits, docs or the
 * DEFROST integration are machinery, not something a patient sees, so they are
 * dropped. A commit that changes the clinic's own facts — hours, phone,
 * address (src/data/clinic.ts), the FAQ, the reviews, or the treatment and
 * practitioner text (src/data/index.ts) — is flagged, because those are the
 * lines an advertising rule acts on. A commit whose subject carries a "[site]"
 * tag is marked as one the clinic should read.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const OUT = join(ROOT, 'docs', 'CHANGES.md');

/* Files whose change the clinic should notice: the facts a complaint turns on. */
const FLAGGED = [
  { re: /^src\/data\/clinic\.ts$/, note: 'hours, phone or address' },
  { re: /^src\/data\/faq\.ts$/, note: 'FAQ answers' },
  { re: /^src\/data\/reviews\.ts$/, note: 'reviews or the rating shown' },
  { re: /^src\/data\/index\.ts$/, note: 'treatment or practitioner text' },
];

/* A commit that touches ONLY these paths is machinery, not patient-visible. */
const MACHINERY = /^(scripts\/|docs\/|\.github\/|DEFROST-|firebase|firestore|metadata\.json|tsconfig|vite\.config|package(-lock)?\.json|\.env|public\/defrost\/|public\/brand\/|public\/404\.html)/;

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' });

/* One record per commit: hash, date, subject, the files it changed. */
const raw = git('log', '--no-merges', '--date=short', '--pretty=format:%x1e%h%x1f%ad%x1f%s', '--name-only');
const commits = [];
for (const block of raw.split('\x1e').slice(1)) {
  const [head, ...rest] = block.split('\n');
  const [hash, date, subject] = head.split('\x1f');
  const files = rest.map((l) => l.trim()).filter(Boolean);
  commits.push({ hash, date, subject, files });
}

const visible = commits.filter((c) => {
  if (!c.files.length) return false;                       // nothing changed on disk
  return c.files.some((f) => !MACHINERY.test(f));          // at least one patient-facing file
});

/* Group by YYYY-MM, newest month first. */
const byMonth = new Map();
for (const c of visible) {
  const month = c.date.slice(0, 7);
  if (!byMonth.has(month)) byMonth.set(month, []);
  byMonth.get(month).push(c);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthTitle = (ym) => { const [y, m] = ym.split('-'); return `${MONTHS[Number(m) - 1]} ${y}`; };

const flagsFor = (c) => {
  const notes = new Set();
  for (const f of c.files) for (const g of FLAGGED) if (g.re.test(f.replace(/\\/g, '/'))) notes.add(g.note);
  return [...notes];
};

/* Strip the "type:" prefix that developers use so the line reads as plain
   English for the clinic, but keep the words themselves. */
const clean = (subject) => subject.replace(/^(feat|fix|content|docs|chore|refactor|audits?|style|perf)(\([^)]*\))?:\s*/i, '');

const lines = [];
lines.push('# What changed on the website');
lines.push('');
lines.push('A plain-English record of every change a patient could see, newest first.');
lines.push('Generated from the project history by `node scripts/changelog.mjs` — do not');
lines.push('edit by hand. A **[FACTS]** flag marks a change to the clinic\'s own details');
lines.push('(hours, phone, address, FAQ, reviews, or treatment and practitioner text);');
lines.push('a **[READ]** flag marks a change the clinic was asked to read.');
lines.push('');

for (const month of [...byMonth.keys()].sort().reverse()) {
  lines.push(`## ${monthTitle(month)}`);
  lines.push('');
  for (const c of byMonth.get(month)) {
    const flags = [];
    if (/\[site\]/i.test(c.subject)) flags.push('**[READ]**');
    const facts = flagsFor(c);
    if (facts.length) flags.push(`**[FACTS: ${facts.join('; ')}]**`);
    const tag = flags.length ? ` ${flags.join(' ')}` : '';
    lines.push(`- ${c.date} — ${clean(c.subject.replace(/\s*\[site\]\s*/i, ' ').trim())}${tag}`);
  }
  lines.push('');
}

const body = lines.join('\n');

if (process.argv.includes('--check')) {
  const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  if (current.trim() !== body.trim()) {
    console.error('✗ docs/CHANGES.md is out of date. Run: node scripts/changelog.mjs');
    process.exit(1);
  }
  console.log('CHANGES.md is up to date.');
  process.exit(0);
}

writeFileSync(OUT, body + '\n');
console.log(`CHANGES: wrote ${visible.length} patient-visible entries across ${byMonth.size} month(s) to docs/CHANGES.md`);
