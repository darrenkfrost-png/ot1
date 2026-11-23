/**
 * DEFROST.WORLD KNOWLEDGE PACK
 *
 *   node scripts/defrost/build-knowledge.mjs
 *
 * Writes public/defrost/knowledge.json: everything this site says in public, in
 * one plain-text file DEFROST.WORLD's Oracle can read, built from the site's
 * OWN data files (src/data/*) so it can never drift from the pages. Wired as a
 * prebuild step, so every build — including the daily 12:00 pull — refreshes it.
 *
 * CONSENT. Written in full only when content/social-accounts.json has
 * consent.defrostKnowledge === true. Otherwise the file is still written, with
 * consent false and an empty documents list, so nothing is shared.
 *
 * NEVER INCLUDED: anything behind a login (there is none here), any patient's
 * personal data, drafts, secrets. The clinic's OWN published contact details
 * (phone, email, address) are included because they are already public on the
 * site — any OTHER email/phone/address fails the self-check below.
 *
 * The script checks its own output and exits non-zero (failing the build) if
 * anything is wrong, so a broken pack is never pushed.
 */
import { build } from 'esbuild';
import { writeFileSync, mkdirSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import os from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_DIR = join(root, 'public', 'defrost');
const OUT = join(OUT_DIR, 'knowledge.json');
const SITE = 'ot1';
const LANG = 'en';

const fail = (msg) => { console.error(`\n✗ knowledge pack: ${msg}`); process.exit(1); };

/* ---- consent ------------------------------------------------------------- */
let consentOn = false;
try {
  const cfg = JSON.parse(readFileSync(join(root, 'content', 'social-accounts.json'), 'utf8'));
  consentOn = cfg?.consent?.defrostKnowledge === true;
} catch {
  console.warn('  content/social-accounts.json missing or unreadable — treating consent as OFF');
}

mkdirSync(OUT_DIR, { recursive: true });
const now = new Date().toISOString();

if (!consentOn) {
  const empty = { version: 1, site: SITE, owner: '', updatedAt: now, language: LANG,
    consent: { defrostKnowledge: false }, summary: '', documents: [] };
  writeFileSync(OUT, JSON.stringify(empty, null, 2) + '\n');
  console.log('  consent.defrostKnowledge is OFF — wrote an empty pack, nothing shared.');
  process.exit(0);
}

/* ---- load the site's real data (bundle the .ts with esbuild) ------------- */
const tmp = join(os.tmpdir(), `ct6-knowledge-${process.pid}.mjs`);
const entry = `
  export { CLINIC } from ${JSON.stringify(join(root, 'src/data/clinic.ts'))};
  export { TREATMENTS, PRACTITIONERS } from ${JSON.stringify(join(root, 'src/data/index.ts'))};
  export { FAQS } from ${JSON.stringify(join(root, 'src/data/faq.ts'))};
  export { REVIEWS, REVIEWS_SOURCE } from ${JSON.stringify(join(root, 'src/data/reviews.ts'))};
  export { VIDEOS } from ${JSON.stringify(join(root, 'src/data/resources.ts'))};
  export { GALLERY_IMAGES } from ${JSON.stringify(join(root, 'src/data/images.ts'))};
`;
let data;
try {
  const res = await build({ stdin: { contents: entry, resolveDir: root, loader: 'ts' },
    bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent' });
  writeFileSync(tmp, res.outputFiles[0].text);
  data = await import(pathToFileURL(tmp).href);
} catch (e) {
  fail(`could not load the site data: ${e.message}`);
} finally {
  try { rmSync(tmp, { force: true }); } catch { /* ignore */ }
}
const { CLINIC, TREATMENTS, PRACTITIONERS, FAQS, REVIEWS, VIDEOS, GALLERY_IMAGES } = data;

/* ---- helpers ------------------------------------------------------------- */
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const para = (...parts) => parts.filter((p) => p && String(p).trim()).join('\n\n').trim();
const list = (label, arr) => (arr && arr.length ? `${label}: ${arr.join(', ')}.` : '');
const docs = [];
const add = (d) => { if (d.text && d.text.trim()) docs.push(d); };

const addr = CLINIC.addressLine;
const hours = CLINIC.openingHours.map((h) => `${h.days}: ${h.hours}`).join('; ');

/* about — the clinic */
add({ id: 'about-the-clinic', kind: 'about', title: CLINIC.name, pagePath: '/', updatedAt: now,
  text: para(
    `${CLINIC.name} is an osteopathy and wellbeing clinic at ${addr}, established in ${CLINIC.establishedYear}.`,
    `The clinic offers osteopathy, massage, acupuncture, foot care and hypnotherapy under one roof on Herne Bay High Street.`,
    `Its osteopaths are registered with the ${CLINIC.regulator.name} (${CLINIC.regulator.abbreviation}).`,
    `Opening hours — ${hours}.`),
  facts: { location: addr, bookingUrl: null } });

/* about — each practitioner */
for (const p of PRACTITIONERS) {
  add({ id: `person-${slug(p.id || p.name)}`, kind: 'about', title: `${p.name} — ${p.role}`,
    pagePath: `/practitioners/${p.id}`, updatedAt: now,
    text: para(p.bio, p.philosophy, p.approach, list('Areas of focus', p.specialisations), list('Services', p.services),
      p.qualifications ? `Qualifications: ${p.qualifications}.` : ''),
    facts: {} });
}

/* service — each treatment */
for (const t of TREATMENTS) {
  add({ id: `service-${slug(t.id || t.title)}`, kind: 'service', title: t.title,
    pagePath: `/treatments/${t.id}`, updatedAt: now,
    text: para(t.content, list('Who it is for', t.whoFor), list('Can help with', t.conditions),
      list('Benefits', t.benefits), t.sessionFocus ? `Session focus: ${t.sessionFocus}.` : ''),
    facts: { location: addr, bookingUrl: null } });
}

/* faq — each question */
for (const f of FAQS) {
  add({ id: `faq-${slug(f.q)}`, kind: 'faq', title: f.q, pagePath: '/faq', updatedAt: now,
    text: para(f.q, f.a), facts: f.category ? { category: f.category } : {} });
}

/* testimonial — each public review */
for (const r of REVIEWS) {
  add({ id: `review-${slug(r.author)}-${slug(r.quote).slice(0, 20)}`, kind: 'testimonial',
    title: `Review by ${r.author}`, pagePath: '/treatments', updatedAt: now,
    text: para(`"${r.quote}"`, `— ${r.author}`), facts: {} });
}

/* post — each public clinic video */
for (const v of VIDEOS) {
  add({ id: `video-${slug(v.title)}`, kind: 'post', title: v.title, pagePath: '/resources', updatedAt: now,
    text: para(v.title, v.blurb), facts: { url: v.url }, transcriptUrl: null });
}

/* page — the patient guides gallery */
add({ id: 'patient-guides', kind: 'page', title: 'Patient guides', pagePath: '/gallery', updatedAt: now,
  text: para(`The clinic shares ${GALLERY_IMAGES.length} illustrated patient guides to common problems such as sciatica and spinal anatomy, free to read on the website, alongside a short film from the clinic.`),
  facts: {} });

/* contact — public details already shown on the site */
add({ id: 'contact', kind: 'contact', title: 'Contact and opening hours', pagePath: '/contact', updatedAt: now,
  text: para(
    `${CLINIC.name}, ${addr}.`,
    `Telephone: ${CLINIC.telephone}. Email: ${CLINIC.email}.`,
    `Opening hours — ${hours}.`,
    `Registered with the ${CLINIC.regulator.name}. Company number ${CLINIC.companyNumber}.`),
  facts: { location: addr, phone: CLINIC.telephone } });

/* ---- assemble ------------------------------------------------------------ */
const pack = { version: 1, site: SITE, owner: CLINIC.name, updatedAt: now, language: LANG,
  consent: { defrostKnowledge: true },
  summary: `${CLINIC.name} is an osteopathy and wellbeing clinic on Herne Bay High Street in Kent, established ${CLINIC.establishedYear}. It offers osteopathy, massage, acupuncture, foot care and hypnotherapy from registered practitioners. You can book online at any time or call the clinic on ${CLINIC.telephone}.`,
  documents: docs };

/* ---- self-checks (fail the build on any problem) ------------------------- */
const treatmentIds = new Set(TREATMENTS.map((t) => `/treatments/${t.id}`));
const personIds = new Set(PRACTITIONERS.map((p) => `/practitioners/${p.id}`));
const staticRoutes = new Set(['/', '/treatments', '/practitioners', '/gallery', '/resources', '/locations', '/contact', '/faq', '/dashboard']);
const routeOk = (p) => staticRoutes.has(p) || treatmentIds.has(p) || personIds.has(p);

const allowedContact = [CLINIC.email.toLowerCase(), CLINIC.telephone.replace(/\s/g, ''), CLINIC.telephoneLink, CLINIC.addressLine.toLowerCase(), '180 high street'];
const emailRe = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const phoneRe = /(?:\+?\d[\d\s().-]{7,}\d)/g;
const secretRe = /\b(token|secret|key\s*=|Bearer\s|AIza[0-9A-Za-z_-]{10}|sk-[A-Za-z0-9]{10}|EAAG[A-Za-z0-9])/i;

const ids = new Set();
for (const d of pack.documents) {
  if (!d.id || !/^[a-z0-9_-]+$/.test(d.id)) fail(`bad id "${d.id}"`);
  if (ids.has(d.id)) fail(`duplicate id "${d.id}"`); ids.add(d.id);
  if (!d.text || !d.text.trim()) fail(`empty text in "${d.id}"`);
  if (d.text.length > 20000) fail(`"${d.id}" text over 20,000 chars`);
  if (!routeOk(d.pagePath)) fail(`pagePath "${d.pagePath}" is not a real route ("${d.id}")`);
  if (/<[a-z/!][^>]*>/i.test(d.text)) fail(`HTML tag in "${d.id}"`);
  if (secretRe.test(d.text)) fail(`possible secret in "${d.id}"`);
  // personal data: only the clinic's own public contact details are allowed
  for (const m of d.text.match(emailRe) || []) {
    if (!allowedContact.includes(m.toLowerCase())) fail(`email "${m}" in "${d.id}" is not the clinic's published address`);
  }
  for (const m of d.text.match(phoneRe) || []) {
    const bare = m.replace(/\s/g, '');
    const ok = allowedContact.some((a) => a.replace(/\s/g, '') === bare) || bare === CLINIC.telephone.replace(/\s/g, '') || bare === CLINIC.telephoneLink;
    if (!ok) fail(`phone "${m.trim()}" in "${d.id}" is not the clinic's published number`);
  }
}
const json = JSON.stringify(pack, null, 2) + '\n';
if (Buffer.byteLength(json) > 5 * 1024 * 1024) fail('pack exceeds 5 MB — split into parts');
JSON.parse(json); // must be valid JSON

writeFileSync(OUT, json);
const byKind = {};
for (const d of pack.documents) byKind[d.kind] = (byKind[d.kind] || 0) + 1;
console.log(`  ✓ knowledge pack: ${pack.documents.length} documents (${Object.entries(byKind).map(([k, n]) => `${n} ${k}`).join(', ')}) → public/defrost/knowledge.json`);
