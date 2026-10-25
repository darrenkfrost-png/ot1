/**
 * CONTRAST, MEASURED ON THE PIXELS BEHIND EACH LINE OF TEXT.
 *
 *   node scripts/audit-contrast-pixels.mjs [--phone] [--theme=midnight] [/page ...]
 *   (serves ROOT/dist itself; run npm run build first. In Git Bash prefix MSYS_NO_PATHCONV=1 when passing /page arguments.)
 *   npm run pixels | npm run pixels:phone | npm run pixels:dark
 *
 * WHY. The older audit measured ONE ground colour per page (the median of the
 * wallpaper) and composited every translucent layer over it. Local patches
 * that differ from that median - a diagonal panel, a photo, a glass card over
 * the embossed emblem - were judged against the wrong colour, so faint grey
 * lead paragraphs passed while being nearly unreadable in the render.
 *
 * HOW. For every visible text node: read its computed colour (resolved by a
 * canvas, so oklch/oklab/color-mix all work) and the opacity of its ancestors;
 * take the tight client rectangles of each line; then photograph the viewport
 * with ALL text made transparent, so what remains is the real ground; sample
 * the ground under each line; composite the text colour over each sample; and
 * take the 15th-percentile contrast across the samples. Under 4.5:1 (3:1 for
 * large text) is a failure. Text covered by something else (header, dialog)
 * is skipped via elementFromPoint; aria-hidden decoration is skipped.
 */
import net from 'node:net';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = process.env.ROOT || join(dirname(fileURLToPath(import.meta.url)), '..');
if (!fs.existsSync(join(ROOT, 'dist', 'server.cjs'))) { console.error('dist/server.cjs is missing - run npm run build first.'); process.exit(1); }
const FLAGS = process.argv.slice(2).filter((a) => a.startsWith('--'));
const THEME = (FLAGS.find((f) => f.startsWith('--theme=')) || '').slice(8) || process.env.PIXELS_THEME || '';
const PHONE = FLAGS.includes('--phone') || !!process.env.PIXELS_PHONE;
const ALL = ['/', '/treatments', '/treatments/osteopathy', '/practitioners', '/practitioners/adrian-hatcher', '/gallery', '/resources', '/locations', '/faq', '/contact', '/dashboard'];
const argPages = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const pages = argPages.length ? argPages : ALL;

async function loadChromium() {
  const require = createRequire(import.meta.url);
  for (const c of ['playwright-core', 'C:/Users/darre/OneDrive/Desktop/DEFROST-WORLD/node_modules/playwright-core/index.mjs']) {
    try { const mod = c.startsWith('C:') ? await import('file:///' + c) : require(c); if (mod.chromium) return mod.chromium; } catch { /* next */ }
  }
  throw new Error('playwright-core not found');
}
const chromium = await loadChromium();
const port = await new Promise((r) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const server = spawn(process.execPath, [`${ROOT}/dist/server.cjs`], { cwd: ROOT, stdio: 'ignore', env: { ...process.env, PORT: String(port), NODE_ENV: 'production' } });
const base = `http://localhost:${port}`;

const browser = await chromium.launch({ channel: 'msedge' });
const decoderBrowser = await chromium.launch({ channel: 'msedge' });
const decoder = await decoderBrowser.newPage();

/* Runs in the decoder page: sample the ground under each line rect and score. */
const score = (png, items, dpr) => decoder.evaluate(async ({ b64, items }) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const L = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return items.map((it) => {
    const ratios = [], grounds = [];
    for (const r of it.rects) {
      const cols = Math.max(3, Math.min(10, Math.round(r.w / 14))), rows = r.h > 26 ? 3 : 2;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const px = Math.min(img.width - 1, Math.max(0, Math.round(r.x + (r.w * (i + 0.5)) / cols)));
        const py = Math.min(img.height - 1, Math.max(0, Math.round(r.y + (r.h * (j + 0.5)) / rows)));
        const d = x.getImageData(px, py, 1, 1).data;
        const a = it.color[3] * it.opacity;
        const tr = a * it.color[0] + (1 - a) * d[0], tg = a * it.color[1] + (1 - a) * d[1], tb = a * it.color[2] + (1 - a) * d[2];
        ratios.push(ratio(L(tr, tg, tb), L(d[0], d[1], d[2])));
        grounds.push([d[0], d[1], d[2]]);
      }
    }
    ratios.sort((a, b) => a - b);
    const p = ratios[Math.min(ratios.length - 1, Math.floor(ratios.length * 0.15))];
    const g = grounds[Math.floor(grounds.length / 2)] || [0, 0, 0];
    return { ratio: p, ground: g };
  });
}, { b64: png.toString('base64'), items });

const COLLECT = () => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.nodeValue.replace(/\s+/g, ' ').trim();
    if (t.length < 2) continue;
    const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(el.tagName)) continue;
    let op = 1, hidden = false, fixed = false;
    for (let p = el; p; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.display === 'none' || cs.visibility === 'hidden') { hidden = true; break; }
      op *= parseFloat(cs.opacity);
      if (p.getAttribute('aria-hidden') === 'true' || p.hasAttribute('inert')) { hidden = true; break; }
      if (cs.position === 'fixed' || cs.position === 'sticky') fixed = true;
    }
    if (hidden || op < 0.05) continue;
    const cs = getComputedStyle(el);
    if (cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color) { /* gradient/clipped text: skip */ if (rgba(cs.webkitTextFillColor)[3] < 0.05) continue; }
    const svg = el instanceof SVGElement;
    const color = rgba(svg ? cs.fill : cs.color);
    if (color[3] < 0.05) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    let clipped = false; const first = range.getClientRects()[0];
    if (first) { const cx0 = first.left + first.width / 2, cy0 = first.top + first.height / 2;
      for (let p = el; p && p !== document.body; p = p.parentElement) { const pc = getComputedStyle(p); if (pc.overflow === 'visible' && pc.overflowX === 'visible' && pc.overflowY === 'visible' && pc.clip === 'auto') continue;
        const ar = p.getBoundingClientRect(); if (ar.width <= 2 || ar.height <= 2 || cx0 < ar.left - 1 || cx0 > ar.right + 1 || cy0 < ar.top - 1 || cy0 > ar.bottom + 1) { clipped = true; break; } } }
    if (clipped) continue;
    const rects = [...range.getClientRects()].filter((r) => r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)
      .map((r) => ({ x: Math.max(0, r.left), y: Math.max(0, r.top), w: Math.min(innerWidth, r.right) - Math.max(0, r.left), h: Math.min(innerHeight, r.bottom) - Math.max(0, r.top) }));
    if (!rects.length) continue;
    let pe = false; for (let p = el; p; p = p.parentElement) if (getComputedStyle(p).pointerEvents === 'none') { pe = true; break; }
    /* Every corner and the centre of every line rectangle must hit this element (or a child). A line even partly under a fixed bar is
       skipped here and measured at the scroll position where it is fully clear. */
    let covered = false;
    for (const r of rects) {
      for (const [px, py] of [[r.x + 2, r.y + 2], [r.x + r.w - 2, r.y + 2], [r.x + r.w / 2, r.y + r.h / 2], [r.x + 2, r.y + r.h - 2], [r.x + r.w - 2, r.y + r.h - 2]]) {
        const hit = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, px)), Math.min(innerHeight - 1, Math.max(0, py)));
        if (!hit || !(el.contains(hit) || (pe && hit.contains(el)))) { covered = true; break; }
      }
      if (covered) break;
    }
    if (covered) continue;
    const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700;
    out.push({ text: t.slice(0, 48), color, opacity: op, large: size >= 24 || (size >= 18.66 && bold), size: Math.round(size), fixed, scrollY: scrollY, rects: rects.slice(0, 4),
      hint: el.tagName.toLowerCase() + '.' + String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).split(/\s+/).filter((c) => /^(text-|font-|opacity|bg-)/.test(c)).slice(0, 4).join('.') });
  }
  return out;
};

let totalChecked = 0, totalFail = 0;
const report = [];
try {
  for (let i = 0; i < 80; i++) { try { if ((await fetch(base + '/api/health')).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
  const ctx = await browser.newContext({ viewport: PHONE ? { width: 375, height: 812 } : { width: 1440, height: 900 }, isMobile: PHONE, hasTouch: PHONE, deviceScaleFactor: 1 });
  await ctx.addInitScript((theme) => {
    sessionStorage.setItem('ct6-intro-film-seen', 'true'); sessionStorage.setItem('ct6-entrance-seen', 'true');
    localStorage.setItem('ct6-settings', JSON.stringify(Object.assign({ screensaverDelaySeconds: 3600 }, theme ? { appTheme: theme } : {})));
  }, THEME);
  for (const path of pages) {
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3200);
    const total = await page.evaluate(async () => { const h = () => document.documentElement.scrollHeight; for (let y = 0; y < h(); y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); return h(); });
    const vh = PHONE ? 812 : 900, step = vh - 120;
    const pass = async () => {
    const seen = new Set(), fails = [];
    let checked = 0;
    for (let y = 0; y < total; y += step) {
      await page.evaluate((yy) => scrollTo(0, yy), y);
      await page.waitForTimeout(550);
      let items = await page.evaluate(COLLECT);
      items = items.filter((it) => { const r = it.rects[0]; const k = it.text + '|' + Math.round(r.x) + '|' + Math.round(r.y + (it.fixed ? 0 : it.scrollY)); if (seen.has(k)) return false; seen.add(k); return true; });
      if (!items.length) continue;
      await page.addStyleTag({ content: 'text,tspan{fill:transparent!important;stroke:none!important}*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;caret-color:transparent!important}::placeholder{color:transparent!important}' }).then(async (h) => {
        await page.waitForTimeout(120);
        const png = await page.screenshot({ type: 'png' });
        await h.evaluate((e) => e.remove());
        const res = await score(png, items);
        items.forEach((it, i) => { checked++; const need = it.large ? 3 : 4.5; if (res[i].ratio < need) fails.push({ ...it, ...res[i], need }); });
      });
    }
    return { checked, fails };
    };
    const key = (f) => f.text + '|' + Math.round(f.rects[0].x) + '|' + Math.round(f.rects[0].y + (f.fixed ? 0 : f.scrollY));
    let { checked, fails } = await pass();
    let transient = 0;
    if (fails.length) {
      /* Confirm: a second full pass once the page has settled. Only lines that fail BOTH times
         count - a card caught mid-fade-in once read as white-on-white and was not real. */
      await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1800);
      const again = await pass(); const keep = new Set(again.fails.map(key));
      const before = fails.length; fails = fails.filter((f) => keep.has(key(f))); transient = before - fails.length;
    }
    totalChecked += checked; totalFail += fails.length;
    const groups = new Map();
    for (const f of fails) { const k = f.hint + '|' + f.text.slice(0, 24); if (!groups.has(k)) groups.set(k, { ...f, n: 0 }); groups.get(k).n++; }
    const top = [...groups.values()].sort((a, b) => a.ratio - b.ratio);
    console.log(`\n${path}  -  ${checked} lines measured, ${fails.length} failing${transient ? '  (' + transient + ' one-off readings discarded on confirmation)' : ''}`);
    for (const g of top.slice(0, 40)) console.log(`   ${g.ratio.toFixed(2)}:1 (need ${g.need}) ${g.size}px  ${g.hint}  rgba(${g.color.slice(0, 3).join(',')},${(g.color[3] * g.opacity).toFixed(2)}) on rgb(${g.ground.join(',')})  "${g.text}"${g.n > 1 ? '  x' + g.n : ''}`);
    report.push({ path, checked, failing: fails.length });
    await page.close();
  }
  console.log(`\nPIXEL CONTRAST${THEME ? ' [' + THEME + ']' : ''}${PHONE ? ' [phone]' : ''}: ${totalFail} failing of ${totalChecked} lines across ${pages.length} pages`);
  if (process.env.PIXELS_OUT) fs.writeFileSync(process.env.PIXELS_OUT, JSON.stringify(report, null, 1));
} finally { await browser.close(); await decoderBrowser.close(); server.kill(); }
process.exit(totalFail ? 1 : 0);
