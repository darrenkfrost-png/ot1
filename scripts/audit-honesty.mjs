/**
 * HONESTY AUDIT — greps the source for the specific untruths and dead patterns
 * this project has already had to remove once, so none of them can come back.
 *
 *   node scripts/audit-honesty.mjs        (exits 1 if anything is found)
 *
 * WHY A GREP AND NOT A JUDGEMENT CALL
 *
 * Every rule below is a REGRESSION TEST for a real defect that shipped on this
 * site. A fabricated patient was removed three times before he was actually
 * gone; a colour class that does not exist made a heading invisible; an
 * interpolated class name worked by coincidence for one colour and silently
 * produced nothing for the others. Those are all greppable, and a person
 * checking by eye will miss them again.
 *
 * This does NOT replace judgement — it catches the known-bad. New fabrications
 * still need a reader.
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');

/* Each rule: what to find, why it is banned, and where it is allowed to appear.
   `allow` exists because the honest fix often has to NAME the thing it removed —
   a comment explaining "this used to claim X" must not itself trip the rule. */
const RULES = [
  {
    id: 'invented-people',
    why: 'A fabricated patient or clinician presented as real. Each of these shipped.',
    re: /\b(Richard Kent|Sarah Jenkins|Tom Barnes|Robert Davidson)\b/g,
  },
  {
    id: 'dead-colour-step',
    why: 'Not a real Tailwind step — the class generates nothing and the text inherits, invisibly.',
    re: /\b(?:text|bg|border|ring|from|to|via)-(?:slate|gray|zinc|teal|blue|indigo|emerald|red|amber|rose|violet)-(?:150|250|350|450|550|650|750|850)\b/g,
  },
  {
    id: 'interpolated-class',
    why: 'Tailwind cannot see a class built by interpolation; it exists only by coincidence.',
    re: /(?:className|class)=\{?[`"'][^`"']*\$\{[^}]*\}-(?:\d{2,3})/g,
  },
  {
    id: 'named-insurers',
    why: 'Naming insurers claims a relationship the clinic has not confirmed.',
    re: /\b(AXA|Bupa|Vitality|Aviva|WPA)\b/g,
  },
  {
    id: 'fake-infrastructure',
    why: 'Describes systems that do not exist (no LLM core, no server-agent node, no encryption).',
    re: /\b(Gemini 3\.5|server-agent node|LLM core|end-to-end encrypted|military-grade)\b/gi,
  },
  {
    id: 'fake-portal',
    why: 'Claims a secure messaging portal the site does not have.',
    re: /secure (?:message|messaging) portal/gi,
  },
  {
    id: 'impossible-guarantee',
    why: 'No clinician can promise a permanent cure; this is a regulatory risk, not just a lie.',
    re: /\b(never returns?|permanent results?|guaranteed (?:cure|recovery|results?)|100% success)\b/gi,
  },
  {
    id: 'unbacked-offer',
    why: 'Commits the clinic to something nobody agreed to provide.',
    re: /free (?:15|fifteen)[- ]minute consultation/gi,
  },
  {
    id: 'overclaim-copy',
    why: 'Promises a service, feature or result the clinic does not offer, or the health hype UK ad rules act on. Each of these shipped.',
    re: /\b(Live Telemetry|interconnected ecosystem|structural engineer|Book Secure Video|Telehealth Access|Available Today|Available This Week|Methodology Whitepaper|Elite Roster|Infinite Potential|Priority Scheduling|Ready for Admittance|exponentially faster|Always On)\b/gi,
  },
  {
    id: 'fake-clinical-verdict',
    why: 'A web page cannot sign a patient off; only their clinician can. The recovery tools once graded a visitor\'s own slider readings as "discharge approved". This shipped.',
    re: /discharge approved|Discharge Ready|clear discharge/gi,
  },
  {
    id: 'fake-security-telehealth',
    why: 'The dashboard\'s report tool encrypted nothing and the site has no video-consultation service, yet it once claimed an "End-to-End Crypt Key" and a telehealth triage. This shipped.',
    re: /Crypt Key|auto-crypts|Telehealth/gi,
  },
  {
    id: 'fake-system-status',
    why: 'Status read-outs for systems that do not exist, shown on the entrance as if they were running. This shipped.',
    re: /NEURAL UPLINK|BIOMETRIC_SYNC|Clinical Matrix/gi,
  },
  {
    id: 'invented-job-title',
    why: 'A job title that was printed on all six practitioner cards. Each card now shows only that person\'s own published qualifications.',
    re: /Principal Clinical Lead/g,
  },
  {
    id: 'invented-partnership',
    why: 'Claimed a university research partnership that the clinic\'s own website does not describe. This shipped.',
    re: /University Partnerships/g,
  },
  {
    id: 'staging-domain',
    why: 'The temporary host must never be a canonical/OG target — it would compete with the real site.',
    re: /salmon-gnat-721528\.hostingersite\.com/g,
    files: /\.(tsx?|html)$/,
    allowFile: /index\.html$/, // index.html is checked separately for its robots guard
  },
  {
    id: 'unconfirmed-fact-claim',
    why: 'States a practical fact the clinic has not confirmed (parking, step-free access, a price, an appointment length, a cancellation fee). These belong in src/data/clinicFacts.ts with a confirmed date, or the page should ask the patient to ring — never a guess. Invented prices and durations have had to be removed from this site before.',
    re: /\bfree parking\b|\bstep[- ]free\b|\bwheelchair[- ](?:accessible|access)\b|£\s?\d|\b\d{2,3}[- ]minute\b|\bcancellation (?:fee|policy)\b/gi,
    files: /\.tsx?$/,
    allowFile: /clinicFacts\.ts$/, // the register itself names these facts on purpose
  },
];

/* Structural rules: not lies, but defects with the same "nobody notices until a
   patient hits it" character. Checked over the whole element, since JSX splits
   an anchor's attributes across lines. */
const STRUCTURAL = [
  {
    id: 'blank-without-noopener',
    why: 'target="_blank" without rel="noopener" hands the new tab a handle on this one.',
    // an opening <a ...> element containing target="_blank" but no rel=...noopener
    re: /<a\b(?:[^>]|\n)*?target=["']_blank["'](?:[^>]|\n)*?>/g,
    reject: (m) => !/rel=["'][^"']*noopener/.test(m),
  },
];

/* Contact details belong to ONE file. Anywhere else they are a copy that will
   drift the day the clinic changes them. */
const DRIFT = [
  { id: 'hardcoded-phone', re: /\b01227[\s-]?366473\b/g, home: 'src/data/clinic.ts' },
  { id: 'hardcoded-postcode', re: /\bCT6\s?5AJ\b/g, home: 'src/data/clinic.ts' },
];

const walk = (dir) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.(tsx?|html|css)$/.test(name)) out.push(p);
  }
  return out;
};

/* A hit inside a comment is usually the fix explaining itself. Those lines are
   reported separately rather than failing the run — removing the explanation
   would lose the reason the code is shaped the way it is. */
const isComment = (line) => /^\s*(\{\s*\/\*|\/\/|\/\*|\*|<!--)/.test(line);

// A COMMENT THAT RUNS OVER SEVERAL LINES. Its middle lines need not start
// with a marker - a JSX {/* ... block often does not - so the line-by-line
// test above read them as live page text, and a comment naming what it
// removed failed the run. A block is followed only when it OPENS at the
// start of a line (where isComment already looks), so a "/*" in the middle
// of code - accept="image/*", a glob in a string - can never hide the lines
// after it. The closing line counts as comment only when nothing but
// brackets and punctuation follows the close; real code after it is checked.
// If a block never closes, the guess was wrong: those lines fall back to the
// plain test, so the worst case is the old behaviour, never a blind spot.
const commentFlags = (lines) => {
  const out = [];
  let openAt = -1;
  lines.forEach((line, i) => {
    if (openAt !== -1) {
      const end = line.indexOf('*/');
      if (end === -1) { out.push(true); return; }
      openAt = -1;
      out.push(/^[\s})\],;]*$/.test(line.slice(end + 2)));
      return;
    }
    out.push(isComment(line));
    const opener = line.match(/^\s*\{?\s*\/\*/);
    if (opener && !line.slice(opener[0].length).includes('*/')) openAt = i;
  });
  if (openAt !== -1) {
    for (let i = openAt + 1; i < lines.length; i++) out[i] = isComment(lines[i]);
  }
  return out;
};

const files = [...walk(SRC), join(ROOT, 'index.html')];
let hard = 0, soft = 0;

for (const rule of RULES) {
  const hits = [];
  for (const f of files) {
    if (rule.files && !rule.files.test(f)) continue;
    if (rule.allowFile && rule.allowFile.test(f)) continue;
    const lines = readFileSync(f, 'utf8').split('\n');
    const inComment = commentFlags(lines);
    lines.forEach((line, i) => {
      rule.re.lastIndex = 0;
      if (rule.re.test(line)) hits.push({ f: relative(ROOT, f), n: i + 1, line: line.trim().slice(0, 96), c: inComment[i] });
    });
  }
  const real = hits.filter((h) => !h.c);
  const inComments = hits.filter((h) => h.c);
  hard += real.length;
  soft += inComments.length;
  if (real.length) {
    console.log(`\n✗ ${rule.id} — ${real.length} occurrence(s)`);
    console.log(`  ${rule.why}`);
    for (const h of real.slice(0, 8)) console.log(`    ${h.f}:${h.n}  ${h.line}`);
  }
  if (inComments.length) soft += 0; // counted above; listed only in the summary
}

for (const rule of STRUCTURAL) {
  const hits = [];
  for (const f of files) {
    const src = readFileSync(f, 'utf8');
    rule.re.lastIndex = 0;
    for (const m of src.matchAll(rule.re)) {
      if (!rule.reject(m[0])) continue;
      hits.push({ f: relative(ROOT, f), n: src.slice(0, m.index).split('\n').length });
    }
  }
  if (hits.length) {
    hard += hits.length;
    console.log(`\n✗ ${rule.id} — ${hits.length} occurrence(s)`);
    console.log(`  ${rule.why}`);
    for (const h of hits.slice(0, 8)) console.log(`    ${h.f}:${h.n}`);
  }
}

/*
 * A SECRET MUST NEVER REACH THE BUNDLE.
 *
 * Vite's `define` is a literal text substitution into the CLIENT build, so a
 * key defined there is published to every visitor who loads the page. This
 * config carried exactly such a line for a Gemini key, harmless only because
 * no .env existed to fill it in — and .env.example invites someone to make
 * one. The config is checked here, and the built assets are checked for a
 * key-shaped string, because the config is the intent and the bundle is the
 * fact.
 */
{
  const cfg = readFileSync(join(ROOT, 'vite.config.ts'), 'utf8');
  for (const line of cfg.split(/\r?\n/)) {
    if (isComment(line)) continue;
    const m = line.match(/['"]?([A-Za-z0-9_.]*(?:API_KEY|SECRET|TOKEN|PASSWORD)[A-Za-z0-9_.]*)['"]?\s*:/i);
    if (!m) continue;
    hard++;
    console.log(`\n✗ secret-in-bundle — vite.config.ts defines "${m[1]}" into the client build`);
    console.log('  define() substitutes literally into the browser bundle. Route it through the server.');
  }

  /* And the fact: an API-key-shaped literal sitting in a built asset. */
  const distDir = join(ROOT, 'dist', 'assets');
  if (existsSync(distDir)) {
    for (const f of readdirSync(distDir).filter((n) => n.endsWith('.js'))) {
      const hit = readFileSync(join(distDir, f), 'utf8').match(/AIza[A-Za-z0-9_-]{30,}|sk-[A-Za-z0-9]{32,}/);
      if (hit) {
        hard++;
        console.log(`\n✗ key-in-built-asset — dist/assets/${f} contains a key-shaped literal`);
      }
    }
  }
}

/*
 * STRUCTURED DATA THAT DOES NOT PARSE IS STRUCTURED DATA THAT DOES NOT EXIST.
 *
 * The MedicalBusiness block in index.html is what puts the clinic on a map
 * and into local results. A search engine that cannot parse it simply moves
 * on — no error, no warning, nothing on the page to show for it. It is hand-
 * edited JSON inside HTML, which is exactly the kind of thing a stray comma
 * breaks, so it is parsed here on every run.
 */
{
  const idx = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const blocks = [...idx.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) {
    hard++;
    console.log('\n✗ no-structured-data — index.html carries no application/ld+json block');
    console.log('  Local search uses it to place the clinic; without it the clinic is just text.');
  }
  blocks.forEach((b, i) => {
    try {
      const parsed = JSON.parse(b[1]);
      for (const required of ['@type', 'name', 'address']) {
        if (!parsed[required]) {
          hard++;
          console.log(`\n✗ structured-data-incomplete — block ${i + 1} has no "${required}"`);
        }
      }
    } catch (e) {
      hard++;
      console.log(`\n✗ structured-data-invalid — block ${i + 1} is not valid JSON: ${String(e.message).slice(0, 70)}`);
      console.log('  A search engine will skip it silently. Nothing on the page will look wrong.');
    }
  });
}

/*
 * THE SITEMAP MUST NAME THE SAME SITE AS THE PAGE HEADERS.
 *
 * index.html's canonical was moved to the clinic's own domain while the
 * sitemap and robots.txt still advertised the temporary host — two answers to
 * "where does this site live", which is precisely the question a search
 * engine is asking. Checked against the built output, because the generator
 * is the intent and dist/ is what gets served.
 */
{
  /* Read locally: this block runs before the shared `html` const below. */
  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const canonical = (indexHtml.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i) || [])[1];
  const host = canonical && new URL(canonical).host;
  for (const name of ['sitemap.xml', 'robots.txt']) {
    const p = join(ROOT, 'dist', name);
    if (!host || !existsSync(p)) continue;
    const body = readFileSync(p, 'utf8');
    /* Only the URLs that ADDRESS the site: <loc> entries and the Sitemap:
       line. The xmlns is a schema identifier that must stay sitemaps.org —
       the first version of this rule flagged it and was wrong. */
    const addresses = [
      ...[...body.matchAll(/<loc>\s*([^<\s]+)/g)].map((m) => m[1]),
      ...[...body.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]),
    ];
    const others = addresses
      .map((u) => { try { return new URL(u).host; } catch { return null; } })
      .filter((h) => h && h !== host);
    if (others.length) {
      hard++;
      console.log(`\n✗ sitemap-host-drift — dist/${name} names ${[...new Set(others)].join(", ")}, but the canonical says ${host}`);
      console.log('  A search engine reading both is told the site lives in two places.');
    }
  }
}

/*
 * index.html is the one honest exception to the single-source rule: search
 * engines and social cards read the STATIC html, which cannot import a
 * TypeScript constant, so the address and phone must appear there as literals.
 * Banning them would be wrong and ignoring them would let the copy drift, so
 * instead the literals are checked for AGREEMENT with clinic.ts — the actual
 * risk, caught directly.
 */
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const clinicSrc = readFileSync(join(SRC, 'data', 'clinic.ts'), 'utf8');
const fieldOf = (name) => (clinicSrc.match(new RegExp(`${name}:\\s*'([^']+)'`)) || [])[1];
const MUST_AGREE = [
  ['line1', fieldOf('line1')],
  ['postcode', fieldOf('postcode')],
  ['telephone', fieldOf('telephone')],
];
for (const [name, value] of MUST_AGREE) {
  if (!value) continue;
  if (!html.includes(value)) {
    hard++;
    console.log(`\n✗ meta-drift — index.html does not carry the current ${name} ("${value}")`);
    console.log('  Static meta and structured data are read by search engines; if they disagree');
    console.log('  with src/data/clinic.ts, one of the two is telling patients the wrong thing.');
  }
}

for (const d of DRIFT) {
  const hits = [];
  for (const f of files) {
    if (relative(ROOT, f).replace(/\\/g, '/') === d.home) continue;
    if (/index\.html$/.test(f)) continue; // checked for agreement just above
    const lines = readFileSync(f, 'utf8').split('\n');
    const inComment = commentFlags(lines);
    lines.forEach((line, i) => {
      d.re.lastIndex = 0;
      if (d.re.test(line) && !inComment[i]) hits.push({ f: relative(ROOT, f), n: i + 1 });
    });
  }
  if (hits.length) {
    hard += hits.length;
    console.log(`\n✗ ${d.id} — ${hits.length} copy/copies outside ${d.home}`);
    console.log('  Contact details live in one file; a copy is a lie waiting for the day it changes.');
    for (const h of hits.slice(0, 8)) console.log(`    ${h.f}:${h.n}`);
  }
}

/*
 * A CONFIRMED FACT MUST NAME WHEN IT WAS CONFIRMED.
 *
 * src/data/clinicFacts.ts holds the practical facts the clinic has not always
 * supplied (parking, access, fees, durations). A fact with a `value` but no
 * `confirmedOn` is a claim with no provenance — exactly how an invented price
 * once reached the page. Each entry is parsed here; a value without a date fails.
 */
{
  const factsPath = join(SRC, 'data', 'clinicFacts.ts');
  if (existsSync(factsPath)) {
    const src = readFileSync(factsPath, 'utf8');
    const reg = src.match(/CLINIC_FACTS[^=]*=\s*\{([\s\S]*?)\n\};/);
    if (reg) {
      for (const m of reg[1].matchAll(/(\w+):\s*\{([^}]*)\}/g)) {
        const [, key, inner] = m;
        const value = (inner.match(/value:\s*(null|'[^']*'|"[^"]*")/) || [])[1];
        const hasValue = value && value !== 'null' && !/^['"]['"]$/.test(value);
        const hasDate = /confirmedOn:\s*['"]\d{4}-\d{2}-\d{2}['"]/.test(inner);
        if (hasValue && !hasDate) {
          hard++;
          console.log(`\n✗ unattributed-fact — clinicFacts.ts "${key}" has a value but no confirmedOn date`);
          console.log('  Set confirmedBy and confirmedOn (YYYY-MM-DD) when the clinic confirms a fact.');
        }
      }
    }
  }
}

/* The staging guard: while the site is on a temporary host it must not be
   indexed, or it competes with the clinic's real domain in search. */
const onStaging = /hostingersite\.com/.test(html);
const noindexed = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);
if (onStaging && !noindexed) {
  hard++;
  console.log('\n✗ staging-indexable — index.html names the temporary host but has no robots noindex');
  console.log('  An indexed staging copy competes with the clinic\'s real site in search results.');
}

console.log(`\n${'='.repeat(64)}`);
if (!hard) {
  console.log(`HONESTY: clean — ${files.length} files checked, ${RULES.length + DRIFT.length + 1} rules, 0 violations`);
  if (soft) console.log(`(${soft} mention(s) inside comments, which is where a removed claim is allowed to be explained)`);
} else {
  console.log(`HONESTY: ${hard} violation(s) across ${files.length} files`);
}
process.exit(hard > 0 ? 1 : 0);
