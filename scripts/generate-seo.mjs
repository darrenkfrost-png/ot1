/**
 * Writes robots.txt and sitemap.xml into dist/ after the client build.
 *
 * The site is a single-page app, so search engines have no directory of pages
 * to discover. Without a sitemap they see whatever they happen to follow.
 *
 * The address is read from SITE_URL so it moves with the domain:
 *   SITE_URL=https://www.yourdomain.co.uk npm run build
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

/*
 * THE ADDRESS COMES FROM ONE PLACE.
 *
 * This defaulted to the temporary Hostinger host while index.html's canonical
 * and og:url had already been moved to the clinic's own domain — so the
 * sitemap and robots.txt were advertising one site and the page headers
 * another. Both now read CLINIC.website, and SITE_URL still overrides for a
 * one-off build:
 *   SITE_URL=https://staging.example.com npm run build
 */
const clinicSrc = readFileSync(join(root, 'src', 'data', 'clinic.ts'), 'utf8');
const websiteMatch = clinicSrc.match(/website:\s*'([^']+)'/);
if (!websiteMatch) {
  console.error('generate-seo: CLINIC.website not found in src/data/clinic.ts');
  process.exit(1);
}
const SITE_URL = (process.env.SITE_URL || websiteMatch[1]).replace(/\/+$/, '');

/** Pull the ids out of one exported array in the data file. */
function idsBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  if (start === -1) return [];
  const end = endMarker ? source.indexOf(endMarker, start) : source.length;
  const block = source.slice(start, end === -1 ? source.length : end);
  return [...block.matchAll(/^\s{4}id:\s*'([a-z0-9-]+)'/gm)].map((m) => m[1]);
}

const data = readFileSync(join(root, 'src/data/index.ts'), 'utf8');
const treatments = idsBetween(data, 'export const TREATMENTS', 'export const PRACTITIONERS');
// PARKED_TREATMENTS follows PRACTITIONERS in the file and is not a page.
const practitioners = idsBetween(data, 'export const PRACTITIONERS', 'export const PARKED_TREATMENTS');

// priority and change frequency reflect how central each page is, not wishes
const staticRoutes = [
  ['/', '1.0', 'weekly'],
  ['/treatments', '0.9', 'monthly'],
  ['/practitioners', '0.8', 'monthly'],
  ['/faq', '0.8', 'monthly'],
  ['/contact', '0.8', 'yearly'],
  ['/locations', '0.7', 'yearly'],
  ['/resources', '0.6', 'monthly'],
  ['/gallery', '0.5', 'monthly'],
];

const today = new Date().toISOString().slice(0, 10);

const urls = [
  ...staticRoutes.map(([path, priority, freq]) => ({ path, priority, freq })),
  ...treatments.map((id) => ({ path: `/treatments/${id}`, priority: '0.7', freq: 'monthly' })),
  ...practitioners.map((id) => ({ path: `/practitioners/${id}`, priority: '0.6', freq: 'monthly' })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, priority, freq }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robots = `# Osteopathy & Wellbeing @CT6
User-agent: *
Allow: /

# The patient dashboard is a personal view, not a page worth indexing.
Disallow: /dashboard

# The brand guide is for printers and designers, not a page to rank for.
Disallow: /brand-guide

Sitemap: ${SITE_URL}/sitemap.xml
`;

writeFileSync(join(dist, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(dist, 'robots.txt'), robots, 'utf8');

/*
 * GOING LIVE IS A COMMAND, NOT A THING TO REMEMBER.
 *
 * index.html carries <meta name="robots" content="noindex"> so that the
 * temporary host can never be indexed and compete with the clinic in search.
 * That guard used to be a line someone had to remember to delete on the day
 * the real domain went live — and forgetting it means the new site is never
 * found at all, silently, with nothing on the page to show for it.
 *
 * So the build owns the decision instead:
 *   npm run build        — not indexable (safe, the default)
 *   npm run build:live   — indexable, for the real domain
 *
 * The source file always keeps the guard; only the BUILT copy has it
 * removed, so nobody can leave the repository in an unsafe state.
 */
const LIVE = process.env.LIVE === '1';
const indexPath = join(dist, 'index.html');
if (existsSync(indexPath)) {
  const html = readFileSync(indexPath, 'utf8');
  const guard = /\s*<meta[^>]+data-staging-guard[^>]*>/i;
  const hasGuard = guard.test(html);
  if (LIVE && hasGuard) {
    writeFileSync(indexPath, html.replace(guard, ''), 'utf8');
    console.log(`SEO: LIVE build — the noindex guard has been REMOVED. ${SITE_URL} is indexable.`);
  } else if (LIVE) {
    console.log(`SEO: LIVE build — no guard present. ${SITE_URL} is indexable.`);
  } else if (hasGuard) {
    console.log('SEO: not indexable (noindex guard in place). Use `npm run build:live` for the real domain.');
  } else {
    console.error('SEO: REFUSING — this is not a LIVE build, but index.html carries no noindex guard.');
    console.error('     Restore <meta name="robots" content="noindex" data-staging-guard /> or build with LIVE=1.');
    process.exit(1);
  }
}

/*
 * A SHARE CARD AND A STATIC PAGE HEAD FOR EACH TREATMENT AND PERSON.
 *
 * The crawlers behind share previews (WhatsApp, Facebook, LinkedIn, X) and the
 * search engines reading <title>/<meta> do not run JavaScript, so without this
 * EVERY shared link — to Sports Massage, to Adrian Hatcher — showed the
 * homepage card and the homepage title. Here we write a copy of the built app
 * shell per route with that route's own title, description, canonical and og
 * tags, pointing at that route's own 1200x630 card under /share/.
 *
 * The copies go in dist/_share/, which is NOT a site address: public/.htaccess
 * (and an app.get in server.ts) rewrite /treatments/:id and /practitioners/:id
 * to the matching copy internally, so the address the visitor sees never
 * changes and the same SPA still boots from the copy. A missing copy falls
 * straight back to index.html, so this can only ever add, never break a page.
 *
 * The copies are made from dist/index.html AFTER the staging-guard strip above,
 * so on `npm run build` they carry the noindex guard (staging stays private)
 * and on `npm run build:live` they do not — the guard decision is inherited,
 * never duplicated.
 */
{
  const indexFile = join(dist, 'index.html');
  if (existsSync(indexFile)) {
    const template = readFileSync(indexFile, 'utf8');
    const SITE_NAME = (clinicSrc.match(/\bname:\s*'([^']+)'/) || [])[1] || 'Osteopathy & Wellbeing @CT6';
    const unesc = (s) => s.replace(/\\(['"\\])/g, '$1');
    const he = (s) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const extract = (source, startMarker, endMarker, fields) => {
      const start = source.indexOf(startMarker);
      if (start === -1) return [];
      const end = endMarker ? source.indexOf(endMarker, start) : source.length;
      const block = source.slice(start, end === -1 ? source.length : end);
      const idRe = /^\s{4}id:\s*'([a-z0-9-]+)'/gm;
      const marks = [];
      let m;
      while ((m = idRe.exec(block))) marks.push({ id: m[1], index: m.index });
      return marks.map((mk, i) => {
        const chunk = block.slice(mk.index, i + 1 < marks.length ? marks[i + 1].index : block.length);
        const obj = { id: mk.id };
        for (const [k, re] of Object.entries(fields)) {
          const fm = chunk.match(re);
          obj[k] = fm ? unesc(fm[1]) : '';
        }
        return obj;
      });
    };

    // These mirror src/components/PageMeta.tsx exactly; a crawler reading the
    // static copy and a browser running PageMeta must agree on the same route.
    const rewriteHead = (t, { title, desc, canonical, card }) =>
      t
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${he(title)}</title>`)
        .replace(/(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${he(desc)}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${he(canonical)}$2`)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${he(title)}$2`)
        .replace(/(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${he(desc)}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${he(canonical)}$2`)
        .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${he(card)}$2`)
        .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${he(title)}$2`)
        .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${he(card)}$2`);

    const treatmentData = extract(data, 'export const TREATMENTS', 'export const PRACTITIONERS', {
      title: /title:\s*'((?:[^'\\]|\\.)*)'/,
      desc: /desc:\s*'((?:[^'\\]|\\.)*)'/,
    });
    const practitionerData = extract(data, 'export const PRACTITIONERS', 'export const PARKED_TREATMENTS', {
      name: /name:\s*'((?:[^'\\]|\\.)*)'/,
      role: /role:\s*'((?:[^'\\]|\\.)*)'/,
    });

    const copies = [
      ...treatmentData
        .filter((t) => t.title)
        .map((t) => ({
          file: `treatments-${t.id}.html`,
          title: `${t.title} in Herne Bay, Kent | ${SITE_NAME}`,
          desc: `${t.desc} What the treatment involves and how to book at the Herne Bay clinic.`.slice(0, 300),
          canonical: `${SITE_URL}/treatments/${t.id}`,
          card: `${SITE_URL}/share/treatments-${t.id}.png`,
        })),
      ...practitionerData
        .filter((p) => p.name)
        .map((p) => ({
          file: `practitioners-${p.id}.html`,
          title: `${p.name} — ${p.role} | ${SITE_NAME}`,
          desc: `${p.name}, ${p.role} at ${SITE_NAME}. Training, clinical interests and how to book an appointment.`,
          canonical: `${SITE_URL}/practitioners/${p.id}`,
          card: `${SITE_URL}/share/practitioners-${p.id}.png`,
        })),
    ];

    const shareDir = join(dist, '_share');
    mkdirSync(shareDir, { recursive: true });
    for (const c of copies) {
      writeFileSync(join(shareDir, c.file), rewriteHead(template, c), 'utf8');
    }
    console.log(`SEO: ${copies.length} per-route share heads -> dist/_share/ (${treatmentData.length} treatments, ${practitionerData.length} practitioners)`);
  }
}

/*
 * THE OFFLINE AND HOST-ERROR CARDS MUST STILL CARRY THE RIGHT NUMBER.
 *
 * public/offline.html (served by the service worker with no connection) and
 * public/error.html (named by ErrorDocument when the host itself fails) both
 * repeat the clinic's address and phone as literals, because they must stand
 * entirely alone. This checks the built copies still agree with clinic.ts, so
 * the day the clinic changes a number a stale card cannot slip through — the
 * same guarantee the honesty audit gives index.html.
 */
{
  const field = (n) => (clinicSrc.match(new RegExp(`${n}:\\s*'([^']+)'`)) || [])[1];
  const must = [field('line1'), field('postcode'), field('telephone')].filter(Boolean);
  for (const name of ['offline.html', 'error.html']) {
    const p = join(dist, name);
    if (!existsSync(p)) continue;
    // Normalise the non-breaking space the phone number is set with for display,
    // so "01227&nbsp;366473" still matches the "01227 366473" in clinic.ts.
    const body = readFileSync(p, 'utf8').replace(/&nbsp;/g, ' ');
    const missing = must.filter((v) => !body.includes(v));
    if (missing.length) {
      console.error(`SEO: REFUSING — dist/${name} no longer agrees with clinic.ts (missing: ${missing.join(', ')}).`);
      process.exit(1);
    }
  }
}

console.log(
  `SEO: sitemap.xml (${urls.length} urls: ${staticRoutes.length} pages, ` +
  `${treatments.length} treatments, ${practitioners.length} practitioners) + robots.txt -> ${SITE_URL}`
);
