/**
 * CSS LAYERS AUDIT — encodes the single most expensive lesson on this project
 * (the "crystal-glass law") as a test, so it cannot be broken again by someone
 * who never read the comment.
 *
 *   node scripts/audit-css.mjs            (exits 1 on a violation)
 *
 * THREE THINGS IT FAILS ON
 *
 *  1. A custom class inside `@layer utilities` that sets a solid BACKGROUND
 *     colour or box GEOMETRY (padding, margin, border-radius, width, height).
 *     Declared after Tailwind's own `bg-*` / `p-*` / `rounded-*` in the SAME
 *     layer, it silently beats them on every element that writes one — which is
 *     exactly how `.crystal-glass { bg-white/10 }` became the root of every
 *     translucent-card contrast failure, and `.holographic-border { p-[1px] }`
 *     gave 23 panels 1px of padding whatever they declared. The fix is to move
 *     such a class into `@layer components` (never delete it: founder law), from
 *     where an explicit utility on the element wins as its author expects.
 *     Background IMAGES and gradients are not flagged — they do not override a
 *     colour a card declares.
 *
 *  2. The SAME selector or @keyframes name defined in `src/index.css` AND in a
 *     component's inline <style> — two copies that drift apart (the shimmer
 *     keyframes and `.holographic-border` live in both places today).
 *
 *  3. A NEW inline <style> block in a component beyond the three that already
 *     exist, because a fourth is where the next stray unlayered rule hides.
 *
 * PLANT TEST: add `.foo { @apply bg-white/50; }` inside @layer utilities, or a
 * second `@keyframes shimmer` to a component <style>, and the matching rule
 * fails. Proven before this was trusted (see the report that shipped it).
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');
const INDEX_CSS = join(SRC, 'index.css');

/* The inline <style> blocks that already exist, by the file that carries them.
   A block anywhere else is flagged by rule 3. */
const KNOWN_STYLE_FILES = new Set(['src/pages/HomePage.tsx', 'src/components/SettingsPanel.tsx', 'src/pages/DashboardPage.tsx']);

/* ---- a tiny brace-tracking parser: every { ... } rule, with its parents ---- */
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));

function rules(css) {
  const clean = stripComments(css);
  const out = [];
  const stack = [];
  let preludeStart = 0;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (ch === '{') {
      stack.push({ prelude: clean.slice(preludeStart, i).trim(), bodyStart: i + 1, parents: stack.map((s) => s.prelude) });
      preludeStart = i + 1;
    } else if (ch === '}') {
      const top = stack.pop();
      if (top) out.push({ prelude: top.prelude, parents: top.parents, body: clean.slice(top.bodyStart, i) });
      preludeStart = i + 1;
    } else if (ch === ';') {
      preludeStart = i + 1;
    }
  }
  return out;
}

/* The declarations written directly in a rule's body — nested { } (pseudo
   elements, @media) removed, so a background on `&::before` is not read as the
   class's own. */
const topLevelBody = (body) => {
  let out = '', depth = 0;
  for (const ch of body) {
    if (ch === '{') depth++;
    else if (ch === '}') depth--;
    else if (depth === 0) out += ch;
  }
  return out;
};

const SOLID_BG_APPLY = /(?:^|\s)bg-(?:white|black|slate|gray|zinc|neutral|stone|teal|emerald|sky|blue|indigo|violet|rose|red|amber)(?:-\d{2,3})?(?:\/\d{1,3})?(?=\s|;|$)/;
const RAW_BG = /background(?:-color)?\s*:\s*(?!none|transparent|inherit|url\(|[^;]*gradient)/i;
const GEOMETRY_APPLY = /(?:^|\s)(?:p[xytrbl]?-|m[xytrbl]?-|rounded(?:-[a-z]+)?-?|w-|h-)[\w./[\]%-]+/;
const RAW_GEOMETRY = /(?:^|\s)(?:padding|margin|border-radius|width|height)\s*:/i;

const applyArg = (decls) => (decls.match(/@apply\s+([^;]+);/g) || []).map((s) => s.replace(/@apply\s+/, ' '));

/* A selector that DEFINES a class (the class is the whole subject), as opposed
   to using it under an ancestor (`[data-x] .class` is an override, not a def). */
const definedClasses = (prelude) =>
  prelude.split(',').map((s) => s.trim())
    .map((s) => s.match(/^\.([a-zA-Z][\w-]*)(?:::?[a-zA-Z(][\w()-]*)?\s*$/))
    .filter(Boolean).map((m) => '.' + m[1]);
const definedKeyframes = (prelude) => { const m = prelude.match(/^@keyframes\s+([\w-]+)/); return m ? ['@keyframes ' + m[1]] : []; };

let fails = 0;
const indexCss = readFileSync(INDEX_CSS, 'utf8');
const indexRules = rules(indexCss);

/* ---- rule 1: background / geometry inside @layer utilities ---- */
const utilityTraps = [];
for (const r of indexRules) {
  const inUtilities = r.parents.some((p) => /@layer\s+utilities/.test(p));
  const directChild = inUtilities && /@layer\s+utilities/.test(r.parents[r.parents.length - 1] || '');
  if (!directChild) continue;
  if (!/^\./.test(r.prelude)) continue; // a class, not an at-rule or element
  const top = topLevelBody(r.body);
  const applied = applyArg(top).join(' ');
  const hasBg = SOLID_BG_APPLY.test(applied) || RAW_BG.test(top);
  const hasGeom = GEOMETRY_APPLY.test(applied) || RAW_GEOMETRY.test(top);
  if (hasBg || hasGeom) utilityTraps.push({ sel: r.prelude.split('{')[0].trim(), what: [hasBg && 'a background colour', hasGeom && 'box geometry'].filter(Boolean).join(' and ') });
}
if (utilityTraps.length) {
  fails += utilityTraps.length;
  console.log(`\n✗ utility-layer-override — ${utilityTraps.length} class(es) in @layer utilities set a surface or box property`);
  console.log('  These beat every bg-*/p-*/rounded-* on the same element. Move them to @layer components (do not delete).');
  for (const t of utilityTraps) console.log(`    ${t.sel}  — sets ${t.what}`);
}

/* ---- gather class / keyframes definitions per source, for rule 2 ---- */
const defs = new Map(); // name -> Set(source)
const addDef = (name, source) => { if (!defs.has(name)) defs.set(name, new Set()); defs.get(name).add(source); };
for (const r of indexRules) {
  for (const n of definedClasses(r.prelude)) addDef(n, 'src/index.css');
  for (const n of definedKeyframes(r.prelude)) addDef(n, 'src/index.css');
}

/* ---- find every inline <style> in a component, for rules 2 and 3 ---- */
const walk = (dir) => {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.tsx$/.test(name)) out.push(p);
  }
  return out;
};
const newBlocks = [];
for (const f of walk(SRC)) {
  const src = readFileSync(f, 'utf8');
  if (!/<style[\s>]/.test(src)) continue;
  const rel = relative(ROOT, f).replace(/\\/g, '/');
  if (!KNOWN_STYLE_FILES.has(rel)) { newBlocks.push(rel); continue; }
  // collect its definitions for the cross-file duplicate check. Matches the
  // inline JSX form <style dangerouslySetInnerHTML={{__html: `...css...`}} />.
  for (const m of src.matchAll(/__html:\s*`([\s\S]*?)`\s*\}\}/g)) {
    for (const r of rules(m[1])) {
      for (const n of definedClasses(r.prelude)) addDef(n, rel);
      for (const n of definedKeyframes(r.prelude)) addDef(n, rel);
    }
  }
}

/* ---- rule 2: the same name defined in index.css AND a component block ---- */
const crossFile = [...defs.entries()].filter(([, set]) => set.size >= 2);
if (crossFile.length) {
  fails += crossFile.length;
  console.log(`\n✗ duplicate-definition — ${crossFile.length} rule(s) defined in more than one file`);
  console.log('  Two copies of the same selector or keyframes drift apart. Define it once, in src/index.css.');
  for (const [name, set] of crossFile) console.log(`    ${name}  — in ${[...set].join(', ')}`);
}

/* ---- rule 3: a new inline <style> block ---- */
if (newBlocks.length) {
  fails += newBlocks.length;
  console.log(`\n✗ new-style-block — ${newBlocks.length} component(s) carry an inline <style> that the audit did not know about`);
  console.log('  Unlayered rules in a <style> win over every @layer. Put shared styles in src/index.css, or add the file to KNOWN_STYLE_FILES with a reason.');
  for (const b of newBlocks) console.log(`    ${b}`);
}

console.log(`\n${'='.repeat(64)}`);
console.log(fails ? `CSS: ${fails} violation(s)` : 'CSS: clean — layers law, duplicate rules and stray <style> blocks all checked');
process.exit(fails ? 1 : 0);
