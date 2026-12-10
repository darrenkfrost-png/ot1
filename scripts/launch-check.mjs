/**
 * LAUNCH CHECK — one command that says, in plain English, whether a build is
 * ready to go live. Launch day is otherwise seven separate steps in README
 * prose, and any one forgotten (noindex left in, an empty policy page, a sitemap
 * on the wrong host) stays invisible until a patient or Google hits it.
 *
 *   node scripts/launch-check.mjs                 (checks dist/ and the source)
 *   node scripts/launch-check.mjs https://osteopathyandwellbeing.co.uk
 *                                                 (also reads the live /api/health)
 *
 * Run it after `npm run build:live`. It reads the built output, src/data/clinic.ts,
 * public/.htaccess and server.ts; it never POSTs a test enquiry. A few things it
 * cannot know from here (whether each policy page shows real text, whether the
 * contact webhook is set on the host) are printed as a short manual list.
 */

import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const DIST = join(ROOT, 'dist');
const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : null);

const clinic = readFileSync(join(ROOT, 'src', 'data', 'clinic.ts'), 'utf8');
const field = (name) => (clinic.match(new RegExp(`${name}:\\s*'([^']+)'`)) || [])[1];
const siteUrl = field('website') || '';
const siteHost = siteUrl && new URL(siteUrl).host;
const policies = {
  privacy: (clinic.match(/privacy:\s*'([^']+)'/) || [])[1],
  cookies: (clinic.match(/cookies:\s*'([^']+)'/) || [])[1],
  disclaimer: (clinic.match(/disclaimer:\s*'([^']+)'/) || [])[1],
};

const pass = [], fail = [], manual = [];
const ok = (m) => pass.push(m);
const bad = (m) => fail.push(m);

/* ---- the built page ---- */
const distHtml = read(join(DIST, 'index.html'));
if (!distHtml) {
  bad('No dist/ — run `npm run build:live` first, then this check.');
} else {
  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(distHtml)) {
    bad('The built index.html still carries a robots "noindex" — this build would stay out of Google. Use `npm run build:live`.');
  } else {
    ok('No noindex guard in the built page — Google may index it.');
  }
  const hostOf = (re) => { const m = distHtml.match(re); try { return m && new URL(m[1]).host; } catch { return null; } };
  const canon = hostOf(/rel=["']canonical["'][^>]+href=["']([^"']+)/i);
  const ogurl = hostOf(/property=["']og:url["'][^>]+content=["']([^"']+)/i);
  for (const [label, h] of [['canonical', canon], ['og:url', ogurl]]) {
    if (h === siteHost) ok(`${label} is on ${siteHost}.`);
    else bad(`${label} is ${h || 'missing'}, not the clinic's ${siteHost}.`);
  }

  for (const name of ['sitemap.xml', 'robots.txt']) {
    const body = read(join(DIST, name));
    if (!body) { bad(`dist/${name} is missing.`); continue; }
    const hosts = [
      ...[...body.matchAll(/<loc>\s*([^<\s]+)/g)].map((m) => m[1]),
      ...[...body.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]),
    ].map((u) => { try { return new URL(u).host; } catch { return null; } }).filter(Boolean);
    const stray = [...new Set(hosts.filter((h) => h !== siteHost))];
    if (stray.length) bad(`dist/${name} names ${stray.join(', ')}, not ${siteHost}.`);
    else ok(`dist/${name} is on ${siteHost}.`);
  }

  /* No image or script from another site. Known, deliberate embeds are allowed. */
  const ALLOW = [siteHost, 'www.youtube-nocookie.com', 'youtube-nocookie.com', 'i.ytimg.com', 'ob.rushcliff.com', 'www.google.com', 'maps.google.com', 'schema.org', 'www.w3.org'];
  const refs = [...distHtml.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1].toLowerCase());
  const stray = [...new Set(refs.filter((h) => !ALLOW.includes(h)))];
  if (stray.length) bad(`The built page references other hosts: ${stray.join(', ')}. Self-host or remove them.`);
  else ok('The built page references no stray third-party host.');

  /* og-image dimensions, read from the PNG header (first IHDR chunk). */
  const og = join(DIST, 'og-image.png');
  if (existsSync(og)) {
    const b = readFileSync(og);
    const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
    if (w === 1200 && h === 630) ok('og-image.png is 1200×630.');
    else bad(`og-image.png is ${w}×${h}, not 1200×630 — social cards will crop wrong.`);
  } else bad('dist/og-image.png is missing.');
}

/* ---- the old-address redirects ---- */
const htaccess = read(join(ROOT, 'public', '.htaccess'));
if (htaccess) {
  const rules = [...htaccess.matchAll(/RewriteRule\s+\^?(\S+)\s+(\S+)\s+\[R=301[^\]]*\]/g)];
  const sitemap = read(join(DIST, 'sitemap.xml')) || '';
  const sitemapPaths = new Set([...sitemap.matchAll(/<loc>\s*[^<\s]*?(\/[^<\s]*)/g)].map((m) => m[1].replace(/\/$/, '') || '/'));
  let redirects = 0, unlisted = 0;
  for (const [, , target] of rules) {
    if (!target.startsWith('/') || target === '-') continue;
    redirects++;
    const path = target.split('$')[0].replace(/\/$/, '') || '/';
    if (sitemap && !/\$\d/.test(target) && !sitemapPaths.has(path)) unlisted++;
  }
  ok(`public/.htaccess carries ${redirects} permanent redirect(s) for old addresses.`);
  if (sitemap && unlisted) manual.push(`${unlisted} redirect target(s) are not in the sitemap — confirm each lands on a real page.`);
} else {
  bad('public/.htaccess is missing — old WordPress addresses would 404.');
}

/* ---- the live contact route (only if given a live URL) ---- */
const liveUrl = process.argv[2];
if (liveUrl) {
  try {
    const r = await fetch(new URL('/api/health', liveUrl));
    const j = await r.json().catch(() => ({}));
    if (j && j.contactReady === true) ok('Live /api/health reports contactReady: the contact form can deliver.');
    else bad('Live /api/health does not report contactReady — set CONTACT_WEBHOOK_URL on the host and run the Node server.');
  } catch {
    manual.push(`Could not reach ${liveUrl}/api/health — on static hosting there is no Node server; the form falls back to email.`);
  }
} else {
  manual.push('Contact delivery: give this command the live URL to read /api/health, or confirm CONTACT_WEBHOOK_URL on the host by hand.');
}

/* ---- things only a human (or a browser) can confirm ---- */
manual.push(`Open each policy page and confirm it shows real text, not "Page not found" or a bare heading:`);
manual.push(`    ${policies.privacy}`);
manual.push(`    ${policies.cookies}`);
manual.push(`    ${policies.disclaimer}`);

/* ---- the verdict ---- */
console.log('\nLAUNCH CHECK\n' + '='.repeat(64));
for (const m of pass) console.log(`  ✓ ${m}`);
for (const m of fail) console.log(`  ✗ ${m}`);
if (manual.length) {
  console.log('\n  By hand:');
  for (const m of manual) console.log(`   • ${m}`);
}
console.log('\n' + '='.repeat(64));
if (fail.length) {
  console.log(`NOT READY — ${fail.length} thing(s) to fix. Next: ${fail[0]}`);
  process.exit(1);
}
console.log('READY on the automated checks. Finish the "By hand" list above, then deploy.');
process.exit(0);
