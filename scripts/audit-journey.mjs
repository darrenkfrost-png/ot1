/**
 * PATIENT JOURNEY AUDIT — drives the real site through the paths a patient
 * actually takes, and fails if any of them break.
 *
 *   node scripts/audit-journey.mjs [baseUrl] [mobile]
 *     ...the second argument "mobile" runs the same journey at 375px.
 *
 * The other two gates check that the site tells the truth (audit-honesty) and
 * that it can be read (audit-contrast). This one checks that it WORKS: that a
 * person arriving with back pain can find a treatment, find out who would
 * treat them, reach the phone, and reach the booking system.
 *
 * Everything here is asserted against the rendered page in a real browser,
 * because every one of these paths has been broken at some point by a change
 * that looked harmless in the source.
 */

import { createRequire } from 'node:module';

const BASE = process.argv[2] || 'http://localhost:4601';

/* Most people arrive on a phone, and the phone layout hides navigation behind
   a drawer — a journey that only passes at 1440px is half a test. */
const MOBILE = process.argv[3] === 'mobile';

async function loadChromium() {
  const require = createRequire(import.meta.url);
  const candidates = [
    'playwright-core',
    'C:/Users/darre/OneDrive/Desktop/DEFROST-WORLD/node_modules/playwright-core/index.mjs',
  ];
  for (const c of candidates) {
    try {
      const mod = c.startsWith('C:') ? await import('file:///' + c) : require(c);
      if (mod.chromium) return mod.chromium;
    } catch { /* try the next */ }
  }
  throw new Error('playwright-core not found. Run: npm i -D playwright-core');
}

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`);
};

const chromium = await loadChromium();
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-gl=angle', '--use-angle=swiftshader'] });
const page = await browser.newPage(MOBILE
  ? { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }
  : { viewport: { width: 1440, height: 960 } });

const pageErrors = [];
page.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 140)));

/* The entrance gates cover the whole viewport. Measuring or clicking through
   them tests the gate, not the site. */
const GATES = ['SKIP INTRO', 'ENTER TO BEGIN', 'EXPLORE AS GUEST', 'CONTINUE'];
async function enter(path = '/') {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);
  /* The door mounts only after the film's exit animation, so one empty round
     is not proof the entrance has gone — the entrance is gone only after two
     quiet rounds in a row. (A focus audit that checked once measured 47 stops
     on the door itself.) */
  for (let round = 0, quiet = 0; round < 12 && quiet < 2; round++) {
    let clicked = false;
    for (const label of GATES) {
      const b = page.locator(`button:has-text("${label}")`).first();
      /* Only while it is really there to press. A forced click on a door already
         fading went through to the Book button beneath, opened the booking site
         in a new tab, and left every later check measuring a hidden page. */
      if (await b.count().catch(() => 0) && await b.evaluate((e) => { const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }).catch(() => false)) {
        await b.click({ force: true }).catch(() => {});
        await page.waitForTimeout(800);
        clicked = true;
      }
    }
    quiet = clicked ? 0 : quiet + 1;
    if (!clicked) await page.waitForTimeout(700);
  }
  await page.waitForTimeout(1000);
}

/* Reveal animations start at opacity 0; without scrolling, half the page is
   invisible and every assertion about it is meaningless. */
async function revealAll() {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

console.log(`\nPatient journey — ${BASE}  (${MOBILE ? 'phone, 375px' : 'desktop, 1440px'})\n`);

// 1. The front door renders, and says who this is.
await enter('/');
{
  /* Can a person SEE the site once they are in? The film used to come back over
     everything while clicks went straight through it, so every check that only
     clicked said all was well. */
  const cover = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => {
    const s = getComputedStyle(e);
    if (s.position !== 'fixed' || !(+s.zIndex > 50)) return false;
    const r = e.getBoundingClientRect();
    return r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.9 && e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  }).map((e) => e.getAttribute('aria-label') || String(e.className).slice(0, 50)));
  check('nothing covers the site after the entrance', cover.length === 0, cover.join(' | ') || 'clear');
}
await revealAll();
check('home page renders the clinic name',
  (await page.locator('text=/Osteopathy/i').count()) > 0);

// 2. Booking is reachable and leaves for the real booking system.
{
  const book = page.locator('a[href*="rushcliff"], a[href*="ob."]').first();
  const n = await book.count();
  const href = n ? await book.getAttribute('href') : '';
  check('booking link present and external', n > 0 && /^https?:\/\//.test(href || ''), href || 'none found');
  const rel = n ? (await book.getAttribute('rel')) || '' : '';
  check('booking link is safe (noopener)', /noopener/.test(rel), rel || 'missing rel');
}

// 3. The phone number is a real, dialable link.
{
  const tel = page.locator('a[href^="tel:"]').first();
  const href = (await tel.count()) ? await tel.getAttribute('href') : '';
  check('phone is a tel: link', /^tel:\+?[\d\s]+$/.test(href || ''), href || 'none');
}

// 4. A patient with back pain can reach a treatment page with real content.
await enter('/treatments');
await revealAll();
{
  const card = page.locator('a[href^="/treatments/"]').first();
  const ok = await card.count();
  const href = ok ? await card.getAttribute('href') : '';
  check('treatments list offers a treatment', ok > 0, href || 'none');
  if (ok) {
    await enter(href);
    await revealAll();
    const words = (await page.locator('#main-content').innerText().catch(() => '')).trim().length;
    check('treatment page has real content', words > 400, `${words} characters`);
    check('treatment page offers a way to book',
      (await page.locator('a[href*="rushcliff"], a[href^="tel:"]').count()) > 0);
  }
}

// 4b. Small photos stay sharp: never stretched, Book in the first view, and each drawn picture says so.
{
  const bad = [];
  for (const id of ['osteopathy', 'thai-foot-massage', 'hot-stone-massage', 'digestive-massage']) {
    await enter('/treatments/' + id);
    await page.waitForFunction(() => document.querySelector('#main-content header img')?.naturalWidth > 0, null, { timeout: 8000 }).catch(() => {});
    const at = await page.evaluate(() => {
      const top = document.querySelector('#main-content header'), img = top?.querySelector('img'), r = img?.getBoundingClientRect();
      return img && { stretch: Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight), book: top.querySelector('a[target="_blank"]').getBoundingClientRect().top + scrollY, says: top.querySelector('figcaption')?.textContent ?? '', alt: img.alt };
    });
    const drawn = /stone|digestive/.test(id);
    if (!at || !(at.stretch > 0 && at.stretch < 1.25) || at.book > 760 || drawn !== /^Illustration/.test(at.says) || (drawn && at.alt !== at.says)) bad.push(id + ' ' + JSON.stringify(at));
  }
  check('treatment pictures are sharp, Book is in view and drawings are labelled', !bad.length, bad.join(' | ') || '4 pages');
}

// 5. A patient can find out who would treat them.
await enter('/practitioners');
await revealAll();
{
  const p = page.locator('a[href^="/practitioners/"]').first();
  const ok = await p.count();
  const href = ok ? await p.getAttribute('href') : '';
  check('practitioners list offers a person', ok > 0, href || 'none');
  if (ok) {
    await enter(href);
    await revealAll();
    const words = (await page.locator('#main-content').innerText().catch(() => '')).trim().length;
    check('practitioner page has real content', words > 300, `${words} characters`);
    check('practitioner page offers contact',
      (await page.locator('a[href^="tel:"], a[href^="mailto:"]').count()) > 0);
  }
}

// 6. The contact page asks for what it needs and never claims a false send.
await enter('/contact');
{
  // The form comes straight after the phone card, and no card is squashed.
  const at = await page.evaluate(() => {
    const box = (s) => { const r = document.querySelector('#main-content ' + s)?.getBoundingClientRect(); return r ? { top: Math.round(r.top + scrollY), w: Math.round(r.width) } : { top: 0, w: 0 }; };
    return { form: box('form'), mail: box('a[href^="mailto:"]'), wide: innerWidth >= 1280 };
  });
  check('contact: the form is near the top and the email card is whole',
    at.form.top > 0 && at.form.top < 850 && at.mail.w > 120 && (at.wide || at.mail.top > at.form.top), JSON.stringify(at));
}
await revealAll();
check('contact form present',
  (await page.locator('form, input[name="name"], input[name="email"]').count()) > 0);
check('contact page shows the phone as an alternative',
  (await page.locator('a[href^="tel:"]').count()) > 0);

// 6b. The links MOVE people. Every check above opens an address directly, which
//     is how a fault that left the front page on screen after every click went
//     unseen until 2026-12-23 (address changed, page did not).
{
  await enter('/');
  const go = async (what, press, path) => {
    await page.evaluate(() => document.querySelectorAll('#main-content h1').forEach((h) => { h.dataset.old = '1'; }));
    await press();
    const moved = await page.waitForFunction((want) => location.pathname.startsWith(want)
      && !document.documentElement.classList.contains('page-changing')
      && [...document.querySelectorAll('#main-content h1')].some((h) => !h.dataset.old && h.checkVisibility({ opacityProperty: true })),
    path, { timeout: 12000, polling: 100 }).then(() => true, () => false);
    check(`${what} opens the next page`, moved, moved ? await page.evaluate(() => location.pathname) : 'the old page stayed on screen');
  };
  const link = (href) => page.locator(MOBILE ? `[data-frame="dock"] a[href="${href}"]` : `#main-navigation a[href="${href}"]`);
  await go('front page, then Treatments,', () => link('/treatments').click(), '/treatments');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(700);
  const place = await page.evaluate(() => {
    const el = [...document.querySelectorAll('#main-content a[href^="/treatments/"]')]
      .find((e) => { const r = e.getBoundingClientRect(); return r.top > 80 && r.top < innerHeight - 220; });
    if (el) el.dataset.pick = '1';
    // Read at the press itself: the test's own click may first scroll the card into reach.
    document.addEventListener('click', () => { sessionStorage.setItem('journey-place', String(window.scrollY)); }, { capture: true, once: true });
    return el ? window.scrollY : -1;
  });
  await go('a treatment card', () => (place < 0 ? page.locator('#main-content a[href^="/treatments/"]').first() : page.locator('[data-pick]')).click({ position: { x: 40, y: 40 } }), '/treatments/');
  const from = await page.evaluate(() => window.scrollY);
  check('a new page starts at its top', from < 5, `${Math.round(from)}px down`);
  await go('the Back button', () => page.goBack(), '/treatments');
  await page.waitForTimeout(500);
  const back = await page.evaluate(() => window.scrollY);
  const pressedAt = await page.evaluate(() => Number(sessionStorage.getItem('journey-place') ?? NaN));
  check('Back returns to the same place in the list', pressedAt > 100 && Math.abs(back - pressedAt) < 20, `pressed at ${Math.round(pressedAt)}px, now ${Math.round(back)}px`);
  await go('Our Team', () => link('/practitioners').click(), '/practitioners');
  await go('Home', () => link('/').click(), '/');
}

// 6c. Back brings back the chosen list, not the full one (the filter lives in the address).
for (const [path, tab] of [['/treatments', 'Massage'], ['/practitioners', 'Sports']]) {
  await enter(path);
  const cards = () => page.locator(`#main-content a[href^="${path}/"] h3`).allInnerTexts();
  const all = (await cards()).length;
  await page.locator('#main-content button[aria-pressed]', { hasText: new RegExp(`^${tab}$`) }).click();
  await page.waitForTimeout(700);
  const chosen = await cards();
  await page.locator(`#main-content a[href^="${path}/"]`).last().click();
  await page.waitForFunction((p) => location.pathname.startsWith(p + '/') && !document.querySelector('#main-content button[aria-pressed]'), path, { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(700);
  await page.goBack();
  await page.waitForFunction(() => document.querySelector('#main-content button[aria-pressed]'), null, { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(700);
  const again = await cards();
  check(`Back to ${path} keeps "${tab}" chosen`, chosen.length > 0 && chosen.length < all && again.join() === chosen.join(), `${all} in all, ${chosen.length} chosen, ${again.length} after Back`);
}
// 6c. (Fix 1) A first visit never sees the site before the film or the door
//     covers it. Every frame from the first paint is looked at. Nobody can press
//     anything yet, so any frame with the page on show is a flash of the wrong page.
const firstVisit = async ({ still = false, slow = false, hang = null, until }) => {
  const context = await browser.newContext({
    viewport: MOBILE ? { width: 375, height: 812 } : { width: 1440, height: 960 },
    reducedMotion: still ? 'reduce' : 'no-preference',
    serviceWorkers: 'block',
  });
  const p = await context.newPage();
  p.on('pageerror', (e) => pageErrors.push(String(e).slice(0, 140)));
  if (hang) await p.route(hang, () => { /* never answered: a download that hangs */ });
  if (slow) {
    const cdp = await context.newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 400000, uploadThroughput: 100000 });
  }
  await p.addInitScript(() => {
    window.__frames = { seen: 0, bare: 0, first: 0, last: 0 };
    const solid = (el) => { for (let o = 1; el; el = el.parentElement) if ((o *= +getComputedStyle(el).opacity) < 0.99) return false; return true; };
    const look = () => {
      const f = window.__frames;
      const site = document.querySelector('main h1, [data-frame="header"]');
      if (site) {
        f.seen += 1;
        const covered = [...document.querySelectorAll('[data-keep-live]')].some((el) => {
          const r = el.getBoundingClientRect();
          return r.width >= innerWidth && r.height >= innerHeight && solid(el);
        });
        if (!covered) { f.bare += 1; f.first ||= Math.round(performance.now()); f.last = Math.round(performance.now()); }
      }
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  });
  const began = Date.now();
  await p.goto(BASE + '/', { waitUntil: 'commit' });
  const reached = await p.waitForFunction(until, null, { timeout: 25000, polling: 100 }).then(() => true, () => false);
  const took = Date.now() - began;
  await p.waitForTimeout(700); // the film used to fade in, and the site showed through it
  const frames = await p.evaluate(() => window.__frames);
  await context.close();
  return { reached, took, frames };
};
{
  const film = () => !!document.querySelector('[aria-label="Introduction film"] video');
  const door = () => !!document.querySelector('[aria-labelledby="ct6-door-title"]');
  const open = () => !document.querySelector('[data-keep-live]') && !!document.querySelector('main h1')?.checkVisibility({ opacityProperty: true });
  for (const [what, how] of [
    ['full speed', { until: film }],
    ['a slow phone', { until: film, slow: true }],
    ['less movement asked for', { until: door, still: true, slow: true }],
  ]) {
    const { reached, frames } = await firstVisit(how);
    check(`first visit, ${what}: the site never shows before the entrance`, reached && frames.seen > 0 && frames.bare === 0,
      !reached ? 'the entrance never came' : frames.bare ? `${frames.bare} of ${frames.seen} frames bare, ${frames.first} to ${frames.last}ms` : `${frames.seen} frames, all covered`);
  }
  const stuck = await firstVisit({ hang: /Intro(Video|Page)-[^/]*\.js/, until: open });
  check('a download that hangs never traps anyone', stuck.reached && stuck.took < 12000, stuck.reached ? `the site opened after ${(stuck.took / 1000).toFixed(1)}s` : 'still covered after 25s');
}

// 6d. (Fix 2) The header search answers in a patient's own words. "Nothing
//     matches" was the reply to every word here until December 2026.
//     Since the full-screen search, the box in the header opens a sheet with its own box.
const searchBox = page.locator('dialog.search-sheet').getByRole('textbox', { name: /^Search/ });
const openSearch = async () => {
  if (await searchBox.isVisible()) return;
  await page.locator(MOBILE ? 'header button[aria-label^="Search"]' : 'header input[aria-label^="Search"]').click();
  await searchBox.waitFor({ timeout: 8000 });
};
const lookFor = async (words) => {
  await openSearch();
  await searchBox.fill(words);
  await page.waitForFunction(() => document.querySelector('[data-result]') || /The search did not find/.test(document.querySelector('dialog.search-sheet')?.innerText ?? ''), null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(150);
  return page.locator('[data-result]').evaluateAll((els) => els.map((e) => ({ to: e.getAttribute('href') ?? '', says: e.innerText.replace(/\s+/g, ' ') })));
};
{
  await enter('/');
  for (const [words, to, says] of [
    ['bad back', '/treatments/osteopathy', /Lower back pain/],
    ['shoulder pain', '/treatments/osteopathy', /Shoulder/],
    ['siatica', '/treatments/osteopathy', /Sciatica/],
    ['opening hours', '/locations', /8am/],
    ['parking', '/contact', /Not on the website yet: ring/],
    ['pregnant', '/faq#', /while pregnant/],
    ['rugby', '/practitioners/leon-benning', /Leon/],
  ]) {
    const rows = await lookFor(words);
    const hit = rows.some((r) => r.to.startsWith(to) && says.test(r.says));
    check(`search "${words}" finds an answer`, hit, hit ? `${rows.length} results` : rows.map((r) => r.says.slice(0, 40)).join(' | ') || 'nothing');
  }
  for (const words of ['face drooping', "can't feel my legs"]) {
    const rows = await lookFor(words);
    const offers = rows.filter((r) => /^\/(treatments|practitioners)\//.test(r.to));
    check(`search "${words}" gives urgent help and offers no treatment`, /999/.test(rows[0]?.says ?? '') && !offers.length, rows.map((r) => r.says.slice(0, 40)).join(' | ') || 'nothing');
  }
  for (const words of ['bladder', 'numbness']) {
    const rows = await lookFor(words);
    check(`search "${words}" leads with urgent help`, /999/.test(rows[0]?.says ?? ''), rows[0]?.says.slice(0, 60) ?? 'nothing');
  }
  // These are only in the pages' safety warnings. A treatment under them would read as a claim.
  for (const words of ['infection', 'swelling']) {
    const rows = await lookFor(words);
    const claims = rows.filter((r) => r.to.startsWith('/treatments/') && !/^Safety note on/.test(r.says));
    check(`search "${words}" names no treatment`, claims.length === 0, claims.map((r) => r.says).join(' | ') || 'none');
  }
  await lookFor('numbness');
  await searchBox.press('Enter');
  const there = await page.waitForFunction(() => {
    const d = document.querySelector('#main-content details[open]');
    const top = d?.getBoundingClientRect().top ?? -1;
    return top > 0 && top < innerHeight / 2 && /999/.test(d.innerText);
  }, null, { timeout: 10000, polling: 100 }).then(() => true, () => false);
  check('Enter opens that very question, in view', there, there ? await page.evaluate(() => location.hash) : 'not opened, or off screen');
}

// 6e. (Fix 22) Escape puts the search away: the words first, then the box.
{
  await enter('/');
  const gone = () => page.waitForFunction(() => !document.querySelector('[data-result]'), null, { timeout: 3000 }).catch(() => {});
  await lookFor('knee');
  await searchBox.press('Escape');
  await gone();
  const list = () => page.locator('[data-result]').count();
  check('Escape in the search box clears the list', (await list()) === 0 && (await searchBox.inputValue()) === '', `${await list()} left`);
  await searchBox.fill('knee');
  await page.waitForSelector('[data-result]');
  await searchBox.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Escape');
  await gone();
  const inBox = await searchBox.evaluate((e) => document.activeElement === e);
  check('Escape inside the list clears it and goes back to the box', (await list()) === 0 && inBox, `${await list()} left, focus ${inBox ? 'in the box' : 'lost'}`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.tagName);
  check('a second Escape closes the search and goes back to what opened it', !(await searchBox.count()) && /^Search/.test(after), `focus on ${after}`);
}

// 6p. The full-screen search: the figure lights only what the clinic lists, Back closes it, and the page keeps still.
{
  await enter('/faq');
  const lit = async (words) => { await lookFor(words); await page.waitForTimeout(150); return page.evaluate(() => document.querySelector('dialog [data-lit]')?.dataset.lit ?? ''); };
  for (const [words, want] of [['knee', 'knees'], ['upper back', 'chest'], ['siatica', 'back'], ['trapped nerve', 'neck shoulders chest arms back hands'], ['numbness', ''], ['chest pain', ''], ['parking', '']]) {
    const got = await lit(words);
    check(`search "${words}" lights ${want || 'nothing'}`, got === want, got || 'nothing lit');
  }
  await searchBox.fill('');
  const places = await page.locator('dialog.search-sheet h3:has-text("Press a part") + div button').allInnerTexts();
  const empty = [];
  for (const label of places) {
    await searchBox.fill('');
    await page.locator('dialog.search-sheet').getByRole('button', { name: label, exact: true }).click();
    await page.waitForSelector('dialog [data-result]', { timeout: 4000 }).catch(() => {});
    const ok = await page.evaluate((l) => !!document.querySelector('dialog a[data-result][href^="/treatments/"]') && document.querySelector('dialog [data-lit]')?.textContent === l, label);
    if (!ok) empty.push(label);
  }
  check('every part of the body in the search finds its treatments and lights', places.length === 12 && !empty.length, empty.join(', ') || `${places.length} places`);
  const before = await page.evaluate(() => scrollY);
  await page.mouse.move(40, 400);
  if (!MOBILE) await page.mouse.wheel(0, 900);
  await page.waitForTimeout(200);
  check('the page behind the search keeps still', (await page.evaluate(() => scrollY)) === before);
  await page.goBack();
  await page.waitForTimeout(400);
  check('Back closes the search and stays on the page', !(await searchBox.count()) && new URL(page.url()).pathname === '/faq', page.url());
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('/');
  const slash = await searchBox.waitFor({ timeout: 4000 }).then(() => true, () => false);
  check('"/" opens the search, ready to type', slash && (await searchBox.evaluate((e) => document.activeElement === e && e.value === '')));
  await searchBox.fill('knee');
  await page.waitForSelector('dialog [data-result]');
  await page.keyboard.press('Enter');
  await page.waitForURL(/\/treatments\/osteopathy/, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(900);
  await page.goBack();
  await page.waitForTimeout(900);
  check('one press of Back returns from a chosen answer', new URL(page.url()).pathname === '/faq' && !(await searchBox.count()), page.url());
  // Without the sheet's code, the list under the header box still answers.
  // A fresh visitor with no offline copy: the saved one would answer for the blocked file.
  const context = await browser.newContext({ viewport: MOBILE ? { width: 375, height: 812 } : { width: 1440, height: 960 }, isMobile: MOBILE, hasTouch: MOBILE, serviceWorkers: 'block' });
  await context.addInitScript(() => { sessionStorage.setItem('ct6-intro-film-seen', 'true'); sessionStorage.setItem('ct6-entrance-seen', 'true'); });
  const p = await context.newPage();
  let blocked = 0;
  await p.route(/SearchSheet-[^/]*\.js/, (r) => { blocked++; return r.abort(); });
  await p.goto(BASE + '/faq');
  if (MOBILE) await p.locator('header button[aria-label^="Search"]').click();
  await p.locator('header input[aria-label^="Search"]').fill('knee');
  const plain = await p.waitForSelector('header [data-result]', { timeout: 8000 }).then(() => true, () => false);
  check('if the full-screen search cannot load, the plain one answers', blocked > 0 && plain && !(await p.locator('dialog.search-sheet').count()), `blocked ${blocked} times`);
  await context.close();
}

// 6q. The read-aloud button never takes a tap meant for a question, and does not outstay a scroll.
if (MOBILE) {
  await enter('/faq');
  const q = page.locator('#main-content summary');
  let opened = 0;
  for (let i = 0; i < 4; i++) {
    await q.nth(i).scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await q.nth(i).tap();
    await page.waitForTimeout(400);
    if (await q.nth(i).evaluate((e) => e.parentElement.open)) opened++;
  }
  const over = await page.locator('[data-listen-chip]').count();
  check('four questions tapped in a row all open, with no button in the way', opened === 4 && over === 0, `${opened} opened, ${over} buttons`);
  const answer = page.locator('#main-content details[open] p').first();
  await answer.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const r = await answer.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x + 40, y: r.y + 10 }] });
  await page.waitForTimeout(500);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(300);
  const on = await page.locator('[data-listen-chip]').count();
  await page.evaluate(() => scrollBy(0, 120));
  await page.waitForTimeout(300);
  const after = await page.locator('[data-listen-chip]').count();
  check('an answer can still be read aloud, and the button leaves when the page moves', on === 1 && after === 0, `${on} then ${after}`);
}

// 6r. Every dead link offers the same ways on, and every massage page has something to say.
{
  for (const path of ['/nope', '/treatments/nope', '/practitioners/nope']) {
    await enter(path);
    const ways = await page.locator('nav[aria-label="Other places to go"] a').allInnerTexts();
    const spill = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    check(`${path} offers other places and the phone`, ways.length >= 3 && ways.some((w) => /^Call 01227/.test(w.trim())) && spill <= 0, ways.join(', '));
  }
  await enter('/treatments/sports-massage');
  const card = await page.locator('h3:has-text("At a glance")').locator('..').innerText().catch(() => '');
  check('a massage page says what it is at a glance, and claims nothing extra', /weekend players/.test(card) && !/Prevents|Accelerates/.test(card), card.split('\n').slice(1, 4).join(' | '));
}

// 6f. The 3D figure: a place pressed on the front page is still the one showing on the treatment's own page.
{
  const pressed = () => page.locator('#main-content button[aria-pressed="true"]').allInnerTexts();
  const press = async (name) => { await page.getByRole('button', { name, exact: true }).first().click(); await page.waitForTimeout(900); };
  await enter('/');
  await press('Knees');
  const answer = page.locator('[data-answer] a[href^="/treatments/"]');
  const offered = await answer.count();
  check('pressing "Knees" on the figure offers treatments', offered > 0, `${offered} offered`);
  if (offered) {
    await answer.first().click();
    await page.waitForFunction(() => location.pathname.startsWith('/treatments/') && document.querySelector('.body-stage'), null, { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(700);
    const showing = await pressed();
    check('the treatment page opens on the knees', showing.includes('Knees'), showing.join(', ') || 'nothing chosen');
  }
  await enter('/treatments');
  const titles = () => page.locator('#main-content a[href^="/treatments/"] h3').allInnerTexts();
  const before = await titles();
  await press('Tummy');
  const after = await titles();
  check('a place on Treatments reorders the list and hides none',
    after.length === before.length && after[0] !== before[0] && /hurts=tummy/.test(page.url()), `first is now ${after[0]}`);
  await enter('/gallery');
  await press('Foot and ankle');
  const told = await page.locator('#main-content [role="status"]').first().innerText();
  check('the figure on Patient Guides filters them', /^\d+ guides? about: foot and ankle$/.test(told), told);
}

// 6f2. With nothing chosen, every guide is on show once, in chapters, and Next goes to the one beside it.
{
  await enter('/gallery');
  const wall = await page.locator('[data-chapter] [aria-label^="Open guide:"]').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label').replace('Open guide: ', '')));
  const told = await page.locator('#main-content [role="status"]').first().innerText();
  const chapters = await page.locator('[data-chapter] h2').count();
  check('Patient Guides shows every guide once, in chapters', chapters > 4 && new Set(wall).size === wall.length && told === `${wall.length} guides`, `${chapters} chapters, ${wall.length} guides, ${told}`);
  const row = page.locator('[data-chapter]').first().locator('[role="button"]');
  await row.nth(1).focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.waitFor({ timeout: 6000 });
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(700);
  check('Next opens the guide beside it', (await dialog.innerText()).includes(wall[2]), wall[2]);
  await page.keyboard.press('Escape');
}

// 6g. A person's page leads on to what they give and to the rest of the team, and Back returns.
{
  await enter('/practitioners/alexandra-gibson');
  const gives = await page.locator('[aria-labelledby="gives-heading"] a').evaluateAll((a) => a.map((e) => e.getAttribute('href')));
  check('a person\'s page links to the treatment they give', gives.join() === '/treatments/hypnotherapy', gives.join() || 'none');
  const others = page.locator('[aria-labelledby="others-heading"] li a');
  check('a person\'s page shows the other five', (await others.count()) === 5, `${await others.count()} shown`);
  await others.first().evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(400);
  const leftAt = await page.evaluate(() => scrollY);
  await others.first().click();
  const arrived = await page.waitForFunction(() => location.pathname === '/practitioners/adrian-hatcher' && /Adrian/.test(document.querySelector('#main-content h1')?.textContent ?? ''), null, { timeout: 8000 }).then(() => true, () => false);
  await page.waitForTimeout(900);
  await page.goBack();
  const back = await page.waitForFunction((y) => /Alexandra/.test(document.querySelector('#main-content h1')?.textContent ?? '') && Math.abs(scrollY - y) < 40, leftAt, { timeout: 8000 }).then(() => true, () => false);
  check('a face opens that person, and Back returns to the same place', arrived && back, `opened ${arrived}, back ${back}`);
}

// 6h. The bottom bar's words never touch, whatever made them larger (this phone's own setting, not ours).
if (MOBILE) {
  const touching = [];
  for (const size of [16, 17.6, 20, 24]) {
    await page.evaluate((s) => { document.documentElement.style.fontSize = `${s}px`; }, size);
    await page.waitForTimeout(250);
    touching.push(...await page.locator('[data-frame="dock"] a').evaluateAll((links, s) => {
      const box = links.map((l) => ({ name: l.innerText.trim(), r: l.getBoundingClientRect() }));
      return box.flatMap((a, i) => box.slice(i + 1).filter((b) => a.r.left < b.r.right - 0.5 && b.r.left < a.r.right - 0.5 && a.r.top < b.r.bottom - 0.5 && b.r.top < a.r.bottom - 0.5).map((b) => `${a.name}/${b.name} at ${s}px`));
    }, size));
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  check('the bottom bar fits at every text size', touching.length === 0, touching.join(', '));
}

// 6h2. The guide shelf turns by button, choice and drag, opens the guide in front, and keeps its place.
{
  await enter('/resources');
  const shelf = page.locator('.guide-shelf');
  await shelf.waitFor({ timeout: 8000 }).catch(() => {});
  await shelf.evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 90, behavior: 'instant' }));
  const title = () => shelf.locator('[role="status"] p').first().innerText();
  const still = () => page.waitForFunction(() => { const f = document.querySelector('.guide-shelf [data-front]'); return f && !f.getAnimations().length; }, null, { timeout: 5000 }).catch(() => {});
  const names = [await title()];
  await shelf.getByRole('button', { name: 'Previous guide' }).click(); names.push(await title());
  await shelf.getByRole('button', { name: 'Hip and knee' }).click(); await still(); await page.waitForTimeout(700); names.push(await title());
  const b = await shelf.locator('[data-front]').boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.mouse.move(x, y); await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(x - (i * b.width) / 7, y);
  await page.waitForTimeout(200); await page.mouse.up(); await still(); names.push(await title());
  check('the guide shelf turns by button, by choice and by dragging', new Set(names).size === 4 && page.url().endsWith('/resources'), names.join(' > '));
  await shelf.locator('[data-front]').click();
  const viewer = page.getByRole('dialog', { name: /^Patient guide/ });
  await viewer.waitFor({ timeout: 8000 }).catch(() => {});
  const opened = (await viewer.getAttribute('aria-label', { timeout: 2000 }).catch(() => '')) ?? '';
  await page.goBack(); await page.waitForTimeout(500); await page.goBack();
  await shelf.waitFor({ timeout: 8000 }).catch(() => {});
  const after = await title().catch(() => 'no shelf');
  check('the guide in front is the one that opens, and Back returns to it', opened.includes(names[3]) && after === names[3], JSON.stringify({ opened, after }));
}

// 6h3. Typing narrows the questions, urgent words bring the 999 advice to the top, and nothing found offers the clinic.
{
  await enter('/faq');
  const box = page.locator('#question-box');
  const look = () => page.evaluate(() => {
    const seen = (e) => e.checkVisibility();
    const advice = document.querySelector('#main-content [data-urgent]'), first = [...document.querySelectorAll('#main-content details')].find(seen);
    return { shown: [...document.querySelectorAll('#main-content details')].filter(seen).map((d) => d.querySelector('h3').textContent), adviceFirst: !!advice && (!first || !!(advice.compareDocumentPosition(first) & 4)), advice: document.querySelectorAll('#main-content [data-urgent]').length, says: document.querySelector('#main-content [role="status"]').textContent };
  });
  const type = async (words) => { await box.fill(words); await page.waitForTimeout(900); return look(); };
  const all = await look();
  const some = await type('insurance');
  const slip = await type('pregnent');
  const alarm = await type('numbness');
  const none = await type('zebra');
  const ring = await page.locator('#main-content a[href^="tel:"]:visible').count();
  await box.press('Escape'); await page.waitForTimeout(200);
  const again = await look();
  check('typing narrows the questions, and clearing brings them all back',
    all.shown.length === 14 && some.shown.length > 0 && some.shown.length < 5 && some.shown.some((q) => /insurance/.test(q)) && slip.shown.some((q) => /pregnant/.test(q)) && again.shown.length === 14,
    JSON.stringify([all.shown.length, some.shown, slip.shown, again.shown.length]));
  check('urgent words bring the 999 advice above every question, once', alarm.adviceFirst && alarm.advice === 1 && !all.adviceFirst, JSON.stringify(alarm));
  check('nothing found offers the clinic\'s number', none.shown.length === 0 && ring > 0 && /No question/.test(none.says), `${ring} numbers, "${none.says}"`);
  if (!MOBILE) {
    await page.locator('#main-content summary', { hasText: 'What kinds of problems' }).click(); await page.waitForTimeout(500);
    const lit = await page.locator('#main-content [data-lit]').getAttribute('data-lit').catch(() => 'no figure');
    await page.locator('#main-content summary', { hasText: 'What should I wear' }).click(); await page.waitForTimeout(500);
    const plain = await page.locator('#main-content [data-lit]').getAttribute('data-lit').catch(() => 'no figure');
    await page.locator('#main-content summary', { hasText: 'What kinds of problems' }).click(); await page.locator('#main-content summary', { hasText: 'What kinds of problems' }).click();
    await box.fill('numbness'); await page.waitForTimeout(700);
    const filtered = await page.locator('#main-content [data-lit]').getAttribute('data-lit').catch(() => 'no figure');
    check('the figure lights only the places an answer names', lit === 'back neck head' && plain === '' && filtered === '', JSON.stringify([lit, plain, filtered]));
    await box.fill('');
    await page.locator('#main-content summary').first().hover(); await page.waitForTimeout(600);
    check('no read-aloud bubble covers a question under the mouse', (await page.locator('[data-listen-chip]').count()) === 0);
  }
}

// 6h4. Find the Clinic: directions go to the real address, one press copies it, and the week drawn matches the hours written.
{
  await enter('/locations');
  const way = page.getByRole('link', { name: 'Get Directions' });
  const to = decodeURIComponent((await way.getAttribute('href')) ?? '');
  await page.evaluate(() => { window.__copied = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } }); });
  await page.getByRole('button', { name: 'Copy the address' }).click(); await page.waitForTimeout(200);
  const copied = await page.evaluate(() => window.__copied);
  check('directions and the copied address are the clinic\'s own', /180 High Street.*CT6 5AJ/.test(to) && copied === '180 High Street, Herne Bay, Kent, CT6 5AJ' && await page.getByText('Copied', { exact: true }).isVisible(), JSON.stringify({ to, copied }));
  const bars = await page.locator('[data-week] .grid > div > div').evaluateAll((d) => d.map((e) => { const bar = e.querySelector('div'); return bar ? Math.round((bar.getBoundingClientRect().height / e.getBoundingClientRect().height) * 100) : 0; }));
  check('the week drawn is the hours written: full weekdays, a third of Saturday, no Sunday', bars.length === 7 && bars.slice(0, 5).every((n) => n > 97) && bars[5] > 30 && bars[5] < 37 && bars[6] === 0, bars.join(' '));
  const pic = await page.locator('main img[src*="door-number"]').evaluate((i) => i.complete && i.naturalWidth);
  check('the door number picture is there and labelled a drawing', pic > 0 && await page.locator('main').getByText('Illustration', { exact: true }).isVisible(), String(pic));
}

// 6h5. The breathing guide: in, then out, a clock that runs, and Stop puts it back.
{
  await enter('/dashboard');
  const breath = page.locator('[data-breath]');
  await breath.scrollIntoViewIfNeeded();
  const now = () => breath.getAttribute('data-breath');
  const states = [await now()];
  await breath.getByRole('button', { name: '3 min' }).click();
  await breath.getByRole('button', { name: 'Start' }).click(); await page.waitForTimeout(1500); states.push(await now());
  const clock = await breath.getByText(/left$/).innerText();
  await page.waitForFunction(() => document.querySelector('[data-breath]').dataset.breath === 'out', null, { timeout: 6000 }).catch(() => {}); states.push(await now());
  await breath.getByRole('button', { name: 'Stop' }).click(); states.push(await now());
  check('the breathing guide goes in, out, and stops when asked', states.join() === 'still,in,out,still' && /^2:5\d left$/.test(clock), `${states.join(' > ')}, ${clock}`);
}

// 6h6. Who can help with what: a treatment lights its own people and says who they are; every thread meets both ends.
{
  await enter('/practitioners');
  const who = page.locator('[data-who-helps]');
  await who.scrollIntoViewIfNeeded();
  await who.getByRole('button', { name: 'Footcare' }).click();
  await page.waitForTimeout(500);
  const says = await who.getByRole('status').innerText();
  const loose = await who.evaluate((e) => {
    const edge = (sel, side) => [...e.querySelectorAll(sel)].map((x) => x.getBoundingClientRect()[side]);
    const lefts = edge('[data-treatment] button', 'right'), rights = edge('[data-person]', 'left');
    return [...e.querySelectorAll('svg path[stroke-dasharray="1"]')].filter((p) => { const r = p.getBoundingClientRect(); return r.width < 20 || !lefts.some((x) => Math.abs(x - r.left) < 12) || !rights.some((x) => Math.abs(x - r.right) < 12); }).length;
  });
  const cut = await who.evaluate((e) => [...e.querySelectorAll('[data-person] a span span')].filter((x) => { const r = x.getBoundingClientRect(), s = e.getBoundingClientRect(); return r.right > s.right + 2 || x.scrollWidth > x.clientWidth + 1; }).length);
  const on = await who.locator('button[aria-pressed="true"]').count();
  await who.getByRole('link', { name: /^Read about Footcare/ }).click();
  await page.waitForURL('**/treatments/footcare', { timeout: 6000 }).catch(() => {});
  check('Our Team shows who gives a treatment, and leads to it', /Footcare is with Clare Rogers\./.test(says) && loose === 0 && cut === 0 && on === 1 && page.url().endsWith('/treatments/footcare'), `${says} loose ${loose}, cut off ${cut}, pressed ${on}, ${page.url()}`);
}

// 6i. Next stays inside the chosen part, nothing lies over a guide, and it can be made larger.
{
  await enter('/gallery?part=Foot%20and%20ankle');
  const tiles = page.locator('[aria-label^="Open guide"]');
  await tiles.first().waitFor({ timeout: 8000 }).catch(() => {});
  const shown = await tiles.evaluateAll((a) => a.map((e) => e.getAttribute('aria-label').replace('Open guide: ', '')));
  await tiles.first().click();
  const viewer = page.getByRole('dialog', { name: /^Patient guide/ });
  await viewer.waitFor({ timeout: 8000 }).catch(() => {});
  const seen = [];
  for (let i = 0; i < shown.length; i++) {
    seen.push((await viewer.getAttribute('aria-label')).replace('Patient guide: ', ''));
    await viewer.locator('button[aria-label="Next guide"]:visible').click();
    await page.waitForTimeout(80);
  }
  check('Next in the guides stays with the chosen part', shown.length > 1 && seen.join('|') === shown.join('|'), `${seen.length} guides`);
  await page.waitForTimeout(400);
  const measure = () => viewer.evaluate((d) => {
    const i = d.querySelector('img').getBoundingClientRect();
    const over = [...d.querySelectorAll('button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width && r.left < i.right - 1 && i.left < r.right - 1 && r.top < i.bottom - 1 && i.top < r.bottom - 1; });
    return { over: over.map((b) => b.getAttribute('aria-label')), width: Math.round(i.width), off: i.left < -1 || i.right > innerWidth + 1 || i.top < -1 || i.bottom > innerHeight + 1 };
  });
  const whole = await measure();
  await viewer.getByRole('button', { name: /^Turn this guide/ }).click();
  // The turn takes a third of a second, longer on a busy computer: judge it once it has stopped moving.
  await page.waitForTimeout(500);
  let turned = await measure();
  for (let i = 0; i < 20; i++) {
    await page.waitForTimeout(150);
    const now = await measure();
    if (now.width === turned.width) break;
    turned = now;
  }
  check('no button lies over a guide, and it fits the screen both ways up', !whole.over.length && !whole.off && !turned.over.length && !turned.off, JSON.stringify([whole, turned]));
  await viewer.getByRole('button', { name: 'Larger' }).click();
  await page.waitForTimeout(300);
  const big = await measure();
  check('Larger makes a guide larger', big.width > whole.width * 1.3, `${whole.width}px to ${big.width}px`);
  await page.keyboard.press('Escape');
}

// 6j. The fly-through on the front page: scrolling moves you along it, every picture can be
// reached and opened, Back returns to the same spot, and there is always a way past it.
{
  const FLY = 'section[aria-label^="Fly through"]';
  await enter('/');
  await page.locator(FLY).waitFor({ timeout: 8000 }).catch(() => {});
  const along = (part) => page.evaluate(([sel, f]) => {
    const e = document.querySelector(sel);
    scrollTo({ top: e.getBoundingClientRect().top + scrollY + (e.offsetHeight - innerHeight) * f, behavior: 'instant' });
  }, [FLY, part]);
  const inView = () => page.evaluate((sel) => [...document.querySelectorAll(`${sel} [data-off="0"] a`)].map((x) => x.getAttribute('href')).join(), FLY);
  await along(0.15);
  await page.waitForTimeout(1200);
  const early = await inView();
  await along(0.55);
  await page.waitForTimeout(1200);
  const later = await inView();
  check('scrolling flies past different pictures', !!early && !!later && early !== later, `${early.split(',').length} then ${later.split(',').length} in view`);

  const cards = page.locator(`${FLY} a[href^="/practitioners/"]`);
  await cards.nth(1).evaluate((x) => x.focus({ focusVisible: true }));
  await page.waitForTimeout(900);
  const spot = await cards.nth(1).evaluate((x) => { const r = x.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; return { cx, cy, wide: r.width, hit: x.contains(document.elementFromPoint(cx, cy)) }; });
  check('tabbing to a picture brings it to you, ready to press', spot.hit && spot.wide > 150, `${Math.round(spot.wide)}px wide`);
  const [stood, href] = await cards.nth(1).evaluate((x) => [scrollY, x.getAttribute('href')]);
  await page.mouse.click(spot.cx, spot.cy);
  await page.waitForURL(`**${href}`, { timeout: 8000 }).catch(() => {});
  const opened = page.url().endsWith(href);
  await page.waitForTimeout(900);
  await page.goBack();
  await page.waitForFunction((y) => Math.abs(scrollY - y) < 4, stood, { timeout: 8000 }).catch(() => {});
  const home = await page.evaluate(() => scrollY);
  check('a picture opens its page, and Back returns to that spot', opened && Math.abs(home - stood) < 4, `opened ${opened}, ${stood} then ${home}`);

  await page.locator(`${FLY} button`, { hasText: 'Skip' }).click();
  await page.waitForTimeout(700);
  const past = await page.evaluate(() => { const r = document.querySelector('#how-treatment-works').getBoundingClientRect(); return r.top > 0 && r.top < innerHeight; });
  check('Skip goes straight past the fly-through', past);
}

// 6k. A double tap on the front door only opens the door, never the booking site beneath it.
{
  const context = await browser.newContext({ viewport: MOBILE ? { width: 375, height: 812 } : { width: 1440, height: 960 }, hasTouch: MOBILE, isMobile: MOBILE, serviceWorkers: 'block' });
  await context.route((u) => u.origin !== new URL(BASE).origin, (r) => r.abort());
  const p = await context.newPage();
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  for (const name of [/^skip intro/i, /^enter/i]) {
    const b = p.locator('button').filter({ hasText: name }).first();
    await b.waitFor({ timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(900);
    const r = await b.boundingBox();
    if (!r) continue;
    for (let tap = 0; tap < 2; tap++) {
      if (MOBILE) await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
      else await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2);
      await p.waitForTimeout(250);
    }
    await p.waitForTimeout(700);
  }
  // The door fades for a second, longer when the drawing is slow. Give it time to go, but it must go.
  const inside = await p.waitForFunction(() => !!document.querySelector('main h1') && !document.querySelector('[role="dialog"]'), null, { timeout: 8000 }).then(() => true, () => false);
  check('a double tap on the front door opens only the door', inside && context.pages().length === 1, `${context.pages().length} tab(s), ${inside ? 'inside' : 'not inside'}`);
  await context.close();
}
check('nothing opened a second tab along the way', page.context().pages().length === 1, page.context().pages().map((x) => x.url().slice(0, 60)).join(' | '));

// 6l. The first visit draws itself as you scroll, and is whole at once for anyone who asked for less movement.
for (const reducedMotion of ['no-preference', 'reduce']) {
  const context = await browser.newContext({ viewport: MOBILE ? { width: 375, height: 812 } : { width: 1440, height: 960 }, isMobile: MOBILE, hasTouch: MOBILE, reducedMotion, serviceWorkers: 'block' });
  await context.addInitScript(() => { sessionStorage.setItem('ct6-intro-film-seen', 'true'); sessionStorage.setItem('ct6-entrance-seen', 'true'); });
  const p = await context.newPage();
  await p.goto(BASE + '/locations', { waitUntil: 'domcontentloaded' });
  const run = p.locator('.visit-run');
  await run.waitFor();
  await p.waitForTimeout(800);
  const lit = [];
  // Its top at the foot of the screen, its middle in the middle, its end at the middle.
  for (const [part, at] of [[0, 0.95], [0.5, 0.5], [1, 0.5]]) {
    await run.evaluate((e, [part, at]) => { const r = e.getBoundingClientRect(); window.scrollTo({ top: scrollY + r.top + r.height * part - innerHeight * at, behavior: 'instant' }); }, [part, at]);
    await p.waitForTimeout(500);
    lit.push(await p.locator('.visit-bone').evaluateAll((b) => b.filter((e) => +getComputedStyle(e).opacity > 0.95).length));
  }
  const all = await p.locator('.visit-bone').count();
  if (reducedMotion === 'reduce') check('less movement gets the first visit already drawn', all > 0 && lit.every((n) => n === all), `${lit.join(', ')} of ${all} bones lit`);
  else check('the first visit draws itself as you scroll', lit[0] === 0 && lit[1] > 0 && lit[1] < all && lit[2] === all, `${lit.join(', ')} of ${all} bones lit`);
  await context.close();
}

// 6m. The way out is always in reach: films, settings and the phone menu.
{
  const reach = (name) => page.evaluate((name) => {
    const b = [...document.querySelectorAll('button')].find((e) => (e.getAttribute('aria-label') || e.innerText).trim() === name);
    if (!b) return false;
    const r = b.getBoundingClientRect();
    return r.width >= 44 && r.height >= 44 && b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
  }, name);
  const away = (selector) => page.locator(selector).waitFor({ state: 'detached', timeout: 5000 }).then(() => true, () => false);

  await page.goto(BASE + '/resources', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  if (MOBILE) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(700);
    await page.locator('#main-sidebar button', { hasText: /^\s*Settings\s*$/ }).click();
  } else await page.getByRole('button', { name: 'Open Settings' }).click();
  const settings = page.locator('[role="dialog"][aria-label="Settings"]');
  await settings.waitFor();
  await page.waitForTimeout(700);
  const top = await reach('Close settings') && await reach('Apply & Close');
  await settings.locator('.custom-scrollbar').evaluate((e) => { e.scrollTop = e.scrollHeight; });
  await page.waitForTimeout(300);
  const end = await reach('Close settings') && await reach('Apply & Close');
  await page.getByRole('button', { name: 'Close settings' }).click();
  check('settings can be closed from wherever you have scrolled to', top && end && await away('[role="dialog"][aria-label="Settings"]'), `at the top ${top}, at the end ${end}`);

  // Upright and sideways: the film as large as fits, and its X in reach. The film itself stays unfetched.
  await page.route(/youtube/, (r) => r.abort());
  const films = [];
  for (const size of MOBILE ? [{ width: 375, height: 812 }, { width: 812, height: 375 }] : [{ width: 1440, height: 960 }]) {
    await page.setViewportSize(size);
    await page.waitForTimeout(500);
    await page.locator('button[aria-label^="Play:"]').first().click();
    await page.waitForTimeout(800);
    const film = await page.locator('[role="dialog"] iframe').evaluate((e) => { const r = e.getBoundingClientRect(); return { w: Math.round(r.width), whole: r.top >= 0 && r.bottom <= innerHeight + 1 }; });
    films.push({ ...film, x: await reach('Close video') });
    await page.getByRole('button', { name: 'Close video' }).click();
    await away('[role="dialog"]');
  }
  await page.unroute(/youtube/);
  if (MOBILE) await page.setViewportSize({ width: 375, height: 812 });
  check('a film is large, whole, and can be closed', films.every((f) => f.w >= 345 && f.whole && f.x), JSON.stringify(films));

  if (MOBILE) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.waitForTimeout(900);
    const there = await reach('Close menu');
    await page.getByRole('button', { name: 'Close menu' }).click();
    await page.waitForTimeout(900);
    const shut = await page.evaluate(() => document.getElementById('main-sidebar').inert && document.activeElement?.getAttribute('aria-label') === 'Open menu');
    check('the phone menu has a close button, and gives you back your place', there && shut, `in reach ${there}, put away ${shut}`);
  }
}

// 6n. From head to foot: the front page leads to it, scrolling moves from place to place, and Skip leaves.
{
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(1500);
  const way = page.getByRole('link', { name: 'Travel down the body' });
  await way.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await way.click();
  const scene = page.locator('#head-to-foot');
  await scene.waitFor({ timeout: 10000 });
  await page.waitForTimeout(2500);
  const landed = await scene.evaluate((e) => { const t = e.getBoundingClientRect().top; return t > -40 && t < innerHeight * 0.3; });
  check('the front page leads straight to the head-to-foot journey', landed);

  const at = (n) => scene.evaluate((e, n) => {
    const r = e.querySelectorAll('[data-stop]')[n].getBoundingClientRect();
    window.scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight * (innerWidth < 1024 ? 0.67 : 0.54), behavior: 'instant' });
  }, n);
  const seen = [];
  for (const n of [1, 4, 11, 12]) {
    await at(n);
    await page.waitForTimeout(700);
    // The first stop is reached while the 3D body is still arriving; a card that never lights still fails.
    const late = Date.now();
    await page.waitForFunction((n) => document.querySelectorAll('#head-to-foot [data-stop]')[n]?.className.includes('ffb59c'), n, { timeout: 4000 }).catch(() => {});
    if (Date.now() - late > 300) console.log(`  note: stop ${n} lit ${Date.now() - late + 700}ms after arriving`);
    seen.push(await scene.evaluate((e, n) => {
      const c = e.querySelectorAll('[data-stop]')[n], r = c.getBoundingClientRect(), a = c.querySelector('a'), b = a.getBoundingClientRect();
      const s = e.querySelector('.body-journey-stage').getBoundingClientRect();
      return { place: c.querySelector('h3').innerText, lit: c.className.includes('ffb59c'), pressable: a.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)), pinned: s.top >= 0 && s.top < 120, fits: r.left >= 0 && r.right <= innerWidth };
    }, n));
  }
  check('scrolling travels down the body, place by place', new Set(seen.map((x) => x.place)).size === 4 && seen.every((x) => x.lit && x.pressable && x.pinned && x.fits), JSON.stringify(seen));

  await at(0);
  await page.waitForTimeout(500);
  await scene.getByRole('button', { name: 'Skip' }).click();
  await page.waitForTimeout(700);
  check('Skip goes straight past the journey', await scene.evaluate((e) => e.getBoundingClientRect().bottom < innerHeight * 0.3));
}

// 6o. A dark look is dark all the way through: no white card, form or footer, and Settings can be read.
{
  const ctx = await browser.newContext({ viewport: MOBILE ? { width: 375, height: 812 } : { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('ct6-intro-film-seen', 'true');
    sessionStorage.setItem('ct6-entrance-seen', 'true');
    localStorage.setItem('ct6-settings', JSON.stringify({ screensaverDelaySeconds: 3600, appTheme: 'midnight' }));
  });
  const p = await ctx.newPage();
  // Big solid pale shapes, leaving out white buttons (they carry the darkest ink on purpose).
  const pale = () => p.evaluate(() => {
    const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const bright = (colour) => {
      cv.clearRect(0, 0, 1, 1); cv.fillStyle = colour; cv.fillRect(0, 0, 1, 1);
      const d = cv.getImageData(0, 0, 1, 1).data;
      return d[3] > 140 && (d[0] + d[1] + d[2]) / 765 > 0.75;
    };
    return [...document.querySelectorAll('body *')].filter((e) => {
      const r = e.getBoundingClientRect();
      return r.width * r.height > 6000 && !e.matches('.text-slate-950, .text-teal-900, [data-bright]') && bright(getComputedStyle(e).backgroundColor);
    }).map((e) => e.tagName.toLowerCase() + '.' + [...e.classList].filter((k) => k.startsWith('bg-')).join('.'));
  });
  // On a slow device too, the first header and footer drawn are already dark.
  await p.addInitScript(() => {
    window.__first = [];
    const t = () => { const f = document.querySelector('footer'); if (f && window.__first.length < 5) window.__first.push(getComputedStyle(f).backgroundColor); if (window.__first.length < 5) requestAnimationFrame(t); };
    requestAnimationFrame(t);
  });
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 5 });
  await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.__first.length >= 5, null, { timeout: 30000 }).catch(() => {});
  const first = await p.evaluate(() => [...new Set(window.__first)]);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  check('a dark look is dark from the first moment on a slow device', first.length === 1 && !/0\.99|255, 255, 255/.test(first[0]), JSON.stringify(first));
  const found = {};
  let looked = 0;
  for (const path of ['/', '/treatments', '/practitioners', '/contact', '/faq', '/dashboard']) {
    await p.goto(BASE + path, { waitUntil: 'domcontentloaded' });
    await p.locator('main h1').first().waitFor({ timeout: 15000 });
    await p.waitForTimeout(500);
    looked += await p.locator('footer, main section, main form').count();
    const bad = await pale();
    if (bad.length) found[path] = bad.slice(0, 3);
  }
  check('Midnight leaves no white card, form or footer', looked > 20 && !Object.keys(found).length, Object.keys(found).length ? JSON.stringify(found) : `${looked} parts of 6 pages looked at`);
  await ctx.close();
}

// 6s. The opening films take turns and always lead to the door; the screensaver rises by itself,
// travels from scene to scene and leaves on Escape; one press changes the background.
{
  const size = page.viewportSize();
  const files = new Set();
  await Promise.all(['0', '1', '2', '3'].map(async (turn) => {
    const ctx = await browser.newContext({ viewport: size, serviceWorkers: 'block' });
    await ctx.addInitScript((t) => { if (!sessionStorage.getItem('turn')) { sessionStorage.setItem('turn', t); localStorage.setItem('ct6-intro-next', t); } }, turn);
    const p = await ctx.newPage();
    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const film = p.locator('video[data-film]');
    await film.waitFor({ timeout: 20000 });
    await p.waitForFunction(() => document.querySelector('video[data-film]')?.currentTime > 0.2, null, { timeout: 15000 }).catch(() => {});
    const seen = await film.evaluate((v) => ({ id: v.dataset.film, tall: v.videoHeight > v.videoWidth, secs: v.duration, next: localStorage.getItem('ct6-intro-next') }));
    files.add(seen.id);
    const door = await p.getByRole('button', { name: 'Enter to begin' }).waitFor({ timeout: 25000 }).then(() => true, () => false);
    check(`the ${seen.id} film plays and gives way to the door by itself`, door && seen.secs > 2.5 && seen.next === String((Number(turn) + 1) % 4), `${seen.secs?.toFixed(1)}s, next ${seen.next}`);
    if (seen.id !== 'ribbon') check(`the ${seen.id} film is framed for this screen`, seen.tall === size.height > size.width);
    await ctx.close();
  }));
  check('four different films take turns', files.size === 4, [...files].join(', '));

  const ctx = await browser.newContext({ viewport: size, serviceWorkers: 'block' });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('ct6-intro-film-seen', 'true'); sessionStorage.setItem('ct6-entrance-seen', 'true');
    if (!localStorage.getItem('ct6-settings')) localStorage.setItem('ct6-settings', JSON.stringify({ screensaverDelaySeconds: 15 }));
  });
  const p = await ctx.newPage();
  await p.goto(BASE + '/contact', { waitUntil: 'domcontentloaded' });
  const saver = p.locator('.screensaver-field');
  check('the screensaver rises by itself', await saver.waitFor({ timeout: 30000 }).then(() => true, () => false));
  const scene = () => saver.locator('[data-scene]').getAttribute('data-scene', { timeout: 3000 }).catch(() => null);
  const first = await scene();
  await p.waitForTimeout(3000);
  check('its scene is really moving', await saver.locator('video').evaluateAll((vs) => vs.some((v) => !v.paused && v.currentTime > 0.5)));
  const way = await saver.getByRole('button', { name: /^Return to/ }).boundingBox();
  const bar = await saver.getByRole('button', { name: 'Guides' }).boundingBox();
  check('the way back is on screen and clear of the buttons', !!way && !!bar && way.y > 0 && way.y + way.height <= bar.y + 1, `${Math.round(way?.y + way?.height)} / ${Math.round(bar?.y)}`);
  const moved = await p.waitForFunction((f) => { const s = document.querySelector('[data-scene]')?.dataset.scene; return s && s !== f; }, first, { timeout: 25000 }).then(() => true, () => false);
  check('one scene melts into the next', moved, `${first} to ${await scene()}`);
  await p.keyboard.press('Escape');
  check('Escape puts the screensaver away', await saver.waitFor({ state: 'detached', timeout: 5000 }).then(() => true, () => false));
  await ctx.close();
}

// 7. A wrong address must not strand anyone.
{
  await page.goto(BASE + '/this-page-does-not-exist', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2500);
  const text = (await page.locator('body').innerText().catch(() => '')).toLowerCase();
  const stranded = text.includes('cannot get') || text.trim().length < 40;
  check('unknown URL still shows the site', !stranded, stranded ? 'blank or server error' : 'renders');
  check('unknown URL offers a way onward',
    (await page.locator('a[href="/"], a[href^="/treatments"], button, a').count()) > 2);
}

// 8. Nothing threw along the way.
check('no page errors during the journey', pageErrors.length === 0,
  pageErrors.slice(0, 2).join(' | '));

await browser.close();

const failed = results.filter((r) => !r.ok);
console.log(`\n${'='.repeat(64)}`);
console.log(`JOURNEY: ${results.length - failed.length}/${results.length} passed`);
if (failed.length) for (const f of failed) console.log(`   ✗ ${f.name}  ${f.detail}`);
process.exit(failed.length ? 1 : 0);
