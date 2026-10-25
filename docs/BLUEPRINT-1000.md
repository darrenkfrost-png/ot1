# The CT6 Website Blueprint: 1,000 Upgrades

*Front matter for the founder. Plain English. The full catalogue follows this page.*

**At a glance.** There are 1,000 items. 816 of them the website team can do without waiting for anyone. 184 need something from the clinic or from you. By size: 642 are small, 305 are medium and 53 are large. Nothing in this plan takes a feature away.

---

## 1. The vision in five sentences

1. The site should feel like walking into a calm, clean, well-run clinic on Herne Bay High Street.
2. Every word should be easy to read, on a phone as much as on a big screen, whatever your age.
3. Every face, photo and fact should be the clinic's own and true, with nothing invented to fill a gap.
4. A visitor should find how to book, how to ring, and what to do in an emergency within seconds.
5. Everything the site does today stays, and each part becomes clearer, sturdier and better looking.

---

## 2. Design principles for this clinic

These come straight from your own rules. Every item in the catalogue was judged against them.

- **Add, never take away.** An item may add, improve, repair, relabel or reorganise. If something is fake or unsafe, we make it real or honest. We do not quietly delete it. Hiding something behind a toggle by default counts as taking it away.
- **Tell the truth.** Every claim must trace to osteopathyandwellbeing.co.uk or to the site's own data files. No made-up reviews, counts, years, awards, prices or availability. Stock photos are never passed off as the clinic. When we cannot prove a fact, the item becomes a question for the clinic, not a guess.
- **Plain English, easy to read.** British spelling. Short sentences. Text big enough and dark enough for older eyes (at least 4.5 to 1 contrast). Big buttons for thumbs. Nobody has to learn how the site works.
- **Calm and professional, not flashy.** Movement is gentle and honours the "reduce motion" setting. Nothing blocks a patient from what they came to do. Polish serves trust, not show.
- **Help comes first.** Booking, the phone number and urgent-help advice (999 and NHS 111) are always easy to reach. The site never diagnoses, prescribes or advises treatment from anything a visitor types in.
- **One fix, one place.** Where the same thing appears on several pages (like the urgent-symptoms list), it gets one shared source. Fix it once and it is right everywhere.
- **Nothing is done until it is proved.** A change counts as finished only when the automatic checks pass and it has been looked at on a phone and a desktop.
- **No extras without a yes.** Maps from other companies, tracking, cookies and sign-ins appear only if the clinic agrees. They are marked "needs the clinic".

---

## 3. The five waves

The ids run in wave order, so the number tells you the wave. The catalogue's wave column is the final word.

### Wave 1: Foundations (164 items, about CT6-0001 to CT6-0164)
- **What it is.** Things that are broken, hidden, covered, cut off or too small to read. Examples: treatment cards that vanish after you switch tabs (CT6-0001), headings that disappear on a pale band (CT6-0188, CT6-0189), and pop-ups that open behind the header (CT6-0088).
- **Why first.** Everything else sits on top of it. A beautiful new card is wasted if its words cannot be read. Many of these faults share one cause (colour or layering), so fixing them first stops later work being redone.
- **Done looks like.** Nothing a visitor needs is invisible, clipped or covered. That holds on a phone, a laptop and a large screen, in the normal theme and in Midnight.
- **How it is checked.** `npm run gates` (see below) passes. `npm run focus` passes. Someone looks at before and after screenshots of each fixed page on phone and desktop.

### Wave 2: Quick wins (455 items, about CT6-0165 to CT6-0619)
- **What it is.** Small, safe fixes and improvements, mostly one or two files each. Examples: pull the Book button above the fold (CT6-0165), add text-size buttons (CT6-0527), merge twelve duplicate font files into three (CT6-0544).
- **Why second.** They are cheap and visible, and they build momentum. They also rest on the colours and layers fixed in Wave 1.
- **Done looks like.** A visitor walking any page on a phone notices fewer rough edges, and none of the small items has caused a new problem elsewhere.
- **How it is checked.** `npm run gates` after every batch. Work one page at a time so a mistake is easy to find.

### Wave 3: Core experience (104 items, about CT6-0620 to CT6-0723)
- **What it is.** The bigger, medium and large changes to how pages are laid out and how the main journeys feel: find a treatment, meet a practitioner, find us, book, ask a question.
- **Why third.** They change more of the site at once, so they should land on a steady floor. Each one needs a design look, not just a fix.
- **Done looks like.** Each main journey feels finished on phone and desktop. The journey tests are extended to cover the new steps.
- **How it is checked.** `npm run gates`, `npm run focus`, and a hands-on walk-through of each journey on a real phone.

### Wave 4: Delight and depth (93 items, about CT6-0724 to CT6-0816)
- **What it is.** The finishing touches: gentle motion, graphics and extra features that make the site feel crafted.
- **Why fourth.** Polish on a shaky base is wasted, and extras are where bugs and extra weight creep in.
- **Done looks like.** Every flourish can be switched off by "reduce motion", keeps the contrast and focus rules, and adds no noticeable weight on a phone.
- **How it is checked.** All of the above, plus a page-weight comparison before and after.

### Wave 5: Needs the clinic or founder (184 items, CT6-0817 to CT6-1000)
- **What it is.** Items that cannot be done honestly without real photographs, real facts, policy text, accounts, or a decision from you.
- **Why it is last on the list but starts first.** The building waits for the material, but the asking should start on day one, because photographs and policy pages take weeks. Waves 1 to 4 do not wait for it.
- **Done looks like.** Each item is either finished with real material, or the site carries on exactly as it does today. Nothing fake ever fills the gap.
- **How it is checked.** The clinic confirms every fact, name and photo before it goes live. The honesty check then stops anything invented from slipping in.

### What "the checks" are
- **`npm run gates`** is one command. It checks the code for errors, builds the site, runs the honesty audit, tests the contact form, runs the contrast audit in the normal and Midnight themes, then runs the patient-journey test ("can someone actually book?") at desktop size and at phone width. If it fails, the work is not handed over.
- **`npm run focus`** is the keyboard focus audit. It takes about four minutes, so it is not inside the gates. It checks, from real screen pixels, that a keyboard user can always see where they are.
- **The contrast audit** checks 4.5 to 1 for text, measured over the real wallpaper, not guessed from colour codes.
- **The honesty audit** looks for invented names, claims, fake infrastructure and mismatched contact details.

---

## 4. The first ten moves

None of these needs the clinic. Each bundles items that share a cause, so fix them together. Where two ids describe the same problem found from two angles, fix once and tick both.

1. **Make the unreadable readable.** Pale bands that swallow headings and intro text (CT6-0011, CT6-0188, CT6-0189), invisible FAQ labels (CT6-0012), and tiny menu words (CT6-0013, CT6-0359). This is the most visible fault on the site.
2. **Lift every pop-up above the header and sidebar.** The guide viewer, film dialogs and picture viewer (CT6-0088, CT6-0272, CT6-0446). Then the toast messages that cover Book Online (CT6-0332) and the chart pop-up (CT6-0313). Use one layering plan for all of them.
3. **Stop content vanishing or being clipped.** Cards that disappear (CT6-0001), cards that clip their own text (CT6-0047), and headings that go white on white when Background is set to None (CT6-0410, CT6-0508).
4. **Clear the phone dock and header.** The dock covering the hero Book button (CT6-0166), the footer hiding behind the dock (CT6-0358), and treatment names cut off in the header and banner (CT6-0228, CT6-0472).
5. **Put urgent help where people look.** 999 and NHS 111 at the top of Resources on phones (CT6-0273), the urgent-help answer inside the Emergency box (CT6-0274), an urgent strip on the FAQ from one shared list (CT6-0291), and Call buttons beside the high-discomfort warning in Recovery Tools (CT6-0314).
6. **Make Contact on a phone impossible to get stuck on.** Form straight after a call and email strip (CT6-0289), and a failed send that offers the phone as a button and "Copy my message" (CT6-0290).
7. **Keep Book within reach.** Book above the fold on laptops (CT6-0165), the booking panel that is meant to stay on screen but does not (CT6-0227), and all six practitioners shown on Home (CT6-0190).
8. **Stop the header failing at in-between sizes.** Book Online and Full screen lost at 1024 to 1180 wide (CT6-0485), Questions and Contact pushed out of the menu on short windows (CT6-0486, CT6-0360).
9. **Help older readers directly.** A, A+ and A++ text-size buttons in the header (CT6-0527), and every FAQ answer printed, not just the questions (CT6-0487).
10. **Send the clinic its list, today.** Give them the groups in section 5, starting with the long-lead items: a real hero photograph (CT6-0818), the policy pages that will 404 at launch (CT6-0869), the 2012 versus 2008 question (CT6-0819), and the watermarked Sports Massage photo (CT6-0827). Waves 1 to 4 carry on while they answer.

---

## 5. What the clinic and founder must supply

The ids below are examples, not the whole list. Each of the 184 rows says exactly what is needed. Several rows describe the same job from different angles (for example CT6-0818 and CT6-0880 are both the hero photo), so one supply often closes several rows.

### Photographs, logo and film
*From the clinic, with a photographer you arrange. Each practitioner is needed for their own portrait.*
- **Premises:** front door, reception, a treatment room (CT6-0881, CT6-0824, CT6-0853, CT6-0873, CT6-0892).
- **People:** one matching portrait set for all six (CT6-0825, CT6-0883), a better portrait of Adrian (CT6-0820, CT6-0878), a team photograph (CT6-0845, CT6-0889).
- **Treatments:** one real header photo per treatment from a shot list (CT6-0832, CT6-0884), replacing the watermarked Sports Massage photo (CT6-0827, CT6-0831, CT6-0877), and fixing duplicated or cluttered card photos (CT6-0828, CT6-0830, CT6-0836).
- **Originals and permission** to copy the clinic's existing photos onto our own site before the domain switch (CT6-0826, CT6-0879).
- **Logo and film:** the master logo as a vector file (CT6-0874, CT6-0891), the opening film source so the spelling slip at its end can be fixed (CT6-0871), and the clinic's own film on Home (CT6-0822).

### Words and facts
*From the clinic owner or manager, and each practitioner for their own details. A practitioner should sign off anything clinical.*
- **The year.** One answer to "since 2012" versus Adrian's 2008 (CT6-0819, CT6-0821, CT6-0829). Only the clinic can say what each year counts.
- **First visit and fees:** what it costs and how long it takes, or a plain statement that fees vary (CT6-0823, CT6-0837).
- **Practitioner facts:** Clare's days (CT6-0839), checks of every specialism chip (CT6-0843), Alexandra's "what to expect" (CT6-0844).
- **Questions patients really ask** for each treatment (CT6-0838, CT6-0857, CT6-0859), and the practical "getting here" details (CT6-0858) plus opening hours for an honest "open now" (CT6-0855).
- **Recovery Tools wording** reviewed by a practitioner (CT6-0861, CT6-0862, CT6-0865).
- **Patient guides:** a clinical review of the health claims printed in them (CT6-0850), true details for the 20 held-back guides (CT6-0852), and a plain statement that the pictures are illustrations (CT6-0848, CT6-0886).

### Legal and policy pages
*From the clinic, ideally with whoever looks after its accounts and data protection. We draft nothing legal ourselves.*
- The Privacy, Cookie and Disclaimer pages, which are empty today (CT6-0849, CT6-0869), and a privacy answer in the FAQ that matches them (CT6-0856).
- The company's registered details, shown as UK law expects (CT6-0870).
- Real registration marks for the "Professional Standards" area (CT6-0890). The clinic must say which, and supply them.
- Image credits for any stock photo that stays (CT6-0885).

### Accounts and services
*From you and whoever manages the clinic's hosting, domain and booking system.*
- The name of the booking provider, shown on Book Online (CT6-0868), and the booking links for each treatment and practitioner (CT6-0835, CT6-0840).
- A map. A click-to-load OpenStreetMap loads nothing from a third party until a visitor asks (CT6-0854, CT6-0882).
- Hosting for the photos we copy across (CT6-0841, CT6-0879).
- The contact form's delivery route. The site cannot send email by itself on cheap static hosting, so a form service or mail route is needed. Until then it offers "email this instead", and nothing is lost. Confirm the current state before launch.
- Nothing in this plan needs analytics, sign-ins or accounts for visitors.

### Decisions
*From you.*
- Whether to keep the film plus the door on every first visit, or offer a slimmer welcome on inner pages (CT6-0872).
- How the idle screen behaves by default, and whether to add a "Never" setting (CT6-0875).
- Whether Sand, Blush and Ice get a genuinely light page (CT6-0896).
- Whether the clinic name and emblem show in the phone top bar (CT6-0867).
- Whether Recovery Tools keeps an optional on-device log (CT6-0860), and the final scoring rules (CT6-0861).
- If real photos are late, whether to use a calm branded header instead of mismatched stock (CT6-0836).

---

## 6. Risks, and how the plan guards against them

- **Breaking the audits.** The contrast gate (4.5 to 1 over the real wallpaper, in the normal and Midnight themes), the pixel-based focus ring audit, the honesty audit and the journey tests all guard this site. *Guard:* run `npm run gates` before every handover and `npm run focus` after any change to buttons, spacing, clipping or layering. Read the result page by page, never just the total, because a fix and a break can cancel out. Add every new page template to the audit lists. Prove each new audit rule by planting a fault and watching it fail.
- **Inventing content.** The risk is real: earlier versions of this site carried made-up claims and a made-up patient. *Guard:* every item traces to the clinic's pages or data files. Anything needing real material is marked "needs the clinic" and waits. New wording on health must stay within what the clinic's own pages say, because UK advertising rules apply to osteopaths. Recovery Tools never diagnoses or advises from a slider.
- **Taking something away by accident.** *Guard:* each change is reviewed as a diff for removed features. Nothing is hidden by default.
- **Performance.** New photos, fonts and effects can slow a phone on mobile data. The opening film is already large. *Guard:* photos are sized and compressed, and load only when needed. Fonts are merged first (CT6-0544). Page weight is compared before and after each wave. The film stays, and stays skippable.
- **Layering bugs.** The site's styling has a strict order: a rule outside the layers beats every layer, and a later rule in the same layer beats the standard utilities. One such rule once overrode every card background and caused a whole family of contrast failures. *Guard:* fix the cause, not the symptom. Use one layer order for header, sidebar, dock, toasts and pop-ups (move 2). Check with real screen pixels, not code.
- **Doing too much at once.** *Guard:* waves, small batches, one page at a time. The 53 large items each get their own review.
- **Launch-day mistakes.** *Guard:* a normal build keeps the "do not index" guard, and only `npm run build:live` removes it. Do that last, after the policy pages (CT6-0869) and real hero photos exist. Copy the clinic's hot-linked photos across before the domain switch (CT6-0826, CT6-0879). Check old web addresses still forward to the right pages. After a launch, do not trust a "200 OK" as proof. Confirm the build stamp in Settings, then run the booking journey on the live address.

---

## 7. How to read the catalogue

Each row is one upgrade. The columns are:

- **ID.** Looks like CT6-0001. It never changes. The number follows the wave order (section 3). CT6-0817 onwards all need the clinic.
- **Title.** One line saying what the visitor gains.
- **Wave.** One of the five waves above.
- **Lens.** The angle the reviewer looked from, such as "phone", "type-colour" or "gallery-resources". 28 lenses were used, which is why the same problem sometimes appears twice.
- **Type.** What kind of change: layout, accessibility, feature, content, trust, visual, performance, motion, graphics, brand, SEO or engineering.
- **Effort.** A rough size:
  - **S (small).** One or two files, a morning or less for a developer. 642 items.
  - **M (medium).** Several files or pages, one to two days, testing on phone and desktop. 305 items.
  - **L (large).** A new section or a change across many pages, several days, a design look and its own review. 53 items.
- **Impact, 1 to 5.**
  - **5.** A patient cannot read, find help, or book without it.
  - **4.** A visitor clearly struggles, or the site looks unprofessional.
  - **3.** A noticeable improvement.
  - **2.** Polish that most visitors feel but could not name.
  - **1.** Fine detail.
- **Needs the clinic.** Yes or no. If yes, the row says exactly what is needed and from whom.
- **Detail.** Names the page, the section, the element and the file, so a developer can start from the text alone.

**Order.** Within each wave, the most valuable come first: high impact for low effort. The "highest-scoring" items near the top of the list are the best place to begin.

---

## Contents

| Wave | Items | Ids |
|---|---:|---|
| [1. Foundations](#wave-1-foundations) | 164 | CT6-0001 to CT6-0164 |
| [2. Quick wins](#wave-2-quick-wins) | 455 | CT6-0165 to CT6-0619 |
| [3. Core experience](#wave-3-core-experience) | 104 | CT6-0620 to CT6-0723 |
| [4. Delight and depth](#wave-4-delight-and-depth) | 93 | CT6-0724 to CT6-0816 |
| [5. Needs the clinic or founder](#wave-5-needs-the-clinic-or-founder) | 184 | CT6-0817 to CT6-1000 |

Totals: 1000 items; 184 need the clinic or founder; effort S/M/L = 642/305/53.

The same list as a spreadsheet: `blueprint-1000.csv` (opens in Excel; has empty `status` and `done_in` columns to track progress). Machine-readable: `blueprint-1000.json`.

---

## Wave 1: Foundations

### Treatments overview page

#### CT6-0001 · Fix cards that vanish after switching tabs or clearing the search

`engineering` · impact 5/5 · effort S

- **Where:** /treatments filter grid: src/pages/TreatmentsPage.tsx, the motion.div grid (initial="hidden" whileInView="show" variants) and each card motion.div; add a case to scripts/audit-journey.mjs
- **What:** Measured in the built site: click Footcare, then Acupuncture, and the Acupuncture card sits at opacity 0, leaving a blank page with no message. The same happens after typing a search and clearing it (all 14 wrappers read opacity 0), and for Hypnotherapy then Footcare then Osteopathy. Any card that remounts after the first filter change never fades in.
- **How:** Give each card its own initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} and drop the parent variants and staggerChildren, which only reach children that mount with the parent. Remove layout from the grid container. Then add a journey step that clicks Footcare, then Acupuncture, then All, and asserts every card wrapper has opacity 1.
- **Why:** A patient who taps a tab and sees an empty page will assume the clinic does not offer that treatment.

### Treatment detail pages

#### CT6-0002 · Extend the contrast, focus and honesty audits to every treatment layout

`engineering` · impact 3/5 · effort S

- **Where:** scripts/audit-contrast.mjs PAGES (~line 50), scripts/audit-focus.mjs GROUPS (~line 53), scripts/audit-honesty.mjs
- **What:** Both audits visit only /treatments/osteopathy (audit-contrast PAGES, audit-focus GROUPS), which has none of the Key Techniques, Session Focus or Aftercare blocks that appear on the massage pages, and nothing checks that the hero title fits its box at phone widths.
- **How:** Add sports-massage, pregnancy-massage, hypnotherapy and footcare to audit-contrast PAGES and audit-focus GROUPS. Add a check that the h1 box sits inside the hero box at 320/375/768/1440 for all 14 ids, landing in the same commit as the #1 fix so it passes. Add the 'no shared hero src' and 'hero at least as wide as shown' checks as warnings (non-failing) until #3/#11/#12 are done, then promote them to failures. Plant each defect first so every rule is proved to fail.
- **Why:** The defects found in this review cannot silently return.

### Guides, films and resources

#### CT6-0003 · Make the Back button close a pop-up instead of leaving the site

`engineering` · impact 4/5 · effort S

- **Where:** Gallery guide viewer, film dialog and Resources video dialog: src/pages/GalleryPage.tsx, src/pages/ResourcesPage.tsx
- **What:** With a guide open, I pressed browser Back and the whole page was left (history went to the previous site), which is the natural reflex on a phone. Open state lives only in useState. Record each open pop-up as a history entry, so Back closes it.
- **How:** Use react-router useSearchParams (e.g. ?guide=07, ?film=1) pushed on open and removed on close; derive selectedIndex/isFilmOpen from the params. Pair with the deep-link item.
- **Why:** The phone Back gesture does what everyone expects.

#### CT6-0004 · Stop the page scrolling behind an open pop-up

`engineering` · impact 3/5 · effort S

- **Where:** All three dialogs: src/pages/GalleryPage.tsx, src/pages/ResourcesPage.tsx
- **What:** Measured: with a guide open, a mouse wheel moved the page behind it from scrollY 19 to 619. Lock the document scroll while any dialog is open (ref-counted, with scrollbar-width compensation) and add overscroll-behavior: contain to the dialog.
- **How:** In the shared dialog effect set document.documentElement.style.overflow='hidden' and restore on cleanup; counter so two dialogs never unlock each other.
- **Why:** The patient does not lose their place on the page after closing a guide.

### Recovery Tools page

#### CT6-0005 · 'Where to go next' links reload the whole site instead of navigating

`engineering` · impact 3/5 · effort S

- **Where:** Where to go next rows; src/pages/DashboardPage.tsx lines 1179-1192
- **What:** Use React Router's <Link to> for these three internal destinations.
- **How:** Import Link (already imported) and replace <a href={act.href}> with <Link to={act.href}>, keeping the classes and onClick trackClick.
- **Why:** Verified in the built site: clicking 'Read the patient guides' wiped window state (full page reload) while the 'Ask the clinic for your exercises' Link on the same page did not, so these rows re-download the app and flash.

### Side menu, mobile dock, footer

#### CT6-0006 · One navigation list for sidebar, footer, dock and breadcrumbs, with one name per page

`engineering` · impact 4/5 · effort M

- **Where:** src/App.tsx NAV_ITEMS and footer array, src/components/MobileNavDock.tsx navItems, src/components/Breadcrumbs.tsx; new src/data/navigation.ts
- **What:** Define each page once (path, label, icon, group) and have all four places read it, so a page has the same name everywhere.
- **How:** Today the team page is 'Practitioners' (sidebar), 'Our Team' (footer, breadcrumb), 'Team' (dock) and 'Meet the Team' (h1); Resources is 'Resources' / 'Patient Resources'; Contact is 'Contact' / 'Contact Us'; Locations has the h1 'Find the Clinic'. Create the shared array, pick one label per page (founder to approve), and add it to audit-honesty as a rule so the lists cannot drift.
- **Why:** Patients who see three names for one page lose confidence that they are in the right place.

### Entrance, opening film, screensaver

#### CT6-0007 · Show a loading state, and give up on a stalled film in 4 seconds

`engineering` · impact 4/5 · effort S

- **Where:** src/components/IntroVideo.tsx lines 97-108 (20s allowance) and 140-155
- **What:** On a slow phone the film layer is a flat dark screen with two buttons for several seconds, because the 21KB poster queues behind the 3.4MB video. Make the picture and a short status line appear at once, and stop waiting on a film that is not starting.
- **How:** Add a <link rel='preload' as='image' href='/video/intro.jpg' fetchpriority='high'> or an <img fetchPriority='high' src='/video/intro.jpg'> under the video, plus a visible 'Starting the film' line (role='status'). Track onPlaying; in the existing 500ms interval, finish() when visibleMs >= 6000 and no frame has played (instead of waiting the full 20s), and keep 20s only for stalls after playback has started. Re-test on the throttled profile used in cap-boot.mjs (1.6Mbps, CPU 4x).
- **Why:** A slow connection must never cost a patient 20 seconds of nothing before the way in.

#### CT6-0008 · Add an entrance audit to the gates

`engineering` · impact 4/5 · effort M

- **Where:** New scripts/audit-entrance.mjs; scripts/gates.mjs; package.json
- **What:** Every audit pre-seeds the entrance flags, so the film, door and idle screen are never measured for contrast or focus, and only the journey audit clicks through them. Add 'npm run entrance': door text contrast over the cascade in all three modes, Enter on screen at 375x812, 1366x768 and 812x375, Escape skipping with a button focused, Tab containment in the idle screen, and the idle label's contrast.
- **How:** Copy audit-contrast's canvas-pixel method; run it in gates after the journey phone pass; plant a defect for each new rule to prove it can fail.
- **Why:** The first three screens every visitor meets would finally be covered by the same standards as the rest of the site.

### Settings panel and personalisation

#### CT6-0009 · Extend the audits to every wallpaper, brightness extreme, 150% text and the Settings dialog

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs, scripts/audit-journey.mjs, scripts/gates.mjs
- **What:** None of the gates ever opens Settings or leaves the default film, so the None-background failure, the brightness-200% dip and the 150% layout breaks all passed 0 of 958. Add passes seeding each of the 19 wallpapers, the 4 films, brightness 0.1 and 2.0, text 125% and 150%, and the dialog open on each tab in default and Midnight.
- **How:** Reuse the existing ct6-settings seeding and rendered-pixel method (page.addInitScript with screensaverDelaySeconds high); open the dialog via window.dispatchEvent(new Event('open-settings')); plant a defect first to prove each new pass can fail.
- **Why:** A clean number only covers what was measured, and these choices are one tap away for any visitor.

#### CT6-0010 · Validate saved settings on load and clear out dead settings code

`engineering` · impact 3/5 · effort S

- **Where:** src/context/SettingsContext.tsx:133-143 and the unused keys in the Settings type (aiAssistantPersona, aiVoiceSpeed, hapticFeedback and about 20 more), src/components/SettingsPanel.tsx:345 (console.log), :168 (handleUpdate), :159 ('Open Supreme Settings')
- **What:** Stored JSON is merged unchecked: a vanished staticWallpaper path, an unknown activeWallpaper or a non-number fontSizeMultiplier reaches CSS ('NaN%') or draws nothing. Add sanitise() (clamp numbers, whitelist enums, check the picture still exists in GALLERY_IMAGES, add a version field) and remove the leftovers.
- **How:** Run sanitise() on the parsed object before merging with defaults; delete the inert keys from the type and defaults; drop the console.log and unused handler; rename the event label to 'Open settings'.
- **Why:** One stale or hand-edited value can no longer break a visitor's page.

### Typography and colour system

#### CT6-0011 · Make Home's 'How treatment works' paragraph readable on its pale band

`a11y` · impact 5/5 · effort S

- **Where:** Home (/), 'The CT6 Standard' section, src/pages/HomePage.tsx:253-273 (also phone shot home-p-4)
- **What:** The heading (text-slate-50) and paragraph (text-slate-400 font-light) sit over the skewed bg-slate-50/50 band, which lightens the wallpaper to about rgb(147,154,162). Sampled from home-d-3.jpg the paragraph is about 1.1:1 and the heading about 2.7:1, so the one paragraph explaining how treatment works is effectively invisible. Put the left column on its own dark panel with slate-100 heading and slate-200 weight-400 paragraph.
- **How:** Wrap the lg:border-r column in an ink surface (bg-slate-950/70 backdrop-blur rounded-[2.5rem] p-8, or the new .surface-ink class), or change the band at line 255 to bg-slate-950/40. Re-sample the pixels behind the text afterwards.
- **Why:** A first-time visitor currently cannot read the only paragraph on Home that says what the clinic actually does differently.

#### CT6-0012 · Fix the FAQ's invisible category labels and teal headline accent

`a11y` · impact 5/5 · effort S

- **Where:** /faq header and group headings, src/pages/FaqPage.tsx:55, :71, :119
- **What:** GETTING STARTED / YOUR APPOINTMENT / SAFETY & REGULATION and the words 'before their first visit.' are text-teal-600 straight on the wallpaper film: about 1.8:1 sampled from faq-d-1.jpg (rgb 87,90,98 behind). Use teal-300 (#5eead4, about 4.7:1 on that ground) for the labels and the h1 accent.
- **How:** Change text-teal-600 to text-teal-300 on the h2 category labels and the h1 span; raise the labels from 11px to 12px/600. Phone shot faq-p-1 shows the same dim headline.
- **Why:** Anxious patients scan the FAQ by these headings (including 'urgent medical help'); today the headings are the hardest thing on the page to see.

#### CT6-0013 · Turn sidebar menu words from 9.5px black caps into readable labels

`a11y` · impact 5/5 · effort S

- **Where:** Sidebar navigation on every page, src/App.tsx (nav label span, font-black uppercase tracking-[0.3em] text-[9.5px]); src/index.css:556-558; wordmark App.tsx:216-221
- **What:** The nine primary menu words are 9.5px, weight 900, 0.3em tracking, forced uppercase, and index.css pins .text-[9.5px] to exactly 9.5px (rule at lines 556-558 and again inside the 640px media query at 574). Show them as written in NAV_ITEMS ('Recovery Tools', 'Patient Guides'), 15px set in rem (0.9375rem) so the text-size slider still scales them, weight 600, tracking 0.01em. Leave 'Osteopathy & Wellbeing' at its current 15px Outfit bold and only calm the line under it ('@CT6 · Herne Bay', App.tsx:221) from 10px/900/0.35em caps to 12px/600/0.12em, still allowed to wrap.
- **How:** Edit the label span class at App.tsx:274 (drop uppercase, font-black, tracking-[0.3em], text-[9.5px]; add text-[0.9375rem] font-semibold tracking-[0.01em]); edit App.tsx:221; grep confirms App.tsx:274 is the only user of text-[9.5px], then delete both .text-[9.5px] rules in index.css. Check the 280px sidebar at 150% text size, collapsed mode and Midnight (contrast audit already covers Midnight). 'Recovery Tools' at 15px is about 110px wide against roughly 156px free.
- **Why:** The menu is the first thing older patients use and its labels are currently the smallest text on the whole site.

#### CT6-0014 · Set body copy at weight 400 and darker grey instead of Inter 300

`a11y` · impact 5/5 · effort M

- **Where:** About 90 uses of font-light site-wide: HomePage.tsx:134,271,352,448; PractitionerDetailPage.tsx:193 (About, text-xl font-light slate-600); TreatmentsPage.tsx:203 (card text slate-500 font-light); footer App.tsx:870-985
- **What:** Paragraphs and list items on white or pale cards are Inter Light (font-light, 95 uses) in slate-500/600: PractitionerDetailPage.tsx:176 (About, text-xl), :193 and :207, TreatmentsPage.tsx:203 (card text slate-500), HomePage.tsx:325 and :352, FaqPage.tsx:101, the footer App.tsx:~880-985. Move those to weight 400 and slate-700. Keep font-light only for 24px+ lead lines on dark photographs or ink panels (Home hero :134, :527, :895).
- **How:** Edit per element, not a global codemod: change font-light to font-normal and slate-500/600 to slate-700 only where the element sits on a white or pale card. Text on dark ink panels (slate-400 font-light) is handled by the surface classes in #4, not by this step. Inter 300 stays in use (leads and the italic quotes), so leave the font files alone. Re-run audit-contrast afterwards.
- **Why:** The clinic's patients are often older; thin light-grey type is the single biggest drag on how readable the content feels.

#### CT6-0015 · Add paper / ink / accent surface classes that carry their own text colours

`engineering` · impact 5/5 · effort L

- **Where:** src/index.css @layer components; consumed by every page's cards and sections
- **What:** Define .surface-paper (white/95, slate-800 text, slate-600 muted, teal-800 links), .surface-ink (slate-950/85, slate-50 text, slate-300 muted, teal-300 links) and .surface-accent (teal-800, white text, teal-50 muted), each setting a --text-muted variable. Most contrast faults found on this site come from picking the text colour separately from the ground (slate-400 on a pale band, teal-600 on wallpaper, teal-950 on teal).
- **How:** Put them in @layer components, never @layer utilities (the crystal-glass law: a later utility-layer rule beats every bg-*). Migrate Home, Treatments and FAQ first; add one instance of each to PAGES in scripts/audit-contrast.mjs.
- **Why:** Makes the next invisible-text bug structurally hard to write, and lets one edit retune every card.

#### CT6-0016 · Lift Gallery and Contact headline accents off the wallpaper

`a11y` · impact 4/5 · effort S

- **Where:** /gallery h1 and eyebrow (src/pages/GalleryPage.tsx:232,235); /contact h1 'recovery.' (src/pages/ContactPage.tsx:151); phone gallery-p-1
- **What:** 'guides' and 'GUIDES & FILM' are text-teal-600 on the wallpaper, about 2.7:1 sampled from gallery-d-1.jpg (rgb 61,65,75 behind); 'recovery.' is a from-teal-600 to-emerald-500 gradient over a green glow, about 1.7:1 (contact-d-1). Use teal-300 and a teal-300 to emerald-200 gradient so large text clears 4.5:1.
- **How:** Swap the two text-teal-600 spans for text-teal-300 and the gradient stops for from-teal-300 to-emerald-200.
- **Why:** Both are page titles on entry points (guides, booking); a half-invisible second word makes them look broken.

#### CT6-0017 · Stop Home treatment-card facts being clipped: sentence case, one column

`visual` · impact 4/5 · effort S

- **Where:** Home 'What we treat' cards, src/pages/HomePage.tsx:556-575 (TREATMENT_FACTS, line 26); screenshots home-d-7, home-d-8, home-p-14
- **What:** Home 'What we treat' cards (HomePage.tsx:541-579) are clipped on the right at desktop widths: 'Osteopathy' overruns its '1 OF 14' badge, the description loses words ('nat…', 'Comm…'), 'OR CALL 01227 366473' and 'OPEN MONDAY TO SATURDAY' are cut ('OR CAI', 'MONDA') and the button arrow is cut off. On a 375px phone the same 10px black caps wrap to four lines and the title collides with the badge.
- **How:** Fix the width first: change the grid from md:grid-cols-2 to 2xl:grid-cols-2 (one wide card per row until then), or stack the image above the text (flex-col) below 2xl; use p-6 sm:p-8 instead of p-10; let the title row wrap so the badge drops beneath it. Then restyle the TREATMENT_FACTS items (line 26/566) to text-sm font-medium normal-case tracking-normal slate-200, one per row below sm, and the 'Read about this treatment' link to sentence case 16px/600. Keep every fact and word.
- **Why:** The phone number and opening days are the facts a patient scrolls to this section for, and they are the parts being cut off.

#### CT6-0018 · Give Home's 'Where to find us' and section intros a proper ground

`a11y` · impact 4/5 · effort S

- **Where:** Home (/), HomePage.tsx:740-751 (find us), :448 (Meet the team intro), :626-628 (Understand what's going on); shots home-d-5, home-d-10, home-d-11, home-p-9
- **What:** 'Where to find us' is text-slate-50 on a section whose backdrop gradient (line 740) fades through to near-white, so the heading is white on pale grey mid-fade and the line under it is slate-400 on light grey (about 2.3:1). The two intros are slate-400 weight 300 straight on the wallpaper, about 3:1.
- **How:** Drop the vertical white gradient at :740 or place the heading block on an ink surface; raise the intros to slate-200 weight 400 on a bg-slate-950/55 backdrop-blur panel.
- **Why:** Three consecutive Home sections open with a heading or lead that fades into its background.

#### CT6-0019 · Repair the Treatments 'Just ask' band: one colour pair that clears contrast

`visual` · impact 4/5 · effort S

- **Where:** /treatments bottom CTA, src/pages/TreatmentsPage.tsx:377-395; shots treatments-d-8, treatments-d-9
- **What:** bg-teal-600 carries a slate-950 first heading line, a white second line (about 3.7:1), a text-teal-950 font-light paragraph (about 4:1, lower under the teal-400 blur in the corner) and a caps button. Change to bg-teal-800 with white text throughout, one heading colour, paragraph weight 400.
- **How:** Replace bg-teal-600/text-slate-950 with bg-teal-800/text-white (or the .surface-accent class), remove the text-white span, text-teal-50 on the paragraph, keep the slate-950 button.
- **Why:** It is the page's main 'not sure? ask us' prompt and it currently reads as washed-out dark-on-teal.

#### CT6-0020 · Show team portraits in colour on touch screens

`visual` · impact 4/5 · effort S

- **Where:** Home team strip (HomePage.tsx ~460-480) and /practitioners cards (PractitionersPage.tsx:227 grayscale group-hover:grayscale-0); shots home-p-10, team-p-5 vs adrian-d-1
- **What:** Portraits are greyscale until hovered, so phone users (no hover) only ever see the clinicians as grey, while Adrian's profile photo is full colour: three treatments of the same faces. Apply grayscale only under @media (hover:hover) so touch screens get colour by default; keep the desktop hover effect.
- **How:** Replace grayscale group-hover:grayscale-0 with [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 in both files.
- **Why:** A warm, recognisable face is what reassures a nervous patient; at present most visitors (on phones) get the coldest version.

#### CT6-0021 · Stop display headlines colliding: looser tracking and line-height

`visual` · impact 4/5 · effort S

- **Where:** HomePage.tsx:128,523,891 (tracking-tighter leading-[0.85]/[0.9]); TreatmentsPage.tsx:77,392; PractitionersPage.tsx:150; ContactPage.tsx:149; IntroPage.tsx:438; footer name App.tsx:878
- **What:** -0.05em tracking with 0.85-0.9 leading makes letters touch ('Clinical.') and lines collide ('your / recovery.', 'you need? Just ask.'). Set display headings to -0.02em with 1.02-1.08 leading and add padding-bottom: 0.08em on bg-clip-text spans so descenders are not cut.
- **How:** Add a .display-heading rule in @layer components and replace the nine class strings; verify the 11vw clamp hero still fits 375px.
- **Why:** The headline is the first thing every visitor reads; cramped letterforms read as a rendering fault.

#### CT6-0022 · Stop the clinic email address breaking mid-word

`visual` · impact 4/5 · effort S

- **Where:** ContactPage.tsx:178, LocationsPage.tsx:120,170, App.tsx:959 (all break-all); shots contact-d-1, locations-d-2, locations-p-2
- **What:** The address wraps as 'info@osteopathyandwellbei / ng.co.uk' and 'inf / o@...'. Replace break-all with a small EmailAddress component that renders info<wbr>@osteopathyandwellbeing<wbr>.co.uk, break-normal, with text-base on narrow tiles.
- **How:** New component reading CLINIC.email (so the honesty audit still sees the real string); swap the four usages.
- **Why:** The email address is a key contact detail and a word split in two looks like an error and is hard to copy or read aloud.

#### CT6-0023 · Make the phone bottom-dock labels readable and separate 'Team' from 'Call'

`a11y` · impact 4/5 · effort S

- **Where:** src/components/MobileNavDock.tsx:38,61,76; every phone shot (e.g. home-p-1)
- **What:** Labels are text-[9px] font-black uppercase tracking-wider scale-90, so the 11px floor is shrunk again to about 10px, and 'TEAM' sits against 'CALL' so they read as one phrase. Remove scale-90, use 12px/600 sentence case ('Home', 'Treatments', 'Team', 'Call'), slate-300 for inactive items, and a clear gap plus the existing divider before Call.
- **How:** Edit the three span classes; widen gap-0.5 to gap-1.5; keep the Book button as is.
- **Why:** On phones the dock is the main navigation and its labels are the smallest text on screen.

#### CT6-0024 · Make every h1-h3 Outfit by default so card titles stop alternating fonts

`visual` · impact 4/5 · effort S

- **Where:** src/index.css @layer base; HomePage.tsx:323 and :650 (Inter bold card titles), TreatmentDetailPage.tsx:355, PractitionersPage.tsx:343,472
- **What:** Card titles alternate between Outfit and Inter bold: Home 'Assessment / Treatment / Keeping It Settled' (HomePage.tsx:323) and the 'Short Films' tiles (:650), PractitionersPage.tsx:343 and :472, TreatmentsPage.tsx:266 and :330, ResourcesPage.tsx:209, :280, :310, :330, :369, DashboardPage.tsx:398 and :1186, and the FAQ questions (FaqPage.tsx:88). Add h1,h2,h3,h4 { font-family: var(--font-display) } in @layer base, and put font-sans on the headings that are really small uppercase labels so they do not flip: footer h2s (App.tsx:918, 943, 968), SettingsPanel.tsx:845, Dashboard h4s (:451, 671, 1083, 1099, 1113), PractitionerDetailPage.tsx:172, 189, 203, 236, 251, TreatmentDetailPage.tsx:355 and 431.
- **How:** One base-layer rule plus font-sans on the listed label headings (utilities beat the base layer). Check 'Keeping It Settled' still fits its card, and re-run audit-contrast because Outfit is slightly wider.
- **Why:** One heading typeface across the whole site is the cheapest way to look professionally finished.

#### CT6-0025 · Replace the three identical '90%' bars on Home with real numerals

`trust` · impact 4/5 · effort S

- **Where:** Home 'At a glance' card, src/pages/HomePage.tsx:363-389; shot home-d-4
- **What:** Google rating, reviews and 'practising since' are three teal, emerald and blue bars that all animate to exactly 90% whatever the figure (5.0, 56, 2012), implying a scale that does not exist, and blue/emerald appear nowhere else. Show three large Outfit numerals (about 44px, slate-900, lining and tabular figures) with 13px labels, one accent rule, no fake progress.
- **How:** Keep values from REVIEWS_SOURCE and CLINIC.establishedYear exactly as now; delete the motion bars and the colour switch.
- **Why:** Honest, quicker to read, and removes two off-palette colours from the most-seen card on the site.

#### CT6-0026 · Give every button the same type: sentence case, 16px, weight 600

`visual` · impact 4/5 · effort M

- **Where:** HomePage.tsx:279,392,450,574; TreatmentsPage.tsx:391; header BOOK ONLINE; 'READ ABOUT THIS TREATMENT' links on /treatments
- **What:** Primary buttons are sentence case ('Book Assessment', 'Send Message') but secondary ones are 12px black caps with 0.1-0.3em tracking ('GUIDES, FILMS AND ANSWERS' wraps to two lines, 'ASK A PRACTITIONER', 'MEET THE PRACTITIONERS'). Define one .btn type spec and apply it to all, with three colour variants (primary, secondary on light, secondary on dark).
- **How:** Add .btn-text (text-base font-semibold tracking-normal normal-case) in @layer components; migrate button by button; keep every label's words.
- **Why:** Mixed button styles make it unclear what is the main action, and caps labels are slower for older readers.

#### CT6-0027 · One shared PageHeader so FAQ, Gallery, Locations and Contact titles have a known ground

`layout` · impact 4/5 · effort M

- **Where:** FaqPage.tsx:48-60, GalleryPage.tsx:230-237, LocationsPage.tsx:54-60, ContactPage.tsx:147-154 (new src/components/PageHeader.tsx)
- **What:** FAQ, Gallery, Locations and Contact put eyebrow, h1 and lead straight on the moving wallpaper (FaqPage.tsx:49-60, GalleryPage.tsx:230-237, LocationsPage.tsx:54-60, ContactPage.tsx:147-154), so contrast changes down the page, while Resources already has an ink header card (resources-d-1). Build one PageHeader (eyebrow, title with optional accent word, lead) on an ink surface and use it on those four pages (Resources can adopt it too). Leave the photographic heroes on Treatments, Team and the detail pages as they are. The eyebrows are inline spans, so space-y does nothing and they sit 2-4px above the h1: make them display:block with mb-3 and give the lead mt-4.
- **How:** New src/components/PageHeader.tsx reusing the Resources card shape (bg-slate-950/85 backdrop-blur, rounded-[3rem], p-10 md:p-14); keep every page's existing words. Contact's h1 sits in a narrow left column beside the form, so give it a compact variant; check the FAQ's xl-only fixed SpineMotif does not collide. Add these pages to the pixel contrast pass from #15.
- **Why:** Removes a whole class of text-on-wallpaper faults at the root and makes every page title look like it belongs to the same site.

#### CT6-0028 · Teach the contrast audit to see backdrops drawn by sibling elements

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs (and the pixel method in scripts/audit-focus.mjs)
- **What:** audit-contrast.mjs cannot see the wallpaper film. (1) trueBg() breaks at <body>, whose inline background is opaque, so the screenshot-measured ground is dead code and teal-600 or slate-400 text on the film passes against rgb(15,23,42) although the pixels behind are rgb(58,62,71) to rgb(93,98,105). (2) Backdrops drawn by sibling absolute elements (Home 'How treatment works' band) are never in the ancestor chain. (3) It runs only at 1440px, where text-2xl counts as large text; at 375px the same text is 20px and needs 4.5:1 (the Treatments 'Just ask' paragraph).
- **How:** Smallest fix first: in trueBg() skip the body/html colour so the measured ground is used. Then add a per-element pixel pass: set the element's colour to transparent, screenshot its box, take the median pixel as the ground, compare with the computed colour (reuse the canvas-decode already in measureGround and audit-focus); sample three wallpaper film frames; run at 1440 and 375 widths. Start report-only, and make it fail the run once #0, #1, #5, #7 and #8 are fixed.
- **Why:** Rendered pixels are the only truth on this site; the existing gate gave a clean result while real text was unreadable.

#### CT6-0029 · Set a reading-size floor: 16px for sentences, 13px for captions

`a11y` · impact 4/5 · effort M

- **Where:** 99 text-xs and 92 text-sm site-wide; e.g. HomePage.tsx:325 (steps 14px slate-500), :158 (11px booking note), ContactPage tile sub-lines (12px), footer address (App.tsx:925)
- **What:** Short supporting sentences are set at 11-14px. Rule: primary paragraphs 1rem, supporting sentences at least 0.875rem, text-xs (12px) only for labels and captions under about six words, all in rem so Settings > Text size scales them. Start with these concrete sentences: HomePage.tsx:158 (11px booking note), :325 (step descriptions), :596; ContactPage.tsx tile sub-lines (text-xs, about lines 168, 183, 196); TreatmentsPage.tsx 'Opens Google in a new tab' (text-xs slate-400 on the wallpaper); footer address and hours (App.tsx text-sm font-light).
- **How:** Fix the named lines first. Then add an audit-honesty structural rule counting <p> elements with text-xs or text-sm and more than six words, recorded as a ceiling that may only fall, and plant-test it with a throwaway src/__probe.tsx as the other rules were.
- **Why:** Many patients are older and read on phones; 12px grey sentences are where they give up.

#### CT6-0030 · Make the 'High contrast' theme actually raise page contrast

`a11y` · impact 4/5 · effort M

- **Where:** src/components/ThemePicker.tsx (High contrast: 'Strong edges, maximum legibility'); src/context/SettingsContext.tsx:173 (.high-contrast class that no CSS reads); src/index.css:175-182
- **What:** Choosing High contrast changes only the sidebar, header and footer; paragraphs stay slate-400 to slate-600 and glass cards keep faint borders, so the label overpromises. Make [data-app-theme='contrast'] (and the .high-contrast class) set the semantic text tokens to 10:1 or better, give cards 2px solid borders and underline all links.
- **How:** Needs the role tokens above; add the overrides unlayered at the end of index.css; add the contrast theme as a third pass in audit-contrast.
- **Why:** A low-vision patient who picks the maximum legibility option should get it on the content, not just the menu.

#### CT6-0031 · Add 'Easy-read font' and 'Roomier lines' to Settings > Accessibility

`feature` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx (Accessibility tab ~620-650), src/context/SettingsContext.tsx:203, src/index.css
- **What:** Settings > Accessibility offers only a text-size slider. Add two additive switches: an easy-read typeface (self-hosted Atkinson Hyperlegible, SIL OFL, no third-party request) and roomier text (line-height about 1.7, letter-spacing 0.02em, word-spacing 0.08em), applied as data- attributes on <html> and stored in ct6-settings. Separately, test the layout against the real WCAG 1.4.12 values (1.5 / 0.12em / 0.16em / 2em) and fix any clipping.
- **How:** Two new keys in SettingsContext (defaults plus effect near line 203), CSS keyed on html[data-easy-font] and html[data-roomy] scoped to #main-content so the 280px sidebar and header do not overflow, font files under public/fonts loaded only when switched on, one ToggleOption each in SettingsPanel.
- **Why:** Lets dyslexic and low-vision patients tune the site to themselves without anything being removed for everyone else.

#### CT6-0032 · Collapse eight label tracking values into three named label styles

`visual` · impact 4/5 · effort L

- **Where:** Site-wide: 101 tracking-widest, 41 tracking-[0.3em], 22 [0.2em], 13 [0.4em], 16 tracking-wider; 144 font-black; five pill/chip colourings in HomePage.tsx
- **What:** Uppercase micro-labels use eight tracking values, five sizes (9-12px) and black weight. Define .label-eyebrow (12px/600/0.14em, teal-800 on light, teal-300 on dark), .label-chip (same inside a pill, only light and dark variants) and .label-meta (13px/600/0.06em slate-600), then migrate page by page.
- **How:** Classes in @layer components; migrate Home, Treatments and detail pages first. Because index.css remaps the old text-[Npx] sizes, remove those remaps only when a page no longer uses them.
- **Why:** Gives the site one calm, consistent voice for labels and ends the wide-tracked, tiny, heavy look that is hardest for older eyes.

#### CT6-0033 · Replace unused brand tokens with a real colour-role ramp

`engineering` · impact 4/5 · effort L

- **Where:** src/index.css @theme (lines 295-315); 437 lines hard-code teal-300 to teal-950
- **What:** Five --color-brand-* tokens exist and no bg-brand-/text-brand- class is used anywhere, while teal shades are typed by hand 437 times. Define roles: --color-accent (teal-700, text on light), --color-accent-strong (teal-800), --color-accent-on-dark (teal-300), --color-ink, --color-ink-soft, --color-paper, so text-accent, bg-accent, text-accent-on-dark exist.
- **How:** Add the tokens, codemod literals role by role (text on light, text on dark, fills), starting with the pages named in other items; keep the contrast gate green at each step.
- **Why:** Retuning the teal, or fixing a contrast failure, becomes a one-line change instead of a 437-line hunt.

#### CT6-0034 · Underline inline links such as the clinic phone number

`a11y` · impact 3/5 · effort S

- **Where:** TreatmentDetailPage.tsx:246,255,342; TreatmentsPage.tsx:307,422; any link inside a paragraph
- **What:** In-sentence links such as 'Ring the clinic on 01227 366473' (TreatmentDetailPage.tsx:246, 255, 342; TreatmentsPage.tsx:307, 422; FAQ and Locations paragraphs) are teal and bold with hover:underline only. Give them a permanent underline (offset 0.2em, thickness 1px).
- **How:** Add a .link-inline class in @layer components and apply it explicitly to those anchors (about ten), rather than a blanket selector. Locations already underlines, so only add it there if the colour differs.
- **Why:** People who cannot tell the teal from the grey would miss the clinic's phone number.

#### CT6-0035 · Add text-wrap balance and pretty to end one-word last lines

`visual` · impact 3/5 · effort S

- **Where:** src/index.css @layer base (no text-wrap anywhere in src); orphans: 'Council.' (Home hero), 'clinic.' (Contact, Gallery), 'we are open.' (Locations), 'arrive.' (Fees)
- **What:** Add h1,h2,h3,h4,blockquote { text-wrap: balance } and p,li,figcaption { text-wrap: pretty }. Browsers that do not support it ignore the rule, so nothing can break.
- **How:** Base layer is fine because no text-wrap utilities exist; later the hard <br/> in six headings can go.
- **Why:** One line of CSS removes dozens of awkward single-word last lines.

#### CT6-0036 · Stop hero lead paragraphs losing half their width on phones

`layout` · impact 3/5 · effort S

- **Where:** HomePage.tsx:134 (border-l-[6px] pl-8 text-xl); TreatmentsPage and PractitionersPage hero paragraphs; shots home-p-1, treatments-p-1
- **What:** The thick rule plus 32px indent leave about 22 characters per line on a 375px screen ('Osteopathy, / massage, / acupuncture, foot'). Below 640px use border-l-4 pl-4 text-lg with weight 400, aiming for 30-38 characters per line.
- **How:** Responsive classes only: border-l-4 pl-4 text-lg sm:border-l-[6px] sm:pl-8 sm:text-xl md:text-3xl.
- **Why:** Short ragged lines are tiring to read and push the booking button further down the first phone screen.

#### CT6-0037 · Make the 404 numerals fit phones and use one colour on all three 404 pages

`visual` · impact 3/5 · effort S

- **Where:** src/App.tsx:1194 (text-[12rem] text-slate-100); PractitionerDetailPage.tsx:39 and TreatmentDetailPage.tsx:82 (text-[8rem] sm:text-[10rem] text-teal-700); shot notfound-p-1
- **What:** The main 404 numeral is text-[12rem] (192px) in slate-100 on 60% white glass, so on a 375px phone the first and last '4' are clipped, and it is nearly invisible. The practitioner and treatment 404s use 8-10rem teal-700. Extract one NotFoundBlock with the numeral at clamp(5rem,26vw,10rem) in teal-700 (the audited colour) on all three, keeping the heading copy.
- **How:** Move the markup from App.tsx:1187-1215 into a shared component and use it in PractitionerDetailPage.tsx:32-61 and TreatmentDetailPage. Add /nope, a missing practitioner id and a missing treatment id to PAGES in audit-contrast.mjs, since no 404 is measured today.
- **Why:** A visitor who has hit a dead link sees a cropped, inconsistent page at the exact moment they need reassurance.

#### CT6-0038 · Use gold stars, not teal sparkles, for the Home review rating

`visual` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx:703 (five Sparkles icons); compare TreatmentDetailPage.tsx:379 (Star fill-amber-400)
- **What:** Home shows its review rating as five teal Sparkles glyphs (HomePage.tsx:703) while other pages use gold stars. Use the same amber Star, and label it with the clinic's real figure, not a claim about this review.
- **How:** Swap Sparkles for Star with fill-amber-400 text-amber-400; wrapper aria-label={`Google rating ${REVIEWS_SOURCE.rating} out of 5 from ${REVIEWS_SOURCE.count} reviews`}; mark the other pages' decorative star rows aria-hidden.
- **Why:** Sparkles do not read as a rating; stars are what patients know from Google.

#### CT6-0039 · Give practitioner-page cards one heading style and drop the P / A monograms

`visual` · impact 3/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx:186-191 (lettered badges), :233-262 ('CORE SPECIALISATIONS', 'CLINICAL SERVICES' text-lg uppercase tracking-[0.2em]) versus :276 'Credentials' (2xl Outfit); shots adrian-d-2, clare-d-2
- **What:** One page mixes three heading styles, and the badges 'P  CORE PHILOSOPHY' and 'A  APPROACH' repeat the first letter of the word beside it. Use the Outfit 2xl sentence-case heading with a 20px icon in a 40px tile on every card (Compass, Route, ShieldCheck).
- **How:** Add the lucide icons to the import block (the build does not fail on an undefined icon, only runtime does); keep all section text.
- **Why:** A calmer, more consistent profile page; the all-caps wide-tracked headings wrap to two lines and look unfinished.

#### CT6-0040 · Keep phone numbers whole: no wrap, tabular figures

`content` · impact 3/5 · effort S

- **Where:** HomePage.tsx treatment-card facts (shot home-p-14: '01227 / 366473'), ContactPage.tsx:165, footer App.tsx:955, TreatmentDetailPage links
- **What:** The number splits at its space across two lines. Wrap it in a PhoneNumber span with whitespace-nowrap tabular-nums, leaving the CLINIC.telephone string itself unchanged so the honesty audit still matches.
- **How:** Small component used wherever CLINIC.telephone is rendered.
- **Why:** A number split across lines is easy to mis-dial.

#### CT6-0041 · Write opening hours one way everywhere

`content` · impact 3/5 · effort S

- **Where:** LocationsPage.tsx:32 (' | ' join), HomePage.tsx ~773 (' · ' join), ContactPage tile, Home 'Mon-Sat' card, hero 'MONDAY - FRIDAY · SATURDAY 8AM - 12 NOON'
- **What:** Hours appear with pipes, dots, caps, colons and spaced/unspaced dashes. One formatHours() reading CLINIC.openingHours returns 'Mon-Fri 8am-8pm · Sat 8am-12 noon' (en dash) and renders as a <dl> with tabular-nums.
- **How:** Helper in src/utils fed only from clinic.ts, so the data stays single-sourced.
- **Why:** Consistent hours look trustworthy and are quicker to scan.

#### CT6-0042 · Make the footer legal line and safety disclaimer readable

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx:991-1040; shot home-d-16
- **What:** '*Clinical diagnosis requires in-person assessment.' is 10px bold italic caps with wide tracking, and the Privacy / Cookie / Disclaimer links are 11px caps that wrap ('PRIVACY / STATEMENT'). Set them in 14px sentence case, weight 500, slate-700, no italic, with a 44px-high link area.
- **How:** Replace the two class strings; keep the text and links as they are.
- **Why:** The safety statement and legal links are exactly what a cautious patient looks for and are currently the faintest text on the page.

#### CT6-0043 · Make contact-form placeholders and labels readable and unmistakably examples

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx:236-310 (placeholders 'John Doe', 'john@example.com', '+44 7000 000000'; labels 12px black caps)
- **What:** Placeholders are slate-400 (about 2.6:1) at the same size as typed text, so they look pre-filled. Use placeholder:text-slate-500 (about 4.7:1), word them as 'e.g. Jane Smith', set field text to 17px, and labels to 14px sentence case weight 600.
- **How:** Class changes on the four inputs and labels; add a visible 'Subject' arrow if the select has none.
- **Why:** People filling in a form for a medical clinic need to see which boxes are still empty.

#### CT6-0044 · Take monospace off the patient-facing Recovery Tools text

`visual` · impact 3/5 · effort S

- **Where:** src/pages/DashboardPage.tsx:846, :896, :1000, :1010 (font-mono text-[11px] slate-300/400); shot tools-d-4
- **What:** 'Stays on this device', 'Nothing drafted yet...' and the drafted note are in a Courier-style monospace at 11px, which reads as developer output. Use Inter 14-15px slate-300 and keep numeric readouts to tabular-nums in Inter rather than a third typeface.
- **How:** Remove font-mono from those five elements; add tabular-nums to the degree and pain figures.
- **Why:** The page that invites patients to try tools should feel as friendly as the rest of the site.

#### CT6-0045 · One .text-accent-gradient with a solid fallback for print and forced colours

`a11y` · impact 3/5 · effort S

- **Where:** Eight hand-written gradient spans: HomePage.tsx:130,525,893; TreatmentsPage.tsx:77; PractitionersPage.tsx:150; ContactPage.tsx:151; DashboardPage.tsx:349,1073; index.css animate-gradient-x
- **What:** Gradient words use text-transparent bg-clip-text with differing stops (some ending in dimmer teal-500/600). Replace with a single utility (teal-300 to emerald-200, keeping the slow sweep) plus @media print, (forced-colors: active) { background: none; -webkit-text-fill-color: currentColor; color: #0f766e }.
- **How:** Define in @layer utilities; swap the eight spans.
- **Why:** Headline words never vanish when a visitor prints the page or uses Windows high-contrast mode.

#### CT6-0046 · Fix 'Asummary tobringto': word spaces collapse in the Recovery Tools summary heading

`visual` · impact 3/5 · effort S

- **Where:** src/pages/DashboardPage.tsx:839 (font-bold tracking-tighter leading-tight) and the other bold tracking-tighter headings; shot tools-d-4
- **What:** Bold Outfit at -0.05em makes the word gaps vanish in 'A summary to bring to your appointment'. Use tracking-tight and word-spacing: 0.08em.
- **How:** Class change on line 839; grep the other five font-bold tracking-tighter uses.
- **Why:** A heading whose words run together is misread, and it is the title of the page patients print.

### Components, cards, forms, spacing

#### CT6-0047 · Stop the Home 'What we treat' cards clipping their own text

`layout` · impact 5/5 · effort S

- **Where:** Home, dark 'Find the treatment that suits you' section: src/pages/HomePage.tsx l.533-580 (facts list l.26-31)
- **What:** At 1440px with the sidebar open (and at 1100px) each of the four cards cuts off its description, 'Or call 01227 366473', 'Open Monday to Saturday' and the '1 OF 14' chip at the right edge (8-60px clipped, measured). On a phone the image strip is about 85px tall on one card and 415px on another, and the chip collides with the title.
- **How:** 'lg:flex-row' switches on viewport width but the 280px sidebar eats the room. Make the grid an @container and go side-by-side only at @2xl, give the text column min-w-0, use aspect-[16/9] when stacked and @2xl:w-56 beside, show the four facts in one column at 13px sentence case instead of 10px tracked caps, and let the 'n of 14' chip drop under the title.
- **Why:** These are the first treatment cards a visitor meets and they look broken at the most common laptop width.

#### CT6-0048 · Portal the guide, film and video dialogs above the header and dock

`a11y` · impact 5/5 · effort M

- **Where:** Patient Guides lightbox and film (src/pages/GalleryPage.tsx l.352-442), Resources video dialog (src/pages/ResourcesPage.tsx l.386-454), Recovery Tools stage dialog (src/pages/DashboardPage.tsx ~l.487, z-[9999]); new src/components/ui/Modal.tsx
- **What:** Every pop-up is drawn underneath the site header. Measured on the guide lightbox: the Close button at x1380,y16 is covered by the header's 'Enter full screen' button, and on a 375px phone Close, Download, Rotate and the '1 / 38' counter are all hidden under the header while the bottom dock and settings cog sit on top of the guide. The header and sidebar also stay bright and clickable behind every 'modal'.
- **How:** Cause: <main> is 'relative z-[var(--z-content)]' (src/App.tsx l.841), so no fixed child can rise above the z-50 header. Build Modal.tsx with createPortal(document.body), z-[var(--z-modal)], scroll lock and Escape, and move in the focus-trap hook that is copy-pasted at GalleryPage l.98-141 and ResourcesPage l.56-99 (DashboardPage already portals its print sheet at l.1208).
- **Why:** A patient who opens an illustrated guide on a phone can currently neither see nor tap Close.

#### CT6-0049 · Make the phone dock survive 150% text, and separate Team from Call

`a11y` · impact 5/5 · effort M

- **Where:** src/components/MobileNavDock.tsx (whole file); text-size hook in src/context/SettingsContext.tsx l.203
- **What:** With Settings > Text size at 150% the dock labels pile on top of each other (TREATMENTS over CALL, TEAM over BOOK, captured at 375px). Even at 100% 'TEAM' and 'CALL' read as one phrase because the nav group and the action group use different padding and the divider is 10% white.
- **How:** Use a grid of equal columns with min-w-0 cells and min-h-14; give Call its own outlined pill. Set data-text-size='large' on <html> when the multiplier is 1.25 or more and let the dock become two rows (Home, Treatments, Team above; Call, Book below) instead of squeezing labels.
- **Why:** The dock is the main phone navigation, and the patients who enlarge text are exactly the ones who rely on it.

#### CT6-0050 · Fix long treatment titles vanishing in the phone hero strip

`layout` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx l.121-127 (hero aspect-[21/9], p-12)
- **What:** On a 375px phone the hero is a 133px strip, so 'Therapeutic Full-Body & Back Massage' (192px of heading) is cut off above it and only 'Back Massage' shows; 'Digestive / Abdominal Massage' also overflows, and every title clips at 150% text.
- **How:** Use aspect-auto min-h-[11rem] sm:aspect-[21/9], padding p-6 sm:p-12, h1 text-3xl sm:text-5xl md:text-6xl text-balance, and lengthen the bottom gradient so the title always sits on dark.
- **Why:** The page's only h1 is partly invisible on two of the fourteen treatments.

#### CT6-0051 · Show the contact form's own plain-English errors, not browser bubbles

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.232 (<form>), l.47-66 validation, l.127-136 errorText
- **What:** The form has no noValidate, so an empty or malformed field raises the browser's unstyled 'Please fill in this field' / 'Please include an @' bubble that vanishes in seconds, and the written messages under each field (for example 'It should look like name@example.co.uk') are never seen. Checked on desktop and phone.
- **How:** Add noValidate; keep required plus aria-required; render each error with an AlertCircle icon, role='alert' and red-700 text; add a short 'Please fix 2 things' summary above Send with links to the fields when more than one fails; give fields scroll-mt-32 so the focused one clears the 80px header.
- **Why:** Visitors get an error they can read, that stays put, and that says how to fix it.

#### CT6-0052 · Give form fields a visible edge and clearer labels

`a11y` · impact 4/5 · effort S

- **Where:** Contact inputs (src/pages/ContactPage.tsx l.246, 262, 279, 289, 310), search boxes (src/pages/TreatmentsPage.tsx l.151, src/pages/PractitionersPage.tsx l.199), Recovery Tools notes textarea (src/pages/DashboardPage.tsx ~l.979); src/index.css
- **What:** Contact fields (ContactPage l.246, 262, 279, 289, 310) and the two search boxes (TreatmentsPage l.151, PractitionersPage l.199) are bg-slate-50 with border-slate-100 on a white card (about 1.05:1), so they read as empty grey bars; labels are 12px black caps with wide tracking. The Recovery Tools notes box (DashboardPage l.979) is a different case: a dark bg-slate-900 box with 12px text on a dark panel.
- **How:** Add .field in @layer components: white fill, 1.5px border in slate-500 (4.8:1; slate-400 is only 2.6:1 and fails 3:1), min-height 52px, 16px text so iOS does not zoom, placeholder slate-500. AND delete bg-slate-50, border-slate-100 and px-6 py-4 from those inputs, because utilities beat anything in @layer components. Add a .field-dark twin (slate-900 fill, 1.5px slate-500 border = 3.7:1, 16px text) for the DashboardPage textarea instead of turning that dark panel's box white. Labels become sentence case, 15px semibold, above the field. The global unlayered focus ring stays as it is.
- **Why:** WCAG 1.4.11 asks for a 3:1 boundary, and older patients need to see where to type.

#### CT6-0053 · Fix the Home quick-action cards cutting their own descriptions

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx l.194-250 (h-64 at l.211, line-clamp-2 at l.242)
- **What:** The fixed 256px height (HomePage l.211, h-64) with line-clamp-2 (l.242) hides the second line of 'Choose a Treatment', so its text stops at 'See what we treat, then', and 'Osteopathy, acupuncture, massage, foot care,...' ends in an ellipsis; the first two cards also both go to /treatments under near-identical names.
- **How:** Use min-h-64 and delete line-clamp-2 so no description is ever cut. Make the teal card the booking link (BOOKING_URL, target _blank, rel noopener noreferrer, ExternalLink icon, aria-label ending 'opens our booking system in a new tab') AND relabel it: label 'Book Online', sub 'Opens in a new tab', desc 'Book an appointment at the Herne Bay clinic.' The navy 'Our Treatments' card stays as the one Treatments link.
- **Why:** The four cards are the page's main choices and today two read as unfinished and two as duplicates.

#### CT6-0054 · Cut card descriptions at a sentence, not mid-word

`layout` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx l.203, src/pages/PractitionersPage.tsx l.246 (line-clamp-3), src/pages/HomePage.tsx l.242; new src/utils/excerpt.ts
- **What:** Treatment cards: line-clamp-3 (TreatmentsPage l.203) cuts about eight of the fourteen descriptions mid-word at 1440px ('at ease durin...', 'stretchin...') although each description is only 73 to 168 characters. Practitioner cards: line-clamp-3 (PractitionersPage l.246) cuts all six bios mid-word ('postgraduate diplom...', 'before a wat...').
- **How:** Treatments: delete line-clamp-3 so the whole description shows (cards already stretch to equal height with h-full and flex-1). Practitioners: add src/utils/excerpt.ts that returns the first WHOLE sentence of the bio (up to about 200 characters); if that sentence alone is longer, show it whole under a 4-line clamp rather than cutting at a comma. The full bio stays on the detail page. The 'Read about...' link is item #32, so do not add one here.
- **Why:** A cut-off word looks careless on a healthcare site, and the card then reads as finished.

#### CT6-0055 · Build one Accordion with a full-row tap target

`a11y` · impact 4/5 · effort M

- **Where:** new src/components/ui/Accordion.tsx; replaces src/pages/TreatmentDetailPage.tsx l.28-63, ResourcesPage.tsx l.101-133, FaqPage.tsx l.76-99, PractitionersPage.tsx l.402-458
- **What:** Four accordions, four looks: pill-radius <details> with a right chevron that turns down, a ChevronRight rotated 180 degrees that points left when open, a ChevronDown, and an icon tile with a ring. On treatment pages the button is only 26px tall because py-4 sits on the wrapper (measured 601x26).
- **How:** Base it on <details>/<summary> (works without scripts and find-in-page opens it); put px-6 py-4 min-h-14 on the summary, a ChevronDown that flips up, a 4px teal left bar and faint tint when open, radius from the card token.
- **Why:** Bigger, consistent targets for older fingers and an obvious open state.

#### CT6-0056 · Add a clipped-text and 150%-text gate to the audits

`engineering` · impact 4/5 · effort M

- **Where:** new scripts/audit-layout.mjs, wired into scripts/gates.mjs (modelled on scripts/audit-contrast.mjs)
- **What:** Nothing catches text cut off by a card's overflow, so the Home cards, the hero word 'Transformative.' at 1100px and at 150% text, the phone dock and the phone treatment title all shipped clipped. A throwaway probe that compares every text node's rectangle with each overflow-hidden ancestor found all of them.
- **How:** Run at 1440, 1100, 768 and 375px, plus 375 and 1440 with ct6-settings fontSizeMultiplier 1.5; fail on text clipped by more than 3px except inside .line-clamp-* and .sr-only; also assert document.elementFromPoint at a dialog's Close button returns that button. Plant a defect to prove it fails, as the other audits do.
- **Why:** Stops the same class of break coming back with the next edit.

#### CT6-0057 · Let the single clinic card fill its row on Locations and Home

`layout` · impact 4/5 · effort M

- **Where:** src/pages/LocationsPage.tsx l.62 (lg:grid-cols-3), src/pages/HomePage.tsx l.752 (md:grid-cols-2)
- **What:** One card sits in a three-column (Locations) and a two-column (Home) grid, so two thirds and half of the row are blank (visible on both pages).
- **How:** Make one full-width clinic card: left column name, address, phone, email and Get Directions; right column the structured hours and service chips; the emblem becomes a shorter banner. Uses only facts already in CLINIC, and keeps the Home card's 'Our Clinic' pill.
- **Why:** The page stops looking unfinished and the useful details sit together.

#### CT6-0058 · Create one Button component and retire 46 hand-written teal buttons

`visual` · impact 4/5 · effort L

- **Where:** new src/components/ui/Button.tsx; first uses: src/pages/HomePage.tsx l.146-165, 279, 392, 801-815, 839-851, 901-912; ContactPage.tsx l.356; TreatmentDetailPage.tsx l.450; TreatmentsPage.tsx l.337-356; LocationsPage.tsx l.128-137
- **What:** bg-teal-700 is written by hand 46 times with different heights (hero 'Book Assessment' is 76px/20px bold beside 'Our Treatments' at 78px/18px semibold), radii (16px to 48px) and type (sentence case 18px versus 12px black caps such as 'Guides, films and answers' and 'Meet the Practitioners').
- **How:** Variants primary, secondary, dark, ghost, danger; sizes md 48px and lg 56px; 16px semibold sentence case; one radius token; one hover (bg-teal-800, no lift); an 'external' prop that adds the arrow plus an sr-only 'opens in a new tab'; icons shrink-0. Migrate the dozen main CTAs first.
- **Why:** Booking, the clinic's one key action, looks and behaves the same everywhere, and the tiny all-caps buttons that older eyes struggle with go.

#### CT6-0059 · Stop the email address splitting mid-word

`layout` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.178, src/pages/LocationsPage.tsx l.120 and l.170, src/App.tsx l.959
- **What:** break-all turns info@osteopathyandwellbeing.co.uk into 'info@osteopathyandwellbei / ng.co.uk' on Contact and Locations (and in the Locations paragraph) and 'info@osteopathyandwellbeing. / co.uk' in the footer.
- **How:** A small <EmailLink> that writes info@<wbr>osteopathyandwellbeing.co.uk, uses overflow-wrap:anywhere only as a last resort, and drops one font step inside narrow cards; the mailto link is unchanged.
- **Why:** The clinic's main contact address should be legible and easy to copy at a glance.

#### CT6-0060 · One OpeningHours component instead of pipe-joined strings

`layout` · impact 3/5 · effort S

- **Where:** new src/components/OpeningHours.tsx; src/pages/LocationsPage.tsx l.32 and l.98, HomePage.tsx l.758 and l.919, ContactPage.tsx l.168 and l.378
- **What:** Hours are glued into one line with ' | ' or ' · ' that wraps mid-phrase ('Monday – Friday: 8am – 8pm | Saturday: 8am – 12 noon | Sunday: Closed' breaks after the pipe on Locations and Home), and the contact form's footer shows them in 10px caps.
- **How:** Render CLINIC.openingHours as a three-row <dl> (day left, hours right, tabular figures) and tag today's row 'Today' from the visitor's own date, with no 'open now' claim because bank holidays are not known; the footer already uses a dl.
- **Why:** Hours are the most-checked fact on a clinic site and should scan in one glance.

#### CT6-0061 · Replace the three identical 90% bars with plain figures

`trust` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx l.363-389 ('At a glance' card)
- **What:** Google rating 5.0, 56 reviews and 'practising since 2012' each draw a bar filled to the same 90% with a shimmer; equal bars for three unrelated numbers suggest a measurement that does not exist.
- **How:** Reuse the Treatments stat-tile look (big figure, label, 'from 56 Google reviews') with no bars.
- **Why:** Removes a decorative meter that quietly implies data it does not have.

#### CT6-0062 · Resize the contact form card for phones and large text

`layout` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.230 (p-10 md:p-16), l.233 and l.268 grids
- **What:** On a 375px phone the card spends 80px on padding, leaving fields about 230px wide; at 150% text the fields shrink to about 170px and placeholders truncate ('John Do', 'john@ex').
- **How:** Use p-5 sm:p-8 md:p-14, rounded-[2rem] sm:rounded-[3rem], min-w-0 on the grid children and full-width fields on phones.
- **Why:** Older patients on phones get a comfortable, full-width form.

#### CT6-0063 · Stop equal-height stretching creating empty panels

`layout` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx l.285-328 ('How treatment works' step cards), src/pages/TreatmentDetailPage.tsx l.220-291 ('Clinical Approach' card)
- **What:** The three step cards stretch to about 540px with their text in the top 40%, and step 3's two-line title pushes its text 32px lower than steps 1 and 2; on Hypnotherapy the teal 'Clinical Approach' card is about 300px of empty teal beside a long list.
- **How:** items-start on both grids, min-h-[2.6em] on step titles so text aligns across cards, and let the Clinical Approach card be as tall as its content.
- **Why:** Cards sized to their content look deliberate rather than stretched.

#### CT6-0064 · Add section-spacing tokens and softer phone radii and padding

`layout` · impact 3/5 · effort S

- **Where:** src/index.css (:root tokens l.229-264); src/pages/HomePage.tsx l.77 (space-y-32), l.80, 333, 497 (rounded-[4rem], p-8 sm:p-16), l.548 (p-10 inside the section's own padding)
- **What:** Home puts 128px between sections on every device (space-y-32, HomePage l.77), so the phone page is 21,832px against 12,328px on desktop, and nested padding (section p-8 at l.497 plus card p-10 at l.548) leaves a text column of about 200px in the phone treatment cards.
- **How:** Add --space-section: clamp(3rem, 8vw, 8rem) to the :root tokens (index.css l.229-264) and use space-y-(--space-section) on every page wrapper. Panels p-5 sm:p-10 lg:p-20; cards nested inside a panel p-5 sm:p-8. Corner radii are #21's job, so leave them alone here.
- **Why:** Phone pages become roughly a third shorter and text columns wider.

#### CT6-0065 · Fix the dead and invalid classes that silently do nothing

`engineering` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx l.805 and l.811 (text-[#10px]); ContactPage.tsx l.358 and ResourcesPage.tsx l.447 (hover:bg-teal-700 on bg-teal-700); shadow-3xl in TreatmentsPage, PractitionersPage, TreatmentDetailPage headers and DashboardPage (6 uses); ToastSystem.tsx l.176 (truncate-multiline); scripts/audit-honesty.mjs
- **What:** HomePage l.805 and l.811 use text-[#10px], which is not a valid class, so 'Contact Us' and 'Full Details' render 16px bold caps instead of a small label; ContactPage l.358, ResourcesPage l.447 and App.tsx l.653 pair hover:bg-teal-700 with bg-teal-700 so the button does not respond; shadow-3xl (6 uses: TreatmentsPage l.63 and l.398, PractitionersPage l.136, TreatmentDetailPage l.121, DashboardPage l.334 and l.875) is not a Tailwind v4 step, so those panels have no shadow; ToastSystem l.176 uses truncate-multiline, which does not exist.
- **How:** Replace text-[#10px] with text-xs; change the three same-colour hovers to hover:bg-teal-800; change shadow-3xl to shadow-2xl; delete truncate-multiline (toast text must never be cut). Then add to scripts/audit-honesty.mjs: text-[# followed by digits, a hover:bg-X that repeats bg-X on the same element, and shadow-3xl and other non-existent steps. Plant each defect in a throwaway src/__probe.ts to prove the rule fails, then delete it.
- **Why:** Removes visible inconsistencies and stops the build quietly ignoring typos.

#### CT6-0066 · Align the hero's two buttons and keep the caption with Book

`layout` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx l.146-165
- **What:** 'Book Assessment' (76px high) and 'Our Treatments' (78px) are centred separately because the 'Opens our secure booking system in a new tab' caption sits under only the first, so their tops are 12px apart and their sizes differ.
- **How:** Use items-start, one shared min-h-[4.5rem], the same font size and radius, and place the caption under the pair (or as a second line inside the Book button) so it stays tied to the booking link.
- **Why:** The first two buttons a visitor sees should look like a deliberate pair.

#### CT6-0067 · One SectionHeading, and real icons in place of 'P' and 'A' tiles

`visual` · impact 3/5 · effort S

- **Where:** new src/components/ui/SectionHeading.tsx; TreatmentDetailPage.tsx l.141, 168, 196, 222, 294; PractitionerDetailPage.tsx l.189-205, 236, 251, 280
- **What:** The treatment page has three heading-plus-icon styles (text-3xl with a 40px tile, text-2xl with a 32px tile, text-xl with a bare 20px icon). On practitioner pages 'CORE SPECIALISATIONS' is 18px caps beside 12px 'CORE PHILOSOPHY' and sentence-case 'Credentials', and two cards use letter tiles 'P' and 'A' that mean nothing.
- **How:** A component with level and icon props that fixes size, tile, tracking and spacing; swap the 'P' and 'A' tiles for Compass and Route icons.
- **Why:** Sibling cards look like they belong together and every heading reads the same way.

#### CT6-0068 · Merge each guide tile and its caption into one card

`layout` · impact 3/5 · effort S

- **Where:** src/pages/GalleryPage.tsx l.257-307 and GUIDE_TOPICS l.27-70
- **What:** The caption is a separate dark pill, 12px below a tile with 32px corners, and captions repeat: 'Headaches that start in the neck' x3, 'Knee pain: easing pressure on the joint' x3, 'Long-lasting pain and a sensitive nervous system' x2, 'Neck strain from screens and desk work' x2.
- **How:** One rounded card with the picture on top and the caption inside it on a solid dark footer (radius from the card token); where a caption repeats, append '(1 of 3)' computed in guideTopic().
- **Why:** Tiles read as single objects, and patients can tell the repeats apart.

#### CT6-0069 · Extract one FilterChips and fix its wrapping and labels

`layout` · impact 3/5 · effort S

- **Where:** new src/components/ui/FilterChips.tsx; src/pages/TreatmentsPage.tsx l.29-39, 124-154; src/pages/PractitionersPage.tsx l.82-89, 169-202
- **What:** The same chip bar is pasted twice (TreatmentsPage l.29-39 and l.124-154, PractitionersPage l.82-89 and l.169-202). Chips are about 52px high with 0.25em tracking, so 'Hypnotherapy' and 'Footcare' wrap to an orphan second row at 1440px (three chips wrap on the Practitioners page), the bar stacks several rows deep on a phone, and the same service is spelled 'Footcare', 'Foot Care' and 'Foot care' across four pages.
- **How:** Extract one FilterChips with a shared category list (id and label; ids unchanged, one label spelling 'Foot care' everywhere). Keep wrapping at every width and add NO horizontal-scroll row. Make chips 44px high with 0.1em tracking and 14px text so all six fit on one row at 1440 and wrap into two tidy rows on a phone. Show a visible 'Showing 14 of 14' line (the sr-only status already exists) and a Clear button whenever a chip or the search is active.
- **Why:** Faster filtering and one name per service.

#### CT6-0070 · Upgrade the two search boxes: clear button, border, full placeholder

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx l.143-153 and empty state l.218-231; src/pages/PractitionersPage.tsx l.191-201
- **What:** The Practitioners search box (PractitionersPage l.191-201) shows its placeholder cut off at 1440px ('Filter by name or specialit') because the chip row squeezes it; neither search box has a clear control; and the Treatments empty state (TreatmentsPage l.218-231) lacks the 'Show all' button the Practitioners one has.
- **How:** type='search', enterKeyHint='search', Practitioners placeholder shortened to 'Name or speciality', a 44px X clear button shown when there is text (hide the browser's own ::-webkit-search-cancel-button so there are not two), flex-none with a min width so the chip row cannot squeeze the box, the border and height from #5's .field rule, and one shared EmptyState with a 'Show all' button that clears both search and chip on both pages.
- **Why:** Patients can see the field, empty it in one tap and recover from a no-match search.

#### CT6-0071 · Make 'Read about this treatment' a real, always-visible button

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx l.196-207; src/pages/HomePage.tsx l.482-489 ('View profile'); src/pages/TreatmentDetailPage.tsx l.357
- **What:** The only call to action on each treatment card is 11px tracked caps; the arrow chip is opacity-0 until hover so touch users never see it, and Home's 'VIEW PROFILE' is 11px slate-300 text sitting 16px inside the card edge.
- **How:** A full-width footer row: 15px semibold label plus an always-visible arrow in a 40px tile, aligned to the card's text edge; reuse the pattern on the Home team cards.
- **Why:** People can tell the whole card is tappable.

#### CT6-0072 · Tell linked and non-linked Home info cards apart

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx l.632-674
- **What:** 'Short Films' and 'Illustrated Guides' are links but 'Self-Care Advice' and 'Works on Your Phone' are not, yet all four look identical (white tile, icon, title); the count line wraps badly ('. 38 / ILLUSTRATED / GUIDES').
- **How:** Links get a border, an arrow and a hover state; the two information items become a plain two-item list without card chrome; count labels whitespace-nowrap at 11px.
- **Why:** Visitors stop tapping tiles that do nothing.

#### CT6-0073 · One CheckList component with non-shrinking icons

`visual` · impact 3/5 · effort S

- **Where:** new src/components/ui/CheckList.tsx; TreatmentDetailPage.tsx l.236-243, 203-209, 432-442; PractitionerDetailPage.tsx l.255-261; HomePage.tsx l.794-799
- **What:** Five list styles (emerald tick, teal dot, ringed tick, tile tick, uppercase tick). The 'What's included' ticks have no shrink-0 and are vertically centred, so the middle tick shrinks beside a two-line item.
- **How:** items-start, icon shrink-0 at 20px in teal-700, 15px text and one spacing value.
- **Why:** Lists look the same on every page and the icons stay round.

#### CT6-0074 · Make toasts smaller, below the header, and pausable

`a11y` · impact 3/5 · effort S

- **Where:** src/components/ToastSystem.tsx l.68-139
- **What:** A toast is 440px wide with 24px padding, a 56px icon tile and 20px bold text, sits at top-8 right-12 and covers the header's Book Online and full-screen buttons for 6 to 10 seconds (seen on a failed send), and its timer cannot be paused (ToastSystem l.68-139).
- **How:** Place the stack under the header (top: calc(var(--layout-header-height) + 12px)) on desktop and above the dock on phones; compact each toast (p-4, rounded-2xl, 40px icon, 16px text); pause the timer and the progress bar on hover and on focus-within (track remaining time per toast instead of the provider's bare setTimeout); keep the count by labelling the button 'Dismiss all (5)' and remove the 'Messages Pending' pill.
- **Why:** Messages stop hiding the controls beside them and can be read at the reader's pace.

#### CT6-0075 · Stop long messages being silently cut at 5,000 characters

`engineering` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.301-311; server.ts l.97
- **What:** The server keeps only the first 5,000 characters of a message but the textarea has no limit or counter, so a very long message loses its end without warning.
- **How:** maxLength={5000} and a '4,200 / 5,000' counter that appears past 4,000, wired with aria-describedby; replace rows={6} with min-h-[10rem] and resize-y.
- **Why:** Nobody's words are dropped without them knowing.

#### CT6-0076 · Show one send-failure message and manage focus after sending

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.76-92, 315-353, 388-417
- **What:** A failed send shows a toast ('That message could not be sent...') over the header AND the amber panel saying the same thing; the button reads 'Processing...'; after success the form swaps for a teal card with no focus move or status role.
- **How:** Skip the toast when the panel is shown and move focus to the panel heading; button text 'Sending...' with aria-busy; the success card gets role='status' and receives focus; amber panel body in full amber-900 instead of 80% opacity.
- **Why:** One clear message, and screen-reader and keyboard users know what happened.

#### CT6-0077 · Give the Subject select an arrow and mark optional fields

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.282-296 and l.269-281
- **What:** appearance-none removes the dropdown arrow so 'General Enquiry' looks like typed text, and Phone is not marked optional while three other fields are required.
- **How:** Wrap the select with a ChevronDown (pointer-events-none), add '(optional)' to Phone plus inputMode='tel', and show the word 'required' on required labels.
- **Why:** Patients can see which fields they must fill and that Subject is a choice.

#### CT6-0078 · Make Text size a big control with 100/125/150% presets

`a11y` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx l.625-640 (other sliders l.434-457)
- **What:** The most important accessibility setting is a bare slider with a 6px near-white track (bg-slate-100 on a pale panel) and a 16px thumb, with no sample text to show what it does.
- **How:** Add three 56px 'A A A' preset buttons (100, 125, 150%) above the slider with a live sample sentence, a slate-300 track and a 24px thumb via ::-webkit-slider-thumb and ::-moz-range-thumb.
- **Why:** Older patients can find and use the setting they came for.

#### CT6-0079 · Underline in-text links and enlarge small link targets

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx l.240-247, 307, 423 (hover:underline); src/components/Breadcrumbs.tsx l.76-82; ResourcesPage.tsx l.220 and l.296; TreatmentDetailPage.tsx l.330 and l.406
- **What:** Phone links inside paragraphs differ from text only by colour and weight and underline only on hover, which touch users never get; the breadcrumb 'Home' is 68x28px, 'See all 38 illustrated guides' 239x26, 'View All' 91x16 and 'Ask when you book' 153x24.
- **How:** Underline by default (underline underline-offset-4 decoration-1), use inline-flex items-center min-h-11 on standalone links, and py-2.5 on breadcrumb links.
- **Why:** Links are recognisable without hovering and easy to hit.

#### CT6-0080 · One Eyebrow label component and readable FAQ group headings

`a11y` · impact 3/5 · effort S

- **Where:** new src/components/ui/Eyebrow.tsx; src/pages/FaqPage.tsx l.69-75; GalleryPage.tsx l.232; TreatmentsPage.tsx l.236; PractitionersPage.tsx l.319; HomePage.tsx l.266, 346, 444, 617, 743
- **What:** Eyebrow labels come in about seven styles (light pill, dark pill, outline pill, plain text) and six tracking values (0.15 to 0.4em). The FAQ group headings ('GETTING STARTED', 'YOUR APPOINTMENT') and three others are text-teal-600 straight on the dark wallpaper, roughly 2.8:1 and barely visible in the screenshots.
- **How:** A tone='dark'|'light' prop: teal-300 on dark ground, teal-800 on light; one 0.2em tracking at 12px; run the rendered-pixel contrast audit on /faq to confirm.
- **Why:** Section labels become both consistent and legible.

#### CT6-0081 · Rework the treatment page's 'Your first appointment' card

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx l.396-465
- **What:** 'Fee: Ask when you book' and 'Length: Varies by treatment' say nothing new, the divider is bg-slate-50 on white, and on phones the card's only action sits at the very end of the page (TreatmentDetailPage l.396-465).
- **How:** Replace the two rows with one sentence ('Fees and appointment lengths are confirmed when you book', which agrees with the existing FAQ answers) plus two equal buttons, Book online (BOOKING_URL) and Call (CLINIC.telephone), with a slate-200 divider. For phones add a compact Book online and Call pair (lg:hidden) straight after 'About the treatment' and keep the full card for desktop and the end of the page.
- **Why:** The card finally earns its place and offers the next step early.

### Photography, illustration and graphics

#### CT6-0082 · A shared Photo component with a branded fallback when an image fails

`engineering` · impact 4/5 · effort M

- **Where:** New src/components/Photo.tsx; replace plain <img> at TreatmentsPage.tsx 191, HomePage.tsx 467/546/590, PractitionersPage.tsx 226, PractitionerDetailPage.tsx 94, TreatmentDetailPage.tsx 123/352
- **What:** No <img> on the site has an onError handler, so a failed photo shows a broken-image icon plus alt text. Build one component that keeps the box's aspect ratio and, on error, shows a dark tile with the @6t watermark and the name or title in text.
- **How:** Wrap <img> with useState(failed). On error, render the tile. Pass aspect, objectPosition and an optional srcSet through. Keep loading=lazy and decoding=async.
- **Why:** Remote or missing pictures degrade into something that looks intentional, never a broken box on a page patients rely on.

### Motion and micro-interactions

#### CT6-0083 · Dead animate-in classes: settings tabs and Recovery Tools never animate

`engineering` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:328, 483, 618, 723 (animate-in fade-in slide-in-from-right-4 duration-500) and src/pages/DashboardPage.tsx:331 (slide-in-from-bottom-8)
- **What:** Those utilities belong to tailwindcss-animate / tw-animate-css, which is not installed (not in package.json or index.css). Measured: the settings tab body's computed animation-name is none and the built CSS contains no .animate-in. The tab switches and the Recovery Tools entrance were written to animate and never do.
- **How:** Define two keyframes in index.css (rise-in, tab-in) and apply them with a .tab-enter class (or use motion); add an audit-honesty rule that fails on animate-in, slide-in-from-, zoom-in- unless the plugin is present, and prove it by planting the class first.
- **Why:** Makes the intended polish real and stops the same dead-class trap recurring.

### Phone experience (320-430px)

#### CT6-0084 · Guide viewer, film and video pop-ups open under the header and dock

`engineering` · impact 5/5 · effort M

- **Where:** Gallery guide viewer and film dialog (src/pages/GalleryPage.tsx 352-443), Resources video modal (src/pages/ResourcesPage.tsx 386-454); trapped by main's z-10 stacking context (src/App.tsx 819-841)
- **What:** At 375px the guide viewer's Close, Download and Rotate buttons and its '1 / 38' counter sit at y=16, behind the 72px header, so they cannot be seen (only tapping the dark backdrop closes it); the film dialog's close button (top-8) is hidden the same way, and the dock and cog paint over all three.
- **How:** Render each dialog through createPortal(..., document.body) so its --z-modal (90) is no longer capped by main's stacking context, keep useDialogFocus as it is, and pad the top bar with max(1rem, env(safe-area-inset-top)).
- **Why:** A patient who opens a guide today has no visible way to close it.

#### CT6-0085 · Footer legal links are hidden under the dock on every page

`engineering` · impact 4/5 · effort S

- **Where:** src/App.tsx footer (line 872, pb-12) and src/components/MobileNavDock.tsx
- **What:** At the very end of a page the last footer row (Privacy Statement, Cookie Policy, Disclaimer at y 728-764 on a 375x812 screen) sits behind the dock, whose top is at y 717, so those links cannot be tapped; the footer reserves only 48px but the dock needs about 100px.
- **How:** Add pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:pb-12 to the footer.
- **Why:** The clinic's policy links are unreachable on phones today.

#### CT6-0086 · Show the contact form's own plain-English errors and scroll to results

`engineering` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx lines 232 (form), 41-93 (submit), 315-353 (failure box), 387-417 (success card)
- **What:** The form has no noValidate, so the browser's bubble ('Please include an @...') fires first and the clinic's own written messages never show; after sending, the page does not move, so the amber failure box lands below the screen and the success heading 'Message sent.' sits at y=35 under the header and toast.
- **How:** Add noValidate, then after each outcome call scrollIntoView({ block: 'center' }) and focus the alert or success heading (tabIndex -1), make the two rescue buttons w-full on phones, and label the busy state 'Sending...' (re-run the patient-journey gate).
- **Why:** A patient who typed a long message sees clearly what happened and what to do next.

#### CT6-0087 · Home contact card: phone and address are plain text, not links

`engineering` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 779-815
- **What:** The Home contact card's bold phone number is a span, the address is plain text, hours run on as 'Monday - Friday: 8am - 8pm · Saturday: ...', and the 'Contact Us' and 'Full Details' buttons carry the invalid class text-[#10px], which does nothing.
- **How:** In src/pages/HomePage.tsx 779-815 make the number a tel: link and the address a Maps link (both min-h-11), render hours as a two-column list like the footer's, and replace text-[#10px] with text-sm (not text-[11px], which would be smaller than they are now).
- **Why:** On the page a phone visitor reads most, the clinic's number cannot be tapped.

### Tablet, large screens, zoom and print

#### CT6-0088 · Render the guide viewer and video dialogs above the header

`engineering` · impact 5/5 · effort S

- **Where:** src/pages/GalleryPage.tsx lines 360 and 417; src/pages/ResourcesPage.tsx line 393; src/pages/DashboardPage.tsx line 495
- **What:** These dialogs are fixed with z-90 but sit inside <main>, which forms its own z-10 stacking context, so the header (50) and menu (60) paint over them: at 1024 and 2560 the guide's title is under the header and its Close, Download and Rotate buttons and the page counter (all at top-4) cannot be seen at all.
- **How:** Wrap each dialog in createPortal(..., document.body) exactly as DashboardPage already does for the triage report at line 1208, keeping the existing focus trap, and re-check the Escape and backdrop-click handlers.
- **Why:** A tablet visitor currently has no visible way to close or download a guide.

#### CT6-0089 · Add a widths gate: clipping and contrast at seven screen sizes

`engineering` · impact 4/5 · effort M

- **Where:** scripts/ (new audit-widths.mjs); scripts/gates.mjs; scripts/audit-contrast.mjs line 162
- **What:** Every existing audit runs at 1440x1000, 1440x960 or 375x812, so none of the width defects (clipped hero word, cut header buttons, covered menu links, a 2:1 headline accent) can fail a gate.
- **How:** New scripts/audit-widths.mjs (copy the capture template) loading eight pages at 768x1024, 1024x768, 1180x820, 1366x768, 1920x1080, 2560x1440 and 320x256, and once with ct6-settings fontSizeMultiplier 1.5. Fail only on TEXT and INTERACTIVE nodes (a, button, input, h1-h3, p) whose right edge passes the viewport or whose scrollWidth exceeds clientWidth inside overflow-hidden, and on menu links outside the nav's visible box; ignore aria-hidden and pointer-events-none decoration (the footer blobs overhang on purpose); pixel contrast under 4.5:1 over the wallpaper. Ship it as npm run widths (about 56 page loads, like npm run focus) with a 3-size smoke (1024x768, 1366x768, 320x256) inside gates, and plant each defect once to prove the rule fails.
- **Why:** Layout failures are caught before a push instead of by a patient.

#### CT6-0090 · Add a print gate so printed pages cannot regress

`engineering` · impact 4/5 · effort M

- **Where:** scripts/ (new audit-print.mjs); scripts/gates.mjs
- **What:** Nothing tests print, so print rules can regress silently.
- **How:** New scripts/audit-print.mjs using page.pdf at the desktop viewport (1440x900, as a real Ctrl+P) and once at 768 wide, after scrolling the page and also once WITHOUT scrolling (to catch the unrevealed-section trap in #5). Dispatch window.dispatchEvent(new Event('beforeprint')) by hand before page.pdf. Under emulateMedia({media:'print'}) assert with computed styles: menu, header, dock and cog are display:none; no <details> is closed; no heading colour is within 1.5:1 of white; no element in main has computed opacity 0 with text; the visit summary prints alone. Count PDF pages (count '/Type /Page' objects) against budgets set after #5-#23 land (suggested Contact 2, FAQ 4, practitioner 3). Plant each defect once to prove the rule fails.
- **Why:** A print stylesheet that quietly breaks again would put furniture back on patients' paper.

#### CT6-0091 · Let card grids respond to the content column, not the window

`engineering` · impact 4/5 · effort L

- **Where:** src/App.tsx line 841 (main); src/index.css; grids in HomePage, TreatmentsPage, PractitionersPage, ResourcesPage and the footer
- **What:** Grids pick their columns by window width (lg:grid-cols-3) but the room that matters is the content column, which changes with the menu state (full, rail, hidden), so each breakpoint is a guess.
- **How:** Do #4 first (portal the dialogs) and move FaqPage's fixed SpineMotif out of the container. Then mark an inner page wrapper (not <main> itself) as @container and convert card grids to Tailwind v4 container variants (@3xl:grid-cols-2, @5xl:grid-cols-3) one page at a time, proving each with the widths gate (#18). If adopted this supersedes the xl: breakpoint tweaks in #10 and #28.
- **Why:** One rule that is right at any menu state and any zoom, instead of per-width fixes.

### Themes and alternative modes

#### CT6-0092 · Add page-surface tokens and a dark: variant for the four dark themes

`engineering` · impact 5/5 · effort M

- **Where:** src/index.css after the theme blocks (line 227) and beside the short-screen @custom-variant (line 293)
- **What:** Define --card-bg, --card-ink, --card-ink-soft, --card-line, --card-inset, --field-bg, --field-ink and --ground-ink per theme, plus a Tailwind v4 custom variant so any class can say dark:bg-... for Midnight, Ocean, Forest and Graphite. The dark themes recolour only the menu today.
- **How:** @custom-variant dark { @media screen { &:where(:is([data-app-theme=midnight],[data-app-theme=ocean],[data-app-theme=forest],[data-app-theme=graphite]) *) { @slot; } } } (the screen wrapper keeps print light). Starter values: card rgba(15,23,42,.9), ink #e8eef6, soft #a9b6c8, line rgba(148,163,184,.22). Variants sort after plain utilities, so the layer law holds with no !important.
- **Why:** Every dark-card item below depends on this one small, testable foundation.

#### CT6-0093 · Run the contrast gate on all nine themes, the plain ground and film text

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs lines 312-327 (default and Midnight only) and its 'over photos (not judged)' rule
- **What:** Seven looks and the None ground are never contrast-measured, and text over the wallpaper is skipped ('over photos (not judged)'). Live failures seen: FAQ section labels such as 'GETTING STARTED' (FaqPage.tsx line 71, teal-600 on the emblem ring) about 1.7:1; Home 'We look for what is actually causing the problem' (HomePage.tsx line 271, slate-400 on the grey skewed band) near-invisible, and its heading 'How treatment works.' (text-slate-50 on the same band) is marginal; Contact's heading with Background None.
- **How:** In scripts/audit-contrast.mjs (lines 312-327) loop the look ids from the shared theme list (#52), add an activeWallpaper:'none' pass, and judge text flagged as over media with a per-line pixel method instead of skipping it. That method is not in the repo (it is the scratch audit-contrast-pixels.mjs from earlier work): add it as scripts/audit-contrast-pixels.mjs and call it from gates.mjs. Fix the Home and FAQ failures in the same change by measuring against the real band and ring colours, and re-measure the Home heading too.
- **Why:** A clean gate number only covers what it measured, and these were not being measured.

#### CT6-0094 · Make a nine-themes contact sheet for the founder to approve

`engineering` · impact 3/5 · effort S

- **Where:** New scripts/shots-themes.mjs (modelled on the capture script); npm run shots:themes
- **What:** One image per run: nine themes by Home, Contact and Treatments at 1440 and 375, stitched into a sheet.
- **How:** Seed ct6-settings.appTheme per run, take the screenshots, stitch them with a canvas in a second page (the project's own decode method), write to a scratch folder.
- **Why:** Dark-card work can be judged by eye before anything ships.

### Accessibility as experience

#### CT6-0095 · Contrast gate misses phones, large text and the moving film

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs (measureGround l.215-243, viewports l.162 and l.312), scripts/gates.mjs
- **What:** The gate takes one median ground colour per page at 1440x1000 only, never at 375px and never with text size raised, so text over a lighter or darker part of the film passes and clipped headings go unseen. Add a 375px pass, a 150%-text pass that also reports overflow and clipped text, and ground sampled under each element at three film times.
- **How:** Run runPass with a mobile context and {fontSizeMultiplier:1.5}, pause the video at three currentTime values, sample each text node's own rectangle as audit-focus does, and fail on scrollWidth greater than clientWidth or text clipped by overflow:hidden.
- **Why:** The biggest real defects found here (clipped headings at 150%, faint text on the film) are invisible to today's gate.

### Performance and perceived speed

#### CT6-0096 · Load the settings panel, idle screen and canvas wallpapers only when used

`engineering` · impact 4/5 · effort M

- **Where:** src/App.tsx imports at lines 56-68; src/components/SettingsPanel.tsx (65KB source), WallpaperCanvas.tsx (24KB), Screensaver.tsx (17.6KB), PolymetricField.tsx (5.9KB)
- **What:** About 110KB of source (SettingsPanel 65KB, WallpaperCanvas 24KB, Screensaver 17.6KB, PolymetricField 6KB) sits in the entry for things that are closed, idle or unused by default. Lazy-load them without changing behaviour.
- **How:** First move the <style> block from SettingsPanel into src/index.css (unlayered, as its comment requires) and re-run the contrast gate. Then keep a small stub in the entry that renders the gear, the Clean View 'Settings' tab and the 'open-settings' listener, importing the panel on first press. Render WallpaperCanvas inside Suspense only when activeWallpaper is a canvas type. Split the Screensaver's idle timer from its view and import the view only when the timer first fires, because the timer must keep counting. Confirm the build output shows the entry shrinking.
- **Why:** A smaller entry to download and parse; JS long tasks totalled 5.4-6.8s at 4x CPU on Home.

#### CT6-0097 · Add a performance budget to the npm run gates command

`engineering` · impact 4/5 · effort M

- **Where:** scripts/gates.mjs (new scripts/audit-perf.mjs); scripts/audit-honesty.mjs
- **What:** Nothing stops a regression such as a new 2400px hotlink, a thirteenth font file or 300KB more JavaScript. Add scripts/audit-perf.mjs to npm run gates with deterministic checks only.
- **How:** Rules: entry JS gz at most 200KB (currently 182KB), at most 3 font requests on Home, no third-party image host on Home, Treatments and Team, Home transfer under 700KB before the film, and a src/ grep banning images.unsplash.com and osteopathyandwellbeing.co.uk/wp-content. Sequence the grep and image-host rules after the self-hosting items, and exempt the youtube-nocookie embed. Gzip bodies inside the script. Report LCP and frame timings as information only, not as a failing rule. Plant-test every rule with a throwaway src/__probe.ts, as the project law requires.
- **Why:** Keeps every other item in this list from quietly undoing itself.

#### CT6-0098 · Keep the page frame alive between pages instead of rebuilding it

`engineering` · impact 4/5 · effort L

- **Where:** src/App.tsx lines 1173-1175 (Routes keyed by pathname containing <Route element={<Layout/>}>), 705-861 Layout, 113 shellHasAppeared workaround
- **What:** Layout sits inside the keyed Routes, so each click tears down and rebuilds the sidebar, header, footer, the three <video> logos and PulseRibbon (probe-motion: the sidebar element is NEW after every navigation and the ribbon animation restarts). Render Layout once and key only the page inside <main>.
- **How:** Make Layout a plain wrapper taking children; move <AnimatePresence mode='wait'><Routes key=...> into <main>; keep the focus-to-main effect. The sidebar-active layoutId marker can then glide, and the exit fade can overlap the entrance.
- **Why:** Less work per click, no restarting logo videos, and a calmer feeling navigation.

#### CT6-0099 · Split library code into its own long-cached chunks

`engineering` · impact 3/5 · effort S

- **Where:** vite.config.ts (no build.rollupOptions); dist/assets/index-*.js 575KB raw, 182KB gz
- **What:** React, react-dom, motion and react-router share one file with the app code, so every deploy hands returning visitors a brand-new 182KB gz file even when one sentence changed. Add manualChunks for three stable chunks.
- **How:** manualChunks(id){ if(!id.includes('node_modules')) return; if(/[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'; if(id.includes('motion')) return 'motion'; if(id.includes('react-router')) return 'router'; } using exact package names only; afterwards confirm recharts stays out of the entry.
- **Why:** After a deploy, returning visitors re-download about 100KB gz of app code instead of 182KB, and the libraries download in parallel.

#### CT6-0100 · Don't ship the door and film code to returning visitors

`engineering` · impact 3/5 · effort S

- **Where:** src/App.tsx lines 62-63 (IntroPage 29KB and IntroVideo 7KB source, imported statically) and 1082-1103 (seenThisVisit)
- **What:** Returning visitors never mount either component but still download and parse them. Lazy-import both only when !seenThisVisit(...); the emblem's REPLAY_INTRO_EVENT imports them on demand.
- **How:** IntroVideo imports useInertBehind from IntroPage, so move that hook to its own file first.
- **Why:** A lighter entry for everyone who has already been through the door this visit.

### Brand system and collateral

#### CT6-0101 · Show the emblem in the phone top bar on every page

`brand` · impact 4/5 · effort S

- **Where:** src/App.tsx header (mobile branch, lines ~474-500); screenshots home-p-1.jpg, contact-p-1.jpg
- **What:** At 375px the top bar is menu, hide-menus eye, a squeezed search pill (about 76px wide, placeholder clipped so it looks empty), palette, bell and fullscreen. There is no emblem and no name on any phone page unless the drawer is opened. Add a 32px still emblem linking to Home beside the hamburger.
- **How:** In the isMobile block add <Link to="/" aria-label="Osteopathy & Wellbeing @CT6, home"><Logo size={32} still /></Link> inside a p-1.5 hit area. Let the search wrapper take min-w-0 and collapse to a 40px icon that expands on tap, since its text is already unreadable at this width. Re-run the phone journey and focus gates.
- **Why:** Patients on phones, the majority audience, currently cannot tell whose site they are on after the first screen.

#### CT6-0102 · Put the practice name and breathing room on the entrance door

`brand` · impact 4/5 · effort S

- **Where:** src/components/IntroPage.tsx lines ~419-443 (emblem block); screenshots door-d.jpg, door-p.jpg
- **What:** The door, the first screen of a first visit, shows the emblem about 18px from the top edge at 1440x900 and no readable clinic name. The only name is the aria-hidden 11px monospace list at xl widths, absent on phones. Add the name under the emblem and give the emblem real top clearance.
- **How:** Add <p className="font-display font-medium text-white text-lg md:text-xl">{CLINIC.name}</p> between the emblem and the Herne Bay chip, solid white so contrast stays above 4.5:1 over the moving backdrop. Raise the content wrapper's top padding (py-8 to pt-12 on short-screen) so the emblem clears the edge.
- **Why:** The visitor's first impression names no one; the door should say who is speaking.

#### CT6-0103 · Add a real print stylesheet so Ctrl+P prints a clean page

`layout` · impact 4/5 · effort M

- **Where:** src/index.css (new unlayered @media print block); src/App.tsx shell; interacts with PRINT_CSS in src/pages/DashboardPage.tsx
- **What:** Add a real print stylesheet so Ctrl+P prints a clean page. The built CSS has zero @media print rules (only the Recovery Tools summary adds its own while a summary exists), and a print capture of /contact shows the header bar, dock and wallpaper printing. Add an unlayered print block: hide aside, header, MobileNavDock, ListenButton, settings cog, screensaver and wallpaper; black on white; flat 1px grey cards with break-inside: avoid; external URLs written out after body links; a print-only letterhead (emblem, name, address) at the top and a phone, web and company-number line at the foot. Define the missing .no-print and .print-only helpers (neither exists; item 32 needs them).
- **How:** Unlayered rules with !important where inline styles exist (main has an inline style). Keep the Dashboard's body > :not(#visit-summary-print) rule winning. Use the mono emblem as an inline SVG (needs item 0) so it prints without background graphics. Give the Print Studio (item 9) an opt-out class on <html> that switches the letterhead, link-URL and card rules off, or every printed card gets a second letterhead on top. Gate: do not bolt this onto audit-contrast. Add a small print check to audit-journey instead: page.emulateMedia({media:'print'}), then assert aside, header, dock and cog are display:none, body background is white and the letterhead is visible.
- **Why:** Patients print directions, FAQs and treatment pages to bring to appointments; today the result is unreadable.

#### CT6-0104 · Rebuild the share image in the brand font, with address and phone

`graphics` · impact 4/5 · effort M

- **Where:** public/og-image.png (+ new og-image-square.png); index.html lines 62-65 and 72
- **What:** The 1200x630 card sets the name in a system sans, not Outfit; the emblem carries a black drop shadow; it lists only 'Osteopathy · Acupuncture · Sports Massage' while the page description lists five services; and it has no address, phone or web address. Redraw it with the flat emblem, Outfit, the one descriptor line, and '180 High Street, Herne Bay · 01227 366473 · osteopathyandwellbeing.co.uk' at 28px or larger. Centre the layout so a square crop keeps the emblem and name, and add a 1200x1200 second og:image.
- **How:** Generate from an SVG template with the CLINIC constants so the address can never drift. Keep each file under 300KB (WhatsApp's limit). Rename to og-image-v2.png so already-cached link previews refresh.
- **Why:** This card is what every WhatsApp, Facebook and SMS share of the site shows, and it currently tells a stranger nothing about where the clinic is.

#### CT6-0105 · One BrandLockup component with horizontal, stacked and mark-only forms

`brand` · impact 4/5 · effort M

- **Where:** New src/components/BrandLockup.tsx; replaces src/App.tsx lines ~205-223 (sidebar), ~876-879 (footer), src/components/Screensaver.tsx lines ~305-310
- **What:** Three hand-built lockups disagree: sidebar is 15px bold tight with a 10px letter-spaced second line; footer is one 2xl medium line that wraps at 1440 leaving 'Osteopathy &' dangling over 'Wellbeing @CT6'; the screensaver is another size again; the door has none. Define one spec (Outfit weight, tracking, line break after 'Wellbeing', '@CT6 · Herne Bay' second line, nowrap so '@' never leaves 'CT6') and render it everywhere from CLINIC.name.
- **How:** BrandLockup takes layout='horizontal'|'stacked'|'mark', size and tone ('onLight'|'onDark'), and uses Wellbeing&nbsp;@CT6. The footer adopts the sidebar form, the door and the print letterhead adopt stacked. Run the contrast and focus gates after.
- **Why:** The name is the brand; at the moment it is typeset four ways and breaks badly in the footer.

#### CT6-0106 · Create an unlisted Print Studio route for all printable collateral

`feature` · impact 4/5 · effort M

- **Where:** New src/pages/PrintStudioPage.tsx; route /print in src/App.tsx pages map; STATIC_META entry (noindex) in src/components/PageMeta.tsx; Disallow line in scripts/generate-seo.mjs robots text; README
- **What:** Create an unlisted Print Studio route (/print) for all printable collateral: one noindex page, not in the menu or sitemap, listing each printable template with a Print button, a paper-size note and a plain reminder ('Margins: None, tick Background graphics, Scale 100%'). Each template is a React component drawn as an mm-sized sheet with its own @page size, built only from CLINIC and the data files.
- **How:** Add the page as a lazyWithRetry route in the pages map in src/App.tsx. Add a STATIC_META entry (noindex) in PageMeta.tsx (without one the route titles itself 'Page not found') and a label in its sectionLabels so the breadcrumb data does not publish the raw segment. Add a Disallow line in generate-seo.mjs's robots text and mention the address in the README. While the route is mounted, set a class on <html> (for example print-studio) that switches OFF item 3's global letterhead, link-URL and flat-card rules, otherwise every printed card gets a second letterhead. Inject @page { size: 85mm 55mm; margin: 0 } (or A4, A5, DL) only for the template on screen. Use mm and pt units so the text-size setting cannot scale a printed card. Needs no server.
- **Why:** It lets reception print cards, signs and letters from the live site, with details guaranteed to match the site.

#### CT6-0107 · Rebuild apple-touch, 192, 512 and maskable icons from the master, one navy

`graphics` · impact 4/5 · effort M

- **Where:** public/apple-touch-icon.png, pwa-192x192.png, pwa-512x512.png, pwa-maskable-512x512.png; vite.config.ts manifest.icons (lines 48-70)
- **What:** All four are opaque RGB rasters lifted from a film frame: pure-black corners (#000) and a soft vignette on three, JPEG-style noise visible at 512, and a maskable icon on #0a111f. Meanwhile manifest background_color is #020617 and theme_color is #0f172a, so Android's splash shows a visible box around the icon. Redraw from the SVG master with crisp edges, one background (#0f172a), the emblem at about 76% on touch and 66% inside the maskable safe circle, and add a white monochrome icon for Android themed icons.
- **How:** Generate at exact pixel sizes with the asset script, set manifest background_color equal to the icon background, and add purpose: 'monochrome' as a fourth icon entry.
- **Why:** A patient who adds the clinic to their phone sees this icon every day, and it is currently soft and mismatched.

#### CT6-0108 · Generate a share card and static page head for each treatment and person

`seo` · impact 4/5 · effort L

- **Where:** scripts/generate-seo.mjs; dist output; public/.htaccess RewriteCond near the SPA fallback; server.ts; src/data/index.ts
- **What:** Generate a share card and a static page head for each treatment (14) and person (6). At build, write a copy of the app shell per route with that route's title, description, canonical and og tags, plus a 1200x630 card per route: emblem, the title or name and role from the data, 'Herne Bay, Kent'. No photos. A shared link to Sports Massage or to Adrian Hatcher then shows its own preview instead of the homepage card.
- **How:** Write the copies to a folder that is not a site address, for example dist/_share/treatments-osteopathy.html, never dist/treatments/osteopathy.html. In public/.htaccess add, before the SPA fallback: RewriteCond %{DOCUMENT_ROOT}/_share/$1-$2.html -f then RewriteRule ^(treatments|practitioners)/([a-z0-9-]+)$ /_share/$1-$2.html [L]. Add a matching app.get in server.ts ahead of the SPA fallback. Keep the .html extension so the no-cache header applies. generate-seo.mjs only strips the noindex staging guard from dist/index.html today, so apply the same strip to every copy on build:live. Put the 20 cards under public/share/. Re-run the simulated-deploy test from the project notes.
- **Why:** Word-of-mouth shares are how a local clinic grows, and each share should show the page that was actually sent.

#### CT6-0109 · Make the emblem a true circle, not a grey-cornered square tile

`visual` · impact 3/5 · effort S

- **Where:** src/components/Logo.tsx lines ~119-131 (rounded-[28%], border-2 border-teal-500/30)
- **What:** Make the emblem a true circle, not a grey-cornered square tile. The emblem is a circular medallion, but Logo.tsx forces it into rounded-[28%] with border-2, so the sidebar, footer, door and screensaver each show an app-icon tile with the photographic grey corners visible. Interim fix before the SVG master exists; after it, render on a transparent ground and give the variant prop a real job (light, dark, mono).
- **How:** In src/components/Logo.tsx use rounded-full, put scale-[1.12] on the img and video (the disc is about 88% of the frame, so 1.12 to 1.14 fits it to the circle and keeps the rim; 1.2 clips it), and replace the 2px teal border with a 1px ring. Check frames at 2s, 5s, 8s and 12s of logo-mark.mp4: the disc stays put while the emblem inside animates. Decide once whether the screensaver's extra rounded-[2.5rem] frame stays, and re-run the focus audit because the replay button's focus-visible rounding changes.
- **Why:** The mark reads as the clinic's own medallion rather than a generic app icon.

#### CT6-0110 · Turn the wordmark into a Home link and give the emblem a proper name

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx lines ~205-223 (sidebar) and ~876-879 (footer); src/components/Logo.tsx aria-label
- **What:** Turn the wordmark into a Home link. In the sidebar header and the footer the emblem is a button reading 'Play the introduction film again' (the second Tab stop, after the skip link), and the name beside it is a plain span, so nothing logo-shaped goes Home. Keep the replay on the emblem and wrap the name in <Link to="/" aria-label="Osteopathy & Wellbeing @CT6, home">.
- **How:** Teal underline on hover; the global two-band focus ring already applies. The emblem already carries title and aria-label, so nothing to add there; the collapsed sidebar shows only the emblem and the HOME nav item is still there. The new link adds one Tab stop on every page, so run npm run focus (not the journey gate, which does not Tab) and add the link to its groups if it enumerates stops.
- **Why:** Clicking the name to get home is what everyone expects, and the film button should not be the first thing announced.

#### CT6-0111 · Brand the 'This page didn't load' error card

`brand` · impact 3/5 · effort S

- **Where:** src/components/ErrorBoundary.tsx lines ~60-119
- **What:** The failure screen is an anonymous slate card with a red alert icon: no emblem, no clinic name, no address. A patient who lands here cannot tell whose site it is. Add an inline-SVG emblem (not an <img>, since assets may be what failed), the full name, the address and opening hours, above the existing Call button.
- **How:** Inline the SVG path and the CLINIC strings, with no lazy imports and no router, matching the file's own rule that nothing here may depend on what has just failed. Keep the Technical details disclosure.
- **Why:** The one screen shown when everything breaks should still look like the clinic and still point to the phone.

#### CT6-0112 · Show the brand while the page code loads, and in the no-JavaScript card

`brand` · impact 3/5 · effort S

- **Where:** index.html lines 166-177 (<noscript> and <div id="root">)
- **What:** Before the first JavaScript arrives the body is empty, and the noscript card is plain text with no emblem. Put a static lockup (emblem as a small inline SVG, the name, same navy as the door) inside #root, replaced when createRoot mounts, and add the emblem to the noscript card.
- **How:** Inline SVG of 2KB or less. Fade in only over nothing, as the project's boot-splash lesson says, so the intro film's black first frame follows without a flash. Do not reference external files from inside the splash.
- **Why:** On slow coastal 4G the first thing a patient sees should be the clinic, not a blank page.

#### CT6-0113 · Offer 'Save our number' as a downloadable contact card

`feature` · impact 3/5 · effort S

- **Where:** New public/clinic.vcf written at build from CLINIC; public/.htaccess (AddType text/vcard .vcf); button on src/pages/ContactPage.tsx beside the telephone card
- **What:** A vCard with name, organisation, phone, email, address and website, plus a 'Save our number to your phone' button on Contact and a second QR for the printed card. Works offline once downloaded.
- **How:** Generate the file in generate-seo.mjs so it reads CLINIC, not retyped values. Use text/vcard and version 3.0 for the widest support. Keep it out of the sitemap.
- **Why:** Older patients rarely copy a number by hand, and saving it puts the clinic's name on their phone.

#### CT6-0114 · Put the letterhead on the Recovery Tools printed summary

`brand` · impact 3/5 · effort S

- **Where:** src/pages/DashboardPage.tsx PRINT_CSS and the #visit-summary-print block (lines ~1208-1273)
- **What:** The only printed sheet today is plain Arial, headed 'Notes for my appointment', with the clinic name and address buried in a paragraph and no emblem, phone or web address. Add the mono emblem top right, Outfit headings (already self-hosted, with Arial as fallback), and a fixed footer with name, address, phone and URL. Keep the line saying these are the patient's own notes, not a clinical record.
- **How:** Emblem as inline SVG so it prints without background graphics; footer position: fixed inside the @media print block; keep the 12pt body size and black-on-white rule.
- **Why:** This page is already handed to the practitioner, so it should look like part of the same paperwork.

#### CT6-0115 · Add 'Print this page' to Locations, FAQ, treatment and practitioner pages

`feature` · impact 3/5 · effort S

- **Where:** src/pages/LocationsPage.tsx, FaqPage.tsx, TreatmentDetailPage.tsx, PractitionerDetailPage.tsx
- **What:** A secondary text button with a printer icon at the foot of each page, calling window.print() and tracked like the Dashboard's print button. It becomes useful once the global print stylesheet exists.
- **How:** Use the existing teal outline button style, label 'Print this page', and hide it in print with .no-print. Ensure it keeps the 44px target and the two-band focus ring.
- **Why:** Older patients look for a visible Print button rather than knowing Ctrl+P.

#### CT6-0116 · A /brand page: files, clear-space diagram, palette, fonts, dos and don'ts

`brand` · impact 3/5 · effort M

- **Where:** New lazy route /brand (noindex) plus public/brand/ downloads; src/components/PageMeta.tsx entry; robots Disallow
- **What:** Add a /brand-guide page (lazy route, noindex, not in the sitemap) for the clinic, printers and designers: emblem files on white, navy and grey; the clear-space rule (height of the 't' on all sides); minimum sizes (24px on screen, 12mm in print); what never to do (stretch, rotate, recolour, add glow or shadow, place on a busy photo); palette swatches with hex and contrast ratios; Outfit and Inter with links to the self-hosted files in /fonts; the name spelling rule; and a table of where each emblem form appears.
- **How:** Name the route /brand-guide, not /brand, because the downloads live in public/brand/ (items 0, 11, 16, 37, 45, 53). Add the PageMeta entry (noindex) plus a sectionLabels entry, and a Disallow line in generate-seo.mjs. Express serves static files with redirect:false so a bare folder is unreliable there too; the same shadowing rule applies to item 14, which is why its copies go in _share.
- **Why:** Anyone producing a leaflet, sign or signature can get it right without asking the founder.

#### CT6-0117 · Generate QR codes at build time for book, review and site

`feature` · impact 3/5 · effort M

- **Where:** New scripts/generate-qr.mjs hooked into npm run build; outputs public/brand/qr-book.svg, qr-review.svg, qr-site.svg
- **What:** Vector QR codes pointing at /book, /review and the home page on the clinic's domain. Black on white with a four-module quiet zone, error correction M, no emblem laid over the centre, and the address always printed in words beneath for patients who will not scan.
- **How:** Add a small dev dependency (qrcode) and a decode check in the audit using jsqr to prove each code reads back the expected URL. Never colour them teal on navy; low contrast fails on older phones. This adds a package, but the static host is unaffected.
- **Why:** Printed pieces then link to booking and reviews reliably, and the codes can be reused in every template.

#### CT6-0118 · A branded offline page that still shows the phone number

`feature` · impact 3/5 · effort M

- **Where:** New public/offline.html; vite.config.ts workbox section (lines ~72-136)
- **What:** A branded offline page that still shows the phone number. With no connection the browser shows its own error. Add a standalone /offline.html with inline CSS and the inline emblem: name, address, tap-to-call number, opening hours and a Try again button. It works only after a first online visit has installed the service worker.
- **How:** Either switch VitePWA to injectManifest with a small src/sw.ts: precacheAndRoute(self.__WB_MANIFEST), registerRoute(request.mode === 'navigate', new NetworkOnly()), setCatchHandler returning matchPrecache('/offline.html'); or keep generateSW and add a runtimeCaching entry for navigations with handler NetworkOnly and a handlerDidError plugin. Add offline.html through additionalManifestEntries. Either way the navigation route is NetworkOnly and index.html is still never cached. Write the page at build from CLINIC (generate-seo.mjs reads clinic.ts with regexes today; extend that, do not import the .ts). Then re-run the stale-deploy simulation and change its check to 'the navigation route is NetworkOnly and nothing but offline.html is ever served from cache'. Do this last.
- **Why:** A patient with a bad signal who needs the number should get it, branded, instead of an error.

#### CT6-0119 · Download guides with a clinic details strip, not a bare image

`feature` · impact 3/5 · effort M

- **Where:** src/pages/GalleryPage.tsx lines ~196-209 (download); src/data/resources.ts PDFs entry
- **What:** Download saves the raw WebP as ct6-patient-guide-N.webp with no clinic name, phone or web address, so a guide pinned at a surgery or sent to a friend cannot be traced back. Composite a footer strip (emblem, name, address, phone, URL, small QR) onto a canvas from CLINIC and download a PNG named osteopathy-wellbeing-ct6-patient-guide-<n>.png. Offer the same as 'Print this guide'.
- **How:** Draw the strip beneath the artwork rather than over it. Check the 38 shown guides first: any that already print an address must not be shown with a second, conflicting one.
- **Why:** Spread of a guide should carry the clinic's correct details, never the wrong address the withheld guides once printed.

#### CT6-0120 · A brand-consistency gate in npm run gates

`engineering` · impact 3/5 · effort M

- **Where:** New scripts/audit-brand.mjs; scripts/gates.mjs; README
- **What:** A brand-consistency gate in npm run gates. scripts/audit-brand.mjs checks: each manifest icon exists at its declared pixel size (read the PNG header); the share image is 1200x630 and under 300KB; apple-touch is 180x180; manifest theme_color equals index.html's; favicon.svg parses; every <link rel=icon> target exists in dist; each print template declares an @page size; each QR code decodes to its URL.
- **How:** Leave the name-spelling rule to audit-honesty (item 39) and the manifest-description comparison to audit-honesty (item 30). Plant a defect for each rule (wrong size, mismatched colour, missing file) and confirm exit 1 before trusting it, as the project's testing law requires. Run it after the build step in gates.mjs and add it to the README's table of checks (the README still says five).
- **Why:** Brand drift is invisible until a patient notices; a gate catches it before a push.

#### CT6-0121 · Replace the soft emblem-poster heroes with a crisp SVG emblem pattern

`graphics` · impact 3/5 · effort M

- **Where:** src/pages/PractitionersPage.tsx lines ~143 and ~305; TreatmentsPage.tsx ~296 and ~363; LocationsPage.tsx ~205; HomePage.tsx ~693 (emblem-field/rows/grid .jpg)
- **What:** Give the six decorative medallion-grid heroes a vector version of the same look. They use 1280x720 JPEG film stills (PractitionersPage 143 and 305, TreatmentsPage 296 and 363, LocationsPage 205, HomePage 693) that go soft on retina screens and on phones, where object-cover scales the still up.
- **How:** After item 0 exists, build the tile from the SILVER master (gradients), not the flat white mark, so the relief look stays. Apply it as background-image on the same container with the same opacity and gradient overlays, and keep the slow scale transitions and HomePage's grayscale-to-colour hover, which a plain background swap would lose. Leave the JPEGs in /video: the wallpaper picker and Locations (line 40) still use them. Watch the weight (use one repeating tile or <symbol>/<use>; 40 gradient discs can outweigh a 47KB JPEG) and re-run the contrast gate.
- **Why:** Sharper, lighter hero backgrounds that look deliberate rather than low-resolution.

### New sections, pages and features

#### CT6-0122 · Wire every new page into titles, breadcrumbs, sitemap and the audits

`engineering` · impact 4/5 · effort S

- **Where:** src/components/PageMeta.tsx STATIC_META; src/components/Breadcrumbs.tsx SECTIONS (line 28); scripts/generate-seo.mjs staticRoutes; scripts/audit-contrast.mjs PAGES; scripts/audit-focus.mjs GROUPS; public/.htaccess and server.ts redirects
- **What:** Every new page must be wired in once, in the same change: the <Route> and lazyWithRetry import in App.tsx; PageMeta STATIC_META (a missing page is titled 'Page not found' and noindexed) and the sectionLabels in PageMeta's breadcrumb JSON-LD; Breadcrumbs SECTIONS (line 28; a miss shows a 'Page not found' crumb) and getBreadcrumbLabel (its default title-cases the path); scripts/generate-seo.mjs staticRoutes; one entry each in scripts/audit-contrast.mjs PAGES and scripts/audit-focus.mjs GROUPS; and audit-journey if the page is on a patient path.
- **How:** Do it as a checklist in the README 'Where to change things' table. Add old-address redirects (.htaccess and server.ts) only for addresses the old site really had: /privacy-statement-uk, /cookie-policy-uk, /disclaimer. Keep any kiosk or unlisted page out of the sitemap. Run npm run gates before every push.
- **Why:** Each of these omissions has already caused a silent fault on a shipped page.

#### CT6-0123 · Add a confirmed-facts register so unknowns say 'ring us', never a guess

`engineering` · impact 4/5 · effort M

- **Where:** New src/data/clinicFacts.ts; scripts/audit-honesty.mjs (new rules); every new page below that states parking, access, fees, durations, forms or cancellation
- **What:** Each fact the clinic has not yet supplied (parking, step-free access, fees, appointment length, forms, cancellation, days worked) gets an entry with value, confirmedBy and confirmedOn; pages render the value or 'Ring 01227 366473 to ask'. The honesty audit then fails if those words appear in a page outside the register or an entry has a value but no confirmedOn.
- **How:** Plant the defect first (a stray 'free parking' string in a throwaway src/__probe.ts) and watch the rule fail before trusting it, as the project's own lessons require; the contrast and focus audits are unaffected.
- **Why:** Eight new pages depend on facts nobody has confirmed, and this stops any of them being quietly invented.

### Engineering that protects design quality

#### CT6-0124 · Self-host the clinic's 15 website photos before the domain moves

`engineering` · impact 5/5 · effort M

- **Where:** Treatments, Treatment detail, Practitioners, Practitioner detail; src/data/index.ts image fields, src/pages/TreatmentsPage.tsx header img (~line 80), public/images/, index.html, vite.config.ts
- **What:** Copy the 14 distinct photos hot-linked from osteopathyandwellbeing.co.uk/wp-content/uploads/... (six practitioner portraits and eight treatment images; the banner at TreatmentsPage.tsx:70 repeats the osteopathy image 4590922.jpg) into public/images as webp and point the data at the local paths, before the domain moves to this site. Once this site answers on that domain the old WordPress uploads folder is gone, so every portrait and treatment card would break (and public/.htaccess answers unknown paths with the app shell, so it would not even 404 cleanly).
- **How:** A one-off, hand-run scripts/fetch-remote-images.mjs downloads each URL once, converts it with the ffmpeg already on the founder's machine to webp at 1400px or less, writes public/images/people/<id>.webp and public/images/treatments/<id>.webp, and rewrites the image fields in src/data/index.ts with a line-based edit (the file has mixed line endings). TreatmentsPage.tsx:70 should read the osteopathy entry's image instead of repeating the URL. A new honesty rule then fails any wp-content URL left in src. The five Unsplash treatment images and the two on the Home page belong to the image-register item (#16). Keep the original file names in a short credits note and ask the clinic for full-size originals when convenient.
- **Why:** Launch day points the clinic's own domain at this host, which retires WordPress and its uploads folder, so every portrait and treatment photo would turn into a broken image the moment the site goes live.

#### CT6-0125 · Add a dead-class audit: every class written must exist in the built CSS

`engineering` · impact 5/5 · effort M

- **Where:** scripts/audit-classes.mjs (new), wired into scripts/gates.mjs after the build; fixes in ToastSystem.tsx, Skeleton.tsx, SettingsPanel.tsx, DashboardPage.tsx, TreatmentsPage.tsx, PractitionersPage.tsx, DashboardPage.tsx
- **What:** Compare every Tailwind class the code writes with the selectors in dist/assets/*.css and fail on any that match nothing. A first scan found real ones, all confirmed absent from the built stylesheet: shadow-3xl (six panels; Tailwind stops at shadow-2xl), shadow-premium-sm (ToastSystem.tsx:149), border-border (Skeleton.tsx:11), truncate-multiline (ToastSystem.tsx:176) and animate-in/fade-in/slide-in-from-* (SettingsPanel.tsx x4, DashboardPage.tsx:331).
- **How:** Read candidates only from className=/class= values, cn()/clsx() arguments and string values in data arrays that end up in a className (HomePage's action.color); keep only tokens that look like utilities (contain - : [ or /). Match each against the built CSS after escaping it the way CSS does (: / [ ] . % # etc.), allow marker classes that have no rule on purpose (group, peer, focus-inset, reduce-motion), print file:line like audit-honesty does, wire it into gates.mjs after the build, and plant a fake shadow-9xl first to prove the gate fails. Repairs go through their own items: shadow tokens (#40) and the motion kit (#42); border-border becomes border-slate-200; remove truncate-multiline rather than implement it, because a line clamp would cut the opening-hours toast short.
- **Why:** A class that matches nothing fails silently (the page just lacks the depth or entrance its author meant) and the honesty audit only knows six invented colour steps.

#### CT6-0126 · Add npm run launch-check: a plain red/green list for launch day

`trust` · impact 5/5 · effort M

- **Where:** scripts/launch-check.mjs (new), package.json, README 'Launch day'; reads dist/, src/data/clinic.ts, public/.htaccess, server.ts
- **What:** One command that reports, in plain English, whether a build:live build is ready: noindex guard gone, canonical, og:url, sitemap and robots all on osteopathyandwellbeing.co.uk, no image or script loaded from another site, the three CLINIC.policies addresses showing a real page rather than the site's own 'Page not found', every old WordPress address in public/.htaccess and server.ts answering 301 to a page that is in the sitemap, and og-image.png exactly 1200x630 (it is today, so this guards against regression).
- **How:** Reuse the canonical and sitemap-host code already in audit-honesty.mjs (~lines 292-320). Check the policy addresses in a real browser, not with fetch, and fail if the page says 'Page not found' or has only a heading (the README says the clinic's current privacy page shows only its heading). CONTACT_WEBHOOK_URL lives in the host's settings: read the live /api/health contactReady value when given the live address, and print 'cannot tell from here' otherwise, rather than reading a local .env. Parse the RewriteRule lines (or the single redirect list from #48) and finish with READY or NOT READY plus the single next thing to do.
- **Why:** Launch day is seven separate steps in README prose today, and any one forgotten (noindex left in, webhook unset, an empty policy page) stays invisible until a patient or Google runs into it.

#### CT6-0127 · Add a visual-regression suite with committed baselines for every page

`engineering` · impact 5/5 · effort L

- **Where:** scripts/visual.mjs and tests/visual/baselines/*.png (new); package.json scripts visual and visual:update; scripts/gates.mjs
- **What:** Photograph all 15 routes at 375, 768 and 1440 wide (plus Midnight on four pages and a print render of Contact and Locations) and compare against a baseline taken from the last good build, failing above about 0.1 percent changed pixels and writing a red-highlight diff image for each failure.
- **How:** Do not commit the PNGs: lossless full pages (Home alone is 12,328px tall at 1440) would add tens of MB per update, and Windows Edge baselines never match a Linux CI browser. 'npm run visual:baseline' builds the current commit into a temp folder and photographs it on this machine; 'npm run visual' photographs the working tree and diffs against it (pixelmatch and pngjs as devDependencies, the same capture code that made the shots folder). Seed ct6-settings with screensaverDelaySeconds 3600 and reduceMotion true plus the two entrance flags, but leave activeWallpaper at its default 'video': reduceMotion already swaps the film for its still poster (VideoBackground.tsx), which is what a visitor sees. Fix the clock with page.clock (the footer year and today's opening hours change), mask <video> and iframes, stub the remote Unsplash and wp-content image requests (or wait for #0), and wait for document.fonts.ready and a scroll pass.
- **Why:** Every earlier visual fault (crystal-glass backgrounds, the 1px holographic padding, clipped focus rings) was found by eye weeks after it landed; a pixel diff shows the breakage the day it is made.

#### CT6-0128 · Make the browser audits run anywhere: playwright-core plus one shared helper

`engineering` · impact 4/5 · effort S

- **Where:** scripts/audit-contrast.mjs (loadChromium ~line 55), audit-focus.mjs (~line 60), audit-journey.mjs (~line 24), package.json, new scripts/lib/browser.mjs
- **What:** Add playwright-core to devDependencies and move the duplicated pieces into one module: the loadChromium() fallback that points at C:/Users/darre/.../DEFROST-WORLD/node_modules, the hard-coded channel 'msedge', the GATES = ['SKIP INTRO', ...] door-clicker, the revealAll scroll, freePort, and the ct6-* storage seeding.
- **How:** launchBrowser() tries the bundled Chromium, then the chrome channel, then msedge, and honours a CT6_BROWSER variable; each audit imports it and the second hard-coded project path disappears.
- **Why:** Three of the gates quietly depend on a different project's node_modules and on Microsoft Edge, so they cannot run on another computer or in CI, and three copies of the door-clicking code have each had to be fixed separately.

#### CT6-0129 · Put the project's hard-won laws in the repo as CLAUDE.md plus a decisions log

`engineering` · impact 4/5 · effort S

- **Where:** CLAUDE.md and docs/DECISIONS.md (new at the repo root); README 'Rules this project learned the hard way'
- **What:** Write down, where the repo carries it: the founder law (never take anything away), the honesty law (every claim traces to the clinic's website or src/data), the layers law (crystal-glass and holographic-border once beat every bg-* and p-* in the same layer), the unlayered two-band focus indicator, the film race (seed ct6-intro-film-seen, ct6-entrance-seen and a long screensaver delay before measuring), never gate recovery on a browser's error wording, tsc first after multi-file edits, line-based edits for mixed CRLF files, and regexes written with a file tool rather than a shell heredoc.
- **How:** Source every line from the README, the commit history and decisions the founder has already made (Physiotherapy parked, the hero line 'Precise. Clinical. Transformative.' kept as his voice, 20 guides withheld and why, the session cookie for the door); give each law one sentence of what went wrong and the command that now guards it.
- **Why:** These lessons live in one person's private notes folder, so a new contributor or a fresh AI session starts blind and can repeat the five-round contrast fix.

#### CT6-0130 · Audit console errors, failed requests and stray hosts on every route

`engineering` · impact 4/5 · effort S

- **Where:** scripts/audit-health.mjs (new); scripts/audit-journey.mjs (listens only for pageerror, ~line 52); scripts/gates.mjs
- **What:** Visit every sitemap route plus an unknown address at 375 and 1440 wide and fail on any console error or warning, failed request, HTTP 4xx or 5xx response (images included), mixed-content or CSP message, or request to a host outside an explicit list (ob.rushcliff.com, youtube-nocookie.com, i.ytimg.com, images.unsplash.com, google.com/maps).
- **How:** Attach page.on('console'), 'requestfailed' and 'response' listeners during the same scroll pass the other audits use, and print a table of every third-party host contacted per page.
- **Why:** The journey gate hears only uncaught script errors, so a 404 photo or a blocked request is invisible, and the host table is exactly what the clinic's still-empty privacy notice has to name.

#### CT6-0131 · Encode the CSS layers law in an audit that fails on the known traps

`engineering` · impact 4/5 · effort S

- **Where:** scripts/audit-css.mjs (new); src/index.css; the three <style> blocks in HomePage.tsx, SettingsPanel.tsx, DashboardPage.tsx
- **What:** Parse the stylesheet and fail when a custom class inside @layer utilities sets padding, margin, border-radius, width, height or a background (the crystal-glass and holographic-border bug class), when a new unlayered rule appears outside an allowlist (:root, reading aura, reduce-motion, calm-cta, calm-active, poly-*, :focus-visible, .focus-inset, the data-card-style rules), when a <style> block is added to a component, or when one selector or @keyframes name is defined twice. The first run will already flag .glass, .glass-dark and .glass-premium (index.css ~lines 409-417; glass and glass-dark are used nowhere, glass-premium once at SettingsPanel.tsx:298) and the duplicate shimmer and .holographic-border in HomePage.tsx's <style>.
- **How:** A small brace-tracking parser with no new dependency; the allowlist lives at the top of the script with a one-line reason per entry (DashboardPage's PRINT_CSS is allowlisted on purpose). Move the three glass classes into @layer components first (never delete: founder law) so the audit starts green, then plant a defect to prove it fails. It also scans the three existing <style> blocks (HomePage, SettingsPanel, DashboardPage).
- **Why:** The layers law cost five rounds of contrast fixes; written as a test it cannot be broken again by someone who never read the comment.

#### CT6-0132 · Add a design-drift ratchet that only lets one-off values go down

`engineering` · impact 4/5 · effort S

- **Where:** scripts/audit-drift.mjs and scripts/drift-baseline.json (new); gates.mjs
- **What:** Count, from today's baseline, the arbitrary values that undermine a design system: text-[Npx] under 12px (154), tracking-[..em] (89, six values), rounded-[..rem] (134, eleven values), shadow-[...] one-offs (18 or more), raw hex and rgba in TSX (42 distinct hex, 80 rgba), z-[n] literals (4), and fail when any count rises.
- **How:** Regex counters over src/**/*.tsx, a JSON baseline, and a printed 'lower the baseline' reminder when a count falls, so each token migration locks in its gain.
- **Why:** Consistency is not decided once; it erodes one pasted class string at a time, and a ratchet stops the erosion without forcing a rewrite.

#### CT6-0133 · Run axe-core on every route in two themes

`a11y` · impact 4/5 · effort S

- **Where:** scripts/audit-axe.mjs (new); package.json axe-core devDependency (local, no service); gates.mjs
- **What:** Inject axe-core into each route (resting and with the Settings panel open) in the default and Midnight themes, run the wcag2a, wcag2aa and wcag22aa tags, and fail on serious or critical results other than colour contrast, which has its own audit.
- **How:** page.addScriptTag with the node_modules file, an allowlist file with a reason for each exemption, and results grouped by rule so a regression names the rule.
- **Why:** The contrast and focus audits do not check names, roles, landmarks, heading order, duplicate IDs or ARIA misuse, which is where screen-reader users get stuck.

#### CT6-0134 · Give the small-label type scale real tokens and delete the px override

`engineering` · impact 4/5 · effort M

- **Where:** src/index.css (@theme, and the override blocks at lines 547-578); about 154 classes across SettingsPanel, DashboardPage, HomePage, App, ToastSystem and the page files
- **What:** Replace the 154 text-[7px] to text-[11px] classes (102 of them text-[10px]) with a text-label token, and the 9.5px menu label with text-menu, then delete the two overrides that force all of them to render at 11px.
- **How:** Declare --text-label: max(11px, 0.6875rem) and --text-menu in @theme (the same floor the override has now, so the text-size slider still scales it), run a dry-run codemod that edits only className strings, and require zero pixel change from the visual suite and zero change in the contrast count.
- **Why:** A class named text-[10px] that renders at 11px is a lie that costs the next editor an hour, and 154 labels depend on a 30-line override remembered in the right order.

#### CT6-0135 · Move the three hidden global stylesheets out of components and split index.css

`engineering` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx:937, src/components/SettingsPanel.tsx:885, src/pages/DashboardPage.tsx (PRINT_CSS ~1256); src/index.css (851 lines) into src/styles/*.css
- **What:** HomePage's <style> (HomePage.tsx:937) redefines .holographic-border::before as the old 1px masked rim, unlayered, so while Home is on screen it beats the 'lit edge' every other page shows; it re-declares @keyframes shimmer with a different body (translateX instead of index.css's background-position sweep) and holds the only definition of .bg-300% (used only on Home). SettingsPanel's <style> (SettingsPanel.tsx:885) holds the global scrollbar and data-card-style / data-ui-intensity rules. Move both out of the components into index.css so no component injects global CSS.
- **How:** Keep the index.css rim as the single .holographic-border and offer the old thin rim as a named variant (for example .holographic-border-thin) if the founder prefers it on Home; rename or remove the duplicate shimmer after checking where animate-shimmer and the .holographic::after rule use it; move .bg-300% to index.css. Move SettingsPanel's rules but KEEP THEM UNLAYERED: their own comment says they must beat the layered .crystal-glass and .neural-grid, and :not(:focus-visible) protects the focus ring's white band. Leave DashboardPage's PRINT_CSS where it is: it only exists while the visit summary is mounted and would blank every printed page if made global. Compare Home before and after in the visual suite.
- **Why:** One page quietly showing a different panel edge from the rest is drift a visitor feels but cannot name, and nobody editing index.css would suspect a rule inside HomePage.tsx.

#### CT6-0136 · Judge contrast against the pixels behind each label, not one page median

`a11y` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs (measureGround and AUDIT); visible in shots/faq-d-1.jpg
- **What:** The audit compares every label sitting on the wallpaper with a single median colour for the whole page ('ground rgb(...)'), yet in faq-d-1.jpg the teal 'GETTING STARTED' eyebrow and the teal half of the h1 sit over the lighter ring of the wallpaper emblem and are barely legible while the gate reports clean. Measure each text box against its own rendered backdrop instead.
- **How:** For each text element not on an opaque card, set -webkit-text-fill-color to transparent, screenshot its rectangle, decode with the existing canvas decoder, take the 10th-percentile luminance of the pixels as the backdrop, restore, and compare; cap at about 150 elements per page and keep the photo exemption for real photographs only.
- **Why:** A single median hides every spot where the wallpaper is lighter than average, which is exactly where thin teal labels fail for older eyes.

#### CT6-0137 · Run the contrast gate on all nine themes, not two

`a11y` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs (passes at ~lines 296-327 cover default and Midnight only); src/components/ThemePicker.tsx lists clinical, midnight, sand, contrast, ocean, forest, graphite, blush, ice
- **What:** Loop the audit over every theme the picker offers; Sand, High contrast, Ocean, Forest, Graphite, Blush and Ice are currently unmeasured although a patient can choose any of them.
- **How:** Refactor runPass(theme) to take the id list from one themes module; run the full page set for Clinical and Midnight in gates and four representative pages for the other seven (full set nightly in CI), seeding ct6-settings appTheme the way the Midnight pass already does.
- **Why:** The Midnight pass found sidebar text at about 1.9:1 that no earlier run could see, and seven more looks still have no measurement at all.

#### CT6-0138 · Make the deploy-skew simulation a permanent test

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-skew.mjs (new); src/utils/chunkGuard.ts, src/utils/lazyWithRetry.ts, vite.config.ts, public/.htaccess
- **What:** Serve a copy of dist, open a page in a real browser, then swap in a copy whose hashed /assets/*.js names all differ and whose missing files answer 200 with HTML as the host does; click a link and assert exactly one automatic reload and the right landing page, then break the server for good and assert exactly two reloads and the error card showing the clinic's phone number.
- **How:** Copy dist twice, rename every assets/*.js and patch index.html and the chunk imports with a script written via a file tool, run a tiny node server that falls back to index.html for unknown paths, and read the sessionStorage reload-budget key.
- **Why:** The click-a-link crash took days to solve, was fixed twice, and its proof is not kept in scripts/, so a later change to chunking, the service worker or .htaccess could bring it back unseen.

#### CT6-0139 · Test the site with storage blocked and every settings combination

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-settings.mjs (new); src/context/SettingsContext.tsx, src/App.tsx (seenThisVisit), src/components/ListenButton.tsx, IntroPage.tsx
- **What:** Run five routes with localStorage, sessionStorage and document.cookie all throwing, and again for each of the nine themes crossed with text size 150 percent and reduce motion on; assert no page error, no error card, data-app-theme applied, and no horizontal scroll.
- **How:** page.addInitScript replaces Storage methods with throwers; seed ct6-settings for the matrix; reuse the shared browser helper.
- **Why:** The whole site once crashed for visitors whose browsers refuse site data, and nothing keeps that fix honest as the settings object grows.

#### CT6-0140 · Add a living style-guide page that shows every token, state and theme

`engineering` · impact 4/5 · effort M

- **Where:** /styleguide route: src/pages/StyleGuidePage.tsx (new, lazy), App.tsx routes, PageMeta noindex, robots.txt Disallow like /dashboard; not in the nav or sitemap
- **What:** One page for colours with their measured contrast against their intended partners, the type scale, radii, shadows, buttons, pills, cards, disclosures, toasts and the nine themes side by side, with hover, focus and disabled states forced via data attributes, built only into non-live builds.
- **How:** A lazy /styleguide route compiled only when a build flag is set (for example VITE_STYLEGUIDE=1, or import.meta.env.DEV), so the live build never ships it and robots.txt need not mention it; the visual suite and the all-themes contrast pass build with the flag. It needs theme tokens scoped to [data-app-theme] on any element (#43). Sample text must be neutral labels, never invented patient, practitioner or clinic details, so the honesty audit stays green. It then serves as the one-shot contrast target for all themes, a component baseline for the visual suite, and something Darren can send to a designer.
- **Why:** There is no place to see the design system today, so each page re-invents buttons and cards and nobody can review the look without clicking through eleven pages.

#### CT6-0141 · Replace four hand-built accordions with one accessible Disclosure

`engineering` · impact 4/5 · effort M

- **Where:** FaqPage.tsx:80 (<details>), ResourcesPage.tsx:101 and TreatmentDetailPage.tsx:28 (FAQItem), PractitionersPage.tsx:415; new src/components/Disclosure.tsx
- **What:** One component built on <details> and <summary> so answers stay crawlable as the FAQ intends, with .focus-inset baked in, one chevron, one open and close motion that obeys reduce-motion, and id anchors so /faq#referral opens that answer.
- **How:** Props question, children, id, defaultOpen; the visual suite checks the FAQ, Resources, treatment and practitioner pages before and after.
- **Why:** focus-inset exists because accordions inside overflow-hidden cards lost their keyboard ring; a fifth hand-built accordion would forget it.

#### CT6-0142 · Add a SmartImage that reserves space, fades in and never shows a broken icon

`engineering` · impact 4/5 · effort M

- **Where:** 28 <img> tags (18 without width and height, 0 with onError) in HomePage, TreatmentsPage, TreatmentDetailPage, PractitionersPage, PractitionerDetailPage, GalleryPage; src/components/ui/Skeleton.tsx (imported nowhere)
- **What:** A component taking src, alt, width, height and priority, rendering an aspect-ratio box with the existing Skeleton shimmer until onLoad, decoding async, loading derived from priority, and an onError fallback card showing the clinic emblem with the alt text instead of the browser's broken-image symbol.
- **How:** Migrate the photos first (hot-linked ones are the likeliest to fail); decorative images keep alt=''; the image audit then checks dimensions are present.
- **Why:** A missing photo is the worst thing a first-time patient can see on a clinic page, and unreserved image space shifts the text under a reader's finger.

#### CT6-0143 · Cover overlays and error states in the contrast and focus audits

`a11y` · impact 4/5 · effort M

- **Where:** scripts/audit-contrast.mjs (PAGES, 11 resting routes), scripts/audit-focus.mjs (GROUPS), shared state list in scripts/lib/browser.mjs
- **What:** Add a STATES list measured by both audits: Settings panel open on each of its four tabs, the theme picker, the header search dropdown with results, the bell toast, an open FAQ answer, the Recovery Tools milestone dialog, the phone menu drawer at 375, the idle screen, and the ErrorBoundary card (forced by aborting a page chunk with page.route).
- **How:** Each entry is {name, path, setup(page)}; setup opens or triggers the state, and the existing measuring code runs unchanged.
- **Why:** Patients meet the error card, drawer and panels at their most stressed or most in need of help, and no gate has ever looked at them.

#### CT6-0144 · Add a phone-fit audit: overflow, text size 150 percent, tap targets and clipped text

`a11y` · impact 4/5 · effort M

- **Where:** scripts/audit-fit.mjs (new); gates.mjs
- **What:** At 320, 375, 414 and 768 wide, and again with the text-size setting at 150 percent (fontSizeMultiplier 1.5 in ct6-settings), fail when document.scrollWidth exceeds the viewport (naming the element), when any link, button or summary is under 24x24 CSS px (WCAG 2.2 target size), or when a fixed control (dock, settings cog, listen chip) covers the first heading or primary button at rest. Report, and ratchet down, primary controls under 44x44 (header Book Online, the phone dock, hero and card calls to action, filter pills, footer phone and email) and any overflow-hidden, truncate or line-clamp element that hides text (today the three line-clamps at HomePage.tsx:242, PractitionersPage.tsx:246 and TreatmentsPage.tsx:203 would be listed for a person to judge).
- **How:** One page.evaluate pass per width per route with the entrance flags seeded, repeated at three scroll positions so the cog overlapping the treatment card text in treatments-d-3.jpg is caught; inline paragraph links and breadcrumbs are held to the 24px floor only.
- **Why:** Most patients arrive on phones and the text-size slider is promised up to 150 percent, but overflow was only ever measured by hand, once.

#### CT6-0145 · Build one PageHero so every page heading shares a recipe

`layout` · impact 4/5 · effort L

- **Where:** Page headers in TreatmentsPage.tsx:63, PractitionersPage.tsx:136, DashboardPage.tsx:334, ResourcesPage.tsx:155, FaqPage.tsx:50, GalleryPage.tsx:231, ContactPage.tsx:149, LocationsPage.tsx:56, TreatmentDetailPage.tsx:121; new src/components/PageHero.tsx
- **What:** Replace the nine hand-built headings (dark rounded hero cards on Treatments, Practitioners, Recovery Tools and Resources at two radii; a bare left-aligned heading with a white pill on FAQ; a bare centred heading on Gallery; h1 sizes from text-5xl to md:text-8xl, tracking-tight versus tighter, leading 0.9 versus tight, text-white versus text-slate-50) with one component.
- **How:** Props eyebrow, title, accent, lede, badges, image and align; a fluid clamp() h1 so phone widths no longer need break-words; the photo layer, scrim and left-rule lede written once; migrate one page at a time with the visual suite checking each.
- **Why:** A visitor going from Treatments to FAQ to Gallery sees the title change size, alignment and framing on every click, the clearest sign of pages built one by one rather than designed together.

#### CT6-0146 · Create one route registry for names, nav, titles and sitemap

`engineering` · impact 4/5 · effort L

- **Where:** src/data/routes.ts (new); consumers: App.tsx NAV_ITEMS (line 91) and footer list (~line 923), MobileNavDock.tsx (line 13), Breadcrumbs.tsx (~line 38), PageMeta.tsx STATIC_META, scripts/generate-seo.mjs staticRoutes, audit-contrast PAGES, audit-focus GROUPS, CommandContext.tsx
- **What:** Eight hand-kept page lists collapse into one: path, label, short nav label, icon, meta title and description, sitemap priority and frequency, and which audits cover it. The team page currently has five names (Practitioners in the menu, Our Team in the footer and breadcrumb, Team on the phone dock, 'Meet the practitioners' as the heading, 'Our Practitioners' in the title), and Questions, Resources and Contact vary the same way.
- **How:** Plain TS data imported by the app and, via esbuild, by the .mjs scripts; a gate fails if a route exists in App.tsx but not in the registry, so a new page cannot be left out of the sitemap or the audits.
- **Why:** A page missing from the sitemap or from the audit lists is invisible to search and to every gate, and the naming drift is felt by every patient.

#### CT6-0147 · Extract one ButtonLink and BookOnlineLink for every action

`engineering` · impact 4/5 · effort L

- **Where:** BOOKING_URL anchors in 11 files (App.tsx, MobileNavDock, ContactPage, DashboardPage, FaqPage, HomePage, LocationsPage, PractitionerDetailPage, PractitionersPage, TreatmentDetailPage, TreatmentsPage) and 43 bg-teal-700 class strings; new src/components/ButtonLink.tsx
- **What:** One component with variants (primary, secondary, ghost), sizes with a 44px minimum, optional icon, and an external flag that adds rel='noopener noreferrer', the new-tab icon and the voice-control-friendly aria-label ('Book Online - opens our booking system in a new tab').
- **How:** BookOnlineLink wraps it with BOOKING_URL, BOOKING_PROVIDER and a placement prop (header, hero, footer, dock) feeding trackClick; migrate file by file with the visual suite watching, then ban bare bg-teal-700 buttons in the drift ratchet.
- **Why:** The most important button on the site is hand-typed in a dozen places, so a wording, size or safety fix means finding them all.

#### CT6-0148 · Introduce a GlassCard primitive so card colours are right by construction

`engineering` · impact 4/5 · effort L

- **Where:** crystal-glass in 10 files, holographic-border and neural-grid on about 40 panels each; HomePage.tsx:224 and :242 choose text colours with action.color.includes('bg-white'); Treatments stat tiles (TreatmentsPage.tsx ~line 110); new src/components/GlassCard.tsx
- **What:** A Card with tone (light, dark, glass), radius (card, panel, hero), optional rim and grid overlay and hover lift, which fixes the surface and its text colours together; replaces hand-assembled strings such as 'bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[...] crystal-glass holographic-border'.
- **How:** Each tone documents its measured text colours (the same pairs the contrast gate already passes), so a page can pass a tone instead of choosing classes by inspecting a class string; migrate the stat tiles and treatment cards first.
- **Why:** Every translucent-card contrast failure so far came from a surface and its text being chosen separately.

#### CT6-0149 · Define semantic colour tokens and put the unused brand tokens to work

`brand` · impact 4/5 · effort L

- **Where:** src/index.css @theme (--color-brand-*, --color-neon-*, --color-premium-glass* have zero references anywhere in src); accent text uses text-teal-400 x62, -500 x13, -600 x63, -700 x49, -800 x27; bg-teal-500 x67, bg-teal-700 x46
- **What:** Add role tokens (--color-action, --color-action-hover, --color-accent-on-light, --color-accent-on-dark, --color-ink, --color-ink-soft, --color-line) so utilities such as text-accent and bg-action exist, each pinned to a shade that passes AA for its intended ground.
- **How:** A dry-run codemod proposes mappings, applied in batches behind the visual suite; the style guide prints each token's measured ratio, and the drift ratchet bans raw teal steps for text.
- **Why:** Changing a brand shade is hundreds of edits today, and text-teal-600 on white (about 3.7:1) is one slip away on every new page.

#### CT6-0150 · Remove the unused packages and archive the Firebase and AI Studio leftovers

`engineering` · impact 3/5 · effort S

- **Where:** package.json; src/components/FirebaseInitializer.tsx, src/lib/firebase.ts, firebase-applet-config.json, firebase-blueprint.json, firestore.rules, DRAFT_firestore.rules, metadata.json
- **What:** Uninstall firebase (about 61 lockfile entries), @google/genai, react-markdown, @firebase/eslint-plugin-security-rules and autoprefixer (Tailwind v4's Vite plugin does not use it), delete the duplicate vite entry listed in both dependency blocks, move @vitejs/plugin-react and @tailwindcss/vite to devDependencies, and rename the package from 'react-example'.
- **How:** Move the Firebase and AI Studio files to docs/archive/firebase-unused/ with a README that keeps FirebaseInitializer's warnings (the placeholder project, rules that allow anyone to write, the visitor-storage and consent issues) so nothing is lost; do it in the same change as the React-types declaration.
- **Why:** Fewer packages means a faster, safer npm ci, and a later session can no longer re-mount FirebaseInitializer and reopen a connection to Google on every visit.

#### CT6-0151 · Add a pre-push hook that runs the fast checks

`engineering` · impact 3/5 · effort S

- **Where:** .githooks/pre-push (new), package.json 'prepare' script, README
- **What:** Run tsc and the honesty audit (both work without a build and finish well inside a minute) before any push, and print the failure in plain English ('Stop: src/pages/FaqPage.tsx has a typing mistake') with the exact fix command. The dead-class audit (#1) and budget check (#33) need dist/ and stay in npm run gates.
- **How:** A .githooks/pre-push script plus a 'prepare' script that runs scripts/install-hooks.mjs, which sets core.hooksPath only when git and a .git folder exist and always exits 0, because prepare runs on every npm install including the host's build. Slower gates stay in CI; --no-verify remains possible and the README says when it is acceptable.
- **Why:** Nothing stops a push today beyond remembering to run the gates, and the host can build from what is pushed.

#### CT6-0152 · Define shadow tokens and fix the shadows that never render

`visual` · impact 3/5 · effort S

- **Where:** src/index.css @theme; shadow-3xl x6 (TreatmentsPage.tsx:63, PractitionersPage.tsx:136, DashboardPage.tsx:334 and others), shadow-premium-sm in ToastSystem.tsx:149, the indigo shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] repeated 7 times, and about a dozen other one-off shadow-[...] values
- **What:** Add --shadow-card, --shadow-hero and --shadow-pop; the heroes finally receive the depth they were written with, the toast icon gets the missing shadow, and the seven identical indigo-tinted shadows become one token tinted to the teal palette.
- **How:** Replace the classes, check the visual suite, and verify the contrast count is unchanged (shadows do not move it).
- **Why:** Hero cards and toasts currently render flatter than their authors intended, and a stray indigo tint is a small mismatch on a teal site.

#### CT6-0153 · Make the nine themes a single source and scope them to any element

`engineering` · impact 3/5 · effort S

- **Where:** src/index.css lines 143-227 (:root[data-app-theme=...]), src/components/ThemePicker.tsx THEMES (lines 23-95, a second copy of every panel, ground and ink colour)
- **What:** Change the selectors to [data-app-theme='x'] so any element can carry a theme, add src/data/themes.ts for id, name and note, and draw ThemePicker swatches as small elements with data-app-theme={id} using var(--panel-bg), var(--app-bg) and var(--panel-text).
- **How:** The audits and the style guide read the same id list; the default stays on :root.
- **Why:** Swatches that hand-copy the colours can drift from the real themes, and scoping is what lets the style guide show all nine at once.

#### CT6-0154 · Add metric-matched fallback fonts and a font-coverage check

`perf` · impact 3/5 · effort S

- **Where:** src/index.css @font-face (12 faces, 524KB) and --font-sans/--font-display; index.html (only outfit-500 and inter-400 are preloaded)
- **What:** Declare 'Inter Fallback' and 'Outfit Fallback' faces from local Arial with size-adjust, ascent-override, descent-override and line-gap-override measured from the woff2 files, listed first in the font stacks; also crawl the routes once to list faces never loaded and any weight rendered without a face.
- **How:** Compute the override values once with a small script and commit them; the font check reads document.fonts after the scroll pass.
- **Why:** Ten of twelve faces swap in late, so labels and bold headings are first drawn in a system font and then jump.

#### CT6-0155 · Make a GlowOrb component for the 33 blurred background blobs

`perf` · impact 3/5 · effort S

- **Where:** hand-written 'absolute ... bg-teal-500/10 rounded-full blur-[160px] -mr-48 -mt-48' blobs in App.tsx footer, TreatmentsPage, PractitionersPage, DashboardPage and others (blur-[120px] x10, [100px] x8, [160px] x5, [140px] x3, [80px] x2)
- **What:** <GlowOrb tone size corner /> with aria-hidden, pointer-events-none and contain: paint, taking its blur radius from a CSS variable that drops to about 60px under 640px wide (a blur-[160px] on a 600px element is among the costliest paints on a phone). Reduce-motion visitors keep the same glow; only any animation on an orb stands down.
- **How:** Migrate each hand-written blob (blur-[120px] x10, [100px] x8, [160px] x5, [140px] x3, [80px] x2 and three larger ones) and ban raw blur-[Npx] in the drift ratchet; the contrast gate and visual suite confirm no text moved.
- **Why:** Very large gaussian blurs are among the costliest paints on older phones, and placement and strength vary by page.

### Cross-cutting gaps (completeness critic)

#### CT6-0156 · Show a plain contact card when a browser cannot draw the site

`engineering` · impact 4/5 · effort S

- **Where:** index.html (new inline script beside the existing <noscript> card), vite.config.ts build targets, package.json browserslist
- **What:** Add a small inline script in index.html, before the module script, that tests CSS.supports('color','color-mix(in srgb, red, blue)') and 'registerProperty' in CSS (Tailwind v4's own floor is Safari 16.4, Chrome 111, Firefox 128). If either fails, show a card with the same name, tap-to-call number, email and address as the existing <noscript> block in index.html, headed 'Your browser is too old to show this site properly', and hide #root. The built CSS uses color-mix 424 times, @property 65 and oklch 66, so an old iPad (iPadOS 15) or old Firefox would otherwise get unstyled or invisible text.
- **How:** Write the card markup a second time inside the script (noscript and template cannot share content); extend the honesty audit's existing street/postcode/telephone agreement check in index.html to cover both copies. Add a journey-gate case that stubs CSS.supports to return false via page.addInitScript and asserts the card is visible and #root is hidden. Do not add build.target or browserslist: they do not change the Tailwind output.
- **Why:** Tailwind 4 targets roughly Safari 16.4, Chrome 111 and Firefox 128, so an older iPad or Android phone could show a broken page with no phone number.

#### CT6-0157 · After every deploy, check the live address from outside

`engineering` · impact 4/5 · effort S

- **Where:** New scripts/verify-live.mjs; package.json 'verify:live'
- **What:** After every deploy, fetch the real domain and check that the entry script in the live index.html matches dist, every /assets file answers with a script or stylesheet type rather than a 200 page of HTML, sw.js is not cached, robots has no noindex once live, the sitemap host equals the domain, the security headers from #23 are present, and the certificate has more than 14 days left. Check the contact route only for the route actually chosen in #4: if the Node server is the route, GET /api/health must answer JSON with contactReady true; on static hosting, skip the check and say so. Never POST a test enquiry.
- **How:** New scripts/verify-live.mjs and a package.json 'verify:live' entry; plain red/green list; fetch with cache-busting query strings; run by hand after each release and weekly via the uptime monitor (#10).
- **Why:** The project's own lesson is that a 200 is not a deploy: the host serves HTML with a 200 for missing files.

#### CT6-0158 · Run the journey and clipping checks in Safari's engine and Firefox too

`engineering` · impact 4/5 · effort M

- **Where:** scripts/audit-journey.mjs, scripts/audit-contrast.mjs, scripts/gates.mjs (all launch only chromium with channel 'msedge')
- **What:** Step 0: add playwright-core as a devDependency of this repo and drop the hard-coded path to the other project. Then add an --engine=chromium|firefox|webkit option to scripts/audit-journey.mjs and audit-contrast.mjs (both currently launch only chromium with channel 'msedge') and a separate `npm run gates:cross` that runs the phone (devices['iPhone 13']) and desktop journeys, a horizontal-overflow check and the entrance door in Firefox and WebKit, including the case where video autoplay is blocked.
- **How:** Install once with `npx playwright-core install firefox webkit`; keep it out of `npm run gates` like the focus audit; state in the output that WebKit-on-Windows approximates Safari and does not replace the real-device pass (#17).
- **Why:** Every automated check runs only in Edge, yet iPhones and iPads are many patients' main device and Safari-only faults (viewport height, backdrop blur, autoplay, layers) are never seen.

#### CT6-0159 · Make a before-and-after approval sheet for every batch of upgrades

`engineering` · impact 4/5 · effort M

- **Where:** New scripts/contact-sheet.mjs and docs/approvals/
- **What:** For each batch, produce one image or PDF the founder can read on a phone: ten key pages at 1440, 768 and 375 wide, before beside after, plus greyscale and blurred versions to show what the eye lands on first, and a plain-English list of what changed and the git tag that undoes it.
- **How:** Reuse the screenshot capture already in the audits; run it before and after each batch; keep the files in the repository.
- **Why:** With around a thousand changes a non-technical owner cannot read diffs, and a batch needs a yes or no he can give from a picture.

#### CT6-0160 · Spend one afternoon on the oldest real devices patients own

`engineering` · impact 4/5 · effort M

- **Where:** New docs/DEVICE-TEST.md
- **What:** Borrow an iPad Air 2 or mini 4 (stuck on iPadOS 15), an old iPhone SE or 7, a five-year-old Android phone with Samsung Internet and 'dark mode for web pages' switched on, and a Windows 10 laptop at 125% scaling with Edge and Firefox ESR; run six journeys on each and record pass or fail with a photo.
- **How:** One matrix page (device by journey); anything that fails feeds the older-browser card or a fix; repeat after big changes.
- **Why:** The audits use a modern desktop browser; forced-dark modes, old Safari and slow phones are where an older patient's visit actually breaks.

#### CT6-0161 · Send the standard security headers from the host

`engineering` · impact 3/5 · effort S

- **Where:** public/.htaccess (add a mod_headers block), server.ts static handler
- **What:** Add Strict-Transport-Security (once https is confirmed), X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, a Permissions-Policy turning off camera, microphone, geolocation and payment (the site uses none), and Content-Security-Policy: frame-ancestors 'self'.
- **How:** Test on the real host because it has been known to strip headers; check the same headers in verify-live; keep the booking and YouTube links working.
- **Why:** Costs nothing, stops the clinic's pages being framed by another site, and stops patients' browsers leaking full page addresses to the booking provider.

#### CT6-0162 · Give host-level failures a page with the phone number

`engineering` · impact 3/5 · effort S

- **Where:** public/.htaccess (add ErrorDocument 403, 500, 503), new self-contained public/error.html
- **What:** A plain page with inline styles showing the clinic's name, tap-to-call number, address and 'Please try again in a few minutes', used when the host itself fails rather than the app.
- **How:** No scripts or external files so it works when the build is broken; keep the number in step via the honesty audit's agreement check.
- **Why:** Hosts show a blank or generic error page during an outage, which leaves a patient with no way to reach the clinic.

#### CT6-0163 · Set up a boring monthly update routine

`engineering` · impact 3/5 · effort S

- **Where:** .github/dependabot.yml, package.json (engines node >= 18), the esbuild --target=node18 build script, scripts/gates.mjs
- **What:** Add .github/dependabot.yml for weekly grouped update pull requests, a separate `npm run audit:deps` (npm audit --omit=dev --audit-level=high) that prints a report but is not part of `npm run gates`, and a .nvmrc; move engines in package.json and the esbuild --target=node18 build script off Node 18 (end of life since April 2025) to the version the host actually offers.
- **How:** Check the Node version in Hostinger's panel (only relevant if the Node server is the chosen contact route, see #4); run gates on each update pull request. List the unused firebase/@google/genai packages as a separate removal to decide on, not part of this item.
- **Why:** Left alone for a year the site's libraries go stale, and a security fix then arrives as one large risky jump.

#### CT6-0164 · Keep a plain-English change log the clinic can read

`engineering` · impact 3/5 · effort S

- **Where:** New docs/CHANGES.md and scripts/changelog.mjs reading git commits tagged [site]
- **What:** Add scripts/changelog.mjs that writes docs/CHANGES.md: one plain-English line per patient-visible commit, with date, grouped by month, built from the existing commit subjects (they are already plain English, for example 'content: treatment copy held to what the clinic's own pages say'), and flagged with a note whenever a commit touches clinic.ts (hours, phone, address), faq.ts, reviews.ts or the treatment and practitioner text in src/data/index.ts. An optional '[site]' tag in future commits marks entries the clinic should read.
- **How:** Use `git log --name-only`; commits that touch only scripts, audits or docs are left out; add to the monthly checklist.
- **Why:** The clinic has no record of when wording changed, and advertising complaints turn on exactly that.

## Wave 2: Quick wins

### Home page: first impression

#### CT6-0165 · Pull the Book button above the fold on laptops

`layout` · impact 5/5 · effort S

- **Where:** Home hero, src/pages/HomePage.tsx line 80 (min-h-[850px] lg:p-32), 113 (space-y-12), 119, 128, 144 (margins)
- **What:** Get Book Assessment and its caption on screen without scrolling at 1440x900, 1366x768 and 1280x720. Measured (probe-log): button top y=901, 1010 and 1002 against viewports 900, 768 and 720 tall. Tightening margins alone leaves the button bottom near y=814 at 1440x900 and y=806 at 1280x720 (it needs to be 680 or less), because most of the height is the 128px headline and the five-line 30px paragraph.
- **How:** Do the margin changes (space-y-12 to space-y-7, badge and h1 mb-10 to mb-5, CTA row pt-8 to pt-0, lg:p-32 to lg:px-24 lg:py-10) AND: (1) headline from the single rule in #1 with a height term, font-size: clamp(28px, min(100cqw / 6.8, 15svh), 8rem); (2) lead paragraph text-xl lg:text-2xl max-w-2xl (about 108px instead of 244px; about 72px once #22 splits it); (3) section min-h-[min(44rem,calc(100svh-8rem))] with justify-start so content is not centred downward. Budget at 1280x720: hero top 104 + 40 padding + 60 badge + 205 headline + 20 + 108 lead + 24 + 72 button = bottom y=633 (limit 680). At 1440x900 the button bottom is about y=670. Acceptance: button bottom at least 40px above the viewport bottom at all three sizes; the trust strip (#2) sits below the button and may be partly under the fold. Re-run the contrast gate and audit-focus on the hero buttons.
- **Why:** The one action the page exists for is invisible on first sight for most laptop visitors.

#### CT6-0166 · Phone: stop the dock covering the hero Book button

`layout` · impact 5/5 · effort S

- **Where:** Home hero CTA row, src/pages/HomePage.tsx lines 140-165; src/components/MobileNavDock.tsx
- **What:** Measured at 375x812: Book Assessment spans y=671-775 and the fixed dock spans y=717-796, so over half of the button is hidden on arrival; at 360x640 the button starts at y=731 and at 320x568 at y=830, so the first phone screen has no hero call to action at all.
- **How:** On phones put the full-width Book button ('Book online', #23, with the #24 caption below it) and the tap-to-call link (#12) straight after the lead sentence (#22), before any GOsC line or chips; badge and h1 margins mb-4, badge at 36px (#21); section pb-28 so the last element clears the dock. Budget at 375x812 with the #3 band: band to y=278, badge 294-330, headline 342-422, lead 434-515, button 527-599, clear of the dock at y=717. Acceptance: button fully clear of the dock with 16px spare at 375x812 and 390x844; button top above the dock top at 360x640 and 320x568 (the photo band shrinks first, via the clamp in #3).
- **Why:** Most visitors arrive on a phone and the first screen must show how to book.

#### CT6-0167 · Label the hero photograph honestly as illustrative

`trust` · impact 4/5 · effort S

- **Where:** Home hero image, src/pages/HomePage.tsx lines 85-98
- **What:** The code comment says this is an Unsplash stock photograph, but a visitor sees a man in a white polo treating a patient beside the clinic name and will assume he is one of the team (his polo carries a small leaf logo, not CT6's). Add a small visible caption.
- **How:** Wrap the image in a <figure> and add a <figcaption> chip bottom-right of the hero: 'Illustrative photograph', 12px, text-white/85 on bg-slate-950/60 with backdrop-blur, pointer-events-none. Keep the descriptive alt text.
- **Why:** Honesty law: a stock photo must not read as the clinic or its staff; this is a one-line fix until real photos exist.

#### CT6-0168 · Stop the first four cards clipping their own text

`content` · impact 4/5 · effort S

- **Where:** Home quick-action cards, src/pages/HomePage.tsx line 211 (h-64) and line 242 (line-clamp-2)
- **What:** Verified in the browser: card 1's text 'See what we treat, then book at the Herne Bay clinic.' is cut after 'See what we treat, then', and card 2 shows 'Osteopathy, acupuncture, massage, foot care,...' so hypnotherapy is silently hidden. Both are clamped because the fixed 256px card also holds a two-line title.
- **How:** Change h-64 to min-h-64 with h-auto, remove line-clamp-2, and let the grid rows stretch equally (items-stretch). Check the four-column lg layout at 1280-1440 still balances.
- **Why:** A treatment is being hidden on the first screen of choices, and truncated sentences look careless.

#### CT6-0169 · Stop the sidebar hiding Questions and Contact on short laptops

`layout` · impact 4/5 · effort S

- **Where:** Sidebar nav and PulseRibbon, src/App.tsx lines 226-311 (PulseRibbon at 297)
- **What:** At 1366x768 the nav area is 527px tall but its items need 652px, so Questions is half hidden under the decorative pulse ribbon and Contact (y=648-708 against a 607 bottom) is out of sight behind an unmarked inner scroll; at 1280x720 it is worse.
- **How:** Hide the PulseRibbon below max-height 860px using the short-screen: variant or a max-h media query, tighten the items to py-2 and space-y-1 there, and add a bottom fade as a scroll hint. Acceptance: all nine items visible at 1366x768 and 1280x720.
- **Why:** The Contact link, the way to reach the clinic, is invisible on the most common laptop size.

#### CT6-0170 · Put the phone number in the hero as a tap-to-call link

`feature` · impact 4/5 · effort S

- **Where:** Home hero CTA row, src/pages/HomePage.tsx after line 164; CLINIC.telephone and telephoneLink
- **What:** The hero has no phone number at all (the phone appears only as an icon in the phone dock). The clinic's own home page leads with 'or call 01227 366473'. Add a third, text-style action beside the two buttons.
- **How:** Add <a href={`tel:${CLINIC.telephoneLink}`}> with a Phone icon and the number read from CLINIC.telephone, text-lg, min-h-12, underline on hover; on phones place it under the Book button as 'Prefer to talk? Call 01227 366473'.
- **Why:** Many older patients ring rather than book online, and they currently have to hunt for the number.

#### CT6-0171 · Make 'How treatment works' readable: its paragraph is nearly invisible

`a11y` · impact 4/5 · effort S

- **Where:** Home method section, src/pages/HomePage.tsx lines 253-271 (skew band at 255, text-slate-50 h2 at 270, text-slate-400 p at 271)
- **What:** On the grey skewed band the intro paragraph ('We look for what is actually causing the problem...') is slate-400 on mid-grey and nearly unreadable, the white heading is weak, and the 1px white rules above and below the band look like a glitch. The contrast gate misses it: scripts/audit-contrast.mjs trueBg() walks parent elements only, and this band is a sibling (absolute -z-10 bg-slate-50/50 skew-y-3).
- **How:** Give the left column its own dark panel (bg-slate-950/70, rounded-3xl, p-8) with text-slate-100 body and text-white heading, or turn the band into a light card with slate-900 text. Replace the border-y rules with a deliberate teal hairline. For the gate: add a rendered-pixel sample (screenshot the element's box with its text hidden, as measureGround does for the page) for any text whose section has a positioned background sibling, then check the other intro paragraphs set in text-slate-400 straight on the wallpaper ('Meet the team.', 'Understand what's going on', 'Where to find us'), which look similarly weak in home-d-5.jpg. Plant the defect first to prove the new rule fails.
- **Why:** It is the third screen of the home page and the main explanation of what treatment involves, and it cannot be read.

#### CT6-0172 · Self-host the hero photograph with responsive sizes

`perf` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 87-98; index.html line 74 (preconnect); vite.config.ts line 125 (unsplash runtime cache)
- **What:** The hero is hotlinked from images.unsplash.com at 2400px (108KB), requested twice in the probe, so Unsplash receives every visitor's address while the clinic's privacy page is empty. Five treatment images in src/data/index.ts (lines 86, 103, 114, 142, 161) and one on the home page (HomePage.tsx line 855) are hotlinked too.
- **How:** Export all of them to webp in public/images: hero at 768, 1280 and 1920 wide with srcset and sizes='(min-width:1024px) 60vw, 100vw'; the rest at 800px. Do not add a <link rel=preload> to index.html: that file is shared by every route and would fetch the hero on /treatments and /contact (the img already has fetchPriority high). Keep a flat dark background so a failed load shows no alt text. Remove the preconnect (index.html line 74) and the unsplash runtime-cache entry (vite.config.ts line 125) only after all seven are local. Keep the Unsplash credit in a code comment.
- **Why:** Privacy, reliability and a faster hero, with no visible change.

#### CT6-0173 · Badge: stop it wrapping into a ring on phones and large text

`a11y` · impact 3/5 · effort S

- **Where:** Home hero badge, src/pages/HomePage.tsx lines 119-123 (tracking-[0.4em], px-6, py-2.5)
- **What:** The badge is one line (40px) on desktop but 58px and two lines on a 375 phone ('HERNE BAY - SINCE' / '2012' orphan) and a 139px, four-line oval at Settings > Text size 150%.
- **How:** Use tracking-[0.18em] below sm, px-4, whitespace-normal with text-balance, text-[12px], and a max-w that follows the column. Pair with the copy change in the 'since 2012' item.
- **Why:** A wrapped, oversized badge is the first object on the phone screen and looks broken.

#### CT6-0174 · Split the sub-line: a plain lead, then a distinct GOsC line

`content` · impact 3/5 · effort S

- **Where:** Home hero sub-line, src/pages/HomePage.tsx lines 133-137
- **What:** One 30px, font-light, five-line paragraph carries both what the clinic offers and the regulator claim, and ends with the one-word orphan 'Council.' at 1440 and 1920 (seven lines on phones).
- **How:** Lead sentence ('Osteopathy, acupuncture, massage, foot care and hypnotherapy in Herne Bay.') at text-xl lg:text-2xl font-normal, max-w-2xl, text-wrap: pretty, and drop the 6px left rule below sm. Keep the GOsC statement as a short second line at text-base in slate-200, linking CLINIC.regulator.url, as plain text (no chip). If #2 is built, let its GOsC chip carry the claim and remove this second line so it is said once. Either way the claim stays on the page.
- **Why:** Faster to scan, easier to read for older eyes, and the regulation claim becomes a visible trust mark.

#### CT6-0175 · Rename 'Book Assessment' to plain 'Book online'

`content` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx line 155; header at src/App.tsx line 659; dock at MobileNavDock.tsx line 82
- **What:** The word 'assessment' suits an osteopathy first visit but not a massage, foot care or hypnotherapy booking, and it wraps to two lines ('Book / Assessment') on phones and tablets. Header says 'Book Online', dock says 'Book', hero says 'Book Assessment'; the clinic's own site says 'Book an appointment online'.
- **How:** Use 'Book online' on the three visible labels (aria-label keeps 'Book an appointment - opens our booking system in a new tab'). Keep the external-link icon.
- **Why:** One consistent, accurate, single-line label for the main action.

#### CT6-0176 · Name the booking provider under the Book button

`trust` · impact 3/5 · effort S

- **Where:** Caption at src/pages/HomePage.tsx lines 158-160; BOOKING_PROVIDER in src/constants.ts line 15 (currently unused)
- **What:** Patients are sent to ob.rushcliff.com, a different address from the clinic's. The caption is 11px 'Opens our secure booking system in a new tab' and the provider constant is defined but never shown.
- **How:** Caption: 'Opens our online booking page, run by Rushcliff, in a new tab' built from BOOKING_PROVIDER, at text-[13px] slate-200, aligned left under the whole CTA row. Drop the word 'secure' unless the provider confirms it.
- **Why:** Reassures the cautious visitor before they land on an unfamiliar domain.

#### CT6-0177 · Align the two hero buttons and move the caption

`layout` · impact 3/5 · effort S

- **Where:** Home hero CTA row, src/pages/HomePage.tsx lines 140-165
- **What:** Book Assessment is 76px tall and Our Treatments 78px with different type sizes, and because the caption sits under the first button inside an items-center row, their centres differ by about 13px (y=128 against y=141 in home-d-2).
- **How:** Use items-start, give both min-h-[4.5rem] and text-lg, and place the caption as a separate line under the whole row.
- **Why:** Misaligned primary buttons are the most visible untidy detail in the hero.

#### CT6-0178 · Fix the 'Scroll to explore' cue colliding with the buttons

`layout` · impact 3/5 · effort S

- **Where:** Scroll indicator, src/pages/HomePage.tsx lines 175-190 (absolute bottom-12, hidden sm:flex)
- **What:** The 'Scroll to Explore' cue is absolutely positioned and collides with the buttons: a stray 'X P' fragment prints between them at 768px, it sits 18px beside the caption at 1440 and directly under Our Treatments at 1920. It is also an inert, pointer-events-none cue.
- **How:** Make it a real in-flow link, not an absolute cue: after the CTA row (and trust strip) a small text link 'What would you like to do?' with a down arrow, pointing at the quick-card section (give it id='quick-actions' and scroll-mt-28; wording matches the #52 heading). Show it from sm up, so nothing is hidden on laptops and nothing can collide at 768, 1440 or 1920. Keep the moving line only when not calm.
- **Why:** Removes a clutter bug and turns the cue into a useful link.

#### CT6-0179 · Hero entrance: show the photo in under a second

`motion` · impact 3/5 · effort S

- **Where:** Home hero image and CTA row, src/pages/HomePage.tsx lines 87-93 and 140-145
- **What:** The photo fades from opacity 0 and scale 1.15 over 2.5s and the buttons wait 0.8s plus 0.8s, so the timeline captures at 0.25s, 0.7s and 1.3s show an empty dark box. The first impression is a dark rectangle for over a second.
- **How:** Fade over 0.7s with no zoom-in; give the container an inline 24px blurred placeholder (data URI, about 600 bytes) or a photo-matched colour; start the CTA row at delay 0.25 and 0.5s duration. Keep the motion gated by calm.
- **Why:** The page feels fast and the practitioner appears immediately.

#### CT6-0180 · Make the skip link the first Tab stop, not the cog

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx line 1156 (SettingsPanel rendered before Layout), skip link at line 807
- **What:** Probe result: the first Tab press lands on 'Open Settings', the second on 'Skip to main content', and the hero Book button is the 20th stop (13 of them in the sidebar).
- **How:** Render <SettingsPanel/> after the Routes in the DOM (it is position:fixed, so nothing moves). Optionally add a second skip link 'Skip to booking' that focuses the hero Book button.
- **Why:** Keyboard and screen-reader users reach the booking button in two presses instead of twenty.

#### CT6-0181 · Tablet header: stop Book Online wrapping and the search truncating

`layout` · impact 3/5 · effort S

- **Where:** Header, src/App.tsx lines 506-549 and 649-661
- **What:** At 768px the button wraps to 'BOOK / ONLINE' on two lines and the search placeholder is cut ('type a comman').
- **How:** Add whitespace-nowrap and shrink-0 to the Book link, hide its icon below 900px, and shorten the placeholder under md (see the search wording item). Test at 768, 820 and 900.
- **Why:** Tidy header on iPad-portrait widths, a very common patient device.

#### CT6-0182 · Show the phone number in the desktop header

`content` · impact 3/5 · effort S

- **Where:** Header right-hand group, src/App.tsx lines 633-661
- **What:** The clinic's own site shows 01227 366473 at the top; this header has no number, only icons and Book Online.
- **How:** Add a Phone icon plus CLINIC.telephone as a tel: link (text-sm font-bold, min-h-11) before the Book button only from min-[1536px], where the header has roughly 1,200px. Between 1024 and 1535 the number lives in the hero (#12), the drawer and dock (#28), the footer and the Contact page. Re-measure with #9's narrower search box before widening the range.
- **Why:** One-glance contact for anyone who would rather ring.

#### CT6-0183 · Plain wording in the search box

`content` · impact 3/5 · effort S

- **Where:** Header search, src/App.tsx lines 519-520
- **What:** The placeholder says 'Search treatments or type a command...', but a patient has no commands to type; the box searches treatments, conditions and practitioner names.
- **How:** Placeholder 'Search treatments, conditions or names', aria-label to match; below md just 'Search'. Keep the hidden commands working.
- **Why:** Matches what the box really does and removes jargon.

#### CT6-0184 · Larger, sentence-case labels in the sidebar menu

`a11y` · impact 3/5 · effort S

- **Where:** Sidebar nav, src/App.tsx lines 273-281 (font-black uppercase tracking-[0.3em] text-[9.5px]); .text-[9.5px] rule at src/index.css line 556
- **What:** The nine menu words are 9.5px, black weight, upper case with very wide spacing, the hardest text on the page to read for an older patient.
- **How:** In the Sidebar NavLink span (App.tsx line 273-281) use text-[0.8125rem] (13px at 100%, grows with the text-size slider), font-semibold, tracking-[0.02em], normal-case, and change the NAV_ITEMS labels to sentence case ('Patient guides'). Allow wrapping (no whitespace-nowrap) so 150% text does not clip inside the 280px drawer. Keep the active-state styling.
- **Why:** Navigation is how every visitor moves on, and it is the smallest type on screen.

#### CT6-0185 · Move 'Recovery Tools' to the end of the menu

`layout` · impact 3/5 · effort S

- **Where:** NAV_ITEMS in src/App.tsx lines 91-100
- **What:** A page labelled elsewhere as 'a preview of tools we are building' is the second menu item, above Treatments, Practitioners and Contact. Reorder only; keep its page, route and home card.
- **How:** Order: Home, Treatments, Practitioners, Patient Guides, Resources, Locations, Questions, Contact, Recovery Tools, and add '(preview)' to its label.
- **Why:** The first things a patient scans should be the services, not an unfinished feature.

#### CT6-0186 · Give 'Our Treatments' a button that looks like one

`visual` · impact 3/5 · effort S

- **Where:** Home hero secondary button, src/pages/HomePage.tsx line 162
- **What:** bg-white/5 with a white/10 border over a dark photo reads as a faint ghost; the hover (white/10) is barely perceptible in the hover capture, so it looks disabled next to the glowing primary.
- **How:** border-2 border-white/60, bg-white/10, hover:bg-white/20 hover:border-white; same height as the primary; add focus-inset so the ring never clips.
- **Why:** Clear two-level hierarchy: one bright primary, one obviously clickable secondary.

#### CT6-0187 · Turn the treatment names in the hero sentence into links

`feature` · impact 3/5 · effort S

- **Where:** Home hero sub-line, src/pages/HomePage.tsx line 135; routes /treatments/osteopathy, /acupuncture, /footcare, /hypnotherapy
- **What:** The hero sentence lists five services as plain text. Make Osteopathy, Acupuncture, Foot care and Hypnotherapy link to their treatment pages and Massage link to /treatments (which lists all the massage treatments, ten of the 14 treatments), underlined in teal-300.
- **How:** Replace the string with Link elements whose ids come from TREATMENTS (osteopathy, acupuncture, footcare, hypnotherapy) so routes cannot drift; keep underline-offset 4px and a 44px touch height via padding. Build together with the #22 rewrite of the same sentence.
- **Why:** A visitor who already knows what they want gets there in one tap from the first paragraph.

### Home page: everything below the hero

#### CT6-0188 · Make 'How treatment works' readable: heading and intro vanish on a pale slanted band

`visual` · impact 5/5 · effort S

- **Where:** Home, 'The CT6 Standard' block: src/pages/HomePage.tsx lines 252-283
- **What:** A pale `bg-slate-50/50 skew-y-3` band sits behind the left column, so the slate-50 heading is washed out and the slate-400 intro paragraph is effectively invisible (home-d-3, home-m-2). Two stray white hairlines (`border-y border-slate-100`) also cut across the wallpaper above and below the block.
- **How:** Keep the slant but make the band dark: change bg-slate-50/50 on the skew-y-3 div (HomePage.tsx:255) to bg-slate-950/70, heading text-white, intro text-slate-200, and soften the two border-slate-100 hairlines to border-white/10 instead of deleting them. The white step cards then sit on a dark band. Verify by rendered pixels (screenshot + sample, as audit-contrast-pixels does), in Light and Midnight, because the DOM audit will pass either way.
- **Why:** It is the page's only explanation of how treatment works and visitors cannot read it.

#### CT6-0189 · Make 'Where to find us' readable: white heading fades into a pale wash

`visual` · impact 5/5 · effort S

- **Where:** Home, locations section head: src/pages/HomePage.tsx lines 739-750
- **What:** The section background fades from transparent to near-white (`rgba(248,250,252)`, line 741) while the heading is `text-slate-50` and the line below `text-slate-400`, so 'Where to find us.' and 'One clinic, on the High Street in Herne Bay.' dissolve (home-d-11, home-p-22, the 1024px probe).
- **How:** Remove or recolour the absolute gradient div at HomePage.tsx:741 so the section no longer fades to rgb(248,250,252); with it gone the slate-50 heading and slate-400 subtitle sit on the dark wallpaper (raise the subtitle to text-slate-200) and the white card stands out. Alternatively seat head and card on one paper surface with dark text. Verify with rendered pixels in Light and Midnight, not only the DOM audit.
- **Why:** The address is the fact a first-time patient most needs and its heading is the least visible thing on the page.

#### CT6-0190 · Show all six practitioners; acupuncture and hypnotherapy have no faces on Home

`content` · impact 5/5 · effort S

- **Where:** Home team section: src/pages/HomePage.tsx lines 455-493, plus the avatar strip at lines 585-593
- **What:** 'Meet the team' renders PRACTITIONERS.slice(0, 4), so the acupuncturist (Magdalena Lius-Youard) and the hypnotherapist (Alexandra Gibson) have no card; Magdalena is only an unnamed 56px face in the avatar strip (slice(0,5)) and Alexandra is nowhere on Home, while text says '6 practitioners' and the hero promises acupuncture and hypnotherapy.
- **How:** Map the full PRACTITIONERS array. Put '@container' on a wrapper div around the grid and the variants on the grid itself (grid-cols-2 @3xl:grid-cols-3), since a container cannot query itself: 3x2 on desktop, 2x3 on phones. Do it together with #15 (captions beneath the photo), because 'Magdalena Lius-Youard' at text-3xl will not fit a 165px phone column. Map all six into the avatar strip too.
- **Why:** The hero advertises acupuncture and hypnotherapy but the page hides two of the six people who provide them.

#### CT6-0191 · Make the phone number, address and 'Contact Us' button actually do things

`feature` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 773-815 (location card)
- **What:** The card's phone number and address are plain text (zero tel: or maps links in Home's main content, measured), and the green 'Contact Us' button carries a phone icon but opens /contact rather than calling.
- **How:** Wrap the phone number in a tel: link (CLINIC.telephoneLink, min-h-[44px]) and link the address text to the directions URL (shared constant from #8). Buttons: 'Call 01227 366473' (tel:), 'Send a message' (/contact, kept), 'Full details' (/locations); leave the Directions button to #8. Use text-xs, not the invalid text-[#10px] (see #54).
- **Why:** Phone visitors tap numbers; an older patient should never need to copy and paste.

#### CT6-0192 · Replace the three fake 90% progress bars in 'At a glance'

`trust` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 357-390
- **What:** Google rating 5.0, Reviews 56 and Practising since 2012 all fill to exactly 90% (measured 0.8999 on all three), a gauge that measures nothing, with a shimmer that loops forever.
- **How:** Replace the bars with three number tiles: '5.0' with five lucide Star icons (add Star to the import block) and aria-label 'Rated 5.0 out of 5 on Google, from 56 reviews', all read from REVIEWS_SOURCE; '56' labelled 'Google reviews', plain text until #37 supplies the real listing link; and the year tile worded as #25 decides. Delete the shimmer div and the inline @keyframes shimmer (coordinate with #54).
- **Why:** Charts that imply measurement but carry none undermine the genuine numbers beside them.

#### CT6-0193 · Phone: put the 'At a glance' heading before its four fact tiles

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 343 and 402
- **What:** On phones `order-1` / `order-2` place the tile grid first, so a visitor meets four fact boxes before the heading and intro that explain them (home-p-5 and home-p-6, then the heading in home-p-7).
- **How:** Drop the `order-2 lg:order-1` and `order-1 lg:order-2` pair, or prefix both with `lg:`, so the heading comes first below the desktop breakpoint.
- **Why:** Reading order on a phone should match what a screen reader announces.

#### CT6-0194 · Responsive section gaps: cut about 700px of phone scrolling and the blank bottom

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx line 77 (`space-y-32 ... pb-48`) and the `py-20` / `py-12` on the CT6, Guides and Locations sections
- **What:** Every gap is 8rem at every width, so the phone page is 21,832px (31 screens) and desktop leaves about 430px of empty wallpaper under the closing banner (home-d-14).
- **How:** Use `space-y-16 md:space-y-24 lg:space-y-32`, `pb-12 md:pb-24`, and `py-8 md:py-20` on the three sections.
- **Why:** A shorter phone page and no dead space before the footer.

#### CT6-0195 · Show practitioner portraits in colour at rest, not only on hover

`visual` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx line 467 (and the avatar strip at line 590)
- **What:** Portraits are `grayscale opacity-80` and only gain colour on :hover, which touch phones never get, so real people look drained on exactly the devices most patients use (home-p-10 to home-p-13).
- **How:** Remove grayscale and opacity-80 (and the hover colour swap) from the Home team portrait at HomePage.tsx:467 and from PractitionersPage.tsx:226 together; keep the bottom gradient for the caption; cut hover zoom from scale-110 to scale-105. Leave the avatar strip alone.
- **Why:** A wellbeing clinic's team should look warm and approachable on first view.

#### CT6-0196 · Quick-access cards: stop clipping their own sentences

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 199-244
- **What:** Fixed `h-64` plus `line-clamp-2` cut 'See what we treat, then...' mid-sentence and end 'Osteopathy, acupuncture, massage, foot care,...' with an ellipsis (home-d-2); at 1024px wide the titles overflow the cards. The four-column grid is chosen by browser width, not the roughly 1100px actually available.
- **How:** Replace h-64 with min-h-64 and delete line-clamp-2 so every description shows in full; do not shorten the copy. Put '@container' on a wrapper around the grid and use grid-cols-2 @5xl:grid-cols-4 on the grid. Coordinate the shared grid with #17 and the duplicate card with #33.
- **Why:** The page's four main doors currently cut off their own explanations.

#### CT6-0197 · Phone quick-access: compact 2x2 cards instead of four 256px slabs

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 199-216
- **What:** Four `h-64` cards stack to about 1,060px of scrolling before the first real section (home-p-2, home-p-3).
- **How:** Use container variants on the one grid from #16: base p-4 min-h-40 text-lg titles, @md:p-8 @md:min-h-64 @md:text-2xl; drop the decorative blur blob below @md; keep every description at text-sm and visible in full. Check 375px and 320px.
- **Why:** Gets phone visitors to the substance sooner without removing any of the four choices.

#### CT6-0198 · Phone treatment cards: remove nested padding that leaves a 190px text column

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 497, 542 and 548
- **What:** Page gutter, panel `p-8` and card body `p-10` leave about 190px for text on a 375px phone, so 'Therapeutic Full-Body & Back Massage' wraps over four lines and the '3 OF 14' badge collides with it (home-p-14 to home-p-16).
- **How:** `p-4 sm:p-8 lg:p-16` on the panel and `p-5 sm:p-8` on the card body; on narrow screens put the badge or category chip above the title.
- **Why:** Titles and descriptions get roughly 280px instead of 190px.

#### CT6-0199 · Treatment photos: right crop, colour at rest, consistent heights

`graphics` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 544-547; image URLs in src/data/index.ts
- **What:** The Osteopathy and Swedish photos are 980x306 banners forced into a 224px-wide column and then `grayscale opacity-50`, so they read as dark blobs; on phones heights range from an 85px strip to a 415px block (home-p-14 versus home-p-16). Therapeutic and Digestive massage share one Unsplash picture.
- **How:** On the photo use aspect-[16/9] @2xl:aspect-auto with object-cover (needs the wrapper from #0), no grayscale and full opacity at rest. For a per-treatment crop add an optional imageFocus to Treatment (or a small map in HomePage) and apply it as object-position. Drop the shared-picture clause.
- **Why:** Treatment photos become a pleasant, even cue instead of dark slivers.

#### CT6-0200 · Turn the two dead Guides tiles into real links, and surface read-aloud

`feature` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 637-674
- **What:** 'Self-Care Advice' and 'Works on Your Phone' look identical to the two live tiles but go nowhere.
- **How:** Link 'Self-Care Advice' to /faq, keeping its honest line about the practitioner showing you in clinic and adding the count from FAQS.length. Add a 'Listen instead of reading' tile that is a real button: speak(introText) / stop() from src/utils/readAloud.ts (both exported), rendered only when speechSupported() and settings.readAloudEnabled, with one line 'or rest a finger on any paragraph and tap the speaker'. Turn 'Works on Your Phone' into a caption under the tiles with its wording kept.
- **Why:** No more dead tiles, and an existing accessibility feature finally gets announced.

#### CT6-0201 · Review card: stop the 15px float loop and put the quote on a solid panel

`motion` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 697-730
- **What:** The quote bobs up and down 15px every 7 seconds (calm settings aside) on a `bg-white/10 backdrop-blur-3xl` glass card over a busy emblem image, so text people are reading moves and its contrast depends on the picture behind.
- **How:** Change the card to bg-slate-950/85 and replace the endless 15px y-loop with the shared one-off reveal from #49 plus a hover/focus lift of the inner mark only, so text never moves while being read. Remove this loop from #48's list.
- **Why:** Reading text should hold still, and contrast should not depend on a background image.

#### CT6-0202 · Quick access: swap the duplicate 'Our Treatments' card for 'Call or find us'

`content` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 202-205
- **What:** 'Choose a Treatment' and 'Our Treatments' both open /treatments, one right after the other, with overlapping descriptions.
- **How:** Merge them into one card carrying both descriptions, and give the freed slot to 'Call 01227 366473 . Mon-Sat' (tel:) with a small 'Find us' link; Recovery Tools stays as it is.
- **Why:** Four doors with four different destinations instead of two that do the same thing.

#### CT6-0203 · Unify the nine section 'eyebrow' pills into one component

`graphics` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 120, 266, 346, 444, 517, 617, 743, 832, 888; new src/components/ui/Eyebrow.tsx
- **What:** Nine eyebrow pills each have a different treatment: white, teal, black, outlined, grey, bordered; with differing padding, tracking and icon colour.
- **How:** Build `<Eyebrow icon tone='light|dark'>` with one padding, one tracking value and two colour tones, and swap all nine.
- **Why:** A single, consistent label style tidies the page.

#### CT6-0204 · Review card: honest star line, and pick the review by author not index

`trust` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 703, 712-719; src/data/reviews.ts
- **What:** Five Sparkles icons imply this review gave five stars, but reviews carry no per-review rating (only the 5.0 average over 56). `REVIEWS[6]` also silently changes if the list is reordered.
- **How:** Replace the sparkles with real Star icons beside '5.0 on Google . 56 reviews' with an aria-label, and select with `REVIEWS.find(r => r.author === 'Bob Eager')`.
- **Why:** Claims stay traceable to data, and the quote cannot be swapped by a list edit.

#### CT6-0205 · Replace the '1 of 14' badge with a useful category chip

`content` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx line 554
- **What:** '1 OF 14' only says a card's position in the list, and the badge collides with titles ('Osteopathy' runs into it at 436px).
- **How:** Move the category mapping (inCategory/CATEGORIES logic) into src/data so Home and TreatmentsPage share it, show the category chip with flex-wrap, and put it above the title below @2xl so it cannot collide with titles. Do it in the same change as #4.
- **Why:** A chip tells visitors what group a card belongs to and no longer collides with the title.

#### CT6-0206 · Make the whole treatment card one link and drop the 12px lift

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 535-579
- **What:** Only a small pill inside each card is a link; the card itself has `whileHover y:-12 scale:1.02`, which moves the target and softens the text. The label wraps over two or three lines.
- **How:** Make the link a stretched link (after:absolute after:inset-0) with visible 'Read more' plus an sr-only suffix naming the treatment; replace the lift with border and shadow change. Give the card a visible keyboard focus state (has-[a:focus-visible] outline on the card, or .focus-inset on the link) and re-run audit-focus.
- **Why:** A bigger, steadier tap target that is easier for older hands.

### Treatments overview page

#### CT6-0207 · Phone filter bar: one scrolling chip row, search above it

`layout` · impact 5/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx filter bar (flex-wrap gap-3 buttons, px-8 py-4, tracking-[0.25em]) and search input
- **What:** Measured at 375px: the six tabs wrap into five stacked rows and the filter bar is 445px tall, with the search box last. On phones put the search box first, then one horizontally scrolling row of chips with snap and a fade on the right edge, sized so a further chip is left half-visible and the scroll is obvious to older users. All six stay reachable by scrolling; nothing is toggled away. Desktop keeps the current wrapped layout.
- **How:** Below lg: flex-nowrap overflow-x-auto snap-x, px-5 py-3 chips, mask-image right fade. When the user clicks a chip call el.scrollIntoView({ inline: 'center', block: 'nearest' }); the default block:'start' would scroll the whole page to the chip. Do not scroll on first render. Keep chip text at 15px or more (see #11). #37 relies on this single-row form.
- **Why:** Cuts about 300px before the first treatment and makes the filter usable one-handed.

#### CT6-0208 · Replace four giant stat cards with one compact linked strip

`layout` · impact 5/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx 'Expanded Quick Stats' section (grid-cols-1 md:grid-cols-4, p-8 rounded-[2.5rem])
- **What:** On phone the four stat cards take 992px (almost 1.5 screens) before any treatment appears. At 768px the labels wrap unevenly ('GOOGLE RATING', 'PRACTISING SINCE'). Make one strip: 2x2 on phone, 4 across from md, about 88px tall, label at 12px minimum. Make each stat a link: rating to the Google reviews page, '6 practitioners' to /practitioners, '14 treatments' to the list below. Use a filled Star for the rating instead of a Heart.
- **How:** Replace the 4 card divs with a single glass bar of Link/a items using the same REVIEWS_SOURCE, CLINIC and array lengths already in the file; scroll-to uses document.getElementById('treatment-list').
- **Why:** The facts stay, the page gets 600 to 800px shorter on phones, and the numbers become useful.

#### CT6-0209 · Show the clinic's own 'helps with' words as chips on each card

`content` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx card body, reading t.conditions ?? t.whoFor from src/data/index.ts
- **What:** Show a few of the clinic's own 'helps with' words as small chips on each card that has a list. Only four treatments have one (Osteopathy 14 entries, Acupuncture 6, Hypnotherapy 11, Footcare 8). In data order the first three are Osteopathy 'Lower back pain', 'Neck pain', 'Shoulder, arm, elbow & wrist pain' (+11 more); Acupuncture 'Chronic (long-term) pain', 'Chronic tension-type headaches', 'Migraines' (+3 more); Hypnotherapy 'Sleep Issues and Insomnia', 'Anxiety', 'IBS – Gut Directed Hypnotherapy' (+8 more); Footcare 'Removal of corns and hard skin', 'Toenail cutting', 'Elderly foot care' (+5 more).
- **How:** Slice (t.conditions ?? t.whoFor) to 3 in the clinic's order, render as rounded-full text-xs chips, then a '+N more' that is plain text, not a link, since the whole card is already one link. Skip the row for the ten treatments with no list so nothing is invented. Picking different entries (for example 'Sciatica') is a clinic decision; do not hand-pick without one.
- **Why:** Patients recognise their own problem at a glance, and every word still traces to the clinic's own pages.

#### CT6-0210 · Enlarge the filter tabs, drop the wide tracking, add counts

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx tab buttons (text-[10px] font-black uppercase tracking-[0.25em] px-8)
- **What:** Tabs render at 11px black-weight capitals with 0.25em letter-spacing, hard for older readers and the reason the row wraps. Use 15px semibold sentence case ('Massage'), tracking-normal, and a derived count ('Massage 9'). Keep the teal active state.
- **How:** Count with TREATMENTS.filter(t => inCategory(t,cat)).length; set min-h-12. Same treatment for the 10px stat labels and CTA labels on this page.
- **Why:** Readable, tappable labels, and the counts show that Massage is the big shelf while the others are single treatments.

#### CT6-0211 · Stop the 'Need assistance choosing?' buttons collapsing into narrow columns

`layout` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx dark CTA panel buttons (px-12 py-6 text-lg inside flex-col sm:flex-row)
- **What:** At 1440px 'Read the Patient Guides' is squeezed to four lines in a 160px-wide button and 'Book an assessment' to two, because the two px-12 buttons share about 500px. Use flex-wrap, px-7, whitespace-nowrap and min-w-[14rem] so they either fit or stack cleanly.
- **How:** Change the wrapper to flex flex-wrap gap-4; buttons px-7 py-5 whitespace-nowrap. Verify at 1024, 1280 and 1440.
- **Why:** This is the page's main booking button and it currently looks broken.

#### CT6-0212 · Show a count, a plain summary and 'Clear filters' above the grid

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx below the filter bar; model on resultSummary/clearFilters in src/pages/PractitionersPage.tsx
- **What:** The count is screen-reader-only. Show 'Showing 9 of 14 treatments for Massage matching "oil"' with a Clear filters button whenever a tab other than All or any search is active, and make the live region name the tab and search as Practitioners does.
- **How:** Compute resultSummary, render a visible p plus a button that resets both states (and URL params), keep role="status" aria-live="polite".
- **Why:** People know what they are looking at and can always get back to everything.

#### CT6-0213 · Rewrite the 'no treatments match' state to be useful

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx empty-state motion.div (text 'No treatments match your search criteria')
- **What:** Today it says 'search criteria' (jargon), does not repeat what was typed, has no clear button, and gives no way forward. Say 'Nothing matched "zzzz" in Massage.', add Clear search, and below it 'Not sure what to call it? Ring us on 01227 366473' with the tel link.
- **How:** Echo the trimmed query and active tab, a Clear filters button, and a secondary phone link from CLINIC; keep Search-icon art, make the card 40% shorter (py-12).
- **Why:** A visitor who types 'bad knee' or 'feet' gets a next step instead of a dead end.

#### CT6-0214 · Make the search box phone-safe and show real examples to try

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx search input (type="text", text-sm, placeholder 'Search treatments...')
- **What:** The input is 14px, which makes iPhones zoom the page when tapped, and the placeholder is a weak 50%-alpha grey. Use text-base, type="search", enterKeyHint="search", autoComplete="off" and a clearer placeholder ('Try sciatica, sleep, corns'). Under it add tappable example chips drawn from the clinic's lists (Sciatica, Migraines, Sleep Issues and Insomnia, Corns). Distinguish it from the header's 'Search treatments or type a command' box.
- **How:** Pick one real item per treatment list at build time (first entry), chips set searchQuery. Placeholder colour to slate-500.
- **Why:** Older visitors do not know what to type.

#### CT6-0215 · Stop cutting card descriptions off mid-sentence

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx description p (line-clamp-3)
- **What:** Cards end in '...' at 'Commonly used for back...', 'stretchin...', 'durin...'. Every treatment description is under 200 characters (longest, Indian Head Massage, about 171), but at the roughly 270px text width of a desktop card that can still run to six lines, so line-clamp-5 could still clip it.
- **How:** Remove line-clamp-3 altogether rather than raising it, and set the text to text-slate-600 font-normal for readability. The grid already stretches cards to equal height. Also no clamp on the compact phone rows in #2.
- **Why:** Visitors read the whole sentence the clinic wrote, with no half-words.

#### CT6-0216 · Make the 'Read about' link a visible arrow button on every card

`visual` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx card footer span (text-[10px], uppercase, tracking-[0.2em]) and the hover-only chevron and 'Learn More' image overlay
- **What:** The footer link is 11px uppercase, and its chevron and the image 'Learn More' badge appear only on hover, so phone users never see an arrow. Make the footer an always-visible pill with an arrow that slides on hover and fills teal. Keep the existing hover overlay and chevron.
- **How:** Replace the footer span with an inline-flex pill (px-4 py-2 rounded-full bg-teal-50 text-teal-800 text-sm font-semibold) reading 'Read more' or the current 'Read about this treatment' with an ArrowRight, and group-hover:bg-teal-700 group-hover:text-white. Do not put t.title in the pill: 'Therapeutic Full-Body & Back Massage' would wrap. The link's accessible name comes from #23, so the pill wording does not affect it.
- **Why:** Clear, touch-friendly affordance for non-technical visitors.

#### CT6-0217 · Give card links a short, unique accessible name

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx card Link, img alt={t.title}, 'Read about this treatment' span
- **What:** Each card link reads as 'Osteopathy Osteopathy Holistic manual therapy... Read about this treatment' because the photo alt repeats the heading, and 14 links share the same label, so a screen-reader link list is useless. Make the photo alt="", point the Link at its heading with aria-labelledby and aria-describedby for the description.
- **How:** Add id={`t-${t.id}`} to the h3 and `t-${t.id}-d` to the p; Link aria-labelledby/aria-describedby accordingly.
- **Why:** WCAG 2.4.4 link purpose: each link says what it opens.

#### CT6-0218 · Turn the 'Book Online Any Time' hero pill into a real link

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx hero chip row (second div, Zap icon)
- **What:** Both hero pills look like buttons; the first states a fact and the second is an inert div that reads like a booking button but does nothing. Make it an anchor to BOOKING_URL with an ExternalLink hint, new tab, and the same 'opens our booking system' aria-label used lower down.
- **How:** Replace the div with <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">, keep styling, add hover:bg-white/10.
- **Why:** Removes a dead-feeling control from the top of the page.

#### CT6-0219 · Calm the hero on phones: smaller intro, chips in one tidy block

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx hero p (text-2xl, border-l-4 pl-8) and chip row
- **What:** At 375px the intro runs to eight lines with a big left rule and pl-8, and the 'Book Online Any Time' chip wraps onto two lines. Use text-lg below sm, pl-4, and let the chips fill width as two equal compact rows.
- **How:** text-lg sm:text-2xl, pl-4 sm:pl-8, chips text-xs px-4 py-2, w-full below sm.
- **Why:** The heading and the first action fit in the first phone screen.

#### CT6-0220 · Choose reviews that suit an all-treatments page, picking the spotlight by name

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx REVIEWS.slice(0, 3) and REVIEWS[5]; src/data/reviews.ts
- **What:** All three reviews shown (Andrew and Charlie Heap, Tomas White, Julia Rumsey) and the spotlight (Kris Holden) are about Adrian, mostly back and shoulder injuries, on a page about massage, acupuncture, foot care and hypnotherapy. Choose clinic-wide reviews instead and pick the spotlight by flag, not position. The section already links 'Google reviews' in its intro and 'Leave a review' below, so do not add a second link.
- **How:** Filter REVIEWS by r.practiceWide. Use angela smith (names osteopath, massage and foot care) as the spotlight, then karen kendall and Sharon Moon (two words, so weak) in the three-card row. Exclude Derek Harris ('chiropody'): reviews.ts notes 'chiropodist' is a protected title the clinic does not use, and printing it on a page that lists Footcare reads as the clinic's claim. Fall back to REVIEWS.find(r => r.author === 'Kris Holden'), never to REVIEWS[5]. Leave the REVIEWS order untouched, since the home page and treatment pages still pick by position.
- **Why:** The reviews fit what the page covers, and the spotlight stays fixed.

#### CT6-0221 · Lift the teal 'Patient Voices' text and review link off the dark wallpaper

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx Patient Voices eyebrow and h2 span (text-teal-600), 'Google reviews' link (text-teal-600), 'Opens Google in a new tab' (text-slate-400)
- **What:** The npm run contrast pixel audit measures /treatments failing on the Patient Voices block: 'Google reviews' link 1.67:1 (18px, needs 4.5), 'Patient Voices' eyebrow 1.85:1, 'actually said.' 1.69:1 (needs 3), the intro 'Unedited, from our' 4.11:1 (slate-300 on a lighter wallpaper patch) and 'Opens Google in a new tab' 4.14:1 (slate-400). Lift all five.
- **How:** Eyebrow and link to text-teal-200, the accent span to text-teal-300, the intro line to text-white or slate-50, and the helper line to slate-200. Teal-300 on the lighter (about rgb(95,98,105)) patch is only about 4.1:1, so go lighter than the item's teal-300 for the small text, or place the heading block on a dark glass panel (bg-slate-950/60). Verify with npm run contrast and the Midnight pass.
- **Why:** The verification link for the reviews is the hardest thing to read in the section.

#### CT6-0222 · Make 'Ask about fees' show the number and opening hours

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx Fees section, second button (tel link labelled 'Ask about fees')
- **What:** A bare 'Ask about fees' button actually dials the clinic, which on a desktop does nothing visible. Label it with the Phone icon and 'Ring 01227 366473', and add one line under it from CLINIC.openingHours (Monday – Friday 8am – 8pm, Saturday 8am – 12 noon, Sunday closed).
- **How:** Render CLINIC.telephone and map CLINIC.openingHours; keep the tel: href.
- **Why:** A visitor on a computer can read the number and see when to ring.

#### CT6-0223 · Use smaller radius and padding for the big panels on phones

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx header (rounded-[4rem] p-12), dark CTA panel and teal panel (rounded-[5rem] p-12), review cards p-10
- **What:** At 343px wide the panels keep 64 to 80px corners and 48px padding, so text columns are about 250px (170px beside the tick icons) and corners clip content. Use rounded-[2rem] p-6 below sm and keep the big radii from md.
- **How:** Responsive class prefixes: rounded-[2rem] sm:rounded-[4rem], p-6 sm:p-12 md:p-24.
- **Why:** Wider reading columns and fewer short ragged lines on a phone.

#### CT6-0224 · Fill the empty last-row slot with a 'Not sure? Ask us' card

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx grid end (14 cards = four rows of 3 plus 2)
- **What:** On desktop the final row has two cards and a blank third slot beside Footcare. Add a same-size card there when the All view is shown: 'Not sure which one? Ring 01227 366473', with the phone link and a Book online button.
- **How:** Render after the map when filteredTreatments.length % 3 === 2 at lg and activeCategory === 'All'; hide via lg:block.
- **Why:** The grid looks finished and the answer to 'which one?' sits at the end of the list.

#### CT6-0225 · Restyle the grey filter slab so it belongs to the card family

`visual` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx filter bar (bg-slate-50/50 backdrop-blur-xl rounded-[3rem] shadow-inner)
- **What:** Over the dark wallpaper the bar is a muddy mid-grey with white pills, unlike the crisp white cards. Use a dark glass bar (bg-slate-900/60, border-white/10) with white-outline pills and a solid teal active pill, or a plain white bar, so the control row matches the cards.
- **How:** Class changes; re-run contrast (small labels on the bar) and focus audit.
- **Why:** The most-used control looks deliberate instead of accidental.

#### CT6-0226 · Add a 'Before you book' link strip to existing pages

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx between the card grid and Patient Voices
- **What:** Add three plain links with icons, all to pages that already exist: 'Your first visit and common questions' (/faq), 'Opening hours and how to find us' (/locations) and 'Illustrated patient guides' (/gallery). One line each, using existing page titles.
- **How:** A three-column row of Link cards (HelpCircle, MapPin, BookOpen from lucide), text only from existing page names.
- **Why:** Answers the next questions an anxious first-time patient has, without any new claims.

### Treatment detail pages

#### CT6-0227 · Make the booking panel actually stay on screen (sticky is dead)

`layout` · impact 5/5 · effort S

- **Where:** Every /treatments/:id on desktop, right-hand 'Your first appointment' panel; src/index.css ~line 586 (body, html overflow-x-hidden); src/pages/TreatmentDetailPage.tsx line 397 (sticky top-32)
- **What:** The panel is coded sticky but scrolls away: measured on /treatments/osteopathy, after scrolling 1,200px its top is at -531px, leaving a 3,000px-tall empty dark column beside the content. html and body both have overflow-x hidden, which turns body into its own scroll box, so sticky never fires.
- **How:** Drop overflow-x-hidden from body (keep it on html, or switch html to overflow-x: clip); the App root div already carries overflow-x-clip. Keep top-32 (it clears the 80px header), then run npm run gates and the 375px horizontal-overflow check.
- **Why:** The Book button stays in reach for the whole read instead of vanishing after the first screen.

#### CT6-0228 · Fix the phone header cutting off the treatment name

`layout` · impact 5/5 · effort S

- **Where:** All 14 /treatments/:id at 320-375px, hero banner; TreatmentDetailPage.tsx lines 121-127 (aspect-[21/9], p-12, text-5xl)
- **What:** At 375px the hero is only 133px tall with 48px padding and a bottom-anchored title: on 10 of 14 pages the top of the name is clipped (Therapeutic Full-Body & Back Massage shows only 'Back Massage', 107px cut off) and Hypnotherapy runs 31px past the right edge ('Hypnotherap'). At 320px even Osteopathy overflows.
- **How:** Use aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9], p-5 sm:p-10 lg:p-16 and text-3xl sm:text-5xl lg:text-6xl with text-balance and break-words, or on phones put the h1 under the photo instead of on it. Prove it by measuring that the h1 box sits inside the hero box at 320, 375, 768 and 1440 for all 14 ids.
- **Why:** The first thing a phone patient reads is the treatment's full name, and the photo becomes a real picture instead of a 133px strip.

#### CT6-0229 · Put the Book button first, name the treatment, say where it goes

`feature` · impact 4/5 · effort S

- **Where:** Booking panel, TreatmentDetailPage.tsx lines 397-464; BOOKING_PROVIDER in src/constants.ts
- **What:** The booking panel opens with two uninformative rows (Fee, Length) and puts its only action at the bottom, labelled 'Book Assessment' on every page (odd for Swedish massage or hypnotherapy). BOOKING_PROVIDER ('Rushcliff') is defined in src/constants.ts but used nowhere, so nothing tells people the link leaves the site for a third-party booking page.
- **How:** Reorder the panel in TreatmentDetailPage.tsx: an h2 'Booking {t.title}' (names the treatment); a 'Book online' button (same words as the header's BOOK ONLINE; aria-label still says it opens in a new tab; keep trackClick); one quiet line 'Opens our online booking, run by {BOOKING_PROVIDER}, in a new tab'; a secondary 'Or ring 01227 366473' tel button (CLINIC.telephone); then the Fee/Length lines (as reworked in #14) and the included list. Do not put the treatment name on the button until #20's per-treatment links exist.
- **Why:** The button says what you are booking and where it will take you.

#### CT6-0230 · Stop the booking panel being crushed on 1024-1279px screens

`layout` · impact 4/5 · effort S

- **Where:** TreatmentDetailPage.tsx line 129 (lg:grid-cols-12) at viewports 1024-1279px: small laptops and iPad landscape
- **What:** lg: (1024px) switches the 8/4 grid on, but the 280px nav leaves a 744px main area, so the booking panel is only 189px wide at 1024 (236 at 1180, 269 up to ~1360). 'Fee' stacks against 'Ask when you book', the clock icon collides with 'Varies by treatment', and the About card is ~427px. Visible in a 1024px capture.
- **How:** Make the two-column layout depend on the content area, not the viewport: wrap the grid in an @container and use @[1000px]:grid-cols-12 (or a viewport breakpoint of about 1360px, which gives a panel of about 300px). Below that, lay the panel out as a full-width strip above About with button, phone and included list in three columns, and make it non-sticky there. Check at 1024, 1180, 1279, 1360 and 1440.
- **Why:** iPad-landscape and small-laptop patients get a readable page instead of a crushed side panel.

#### CT6-0231 · Move the booking panel up the reading and tab order

`a11y` · impact 4/5 · effort S

- **Where:** TreatmentDetailPage.tsx lines 129-466 (grid) and the booking column at the end of the JSX
- **What:** The booking column is last in the page source, so on phones it sits at about 6,100px of 7,191px, after the reviews, and keyboard and screen-reader users reach it last; the outline reads 'What patients said' then 'Your first appointment' (H3) as if it belonged to the reviews, and practitioner names jump from H2 to H4.
- **How:** Split the left column into the About card and 'the rest'. DOM order: hero, About, <aside aria-labelledby> booking panel with an h2, then the rest. At lg place About in cols 1-8 row 1, the aside in cols 9-12 with row-span-2 and self-start (so the sticky fix #0 still works), and the rest in cols 1-8 row 2. That gives phones About, then booking, then the rest, with no JS. Make practitioner names h3. Accept that tab order reaches the right-hand panel before the left-hand sections on desktop (it is the booking action).
- **Why:** Booking is reachable early for everyone, and the heading outline makes sense to screen readers.

#### CT6-0232 · Give the header an intro line, two buttons and provider faces

`content` · impact 4/5 · effort S

- **Where:** Hero, TreatmentDetailPage.tsx lines 121-127; Treatment.desc in src/data/index.ts
- **What:** The hero shows only the name; each treatment's one-line summary (t.desc) is never shown on its own page, and who gives it and how to book are 700px lower.
- **How:** Under the image (not over it, for contrast) add t.desc as an 18-20px lead, then 'Book {title}' and 'Ring {phone}' buttons and overlapping avatars 'With Adrian Hatcher and Leon Benning' from practitionersFor(t.id), each linking to the profile; omit the avatars when the list is empty.
- **Why:** In five seconds a visitor knows what it is, who gives it and how to book.

#### CT6-0233 · Render treatment text as real paragraphs so highlighting and Listen work

`a11y` · impact 4/5 · effort S

- **Where:** 'About the Treatment' card, TreatmentDetailPage.tsx lines 156-158; TEXT_SELECTOR in ReadingHighlight.tsx and ListenButton.tsx
- **What:** t.content is one string inside a single <div class='whitespace-pre-line'>. The gold reading highlight and the Listen chip only attach to p, li, blockquote and headings, so the page's most important prose can be neither highlighted nor read aloud, and screen readers get one block.
- **How:** Split t.content on blank lines and render each part as <p className='max-w-[65ch]'>, with the first paragraph slightly larger as a lead.
- **Why:** The site's own accessibility features finally work on the main text of every treatment.

#### CT6-0234 · Lift each treatment's safety sentence into a visible callout

`content` · impact 4/5 · effort S

- **Where:** src/data/index.ts: acupuncture (~line 272), pregnancy-massage (~line 145), footcare (~line 303); About card in TreatmentDetailPage.tsx
- **What:** The sentences a patient must not miss are the last line of a long paragraph: 'bleeding disorder or anticoagulants, talk to your GP', 'sudden swelling of face, hands or feet, contact your midwife or GP straight away', 'see your GP if you think you may have an infection'.
- **How:** Add safetyNote?: string to Treatment, move each sentence there verbatim, and render it under the lead as a bordered amber-50 box (amber-900 text, alert icon, role='note').
- **Why:** The one sentence that protects a patient is no longer a footnote.

#### CT6-0235 · Stop phone cards wasting a quarter of their width on padding

`layout` · impact 4/5 · effort S

- **Where:** Section cards in TreatmentDetailPage.tsx (lines 131, 148, 194, 221, 262, 293, 365: p-8/p-10/p-12, rounded-[3rem], text-3xl h2)
- **What:** On a 311px card with p-10 the text column is only 231px (74%), so the About text wraps at about 22 characters, the 48px corner radius eats the corners and the h2 wraps beside its icon. The phone page is 7,191px tall against 4,257px on desktop.
- **How:** Use p-5 sm:p-8 lg:p-10, rounded-3xl sm:rounded-[3rem] and text-2xl sm:text-3xl on h2s; keep body text at 18px. Re-measure page height on the phone sweep.
- **Why:** Wider lines and a noticeably shorter scroll for patients on phones.

#### CT6-0236 · Choose reviews by treatment instead of the same two everywhere

`content` · impact 4/5 · effort S

- **Where:** 'What patients said', TreatmentDetailPage.tsx lines 365-393; src/data/reviews.ts
- **What:** Every treatment page hard-codes REVIEWS[6] (Bob Eager) and REVIEWS[8] (karen kendall) by array position, so Hypnotherapy and Footcare carry 'treat short term injuries' beside a talking therapy and a foot-care page, and adding a review to the list silently changes what shows (reviews.ts even tells editors to append only).
- **How:** Add reviewsForTreatment(id) in src/data/reviews.ts: (1) on osteopathy only, reviews that name Adrian or Leon (all describe osteopathic care), reusing namesIn; (2) for every treatment, practiceWide reviews whose treatments[] fit it (angela smith: osteopath, massage, foot care; Derek Harris: osteopath); (3) then practiceWide reviews naming no treatment (karen kendall, Sharon Moon). Never show a review that names a practitioner on a page for a treatment the reviewer did not mention. If fewer than two qualify show what qualifies plus the rating summary (#23). Optionally let the clinic tag each review with the treatment ids it is about, after reading it, instead of matching words. Add a test that no named-practitioner review appears outside osteopathy.
- **Why:** Praise sits beside the treatment it is about, and no review is attached to a service its author never mentioned.

#### CT6-0237 · Write a unique 155-character search description for each treatment

`seo` · impact 3/5 · effort S

- **Where:** PageMeta.tsx lines 96-100 (/treatments/:id template); Treatment in src/data/index.ts
- **What:** The description is t.desc plus the same tail on all 14 ('What the treatment involves and how to book at the Herne Bay clinic.'), about 205 characters for Osteopathy, so search results cut it before 'Herne Bay'.
- **How:** Add metaDescription (max 155 characters, 'in Herne Bay' within the first 100) to each Treatment, written only from that treatment's own content, with the current template as fallback; add a length check to audit-honesty.
- **Why:** Search snippets read cleanly and mention the town.

#### CT6-0238 · Replace the dim emblem tile in reviews with a rating summary

`layout` · impact 3/5 · effort S

- **Where:** 'What patients said', TreatmentDetailPage.tsx lines 371-392; REVIEWS_SOURCE in src/data/reviews.ts
- **What:** Quotes squeeze into a 270px column beside an aspect-video emblem photo at 60% opacity that says nothing (about 200px of dead space on phones), and the five stars have no text equivalent.
- **How:** Swap the tile for a summary: '5.0' large, 'from 56 Google reviews' (read from REVIEWS_SOURCE), 'Read them on Google' (REVIEWS_SOURCE.url) and 'Leave a review' (writeUrl) links; wrap stars in role='img' aria-label='5 out of 5 stars'; mark quotes up as figure/blockquote/figcaption at 18px.
- **Why:** The block carries real, checkable proof and gives patients a way to verify and add to it.

#### CT6-0239 · Make FAQ rows full-width tap targets with a correct chevron

`a11y` · impact 3/5 · effort S

- **Where:** FAQItem, TreatmentDetailPage.tsx lines 28-63
- **What:** The button is 26px tall because the padding sits on the wrapper, so only the text line is tappable; the chevron points right and rotates 180 degrees to point left when open; answers are slate-500 at weight 300.
- **How:** Move py-4 into the button (min-h-[56px]), use ChevronDown rotate-180, 18px questions and slate-700 answers at normal weight, and add a 'More answers on our Questions page' link to /faq under the list.
- **Why:** Older thumbs hit the row first time, and the arrow means what it shows.

#### CT6-0240 · Stop showing 'Who is this for?' over one sentence on ten pages

`layout` · impact 3/5 · effort S

- **Where:** 'Who is this for?' card, TreatmentDetailPage.tsx lines 221-261
- **What:** 10 of 14 treatments (every massage) have neither conditions nor whoFor, so the card is a heading over one sentence ('Not sure whether Sports Massage suits you? Ring...') stretched to the height of its neighbour.
- **How:** When there is no list, retitle it 'Not sure if it suits you?' and render a slim full-width strip with the phone number and an 'Ask online' button; keep 'Who is this for?' only where the clinic's list exists.
- **Why:** The heading no longer promises an answer the page does not give.

#### CT6-0241 · Lay out long condition lists in two columns, not one tall column

`layout` · impact 3/5 · effort S

- **Where:** 'Who is this for?' list, TreatmentDetailPage.tsx lines 236-243 (osteopathy has 14 items, hypnotherapy 11)
- **What:** Osteopathy's 14 single-line bullets (and Hypnotherapy's 11) stack into a column 436px tall in a 259px-wide text column, which is what pushes the neighbouring teal card into empty space.
- **How:** When the list has more than 6 items, make the 'Who is this for?' card span both columns (md:col-span-2) and set the list in sm:columns-2 lg:columns-3 with break-inside-avoid; the teal card then sits below it (or becomes the strip described in #16/#25). Keep the 8-or-fewer lists as they are. Do not use two columns inside the half-width card.
- **Why:** The list is scannable at a glance rather than a scroll of its own.

#### CT6-0242 · Add jump-to chips so phone visitors can skip a 7,000px page

`feature` · impact 3/5 · effort S

- **Where:** Under the hero; section ids across TreatmentDetailPage.tsx
- **What:** Osteopathy is 7,191px tall on a phone (about nine screens) with no way to skip to the booking details or the questions.
- **How:** A horizontally scrolling chip row 'About · Who it's for · Questions · Who you'll see · Reviews · Book', each linking to a section id with scroll-mt-28, all visible by default.
- **Why:** Phone patients reach the part they came for in one tap.

#### CT6-0243 · Keep phone numbers whole and make them proper tap targets

`a11y` · impact 3/5 · effort S

- **Where:** Phone links in TreatmentDetailPage.tsx lines 244-250, 253-259, 340-346 and the booking panel
- **What:** Phone numbers in running text break mid-number: at 375px the 'Who is this for?' sentence on Therapeutic Full-Body & Back Massage wraps '01227 / 366473' (link box 46px tall in two pieces), and at 320px 12 of 14 treatment pages do the same. The links are 17-20px tall at 14-16px type, small targets for older patients.
- **How:** One shared <PhoneLink> component with whitespace-nowrap, text-base, py-2 -my-2 (a 44px target) and aria-label 'Ring the clinic on 01227 366473', used in the 'Who is this for?' card (both branches), the providerless 'ring to ask' sentence and the booking panel. Verify with getClientRects().length === 1 on all 14 ids at 320 and 375.
- **Why:** A number that wraps is a number people mis-dial.

#### CT6-0244 · End each page with a booking band and today's opening hours

`feature` · impact 3/5 · effort S

- **Where:** New band after the reviews block in TreatmentDetailPage.tsx; todaysHoursNotice() in src/App.tsx lines 342-353
- **What:** The page ends on reviews and then the footer, with no last prompt at the moment a visitor has decided.
- **How:** Export the hours helper to src/utils/hours.ts and add a band 'Ready to book {title}?' with Book and Ring buttons and 'Usually open today 8am to 8pm', using the same 'usual hours' wording the bell already uses.
- **Why:** There is a clear next step at the end of the read, and the hours come from the clinic's data.

#### CT6-0245 · Show 'Before you come' basics up front, not behind FAQ toggles

`content` · impact 3/5 · effort S

- **Where:** New strip under the About card; wording from the FAQItem answers at TreatmentDetailPage.tsx lines 312-319
- **What:** 'No GP referral needed', 'comfortable clothing' and 'you may ask for a chaperone' are only visible after opening two FAQ toggles, though they are what an anxious first-time patient wants to know before booking.
- **How:** Three icon tiles (ClipboardCheck, Shirt, UserCheck; add them to the lucide import) under the About card, using the FAQ answers' own words: 'No GP referral needed to book with us (check with your insurer first if it is paying)', 'Comfortable clothing you can move in', 'You can ask for a chaperone or bring someone with you'. Leave the FAQ unchanged.
- **Why:** The three facts that settle most first-visit worries are visible by default.

#### CT6-0246 · Make body text heavier and darker for older readers

`visual` · impact 3/5 · effort S

- **Where:** About text TreatmentDetailPage.tsx line 156 (font-light slate-600 text-lg); FAQ answer line 57 (font-light slate-500)
- **What:** About text (TreatmentDetailPage.tsx line 156: font-light text-slate-600 text-lg) and the 'Who is this for?' intro and ring-us sentences (lines 233, 244, 253: font-light slate-600) render pale in Inter weight 300, hard for older readers.
- **How:** Use font-normal, text-slate-700 and leading-8 on the About paragraphs and the 'Who is this for?' copy only; FAQ answers are covered by #24 and line length by #8. Re-run audit-contrast (it can only improve) and the Midnight pass.
- **Why:** The page is easier to read for the patients most likely to use it.

#### CT6-0247 · Raise aftercare card text from faint grey to comfortably readable

`a11y` · impact 3/5 · effort S

- **Where:** 'Aftercare & Recovery', TreatmentDetailPage.tsx lines 193-218 (7 treatments)
- **What:** Items are slate-400, 14px, weight 300 on slate-950, they recolour on hover although nothing is clickable, and the footer 'AGREED WITH YOU AT EACH VISIT' is 12px tracking-widest.
- **How:** text-slate-200 text-base font-normal, drop the group-hover recolour, and set the footer in 14px sentence case.
- **Why:** Advice people need after treatment is the part they most need to read.

#### CT6-0248 · Add a visible 'Listen to this page' button

`feature` · impact 3/5 · effort S

- **Where:** Beside the About heading in TreatmentDetailPage.tsx; speak/stop in src/utils/readAloud.ts; ListenButton.tsx
- **What:** The free read-aloud chip only appears after hovering or resting a finger on a paragraph, so most visitors never find it.
- **How:** A button that calls speak() on the lead plus about text, switches to 'Stop', hides itself when speechSupported() is false, and respects settings.readAloudEnabled.
- **Why:** Older and low-vision patients can have the page read to them, at no cost.

#### CT6-0249 · Richer practitioner cards, no orphans, and a clearer 'meet the team' link

`layout` · impact 3/5 · effort S

- **Where:** 'Who provides this treatment', TreatmentDetailPage.tsx lines 327-363
- **What:** One provider (Alexandra, Clare) sits in the left half with the right half empty, three (Sports Massage) leave an orphan card; photos are 80px, 'View profile' is 10px, names are all-caps, hover:shadow-premium is invisible on the dark ground, and the 'View All' link is 12px teal-600 that wraps to 'VIEW / ALL' on phones.
- **How:** Use grid-cols-[repeat(auto-fit,minmax(280px,1fr))]; for one provider show a wide card with a 112px photo, qualifications and the first sentence of their philosophy; sentence-case 18px names; 'View profile' at 14px with an arrow; hover:-translate-y-0.5 plus a teal ring; rename the link 'Meet the whole team' in nowrap teal-300 at 14px.
- **Why:** Patients see who will treat them, with their credentials, at a readable size.

#### CT6-0250 · Surface 'home visits are available' on the Footcare page

`content` · impact 3/5 · effort S

- **Where:** /treatments/footcare; Clare Rogers's bio in src/data/index.ts line 363; new Treatment.goodToKnow
- **What:** For older patients the most useful fact, 'Home visits are available for people who cannot get to the clinic', appears only inside Clare's profile, not on the Footcare page itself.
- **How:** Add goodToKnow?: string[] to Treatment and show it as a chip row under the lead on Footcare, copied verbatim from Clare's published bio.
- **Why:** People who cannot travel find out before they give up.

### Practitioner pages

#### CT6-0251 · Show portraits in natural colour, not grey until hovered

`visual` · impact 4/5 · effort S

- **Where:** Team cards; PractitionersPage.tsx line 226 (grayscale group-hover:grayscale-0 duration-1000); HomePage.tsx line 467 uses the same treatment
- **What:** Every card portrait is black and white until a mouse hovers it. On a phone hover never fires, so half the audience never sees anyone in colour and a caring clinic reads cold and corporate.
- **How:** Remove grayscale and group-hover:grayscale-0 and the 1000ms transition; keep a gentle group-hover:scale-[1.03] at 500ms; re-run audit-contrast for the overlaid name afterwards. Pair with the portrait fix so Adrian's photo is not shown raw (next-but-two item).
- **Why:** Warm, recognisable faces build trust, and patients book the person they recognise.

#### CT6-0252 · Keep the bio's two paragraphs as two paragraphs

`layout` · impact 4/5 · effort S

- **Where:** Profile 'About' card, PractitionerDetailPage.tsx line 177; bios in src/data/index.ts; card teaser PractitionersPage.tsx line 246
- **What:** Every bio has a blank line between two paragraphs, but the page renders <p>{practitioner.bio}</p>, so they run together as one 12-line block of 20px light text (visible on Adrian's desktop and phone shots). Split them.
- **How:** bio.split(/\n\s*\n/).map(...) into separate <p> inside space-y-5; first paragraph text-xl, later ones text-lg, max-w-[65ch], font-normal instead of font-light; use only the first paragraph for the card teaser.
- **Why:** Shorter blocks are easier for older readers and make the page look edited rather than dumped.

#### CT6-0253 · Make the filter bar a short, thumb-friendly block on phones

`layout` · impact 4/5 · effort S

- **Where:** Filter toolbar, PractitionersPage.tsx lines 170-202
- **What:** At 375px the toolbar is 445px tall (seven stacked pills in five rows) before the first card; on desktop it wraps to two rows with orphans and the placeholder is cut off ('Filter by name or specialit...'). Pill text is 11px with 0.25em tracking, and the input is 14px, which makes iOS Safari zoom the page on focus.
- **How:** Pills text-sm in sentence case, min-h-[44px] px-4, laid out grid grid-cols-2 gap-2 below sm (about 200px, nothing hidden); search input text-base with placeholder 'Name or treatment', full width above the pills on phones; reduce the container radius from 3rem to 1.5rem.
- **Why:** Cuts a screenful of chrome on phones and removes the surprise zoom for iPhone users.

#### CT6-0254 · Fix the cramped profile layout at tablet width (768px)

`layout` · impact 4/5 · effort S

- **Where:** /practitioners/:id between 768 and 1023px; PractitionerDetailPage.tsx lines 87-88 and 156 (md:grid-cols-12, md:col-span-4 / md:col-span-8)
- **What:** At 768px (iPad portrait) the contact card is about 213px wide, and the same squeeze happens at 1024-1130px where the sidebar takes 280px. Probed on Alexandra's profile: 'Qualifications' and 'Clinical Hypnotherapist' run to or past the card edge (card scrollWidth 216 > clientWidth 203 at 1024), and the Call button wraps onto two lines (84px high, icon orphaned). Cause: md:grid-cols-12 with gap-12 spends 528px of the row on 11 gutters, so the content width, not the viewport, decides the column.
- **How:** In PractitionerDetailPage.tsx replace md:grid-cols-12 / md:col-span-4 / md:col-span-8 (lines 87-88 and 156) with a two-track grid, md:grid-cols-[minmax(240px,300px)_minmax(0,1fr)] md:gap-8, and drop the col-span classes; the card still stacks below that. Add min-w-0 and break-words to the card's text. Do not move the split to lg:. Verify at 768, 1024, 1180 and 1440, and add 768 and 1024 to the audit pass in #54.
- **Why:** Tablets are a common device for older patients and the overflow looks broken.

#### CT6-0255 · Stop wasting phone width on nested padding; unify the card rhythm

`layout` · impact 4/5 · effort S

- **Where:** All profile sections, PractitionerDetailPage.tsx lines 163-365 (p-10, p-8, space-y-4, gap-8)
- **What:** Measured at 375px: sections are 343px wide with 40px padding (263px of text), and reviews sit in a p-10 panel holding p-8 cards, leaving about 195px for a quote. Gaps also alternate between 16px (stacked cards) and 32px (grids).
- **How:** Use p-5 sm:p-8 md:p-10 throughout; on phones render review cards straight on the page without the wrapper panel; use a single gap-6 for stacks and grids.
- **Why:** Wider text columns and an even rhythm make a long profile far easier to read on a phone.

#### CT6-0256 · Explain the letters after each name in plain words

`a11y` · impact 4/5 · effort S

- **Where:** Card qualification chip (PractitionersPage.tsx 239-243); profile contact and Credentials cards (PractitionerDetailPage.tsx 106-120, 291-296)
- **What:** Alexandra's chip reads 'HPD DSFH MNCH(Reg) AFSH CNHC' and Leon's 'M.Ost & Pg Dip Sports & Ex Med' with no hint what they mean. Her own bio already spells out HPD, DSFH, CNHC and AFSH, so show those expansions as a small definition list on the profile.
- **How:** Add qualificationsExplained?: {letters, meaning}[] holding only expansions found in the clinic's own text; render as a dl under the letters on the profile; leave the card chip as it is (the card is a link and touch has no hover).
- **Why:** Credentials only reassure if the reader can understand them.

#### CT6-0257 · Label reviews honestly: real source line, no decorative stars, show all

`trust` · impact 4/5 · effort S

- **Where:** Profile 'Patient Experiences' and 'What patients say about the clinic'; PractitionerDetailPage.tsx lines 324-362; src/data/reviews.ts
- **What:** Adrian has four reviews naming him but the page shows two (limit = 2); five gold stars sit beside the heading whatever the reviews say (an implied personal rating); nothing says the quotes come from Google; short quotes sit in tall equal-height cards; quote text is light grey italic.
- **How:** Show two plus a 'Show 2 more reviews that name Adrian' button (adds, never hides); replace the stars with '5.0 from 56 Google reviews of the clinic' from REVIEWS_SOURCE plus 'Read them on Google' (url) and 'Leave a review' (writeUrl) links; items-start on the grid; quotes not-italic text-lg text-slate-700.
- **Why:** Reviews persuade only when their source is clear and checkable.

#### CT6-0258 · Rewrite the closing Book box per person, with phone and hours

`content` · impact 4/5 · effort S

- **Where:** Profile bottom CTA, PractitionerDetailPage.tsx lines 364-388
- **What:** All six end with 'Start Your Recovery with {name}' and 'tailored health journey', which is wrong for foot care, massage or hypnotherapy; the Book Now button hides that it opens another site (only the aria-label says so); there is no phone number or hours.
- **How:** Heading 'Book an appointment with {first}'; one line from an optional bookingNote field (Clare: home visits; Alexandra: the first meeting is an initial consultation); Book button with an ExternalLink icon and 'opens in a new tab'; a second button 'Or call 01227 366473' and hours from CLINIC.openingHours.
- **Why:** The most important button on the page should say what it does and offer the phone alternative.

#### CT6-0259 · Add Previous / Next practitioner and the rest of the team

`feature` · impact 4/5 · effort S

- **Where:** Bottom of /practitioners/:id after the Book box; PractitionerDetailPage.tsx after line 388
- **What:** A profile ends at the Book box, a dead end, while the clinic's own site links between practitioners. Add a 'Meet the rest of the team' row after the Book box: the other five people as small face cards (portrait, name, role), each linking to their profile.
- **How:** After PractitionerDetailPage.tsx line 388, map PRACTITIONERS.filter(p => p.id !== practitioner.id) to the 'face' variant of PractitionerCard (#15); links go to /practitioners/${id}; five across from lg, a two-column grid on phones. No previous/next wrap-around, because the team has no natural order.
- **Why:** Visitors comparing people keep browsing instead of going back to the list.

#### CT6-0260 · Add breathing room between the name block and the About card

`layout` · impact 3/5 · effort S

- **Where:** Profile header, PractitionerDetailPage.tsx line 157
- **What:** Measured on all six profiles: the role line ('Principal Osteopath') ends at y=288 and the About card begins at y=288, a gap of 0px, so teal text touches the card edge. md:not-sr-only resets the margin to 0, which beats the parent's space-y-12.
- **How:** Change the wrapper to className='sr-only md:not-sr-only md:mb-10', or make the right column flex flex-col gap-10.
- **Why:** Removes the most visible spacing defect on every profile with a one-line change.

#### CT6-0261 · Keep the Call / Book panel in view while reading a profile

`feature` · impact 3/5 · effort S

- **Where:** Profile left-column contact card, PractitionerDetailPage.tsx lines 97-153
- **What:** Probe: after scrolling 1,100px on a profile the Call and Email buttons are out of view, on a page about 3,300-4,100px tall (the header's Book Online stays, but there is no Call on desktop). Keep the contact card in view while reading, show the clinic hours under Call, and reword 'Email about Adrian' to 'Email the clinic about Adrian' with a prefilled body.
- **How:** Wrap the contact card in <div className='md:sticky md:top-24'> as a direct child of the left column (which stretches to the row height); do not put sticky on the card itself, because its holographic-border class applies position: relative after Tailwind's utilities in the same layer. #main-content is not an overflow container (the page scrolls on the window and the root uses overflow-x-clip, which does not break sticky). Hours from CLINIC.openingHours under Call; mailto subject plus body 'Hello, I would like to ask about an appointment with {name}.' with no personal data. Check it at 768-1023px after #13.
- **Why:** The action stays one tap away however far a reader scrolls.

#### CT6-0262 · Turn specialism chips into links to the treatment pages

`feature` · impact 3/5 · effort S

- **Where:** Profile 'Core Specialisations' chips, PractitionerDetailPage.tsx lines 240-244; PROVIDED_BY in src/data/index.ts
- **What:** The chips are inert text although the site has pages for Osteopathy, Sports Massage, Acupuncture, Swedish Massage, Hypnotherapy and Footcare. Link a chip when a page exists (Diabetic Foot Care, Elderly Foot Care and Corn Removal to footcare); leave 'Dry Needling' and 'Chronic Spinal Patients' as plain text.
- **How:** Export treatmentIdFor(label) next to PROVIDED_BY; render <Link to=/treatments/${id}> or a <span>; do not do this on the team cards, where the whole card is already a link.
- **Why:** Patients reach 'what is this treatment' in one tap, and the site gains crawlable internal links.

#### CT6-0263 · Merge the duplicate Specialisations and Services boxes

`layout` · impact 3/5 · effort S

- **Where:** Profile, PractitionerDetailPage.tsx lines 233-266
- **What:** Keri's two boxes list the same four items, Clare's and Alexandra's overlap, and the 'CORE SPECIALISATIONS' heading (18px, 0.2em tracking) wraps to two lines beside a tiny icon at 1440 and 1024.
- **How:** One card 'What {first} treats and offers' showing the de-duplicated union as a single list; where the lists genuinely differ, two sub-lists 'Specialises in' and 'Also offers'; sentence-case 22px heading.
- **Why:** Removes visible repetition and a shorter page.

#### CT6-0264 · Stop repeating Role and Qualifications four times on one profile

`layout` · impact 3/5 · effort S

- **Where:** Profile header, contact card and Credentials; PractitionerDetailPage.tsx lines 106-130 and 279-317
- **What:** The role shows in the header, the contact card and Credentials; qualifications in the contact card and Credentials. For Keri, Credentials is a card holding one row that repeats her role. Clare's 'Qualifications: SMAE Institute' is a school, not a qualification.
- **How:** The contact card holds only actions. Credentials renders only when it has a row beyond the role, and labels rows by what they are: 'Trained at' for Clare (SMAE Institute, Maidenhead), 'Qualified in' for Keri (Swedish, deep tissue, sports and remedial back therapy), 'Qualifications' where the clinic gives letters; 'Regulated by' stays. The role stays in the header.
- **Why:** Each fact appears once, honestly labelled, and thin cards disappear.

#### CT6-0265 · Add a 'Not sure who to see?' call line above the cards

`feature` · impact 3/5 · effort S

- **Where:** Team page between filter bar and grid, PractitionersPage.tsx after line 202
- **What:** Patients who arrive with a problem and no trade vocabulary have no prompt; the treatment pages already tell people to ring and ask. Add a calm one-line strip: 'Not sure who to see? Ring 01227 366473 and ask.' as a tap-to-call link.
- **How:** A <p> with a tel:${CLINIC.telephoneLink} link and the opening hours from CLINIC; do not say who answers or what advice is given.
- **Why:** Gives hesitant older visitors a human route instead of a dead end.

#### CT6-0266 · Show every practitioner's registration, with a link that checks it

`trust` · impact 3/5 · effort S

- **Where:** Credentials 'Regulated by' row, PractitionerDetailPage.tsx lines 297-315; CLINIC.regulator in src/data/clinic.ts
- **What:** Only osteopaths get a 'Regulated by' row, and it links to the GOsC home page though the text says 'You can check the register yourself'. Alexandra's bio says she is NCH-registered and a CNHC member, but her registrations are not in the structured block.
- **How:** Add registrations?: {body, url, note}[]. Osteopaths link to https://www.osteopathy.org.uk/register-search/ (verified as the GOsC register search). Alexandra gets 'Complementary & Natural Healthcare Council' linking to https://search.cnhcregister.org.uk/ and 'NCH' written as the clinic writes it. Add a registration-number field only if the clinic supplies one.
- **Why:** A link straight to the register turns a claim into something a patient can verify.

#### CT6-0267 · Add a short 'In their own words' quote to each profile

`content` · impact 3/5 · effort S

- **Where:** Profile, above About or beside the lettered Philosophy and Approach cards; src/data/index.ts
- **What:** Clare's, Keri's, Magdalena's and Alexandra's pages on the clinic's site are in their own voice; ours is third person. Use one verbatim sentence each, e.g. Clare: 'I like to work with the patient to try to maintain foot health through a combination of treatment and advice.' Keri: 'I enjoy working holistically with my clients...'
- **How:** quote?: string with the source page in a comment; large text-2xl pull-quote with a small portrait; omit for anyone whose page has no first-person line.
- **Why:** Hearing a person's own voice is the warmest, most honest way to introduce them.

#### CT6-0268 · Raise the tiny labels to a readable size

`a11y` · impact 3/5 · effort S

- **Where:** Team cards and profile; PractitionersPage.tsx lines 181, 248-251, 259; PractitionerDetailPage.tsx lines 113, 127, 288, 293
- **What:** Measured: card chips and 'Clinical Focus Areas' / 'Appointments' labels are 10-11px with wide tracking, and profile labels are text-[10px]; the audience skews older. (Filter pills are handled in #12.)
- **How:** Minimum 13px (text-[13px]) for card chips, 'Clinical Focus Areas', 'Appointments' and the profile's Role, Qualifications and Regulated by labels (PractitionersPage.tsx lines 248-259; PractitionerDetailPage.tsx lines 113, 127, 288, 293, 299); letter-spacing no more than 0.08em; sentence case except short eyebrows. Re-run audit-contrast and audit-focus because wraps will change.
- **Why:** Small, widely spaced capitals are the hardest text for older eyes to read.

#### CT6-0269 · Give each card a short link name and proper list and heading structure

`a11y` · impact 3/5 · effort S

- **Where:** Team grid, PractitionersPage.tsx lines 209-269
- **What:** Measured: each card link's accessible name is the role, name, qualifications and the start of the bio (over 160 characters); the photo alt repeats the name; headings jump from h1 to h3; the grid is a div, so a screen reader cannot say 'list, 6 items'.
- **How:** aria-labelledby pointing at the name h3 and aria-describedby at the role; alt='' on card photos; a visually hidden <h2>The team</h2> before the grid; render the grid as <ul role='list'> with <li>.
- **Why:** Screen-reader users hear 'Adrian Hatcher, Principal Osteopath' instead of a paragraph per link.

#### CT6-0270 · Keep filters in the address, show the count, improve the empty state

`feature` · impact 3/5 · effort S

- **Where:** Team filters and empty state, PractitionersPage.tsx lines 35-37 and 270-290
- **What:** Filters live in useState, so Back from a profile returns to 'All' and a link cannot open 'Foot Care'; the count is only spoken to screen readers. The empty state says 'No practitioners match that search' with one button.
- **How:** useSearchParams for ?treatment= and ?q=; visible 'Showing 2 of 6' with a Clear link; the empty state adds the tel link and 'Try back, foot or sleep'.
- **Why:** Back works as expected, treatment pages can deep-link to a filtered list, and dead ends become routes.

#### CT6-0271 · Use plain headings and one heading style on the profile

`visual` · impact 3/5 · effort S

- **Where:** PractitionerDetailPage.tsx lines 172-285
- **What:** Five heading styles coexist on the profile: About (14px), Core Philosophy (12px with a boxed 'P'), Core Specialisations (18px), Credentials (24px), Clinical Outcomes. 'Core Philosophy' and the card's 'Clinical Focus Areas:' are jargon; the boxed 'P' and 'A' mean nothing.
- **How:** One SectionHeading component (h2, sentence case, 22px, optional icon) for About, philosophy, approach, Credentials and Clinical Outcomes. Rename to 'What matters to Adrian' and 'How Adrian works'. The Specialisations and Services headings are renamed as part of the merge in #27. On cards, 'Clinical Focus Areas:' becomes 'Specialises in'.
- **Why:** A calmer, plainer page for readers who skim.

### Guides, films and resources

#### CT6-0272 · Lift the guide and film pop-ups above the site header and sidebar

`layout` · impact 5/5 · effort S

- **Where:** Gallery page, guide viewer and film dialog: src/pages/GalleryPage.tsx (dialogs ~lines 352-443); same fix for src/pages/ResourcesPage.tsx (~386)
- **What:** I opened the viewer in the built site: its Close, Download, Rotate and Previous buttons and the '1 / 38' counter sit UNDER the app header and left menu on desktop and phone (elementFromPoint at the Close button lands on the header's 'Enter full screen'), and the top of every guide, its title, is clipped by the header. Only Next, Escape and a backdrop click still work. The film dialog's Close (top-8 right-8) is hidden the same way and the player sits off-centre.
- **How:** Wrap each AnimatePresence dialog in createPortal(..., document.body) (DashboardPage.tsx:1208 already does this). The dialogs currently live inside MAIN z-[var(--z-content)] (App.tsx:841), a stacking context, so z-modal 90 never beats header 50 or sidebar 60. Re-run npm run focus afterwards.
- **Why:** Patients can finally see, reach and use Close, Save, Turn and Back, and read each guide from its title down.

#### CT6-0273 · Put 999 and NHS 111 at the top of Resources on phones

`layout` · impact 5/5 · effort S

- **Where:** Resources page, directly under the hero: src/pages/ResourcesPage.tsx (hero ~155-165; Emergency box ~307)
- **What:** On a 375px phone the only emergency information is the Emergency box. It is the first card of the second column, so it sits about 3,100px down a 6,200px page, after the guide card, four films and five FAQs (see resources-p-5). The phone dock has a CALL button, but it rings the clinic, not 999 or NHS 111. Add a compact strip straight under the hero, below the lg breakpoint only: 'In an emergency call 999. For urgent advice that is not an emergency call NHS 111', with two large tel: buttons. The existing full box stays exactly as it is.
- **How:** New <aside aria-label="Emergency numbers" className="lg:hidden"> right after the </header> in src/pages/ResourcesPage.tsx, reusing the same tel:999 and tel:111 anchors and the red-50 / red-800 palette as the existing box (a light card, so it clears the 4.5:1 contrast gate over the wallpaper). Buttons min-h-14, with the digits shown in the label (see #6).
- **Why:** The most important safety information is reachable in the first screen for the people most likely to need it.

#### CT6-0274 · Show the site's own urgent-help answer inside the Emergency box

`content` · impact 5/5 · effort S

- **Where:** Resources page, Emergency Info card: src/pages/ResourcesPage.tsx (~307-325); wording already in src/data/faq.ts line 57
- **What:** faq.ts already holds 'When should I seek urgent medical help instead of booking?' (loss of bladder or bowel control, numbness around the saddle area, sudden severe leg weakness, back pain with high fever or after a significant injury) but the Resources page picks five other questions and never shows it. Print that answer under the intro line of the Emergency card, read by its question text exactly as RESOURCE_QUESTIONS does, and link to the warning-signs guide.
- **How:** const urgent = CLINIC_FAQS.find(i => i.q === 'When should I seek urgent medical help instead of booking?'); render item.a in a text-sm paragraph, then a Link to the gallery guide 'Sciatica: warning signs and self-help' (gallery-09) once deep links exist.
- **Why:** Someone with red-flag symptoms reads what to do right where they are looking, in words the site already carries.

#### CT6-0275 · Put the numbers and plain words on the emergency buttons

`content` · impact 4/5 · effort S

- **Where:** Resources page, Emergency Info card: src/pages/ResourcesPage.tsx (~307-325)
- **What:** The Emergency card's buttons read 'Emergency Services' and 'NHS 111 (Non-Emergency)'. The first never shows the digits 999 on the button itself (they appear only in the paragraph above), and the second wraps onto two lines at phone width. On a desktop, where tel: does nothing, the number has to be on the button. Change them to 'Call 999: emergency' and 'Call 111: urgent advice, not an emergency', and retitle the card 'In an emergency' instead of 'Emergency Info'.
- **How:** Edit the two <span> labels and the <h3> in src/pages/ResourcesPage.tsx (~307-325); keep the tel: hrefs and colours. Put the number in a font-bold text-lg span so it reads at a glance, and let the label wrap under it rather than beside it.
- **Why:** The number is on screen for everyone, and the difference between 999 and 111 is plain.

#### CT6-0276 · Make 'Need further help?' a call, hours and book panel

`feature` · impact 4/5 · effort S

- **Where:** Resources page, green help card: src/pages/ResourcesPage.tsx (~367-381)
- **What:** The only action is 'Contact the clinic' (the form), which depends on the server webhook being configured. Add a one-tap 'Call 01227 366473' button, today's opening hours, and 'Book online', all read from CLINIC and BOOKING_URL.
- **How:** <a href={`tel:${CLINIC.telephoneLink}`}> as the primary white button, CLINIC.openingHours as three small lines, the existing Link demoted to a text link.
- **Why:** Older patients phone; they should not have to find the number in the footer.

#### CT6-0277 · Tell apart the guides that share a caption

`content` · impact 4/5 · effort S

- **Where:** Gallery captions: GUIDE_TOPICS in src/pages/GalleryPage.tsx (~27-70)
- **What:** Three guides share 'Headaches that start in the neck' (14, 17, 19), two share 'Knee pain: easing pressure on the joint' (24, 26), two share 'Long-lasting pain and a sensitive nervous system' (38, 40) and two share 'Neck strain from screens and desk work' (44, 46), so a patient cannot choose by reading. Add a short second line saying what is different, read off each picture and worded neutrally (never 'photograph' or 'poster'). Checked at full size: 14 'with the sailing-boat comparison', 17 'with a suboccipital release explanation', 19 'with the brain and nerve picture'; 24 and 26 are the same knee guide drawn twice, so 24 'landscape version' and 26 'dark portrait version'; 38 'with the alarm-threshold graphs', 40 'with the nerve-and-brain picture'; 44 'with the labelled neck-load silhouettes', 46 'with the sailing-boat silhouette'.
- **How:** Make each GUIDE_TOPICS value {topic, detail?}; render detail in text-slate-300 text-base under the caption and add it to the tile's accessible name. Have the clinic glance over the wording because it describes their artwork.
- **Why:** Every caption on the page identifies exactly one guide.

#### CT6-0278 · Make the caption part of the tap target and easier to read

`layout` · impact 4/5 · effort S

- **Where:** Gallery tiles: src/pages/GalleryPage.tsx (figure ~258-305)
- **What:** Only the picture opens a guide; tapping the caption words, which is how people choose, does nothing (the figcaption is aria-hidden and has no handler). The 24px grid gap also puts a caption closer to the NEXT tile (24px) than to its own (12px), and the caption is 14px. Make picture and caption one tap target, set the caption to 16px, and use a larger row gap.
- **How:** Make the outer element the single control: replace <motion.figure> with a <motion.div role="button" tabIndex={0} onClick onKeyDown> wrapping the tile and a caption <p> (drop the figure/figcaption pair, whose caption is aria-hidden anyway), so no block content sits inside a native <button> and no disallowed role is set. The caption's text then names the control, so remove the duplicate aria-label and aria-hidden. Caption text-base; grid gap-x-3 sm:gap-x-6 gap-y-10 (this also meets #26's tighter phone gap). Re-run npm run focus: the ring now surrounds picture and caption.
- **Why:** Bigger, clearer targets for older fingers and unmistakable caption-to-picture grouping.

#### CT6-0279 · Fix the film card on phones: padding, order and button

`layout` · impact 4/5 · effort S

- **Where:** Gallery page, 'A film from the clinic' card: src/pages/GalleryPage.tsx (~310-350)
- **What:** At 375px the card keeps p-12, leaving about 230px of text width, the button label wraps onto two lines, and the actual film picture is pushed below the fold under the text. Use p-6 sm:p-12 md:p-20, gap-8 md:gap-16, put the thumbnail first on phones, and make the button full-width and single-line.
- **How:** Add order-first md:order-none to the thumbnail button, shorten the label to 'Watch the film', w-full justify-center on small screens.
- **Why:** The film is visible and playable in one glance on the device most patients use.

#### CT6-0280 · Make the Resources video pop-up big enough to watch

`layout` · impact 4/5 · effort S

- **Where:** Resources video dialog: src/pages/ResourcesPage.tsx (~386-454)
- **What:** On a 375px phone the white card keeps p-10, so the player is 231px wide with a lot of padding and a title that YouTube repeats inside the player; on desktop it is capped at max-w-2xl. The Close button is 36px. Use p-4 sm:p-8, lg:max-w-4xl, 44px Close, and a smaller title.
- **How:** Change rounded-[2.5rem] p-10 max-w-2xl to rounded-3xl p-4 sm:p-8 max-w-2xl lg:max-w-4xl; Close button p-3.
- **Why:** Films can be watched at a size a person can actually see.

#### CT6-0281 · Start films with one tap and captions switched on

`feature` · impact 4/5 · effort S

- **Where:** Embed URLs: src/pages/GalleryPage.tsx (line 85) and src/pages/ResourcesPage.tsx (~423)
- **What:** Tapping a film opens a pop-up where the patient must tap YouTube's own play button a second time, although allow="autoplay" is already granted on both iframes. Add autoplay=1 and playsinline=1 (and hl=en-GB for the player's own wording) so one tap plays, wherever the browser allows it. Switch captions on with cc_load_policy=1 only once the clinic has added reviewed captions (#17), because until then YouTube would show automatic captions that can get osteopathy terms wrong.
- **How:** Embed URLs at GalleryPage.tsx line 85 and ResourcesPage.tsx ~423 become `?rel=0&autoplay=1&playsinline=1&hl=en-GB`; append `&cc_load_policy=1` when #17 is done. Keep youtube-nocookie. The tap that opened the dialog counts as the user gesture; iOS may still ask for a second tap, which is acceptable.
- **Why:** Fewer taps for non-technical patients, and captions for anyone who cannot hear well.

#### CT6-0282 · Add a call and book panel at the foot of every open guide

`feature` · impact 4/5 · effort S

- **Where:** Gallery guide viewer: src/pages/GalleryPage.tsx (inside the dialog)
- **What:** A patient who has just read about sciatica or headaches reaches the end of the picture with nowhere to go. Add a quiet footer line, 'Talk to us about this: call 01227 366473 or book online', with no outcome claims, read from CLINIC and BOOKING_URL, plus 'More guides on this subject' chips from the same group.
- **How:** Fixed bottom bar content (shares space with the labelled action bar); chips call the same setSelectedIndex.
- **Why:** Turns reading into a next step the patient can take with one tap, honestly.

#### CT6-0283 · Let the viewer image fit its box so side clicks close it

`layout` · impact 3/5 · effort S

- **Where:** Gallery guide viewer: src/pages/GalleryPage.tsx (motion.img ~384-406)
- **What:** Measured: on a 1440x900 desktop the img box is 788px wide x 868px tall while the picture inside is only 488px wide, so the rounded border and shadow frame empty space and clicks on the dead 150px on each side do nothing (stopPropagation). Add h-auto w-auto, max-h-[calc(100dvh-2rem)], and aspect-ratio instead of the fixed 788/1400 attributes; use dvh so phone address bars do not clip it.
- **How:** className 'w-auto h-auto max-w-full max-h-[calc(100dvh-2rem)] object-contain'; keep the rotation swap on max-w/max-h.
- **Why:** The frame hugs the picture and clicking beside it closes it, as expected.

#### CT6-0284 · Stop the guide tile corners from cutting off headings

`visual` · impact 3/5 · effort S

- **Where:** Gallery tiles: src/pages/GalleryPage.tsx (tile class ~275)
- **What:** rounded-[2rem] (32px) on a 240px tile crops the top corners of the art: the hip guide's heading reads 'ip Osteoarthritis' in the desktop capture. Use rounded-xl (12px), or rounded-2xl on desktop and rounded-lg on 144px phone tiles.
- **How:** Replace rounded-[2rem] with rounded-xl md:rounded-2xl; keep overflow-hidden.
- **Why:** The first letter of every guide title is visible.

#### CT6-0285 · Make the Governance links look and behave like links

`a11y` · impact 3/5 · effort S

- **Where:** Resources page, Governance & Rights list: src/pages/ResourcesPage.tsx (~340-363)
- **What:** Privacy, Cookie and Disclaimer render as plain grey text rows; the external-link icon is opacity-0 until hover (so touch and keyboard users never see it) and the links open the clinic's other website in the same tab, losing the patient's place. Show the icon always, add target=_blank rel=noopener, and sr-only text 'opens the clinic's main website'.
- **How:** Remove opacity-0 group-hover:opacity-100 on the icon; underline on hover and focus; add the attributes.
- **Why:** Visitors know they are leaving the page and can come back to it.

#### CT6-0286 · Rename 'Governance & Rights' and add a register-check link

`trust` · impact 3/5 · effort S

- **Where:** Resources page, right column: src/pages/ResourcesPage.tsx (~327-365), src/data/clinic.ts regulator
- **What:** 'Governance & Rights' is jargon and promises rights documents that are not there. Retitle it 'Privacy, cookies and disclaimer' and add 'Check an osteopath on the GOsC register', which the Questions page already tells patients they can do.
- **How:** Edit the h3 in src/pages/ResourcesPage.tsx; add a registerUrl to CLINIC.regulator in src/data/clinic.ts (https://www.osteopathy.org.uk/register-search/, checked today; the existing regulator.url is only the GOsC home page, and the honesty gate wants one home for such facts) and render an <a target="_blank" rel="noopener noreferrer"> with the external-link treatment from #32.
- **Why:** Plain wording, and a real way for patients to verify registration.

#### CT6-0287 · Host the four film posters on the site

`perf` · impact 3/5 · effort S

- **Where:** Resources video cards and Gallery film card: src/pages/ResourcesPage.tsx (~267), src/pages/GalleryPage.tsx (~342), public/images/films/
- **What:** Every visit to either page asks i.ytimg.com for four 480x360 thumbnails, so Google sees the visitor even though the pop-ups use youtube-nocookie to avoid that, and the Gallery card stretches a 480px image to about 400px wide on retina. Save 16:9 posters (960x540 WebP, about 40KB) in the project and reference them from VIDEOS.
- **How:** Add posterSrc to each VIDEOS entry; <img src={video.posterSrc} width={960} height={540}>; YouTube is then only contacted after the patient presses play.
- **Why:** Faster, sharper and consistent with the site's privacy promise.

#### CT6-0288 · Show each film's length on its card

`content` · impact 3/5 · effort S

- **Where:** Resources video cards: src/pages/ResourcesPage.tsx (~265-278), src/data/resources.ts
- **What:** Nothing says how long a film is, which matters to someone on mobile data or with limited time. Add durationLabel to each VIDEOS entry, typed from the video itself on YouTube, and show a small '1:12'-style chip bottom-right of the thumbnail.
- **How:** absolute bottom-2 right-2 rounded bg-slate-950/80 px-2 py-0.5 text-xs text-white; also add 'Film' to the aria-label.
- **Why:** Patients know the commitment before pressing play.

### Locations, Contact and FAQ

#### CT6-0289 · Contact on phones: put the form right after a call/email strip

`layout` · impact 5/5 · effort S

- **Where:** /contact, column order on phones; src/pages/ContactPage.tsx (grid at line ~144, left column lines 146-219, form column line 222)
- **What:** Contact on phones: the form comes straight after a short 'Prefer to talk?' strip, not after three tall white cards and a privacy panel. The form currently starts roughly 1,400px down a 4,607px page. Add a compact strip of two 48px links (Call, Email) under the intro, then the form, then the address/phone/email cards and the privacy panel. The dock already has a small Call button, so the strip's new value is the bigger Call target plus Email.
- **How:** Preferred: reorder the DOM to intro, strip, form, info cards, privacy, and on lg+ place them with `lg:col-start-*`/`lg:row-span-*` so Tab order matches the visual order on both layouts. If `max-lg:contents` plus `max-lg:order-*` is used instead, set `max-lg:gap-8` on the parent grid (it is `gap-16`, 64px between every child once the column's `space-y-12` is gone) and accept that Tab order differs from visual order. Strip is `lg:hidden`, links built from CLINIC.telephoneLink, CLINIC.telephone and CLINIC.email; keep an `a[href^="tel:"]` on the page for the journey gate; recheck 375px overflow.
- **Why:** Someone who came to send a message should not have to scroll three screens to find the form.

#### CT6-0290 · Failed send: give the phone as a button and add 'Copy my message'

`feature` · impact 5/5 · effort S

- **Where:** /contact, failure box; src/pages/ContactPage.tsx lines 107-119 (rescueMailto) and 315-353
- **What:** The box says 'call us if it is urgent' with no number or link, and its only rescue is a mailto: link, which opens nothing for patients who use webmail and can truncate a long message (the code comment admits it). Add a tel: button using CLINIC.telephone, a 'Copy my message' button, and the info@ address as selectable text.
- **How:** Pull the body-builder out of rescueMailto into `buildRescueText()`; copy with `navigator.clipboard.writeText` (fallback: hidden textarea + `execCommand('copy')`) and confirm with an `aria-live` 'Copied' message.
- **Why:** Today the form never delivers (no webhook yet) and the fallback fails silently for many older patients, so words typed in good faith are lost.

#### CT6-0291 · FAQ: urgent-symptoms strip at the top, one shared source for the list

`trust` · impact 5/5 · effort S

- **Where:** /faq, under the intro paragraph; src/pages/FaqPage.tsx header (lines 50-62) and aside (lines 105-115); src/data/faq.ts
- **What:** The only emergency warning sits after all 14 answers, about 3,000px down, so a reader with red-flag symptoms may never reach it. Add a slim amber strip under the intro with tel:999 and NHS 111 buttons (as the Resources page already offers) and a 'full list' link to the bottom box, which stays.
- **How:** Export the four symptoms once as `URGENT_SYMPTOMS` in faq.ts and use it for the strip, the bottom aside and the 'When should I seek urgent medical help' answer (the list is currently typed twice); give the strip `role="note"`, not an alert.
- **Why:** Health-safety information belongs where people start reading, and one source stops the two copies drifting.

#### CT6-0292 · FAQ: lift the category headings and headline accent out of the murk

`a11y` · impact 4/5 · effort S

- **Where:** /faq; src/pages/FaqPage.tsx line 71 (h2 `text-teal-600`, 11px) and line 55 (h1 span)
- **What:** FAQ: lift the category headings and the headline accent out of the murk. The 11px category labels (teal-600) and the H1's second line 'before their first visit.' fade into the wallpaper logo ring. Switch both to teal-300 (Locations' teal-400 eyebrow reads fine) and raise the labels to 13-14px.
- **How:** Change the two class names in src/pages/FaqPage.tsx (h2 at line 71, H1 span at line 55) and run `npm run contrast`. Separately, add a stricter 'worst 10% of pixels under the text box' mode to scripts/audit-contrast.mjs as REPORT-ONLY first (the gate today measures one median ground colour per page), plant a teal-600 label to prove it fails, and only make it blocking once the other pages are clean.
- **Why:** These headings are the page's only navigation and older readers cannot see them.

#### CT6-0293 · Locations: shrink the heading so address, phone and Directions show first

`layout` · impact 4/5 · effort S

- **Where:** /locations header; src/pages/LocationsPage.tsx lines 54-60 (`py-12`, `mb-16`, `text-7xl`)
- **What:** At 1440x900 the phone number sits about 930px down and Get Directions about 1,080px (below the fold); on a phone Get Directions is about 1,050px down. Halve the header (smaller H1, `mb-8`) and put a Call and a Get Directions button directly under the intro.
- **How:** Build both buttons from CLINIC.telephoneLink and DIRECTIONS_URL; move DIRECTIONS_URL into constants.ts so Contact and the FAQ can reuse it; keep a single H1.
- **Why:** The two things a visitor to 'Find the Clinic' wants should be visible without scrolling.

#### CT6-0294 · Hours as a proper table, today highlighted, Sunday never dropped

`layout` · impact 4/5 · effort S

- **Where:** src/pages/LocationsPage.tsx lines 32 and 98; src/pages/ContactPage.tsx lines 168 and 378
- **What:** On Locations the hours are one wrapped sentence joined with pipes ('... | Saturday: ... | Sunday: Closed'); on Contact `slice(0, 2)` silently omits Sunday in two places. Render three rows like the footer's `<dl>`, days left and hours right, with today's row bold and tagged 'Today'.
- **How:** One `OpeningHours` component reading CLINIC.openingHours; today from the openStatus util; same markup in both pages.
- **Why:** A scannable table is faster to read than a pipe-separated line, and omitting Sunday is a quiet inaccuracy.

#### CT6-0295 · Phone and email as full-width tap rows that never break mid-word

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/LocationsPage.tsx lines 100-124 and 163-174; src/pages/ContactPage.tsx lines 159-183 (`break-all`)
- **What:** Measured: the phone link is 20px tall on Locations and 28px on Contact (text only), and the email breaks as 'info@osteopathyandwellbei / ng.co.uk' in three places. Make each a 48-56px row (icon, 'Call' or 'Email' label, value) and break the email only at the @ and before '.co.uk' with `<wbr>`.
- **How:** Small `EmailText` helper that splits CLINIC.email at '@' and before the last '.co.uk' (derived from the constant, so the honesty audit's no-retype rule holds); keep `a[href^="tel:"]` on both pages.
- **Why:** Older thumbs need bigger targets and a broken address looks like a typo, which patients then copy wrongly.

#### CT6-0296 · Contact: use the written error messages, not the browser's bubbles

`a11y` · impact 4/5 · effort S

- **Where:** /contact form; src/pages/ContactPage.tsx line 232 (`<form onSubmit>`), `required` and `type="email"` on lines 237-262 and 302
- **What:** The helpful messages ('It should look like name@example.co.uk') never appear: the browser's own bubble fires first ('Please fill in this field', 'Please include an @... bad-email is missing an @', captured on desktop and phone). Add `noValidate`, validate all three fields together, and show an error summary above the button linking to each field, with focus on the first.
- **How:** Replace the single `fieldError` with an object, render a `<ul>` of anchors to `#contact-name`/`-email`/`-message`, set `aria-invalid` on each, keep `required`/`aria-required`.
- **Why:** Consistent, plain-English errors in the site's own style, in one place, that do not vanish when the field loses focus.

#### CT6-0297 · After Send, keep focus and tell the visitor where the result is

`a11y` · impact 4/5 · effort S

- **Where:** /contact; src/pages/ContactPage.tsx handleSubmit (lines 41-93), button (line 356), failure alert (line 315), success card (line 387)
- **What:** After Send, keep focus and tell the visitor where the result is. Today the button disables itself so document.activeElement falls to BODY, the failure box appears above the button, and the red toast (role=alert) announces the same failure a second time. Use aria-disabled plus aria-busy instead of `disabled`, move focus to the failure heading or the 'Message sent' heading, and keep the toast visible but not announced.
- **How:** Two refs with tabIndex={-1} focused in an effect keyed on sendFailed / isSuccess. For the toast, add an optional `silent` flag in ToastSystem.tsx (no role=alert, aria-hidden) used only by the contact failure and success calls. Because `disabled:` utilities stop applying once `disabled` is replaced, style the busy state with `aria-busy:`/`aria-disabled:` variants and guard double-submit in handleSubmit.
- **Why:** Keyboard and screen-reader users currently lose their place at the most important moment of the form.

#### CT6-0298 · Contact: a real 'book online' card, so the page title is true

`feature` · impact 4/5 · effort S

- **Where:** /contact left column; src/pages/ContactPage.tsx; BOOKING_URL and BOOKING_PROVIDER in src/constants.ts (BOOKING_PROVIDER is exported but never used); src/components/PageMeta.tsx line 47
- **What:** The tab title says 'Contact & Book an Appointment' and the subject list offers 'Booking Request', yet the form cannot book and the page has no booking route beyond the header button. Add a card 'Want a time? Booking online is quickest' naming the provider and opening in a new tab, and show the same one-line note when 'Booking Request' is chosen.
- **How:** Reuse the pattern `aria-label="Book online — opens our booking system in a new tab"` used on the other pages; add the provider name from BOOKING_PROVIDER.
- **Why:** Many visitors want a slot, not a conversation, and this stops them sending a message that nobody can turn into a booking.

#### CT6-0299 · Form fields: give each box an edge you can actually see

`a11y` · impact 4/5 · effort S

- **Where:** /contact; src/pages/ContactPage.tsx input classes on lines 246, 262, 279, 289, 310 (`bg-slate-50 border border-slate-100` on a white card)
- **What:** At rest a field is slate-50 on white with a slate-100 border, about 1.05:1 and 1.1:1, so the boxes nearly vanish (WCAG 1.4.11 asks 3:1 for a control's edge). Use a white fill with a slate-500 border (about 4.7:1), keeping the rounded shape; the global focus indicator still wins.
- **How:** Swap the two utilities on all five controls and check the Midnight theme pass of audit-contrast; no layer conflict because these are plain utilities.
- **Why:** Older visitors must be able to see where to tap before they tap.

#### CT6-0300 · Form labels: readable sentence case, required/optional marked, a form heading

`a11y` · impact 4/5 · effort S

- **Where:** /contact; src/pages/ContactPage.tsx lines 235, 251, 270, 283, 300 (`text-xs font-black uppercase tracking-widest`) and the top of the form card (line 232)
- **What:** Labels are 12px all-caps letter-spaced, nothing says which fields are required (name, email, message) or optional (phone), and the form card has no heading. Use 15-16px semibold sentence case ('Your name', 'Phone number (optional)'), one line 'Fields marked * are needed', and `<h2>Send the clinic a message</h2>` wired with `aria-labelledby` on the form.
- **How:** Plain class swaps plus one heading element; keep the existing `htmlFor` ids so the journey gate still finds `input[name]`.
- **Why:** All-caps micro-labels are the hardest text on the site for older readers, and unmarked required fields cause failed submits.

#### CT6-0301 · Contact: 'not for emergencies' note beside the message box

`trust` · impact 4/5 · effort S

- **Where:** /contact, directly under the Message textarea; src/pages/ContactPage.tsx line 312
- **What:** The box asks 'How can we help you today?', so people describe symptoms there, but the page never says the form is not for urgent problems. Add a one-line amber note: 'Please do not use this form for urgent symptoms. Call 999 or go to A&E', linking to the FAQ list, using the shared URGENT_SYMPTOMS text.
- **How:** Small `role="note"` paragraph with a Link to /faq#urgent (needs the deep-link item); wording must not offer advice by message.
- **Why:** A patient with red-flag symptoms must not wait for a reply to a web form.

#### CT6-0302 · FAQ: a jump bar for the four categories, counts from the data

`layout` · impact 4/5 · effort S

- **Where:** /faq, under the intro; src/pages/FaqPage.tsx (section ids already exist, e.g. faq-getting-started)
- **What:** Fourteen questions in four groups with no way to jump between them. Add a row of pills ('Getting started 3', 'Your appointment 4', 'Safety & regulation 4', 'Treatments 3') that scroll to each section, sticky under the header on desktop and horizontally scrollable on phones, 44px high.
- **How:** Derive the pills and counts from FAQS/CATEGORY_ORDER (so numbers never drift); `scroll-mt-28` on each section; the links are real anchors with `aria-label` for the group.
- **Why:** It turns a flat list into something scannable and gets a reader to 'Safety' in one tap.

#### CT6-0303 · FAQ: add 'Where are you, when are you open?' and 'How do I book?'

`content` · impact 4/5 · effort S

- **Where:** src/data/faq.ts, category 'Getting started'
- **What:** FAQ 'Getting started': add 'Where are you and when are you open?' and 'How do I book?', built entirely from CLINIC (address, openingHours, telephone) and the existing booking wording. No new facts.
- **How:** Add both items to src/data/faq.ts as template strings assembled at module load (the honesty audit bans a literal phone or postcode outside clinic.ts). Lift the Practitioners page's booking answer into faq.ts and have that page pick it by question (as ResourcesPage does) so there is one source. Update the faq.ts header comment (it says nothing here states an opening time). FAQPage JSON-LD picks both up automatically.
- **Why:** Cheap, safe content that answers the commonest question and can never go out of date.

#### CT6-0304 · Contact desktop: keep the form in view beside the long left column

`layout` · impact 3/5 · effort S

- **Where:** /contact at 1024px and wider; src/pages/ContactPage.tsx lines 144-222
- **What:** Contact desktop: balance the two columns without sticky positioning. Move the 'What happens to your message' privacy panel out of the left column and directly under the form card, so the reassurance sits beside the Send button and the left column shortens by roughly 270px.
- **How:** Place the privacy panel after the form in the right column (lg:col-span-7); on phones it still lands after the form, matching #0. Do not add `lg:sticky` unless it is limited to tall viewports (e.g. a `min-height: 1000px` media query) and the form fits under the fixed header; if it is added, confirm no ancestor sets overflow-x hidden/auto (body has overflow-x-hidden at index.css line 586). Recheck the focus audit order.
- **Why:** A balanced layout and a form that never scrolls out of sight.

#### CT6-0305 · Contact headline: no orphan 'your', and a teal that reads on the wallpaper

`visual` · impact 3/5 · effort S

- **Where:** /contact H1; src/pages/ContactPage.tsx lines 149-152 (`<br />` after 'your', `from-teal-600 to-emerald-500`)
- **What:** At desktop the headline breaks as 'Let's start / your / recovery.' (one stray word on a line) because of the manual `<br />` in a narrow column. Remove it, use `text-balance`, drop to `lg:text-6xl`, and move the gradient to teal-300 to emerald-300; the teal-600 start measured 3.0:1 median (1.7:1 over the logo ring) on the identical FAQ heading.
- **How:** Class and markup edits only; wording can stay (or become the plainer 'Contact the clinic' if the founder prefers).
- **Why:** The first thing on the page currently looks accidentally broken.

#### CT6-0306 · Placeholders: readable contrast, British examples, hints as visible text

`a11y` · impact 3/5 · effort S

- **Where:** /contact; src/pages/ContactPage.tsx lines 244, 260, 278, 308
- **What:** Placeholder text is slate-950 at 50%, about 3.8:1 on slate-50 (under 4.5:1), and 'John Doe', 'john@example.com', '+44 7000 000000' can read as filled-in values. Use slate-500 placeholders (about 4.7:1), 'e.g. Jane Smith', and put format hints ('like name@example.co.uk') in visible help text under the field.
- **How:** `placeholder:text-slate-500` on the controls; `<p id=...-hint>` joined by `aria-describedby`.
- **Why:** Placeholders are the first thing a hesitant user reads and they must be neither faint nor misleading.

#### CT6-0307 · Subject menu: show it is a menu

`visual` · impact 3/5 · effort S

- **Where:** /contact Subject select; src/pages/ContactPage.tsx line 289 (`appearance-none`, no icon)
- **What:** With the native arrow removed and nothing in its place, 'General Enquiry' looks like a text field, so some visitors will not know it opens a list. Add a ChevronDown (lucide) on the right, `pointer-events-none`, with `pr-12` on the select.
- **How:** Wrap the select in a `relative` div; import the icon (tsc catches a missing import).
- **Why:** A control should look like what it is.

#### CT6-0308 · Form foot: stop the crushed icons and the vague 'Professional Advice'

`visual` · impact 3/5 · effort S

- **Where:** /contact, below the Send button; src/pages/ContactPage.tsx lines 375-384
- **What:** On a phone the clock and chat icons shrink to 3px and 8px wide (measured) beside 10px all-caps text that wraps to six lines, and 'Professional Advice' implies advice is given through the form. Replace with one 14px sentence-case line: 'Usual hours: Monday-Friday 8am-8pm, Saturday 8am-12 noon', plus 'Prefer to talk? 01227 366473' from CLINIC, icons `shrink-0`.
- **How:** Reuse the OpeningHours component and the tel row.
- **Why:** It removes a visual glitch and an implied clinical promise.

#### CT6-0309 · Message-sent card: recap, next steps, smaller on phones

`visual` · impact 3/5 · effort S

- **Where:** /contact success state; src/pages/ContactPage.tsx lines 387-417
- **What:** After success the form clears and the card is a 128px icon and a 5xl heading, so the patient has no record of what they sent. Add a collapsed 'What you sent' recap (kept in state only), the existing 'if urgent ring' line, a Book online link, and a smaller icon tile on phones; keep 'as soon as we can' (no reply-time promise).
- **How:** Copy formData into a `sentCopy` state before the reset; `<details>` for the recap; heading focused per the focus item.
- **Why:** Reassurance and a record, without inventing a response time.

#### CT6-0310 · Contact info cards: address first, a directions link, 14px helper text

`layout` · impact 3/5 · effort S

- **Where:** /contact left column; src/pages/ContactPage.tsx lines 158-195
- **What:** The address card shows 'Herne Bay, Kent' large and the street and postcode in 12px slate-500; there is no directions link anywhere on the page, and helper lines are 12px. Lead with '180 High Street, Herne Bay CT6 5AJ', add 'Get directions' (shared DIRECTIONS_URL) and 'See the map' to /locations, use 14px slate-600 for helper lines.
- **How:** Read everything from CLINIC.address; move DIRECTIONS_URL to constants.ts.
- **Why:** The most useful line on the card is currently the smallest.

#### CT6-0311 · Treatment chips become links, set below the address, not over the logo

`feature` · impact 3/5 · effort S

- **Where:** /locations card; src/pages/LocationsPage.tsx line 41 (tags) and lines 75-81
- **What:** Five chips (Osteopathy, Acupuncture, Sports Massage, Footcare, Hypnotherapy) are dead labels over the image, and look like buttons. Move them under the address as 'Treatments here' links to /treatments/osteopathy, /acupuncture, /sports-massage, /footcare, /hypnotherapy, 44px high, with 'All treatments' at the end.
- **How:** Look each id up in TREATMENTS so a renamed treatment cannot leave a broken link.
- **Why:** It turns decoration into navigation and frees the picture.

#### CT6-0312 · Address as an <address> block with a 'Copy address' button

`feature` · impact 3/5 · effort S

- **Where:** /locations card; src/pages/LocationsPage.tsx lines 87-90
- **What:** The address is a flowing sentence in a div (the page's only `<address>` is the footer's). Use a three-line `<address>` (name, street, town and postcode), the postcode in 18px semibold for satnav entry, and a 'Copy address' button announcing 'Address copied' through an aria-live region.
- **How:** All from CLINIC.address; Clipboard API with a textarea fallback.
- **Why:** People paste the address into a satnav, a taxi app or a text to a relative.

### Recovery Tools page

#### CT6-0313 · Stage pop-up opens inside the chart card, with its title cut off

`layout` · impact 5/5 · effort S

- **Where:** Recovery Tools, 'Stages of recovery' cards and pop-up; src/pages/DashboardPage.tsx lines ~390 and ~488-602
- **What:** Render the stage dialog into document.body so it is centred on the screen, lock page scrolling while it is open, and add a top-right close button.
- **How:** Wrap the AnimatePresence block in createPortal(..., document.body) exactly as the print copy already is; add a useEffect that sets document.body.style.overflow='hidden' and restores the old value on close; keep the existing Escape, Tab and focus-return code; add a 44px X button with aria-label 'Close'.
- **Why:** Measured on the built site: the chart card's backdrop-blur makes the 'fixed' overlay 1094x788 instead of full screen, so the dialog sits at top -13px with its 'Example stage 2' heading hidden, and the mouse wheel scrolled the page 600px behind the open dialog; on a 375px phone the heading is cut off too.

#### CT6-0314 · High-discomfort warning sits under the pain slider with Call buttons

`a11y` · impact 5/5 · effort S

- **Where:** Pain slider and result block; src/pages/DashboardPage.tsx lines 232-240 and 761-818
- **What:** When pain is 7 or more, show a red-bordered callout directly under the pain slider with two 48px buttons, 'Call the clinic 01227 366473' and 'Call NHS 111', plus the existing high-discomfort sentence. The Movement score block keeps its own 'High discomfort' status so nothing is removed, and only one of the two is a live region.
- **How:** Render the callout inside the pain slider wrapper (lines 761-781) when painLevel >= 7 with role='status' aria-live='polite'; remove aria-live from the lower result block (lines 811) so the warning is announced once. Links: <a href={`tel:${CLINIC.telephoneLink}`}> and <a href='tel:111'> styled like the NHS 111 row in ResourcesPage.tsx (line 320, not 316). Keep the wording exactly as today.
- **Why:** At pain 9 the red message sits at the foot of the card about 250px below the slider on desktop and several screens away on a phone, and has no phone number or button at the one moment a visitor needs to act.

#### CT6-0315 · Chart gets a legend, end-of-line labels and distinguishable line styles

`graphics` · impact 5/5 · effort S

- **Where:** Health Progress chart; src/pages/DashboardPage.tsx lines 421-446
- **What:** Add a legend and direct labels at week 8 ('Movement 92%', 'Strength 90%', 'Pain 1/10'), give each series its own style (teal solid with circles, blue dashed with squares, red dotted) and a one-line caption: 'In this example the green and blue lines rise and the red one falls. It is not a real person.'
- **How:** Recharts <Legend verticalAlign='top'/>, a <LabelList> or custom label on the last point, per-series strokeDasharray and dot shapes, and a text-sm caption beneath the chart container.
- **Why:** The chart has no legend and no axis title, so a visitor sees three unlabelled lines on a 0-100 axis, and the teal and blue are neighbouring hues that colour-blind visitors cannot tell apart.

#### CT6-0316 · Give pain its own 0 to 10 axis on the chart

`graphics` · impact 4/5 · effort S

- **Where:** Health Progress chart; src/pages/DashboardPage.tsx lines 435-443
- **What:** Plot the Pain line against a right-hand axis running 0 to 10 (ticks 0, 5, 10), put a '%' suffix on the left axis ticks and add small axis captions 'Movement and strength (%)' and 'Pain (0 to 10)'.
- **How:** Add yAxisId='right' orientation='right' domain={[0,10]} to a second YAxis, set yAxisId on the pain Line, add tickFormatter={v=>`${v}%`} on the left axis, and widen the right margin by about 30px.
- **Why:** Pain falling from 8 to 1 on a 0-100 axis occupies the bottom 8% of the plot and looks like a flat red line, so the trend patients care about most is the hardest to see.

#### CT6-0317 · Device check: stop '100% passed' sitting beside 'contact form cannot send'

`trust` · impact 4/5 · effort S

- **Where:** Device check results; src/pages/DashboardPage.tsx lines 281-328 and 1059-1122
- **What:** Show results as a plain list with tick or cross icons ('The website answered', 'This device can remember settings', 'You are online'), headline '3 of 3 device checks passed' instead of '100%'. Show the contact-form result as its own fourth row with an amber icon, not counted in the headline, with the phone and email on that row. The closing summary mentions the contact form when it cannot send. Remove the Terminal icon and the 'Done' badge.
- **How:** Keep checks[] as the three device checks for the count; add a fourth row from the existing contactForm yes/no/unknown value. upgradeReview (line 322) currently says 'Everything this page needs is working on your device' even when the tip beside it says messages cannot be sent; make it name the contact form when contactForm !== 'yes'. Build the rows from the same data as the sentences so they cannot disagree.
- **Why:** Verified in the built site: the panel says 'Checks passed 100%' and 'Everything this page needs is working on your device' directly above a tip saying messages from the contact form cannot be sent, which contradicts itself and will do so for every visitor on the static host.

#### CT6-0318 · Add the Copy button the notes toast already promises

`feature` · impact 4/5 · effort S

- **Where:** Notes helper; src/pages/DashboardPage.tsx lines 214 and 1004-1011
- **What:** Put a 'Copy my note' button above the draft that copies the text and flips to 'Copied' for a few seconds.
- **How:** navigator.clipboard.writeText inside try/catch with a fallback that selects the text in the editable note box and tells the visitor to press Copy on their keyboard; announce 'Copied' in an aria-live span.
- **Why:** The toast says 'Check it, then copy or print it' but there is no copy control anywhere, so a phone visitor has to long-press select text inside a tiny monospace box.

#### CT6-0319 · Add plus and minus buttons beside each slider for shaky or older hands

`a11y` · impact 4/5 · effort S

- **Where:** The three sliders; src/pages/DashboardPage.tsx lines 718-781
- **What:** Put a 44px minus and plus button at each end of every slider that nudge the value by 1 (5 on long press), so the numbers can be set without dragging.
- **How:** Small SteppedSlider wrapper component around <input type='range'> with two buttons using the same state setters, aria-labels such as 'Looking down, less' and 'more', and the clamp from the input's min and max.
- **Why:** Dragging an 8px track is hard with tremor, arthritis or a large finger, and older patients are a main audience for this clinic.

#### CT6-0320 · Notes box text is 12px, which makes iPhones zoom in on tap

`a11y` · impact 4/5 · effort S

- **Where:** 'What you have noticed' textarea; src/pages/DashboardPage.tsx lines 979-986
- **What:** Raise the textarea to 16px, give it a 5-row minimum that grows with the text, a visible lighter border and a clear focus state, and put the label in sentence case at 14px.
- **How:** Replace text-xs and resize-none with text-base, rows={5} and a small onInput auto-grow; keep placeholder colour at 4.5:1 against bg-slate-900.
- **Why:** Measured: the field computes to 12px and 82px tall on a phone; iOS Safari zooms the whole page on focus below 16px and the visitor then loses the layout while typing.

#### CT6-0321 · Replace stacking toasts on this page with calm inline status messages

`a11y` · impact 4/5 · effort S

- **Where:** Tick, note, summary and device-check handlers; src/pages/DashboardPage.tsx lines 214, 224, 253, 327
- **What:** Remove showToast calls here and show a short aria-live status line beside the control that was used ('3 of 4 ticked', 'Note ready below', 'Summary ready on the right').
- **How:** A small <p role='status'> next to each control with text set in the handlers; keep showToast only for real errors.
- **Why:** Seen on the built site: ticking three rows repeats 'Ticked off. The last week of the sample chart moves...' and on a phone two toasts stacked over the screen cover the very summary the visitor has just made, with a 'Dismiss all' button appearing on top of the header.

#### CT6-0322 · Give the chart a text description and a 'show the numbers' table

`a11y` · impact 4/5 · effort S

- **Where:** Health Progress chart; src/pages/DashboardPage.tsx lines 421-446
- **What:** Give the chart a plain-English summary sentence (visible text) and a 'See the numbers as a table' disclosure listing the eight weeks. Do not set role='img' on the chart.
- **How:** Build the sentence from chartData (e.g. 'Sample only: movement rises from 30% to 92%...') and link it with aria-describedby on the chart container, leaving Recharts' own role='application' keyboard layer alone. Render <details><table> from chartData directly beneath; it is new content and the summary sentence is always visible, so nothing is hidden that was shown before.
- **Why:** The chart's svg is role='application' with tabindex 0 and no label, so a screen-reader user lands inside an unnamed widget with nothing to read, and everyone else cannot read exact values off a tooltip that only appears on hover.

#### CT6-0323 · Phone: slim the dark panels' 48px padding and 64px corners

`layout` · impact 4/5 · effort S

- **Where:** Hero, summary and device-check panels; src/pages/DashboardPage.tsx lines 334, 830, 1032
- **What:** Use p-6 on phones (p-12 and p-16 from sm up) and rounded-[2rem] on phones (4rem from sm up) for the hero and summary panels; give the device-check panel p-6 sm:p-10 and rounded-[2rem] sm:rounded-[3.5rem]. Drop the forced <br/> in the summary heading.
- **How:** Hero (line 334): p-12 -> p-6 sm:p-12, rounded-[4rem] -> rounded-[2rem] sm:rounded-[4rem]. Summary (line 830): p-12 lg:p-16 -> p-6 sm:p-12 lg:p-16, same rounding. Device check (line 1032): p-10 -> p-6 sm:p-10. Replace the <br/> in the h3 (line 840) with text-balance. Re-check at 375px and at fontSizeMultiplier 1.5.
- **Why:** At 375px the 48px padding leaves about 247px for text, so the hero is 643px tall and 'A summary to bring to your appointment' breaks into four ragged lines, while the 64px corner radius eats into the first chip.

#### CT6-0324 · Hero heading is clipped at the 150% text-size setting

`a11y` · impact 4/5 · effort S

- **Where:** Hero panel; src/pages/DashboardPage.tsx lines 343-368
- **What:** Scale the h1 down on phones (text-4xl sm:text-5xl lg:text-7xl), let it break, and let the two sample tiles wrap onto separate rows.
- **How:** Add break-words and min-w-0 to the text column, change the tile wrapper to flex-wrap with each tile flex-1, and re-run the page with ct6-settings fontSizeMultiplier 1.5.
- **Why:** Captured at 150% on a 375px phone: 'Recovery' runs off the right edge of the card and the Current Phase and Goal Completion tiles overflow, on a site whose own settings panel invites older visitors to enlarge text.

#### CT6-0325 · 'Where to go next' rows wrap titles to four lines on phones

`layout` · impact 4/5 · effort S

- **Where:** Where to go next card; src/pages/DashboardPage.tsx lines 1158-1195
- **What:** Rebuild each 'Where to go next' row so the title gets the full width on phones: a 40px tinted icon tile (Play, BookOpen, HelpCircle) on the left, the title beside it with the type word (Video, Guides, Answers) and the count in one small line underneath, and the chevron on the right.
- **How:** grid-cols-[auto_1fr_auto]; keep the type word as visible text in the description line so nothing is removed; add the three icons to the lucide import block (the build does not catch an undefined JSX identifier).
- **Why:** On a 375px screen 'Watch the clinic films' is squeezed into four one-word lines because a badge, title, count and chevron share one row.

#### CT6-0326 · Stage cards show a one-line gist and join into a timeline

`visual` · impact 4/5 · effort S

- **Where:** 'Stages of recovery (example)' cards; src/pages/DashboardPage.tsx lines 464-486
- **What:** Under each stage title show that stage's one-line meaning, copied from the first sentence of its existing pop-up (for stage 2: 'Being able to look down and turn your head both ways without your shoulders joining in.'), and keep a small 'Example stage n' label so each card is still marked as an example. Join the four numbered circles with one continuous line on md and up, and add a small 'i' so the cards read as tappable.
- **How:** STAGE_GIST array beside MILESTONE_TITLES using the dialog's own words only (no new wording); replace each card's short h-0.5 line (line 476) with one border-t behind the circles; keep the heading's '(example)'; lift the hover contrast beyond bg-teal-50/30.
- **Why:** The cards today say 'Example stage' four times and hide their only real content behind a click, so the row looks empty, and the hover state is nearly invisible on the pale card.

#### CT6-0327 · Appointments card: retitle, add Call button and opening hours

`content` · impact 4/5 · effort S

- **Where:** 'Upcoming Appointments' card; src/pages/DashboardPage.tsx lines 1129-1156
- **What:** Retitle it 'Book or change an appointment', add a 'Call 01227 366473' button and the opening hours under the book link, mark the book link as opening a new tab, and match the height of the neighbouring card.
- **How:** CLINIC.telephoneLink for the tel: href and CLINIC.openingHours to list the three lines; add an ExternalLink icon and a visually-hidden '(opens in a new tab)'; add focus-inset to the link.
- **Why:** The heading promises appointments the preview cannot show, the card is a large white box holding one sentence and a button that duplicates the header's BOOK ONLINE, and the phone number the clinic already has is absent.

#### CT6-0328 · In-page jump strip: 1 sliders, 2 checklist, 3 print, 4 device check

`feature` · impact 4/5 · effort S

- **Where:** Under the hero; src/pages/DashboardPage.tsx after line 369
- **What:** Add a row of four numbered chips ('1 Try the sliders', '2 Tick the practice list', '3 Print your sheet', '4 Check this page works') that scroll to each section.
- **How:** Give each section an id and scroll-mt-28, link with href='#id' and smooth scrolling only when reduced motion is off; stack as a 2x2 grid on phones.
- **Why:** The page is 6,162px tall on desktop and 10,276px on a phone with nothing to say what is further down, and the three-step order is the whole point of the page.

#### CT6-0329 · Hero tiles and headings stop sounding like a personal patient portal

`content` · impact 3/5 · effort S

- **Where:** Hero tiles and section headings; src/pages/DashboardPage.tsx lines 345-367, 386, 616, 1132
- **What:** Make the hero tiles live ('Ticked: 0 of 4', 'Readings set: 0 of 3') instead of the fixed 'Active Rehab' and 78%, retitle 'Health Progress' to 'A sample recovery chart' and 'Daily Rehab Checklist' to 'Practice list', and change 'log daily exercises' to 'tick off'. The appointments card retitle is #34's.
- **How:** Compute tile values from the exercises state and from which sliders are set (needs #1 for 'Readings set'). Live tiles show the visitor's own state, so drop 'Sample data' and the 'Sample data, not a personal record' group label from them; keep the amber tag on the sample chart heading. Avoid the word 'today' because nothing is kept between visits.
- **Why:** 78% matches nothing on the page (the chart says 92% and 90%), and portal-style titles imply a personal record on a page with no login and nothing saved.

#### CT6-0330 · Phone length: stage cards in a 2 by 2 grid, shorter chart with W1 to W8

`layout` · impact 3/5 · effort S

- **Where:** Chart and stage cards; src/pages/DashboardPage.tsx lines 421, 464-486
- **What:** Show the four stage cards two across on phones (each about 160px wide), cut the chart to about 280px tall on phones, and show every week tick as 'W1' to 'W8'.
- **How:** grid-cols-2 md:grid-cols-4 gap-3 on the stage grid; h-[280px] md:h-[400px] on the chart box; set XAxis interval={0} and a short tickFormatter.
- **Why:** The page is 10,276px tall on a phone; the four stage cards stack as 277x112px boxes (about 450px) and the chart shows only 'Wk 2, 4, 6, 8' and drops week 1.

#### CT6-0331 · Stage pop-up gets Previous/Next and a top-right close button

`feature` · impact 3/5 · effort S

- **Where:** Stage dialog; src/pages/DashboardPage.tsx lines 498-600
- **What:** Add 'Previous stage' and 'Next stage' buttons with four progress dots to the stage pop-up and let Left/Right arrows move between stages. The top-right X is #0's.
- **How:** setSelectedMilestone clamped to 0-3 on the buttons. Replace the Tab branch (lines 123-129) with a real trap that cycles Tab and Shift+Tab through all the dialog's buttons, otherwise keyboard users can never reach Previous or Next; handle ArrowLeft/ArrowRight only while focus is inside the dialog; announce 'Stage 2 of 4' in a role='status' line; keep Escape and focus-return.
- **Why:** At present the only control is a 'Close' button at the foot of a tall dialog (off-screen on short phones) and reading all four stages means closing, scrolling and tapping again.

### Header, search, toasts, breadcrumbs

#### CT6-0332 · Toast messages stop covering Book Online, the bell and the cog

`layout` · impact 5/5 · effort S

- **Where:** Every page after the bell or a form action; src/components/ToastSystem.tsx container (L68: fixed top-8 right-4 sm:right-12, z-toast)
- **What:** At 1440px the toast lands on x948-1392, y32-193, exactly over the theme, bell, Book Online and full-screen buttons for six seconds; on a phone it spans x0-359 over the whole top bar, touching the left edge with a 16px margin on the right only. Anchor it just below the bar on desktop and above the bottom dock on phones, with equal margins.
- **How:** Desktop: top-[calc(var(--layout-header-height)+12px)] with right set to max(var(--layout-shell-padding), (100vw - 280px - 1440px)/2 + var(--layout-shell-padding)) so it lines up with the page column on wide screens. Under 1024px: inset-x-4, top-auto, bottom-[calc(6.25rem+env(safe-area-inset-bottom))].
- **Why:** The clinic's most important button is hidden by the site's own message, and the bell the visitor just pressed vanishes under its own answer.

#### CT6-0333 · Top bar no longer runs off-screen at phone, tablet and laptop widths

`layout` · impact 4/5 · effort S

- **Where:** Top bar on every page; src/App.tsx Header() search wrapper (L506) and right-hand cluster (L633-676)
- **What:** The top bar runs off-screen: at 320-375px the full-screen button (and at 320 the bell) lies past the right edge; at 768 and 1024 Book Online and full-screen are off-screen; at 1100-1180 full-screen is off-screen and Book Online is squeezed into a 137x52 two-line box. Make every button fit whole at every width without removing any.
- **How:** Give the search wrapper (App.tsx L506: w-full md:w-[320px] lg:w-[400px]) min-w-0 flex-1 with a max-w, and make the right cluster shrink-0. Tighten the gaps (left cluster gap-6 and right cluster gap-3 sm:gap-6 become about gap-2 lg:gap-4), drop the two hairline dividers below xl, and add whitespace-nowrap to Book Online. At about 1024 that leaves roughly 240px for search. The icon-only search below 768px is #0. Keep full-screen visible on phones that support it; if 320px is still tight, shrink every icon target to 40px rather than hiding a control.
- **Why:** A visitor on an iPad or a 13-inch laptop currently cannot reach Book Online from the top bar.

#### CT6-0334 · Search ranking: best match first, whole words, plurals and '&'

`feature` · impact 4/5 · effort S

- **Where:** src/App.tsx contentMatches (L417-443) and the Enter handler (L524-535); the same rules in src/pages/TreatmentsPage.tsx filteredTreatments
- **What:** Typing 'foot' lists Osteopathy (matched on 'Foot & ankle pain') above Footcare and Enter opens Osteopathy; 'ost' returns Acupuncture because 'Postoperative' contains it; 'foot and ankle' finds nothing.
- **How:** Score each hit (title starts with the query 100, a title word starts 80, name contains 60, a conditions or whoFor word starts 40, description 20) and match on word starts instead of raw substrings. Fold '&' to 'and' and ignore a trailing 's' on both sides. Sort by score, keep the 'why it matched' hint, and keep Enter opening the first row shown. Do not add wider stemming ('pregnant' is solved by #2's FAQ entry). Put the function in a pure module so #36 and #53 can share it.
- **Why:** The row Enter opens should be what the visitor meant, not the first treatment whose long list happens to contain those letters.

#### CT6-0335 · Add a Call button with the clinic number beside Book Online

`trust` · impact 4/5 · effort S

- **Where:** Top bar right cluster at 1024px and wider; src/App.tsx near L649; CLINIC.telephone and telephoneLink
- **What:** The bar offers Book Online only, while many older patients ring first. Add a calm outline 'Call 01227 366473' tel: button beside it: full text from 1280px up, icon-only 44px (aria-label 'Call the clinic on 01227 366473') from 1024 to 1279 once #3 has given the bar room.
- **How:** <a href={`tel:${CLINIC.telephoneLink}`}> with the Phone icon (already imported), min-h-11, outline style so Book Online stays the one filled button. Cap the search wrapper at max-w-md from xl so it gives up part of its 568px at 1440. Check the Book Online placement after #29.
- **Why:** Puts the number where eyes go on every page for patients who would rather speak to someone.

#### CT6-0336 · A no-match message with a way forward, and a plain placeholder

`content` · impact 4/5 · effort S

- **Where:** Top bar search; src/App.tsx placeholder and aria-label (L519-520) and empty state (L619-626)
- **What:** The placeholder 'Search treatments or type a command...' uses the word 'command' and is cut off below 1280px and at 150% text; the no-match panel simply ends the journey. Reword to 'Search treatments, problems or questions' and add 'Not found? Ring 01227 366473 or send us a message' links under the message.
- **How:** Replace the two strings, render a tel: link from CLINIC.telephoneLink and a Link to /contact inside the empty-state div, and keep the one-letter 'keep typing' state.
- **Why:** A patient whose word is not in the list is pointed to a person instead of a dead end.

#### CT6-0337 · Text size smaller / normal / larger in the Appearance menu

`feature` · impact 4/5 · effort S

- **Where:** Top bar Appearance menu; src/components/ThemePicker.tsx; existing setting fontSizeMultiplier in src/context/SettingsContext.tsx
- **What:** Add a 'Text size' row of three 44px buttons labelled Normal, Large and Largest (1, 1.25, 1.5) at the foot of the Appearance popover, so a patient can enlarge the writing in one tap from any page.
- **How:** A role='group' aria-label='Text size' row below the theme radios (not as menuitems) calling updateSetting('fontSizeMultiplier', v), with aria-pressed true only when the stored value equals that button (a slider value of 1.1 shows none pressed). The html font-size effect at SettingsContext L203 already applies it. Ship after #24 and #3 so 150% does not break the bar.
- **Why:** The most useful reading aid for the clinic's older visitors is currently several screens deep.

#### CT6-0338 · Make the top bar a clean near-white bar instead of washed grey

`visual` · impact 4/5 · effort S

- **Where:** Top bar on every page; src/index.css --panel-bg (Clinical block, about L145); src/App.tsx header classes (L461-465)
- **What:** Over the dark film the default Clinical theme's 78%-white panel renders as flat grey in every screenshot, dulling the crisp white cards beneath it. Raise Clinical's panel to about 94% white so the bar, the menu column and the Appearance popover read as one clean frame, with a 1px hairline and a soft bottom shadow under the bar.
- **How:** Change --panel-bg for Clinical in src/index.css (about L145) from rgba(255,255,255,0.78) to about 0.94. This feeds the header, sidebar and ThemePicker together. Do not add a header-only token. Re-run audit-contrast on all passes (default and Midnight) and look at the sidebar's active pill and muted labels.
- **Why:** The bar is on screen for every page view, so its finish sets the first impression of professionalism.

#### CT6-0339 · Phone breadcrumb: a one-tap 'Back to Our Team' instead of a sideways-scrolling trail

`layout` · impact 4/5 · effort S

- **Where:** src/components/Breadcrumbs.tsx <ol> (L74-116) on /treatments/:id and /practitioners/:id at phone width
- **What:** On phones the trail is wider than the screen, so it scrolls sideways and the current name is cut at the edge with no cue. Let it wrap onto a second line below 640px so Home, the section and the full name all stay visible, and add a 44px 'Back to Our Team' (or 'Back to Treatments') link above it as an extra one-tap route.
- **How:** In src/components/Breadcrumbs.tsx change the <ol> to flex-wrap gap-y-1 with overflow visible and whitespace-normal below sm, and drop the truncate max-w-[200px] on the last crumb. Keep the px-2 pt-2 -mx-2 -mt-2 room for the focus ring. The back link is an sm:hidden Link to the second-last crumb with ChevronLeft and min-h-11. Larger targets and the pill are #49.
- **Why:** Phone visitors get a clear way back instead of clipped text.

#### CT6-0340 · Skip link must be the first Tab stop, not the settings cog

`a11y` · impact 3/5 · effort S

- **Where:** Every page by keyboard; src/App.tsx AppContent mounts <SettingsPanel /> (L1156) before Layout, which holds the skip link (L807)
- **What:** On a fresh page the first Tab lands on 'Open Settings' (x1358, y80), the skip link is second, the search is the 15th stop and Book Online the 18th (measured). Make the skip link first, add 'Skip to search' and 'Book online' beside it, and render the floating settings button after the page.
- **How:** Lift the skip links into AppContent above <SettingsPanel />, give the search wrapper id='site-search', or move <SettingsPanel /> below <Routes>.
- **Why:** Keyboard and screen-reader visitors skip 11 menu stops instead of tabbing through them.

#### CT6-0341 · Toasts wait while you read them and obey a 'messages stay' setting

`a11y` · impact 3/5 · effort S

- **Where:** src/components/ToastSystem.tsx timers (L49-53) and progress bar (L190-204); src/context/SettingsContext.tsx notificationDuration (5000, read nowhere)
- **What:** Messages vanish after about 6 seconds even while the pointer is on them (measured 5.7s from hover), the 70-character hours message is hard to read in that time, and errors disappear after 10 seconds. Pause on hover and keyboard focus, keep errors until dismissed, and add 'Messages stay: normal / longer / until I close them' under Settings > Accessibility using the existing notificationDuration key.
- **How:** Hold per-toast timers in a ref map, pause on pointerenter/focusin and when the tab is hidden, and scale duration by the setting and the message length. Needs ToastProvider inside SettingsProvider (see the Reduce movement item).
- **Why:** Meets Timing Adjustable (WCAG 2.2.1) and is plain kindness to slower readers.

#### CT6-0342 · Toasts calm down under 'Reduce movement' (they ignore it today)

`motion` · impact 3/5 · effort S

- **Where:** src/App.tsx AppContent provider order (L1141-1144: ToastProvider wraps SettingsProvider); src/components/ToastSystem.tsx motion props (L111-137)
- **What:** ToastProvider sits outside SettingsProvider's MotionConfig, so toasts still slide 100px in, blur from 12px and spring-bounce when the visitor has switched movement off, and the progress bar keeps animating. Swap the provider order and use a short fade when stillness is asked for.
- **How:** Mount SettingsProvider above ToastProvider (SettingsProvider does not use toasts), read the same three stillness signals as useStillMotion inside the toast, and drop the filter: blur() animation altogether.
- **Why:** A reduce-movement promise should not be broken by the most visible moving thing on the screen.

#### CT6-0343 · Appearance menu: solid background so the page cannot show through

`visual` · impact 3/5 · effort S

- **Where:** Top bar Appearance menu; src/components/ThemePicker.tsx (L146); src/index.css --panel-bg
- **What:** The menu uses the translucent panel colour and, because it sits inside the bar's own backdrop-blur, the blur never reaches the page: the hero headline shows through the theme names in both Clinical and Midnight (d-theme-open, m-theme-open2 screenshots).
- **How:** Add --popover-bg per theme in index.css (Clinical #ffffff, Midnight #0b1220 and so on, from THEMES.panel) and use it on the menu and its sticky 'Appearance' heading.
- **Why:** Readable choices instead of text over text.

#### CT6-0344 · Appearance menu fits a phone and shows each note in full

`layout` · impact 3/5 · effort S

- **Where:** src/components/ThemePicker.tsx menu at phone width
- **What:** At 375px the 288px menu is right-anchored to a button at x228-273, so its left edge sits at x=-15 and is cut off; each note truncates ('The original - light panels, te...') and the ninth theme (Ice) needs a scroll with no cue.
- **How:** Below sm use fixed inset-x-4 top-[calc(var(--layout-header-height)+8px)], remove truncate from the notes so they wrap, and add a bottom fade while the list scrolls.
- **Why:** The menu is clipped on the very devices where it is most likely to be used.

#### CT6-0345 · Breadcrumb for an unknown treatment or person says 'Page not found'

`seo` · impact 3/5 · effort S

- **Where:** src/components/Breadcrumbs.tsx isRealAddress (L31-33) and getBreadcrumbLabel (L56-63); src/components/PageMeta.tsx leaf name (L209-213)
- **What:** /practitioners/nobody shows 'Home / Our Team / Unknown Practitioner' and /treatments/nonsense shows 'Unknown Treatment' (measured), an invented trail the code already blocks for other bad addresses; the JSON-LD trail would publish the raw id as the page name.
- **How:** Require the second segment to exist in TREATMENTS or PRACTITIONERS inside isRealAddress, and add the leaf crumb in PageMeta only when it is found.
- **Why:** Mistyped and outdated links should read as honestly as every other 404, to visitors and to search engines.

#### CT6-0346 · Menu drawer gets a visible Close button and a title

`a11y` · impact 3/5 · effort S

- **Where:** Phone and tablet menu drawer header; src/App.tsx Sidebar (L203-225)
- **What:** Open the menu on a phone and the only ways out are tapping the dim area or pressing Escape. Add a full-width 44px 'Close menu' button (X icon and words) in the drawer's foot slot, where desktop shows 'Collapse', and move keyboard focus into the drawer when it opens.
- **How:** In Sidebar (App.tsx L298-310) render, when isMobile, a button aria-label='Close menu' calling onCloseMobile. In the Layout drawer effect (L774-803) focus the first drawer control or that button when isOpenMobile turns true. A drawer heading is unnecessary because the clinic name and emblem are already at the top.
- **Why:** People expect an X; without one some will think the menu is stuck.

#### CT6-0347 · 'Show menus' button: readable, and clear of the breadcrumb on phones

`layout` · impact 3/5 · effort S

- **Where:** Clean-view restore button; src/App.tsx L1054-1072
- **What:** In clean view on a phone the 'Show menus' button (top-right) overlaps the breadcrumb row and the read-aloud chip. Move it to the bottom-left on phones, and on entering clean view show a short note that names the way back for the device: 'Tap Show menus to bring the menus back' on touch, 'Press Esc or Show menus' with a keyboard.
- **How:** In App.tsx L1054-1072 keep the fixed button, below lg use bottom-[calc(1rem+env(safe-area-inset-bottom))] left-4 instead of top-right, and remove the dead opacity-40/hover:opacity-100 classes. Fire showToast once in onEnterImmersive (no repeat), choosing the text by matchMedia('(pointer: coarse)').
- **Why:** The way back from a hidden interface must be as obvious as the way in.

#### CT6-0348 · Top bar copes with 150% text size

`a11y` · impact 3/5 · effort S

- **Where:** Top bar with Settings > Text size at 150%; src/index.css --layout-header-height (L234); src/App.tsx header (L461)
- **What:** At 150% text size the fixed 80px bar is too small for its own contents: the sidebar header's '@CT6 · HERNE BAY' wraps to three lines and everything is crowded. Let the bar grow with the root font size.
- **How:** In src/index.css set --layout-header-height: max(80px, 4.25rem) (about 102px at 150%) and the mobile value max(72px, 4rem), so the main offset, sidebar head and toast offset (#1) all follow. Book Online nowrap is #3 and the shorter placeholder is #8. Verify with Settings > Text size at 150% on desktop and phone.
- **Why:** The visitors who raise the text size are the ones the bar breaks for.

#### CT6-0349 · Escape closes the results, a clear button, and '/' jumps to search

`feature` · impact 3/5 · effort S

- **Where:** Search input handlers; src/App.tsx L523-544
- **What:** Escape does nothing in the search (the list stays open, focus stays in the row). Make Escape close the list and return focus to the field (a second press clears it), and add a 44px 'Clear search' button when text is present. Leave out the '/' shortcut and kbd hint.
- **How:** onKeyDown Escape: setIsSearchFocused(false) and refocus searchInputRef; the same handler on the results container. Add the clear button (X icon, aria-label 'Clear search') that sets the query to '' and refocuses. Use enterKeyHint='search' and autoComplete='off'. If type='search' is used, hide ::-webkit-search-cancel-button so there is only one clear control.
- **Why:** Standard behaviour people expect from any search box.

#### CT6-0350 · Search text at 16px so iPhones do not zoom the page

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx search input class text-sm (L548); same on src/pages/TreatmentsPage.tsx (L150)
- **What:** The search fields are 14px, and iOS Safari zooms the page in when an input under 16px is focused, often staying zoomed and shifting the whole layout. Make both fields 16px on phones.
- **How:** Header input (App.tsx L548) and TreatmentsPage input (L150): text-base below md and md:text-sm from 768px. At the lowest Text size setting (80%) the rem value drops under 16px, so use a px floor (min 16px) below md. The sheet input in #0 uses the same class.
- **Why:** Removes a jarring jump for every iPhone visitor who taps search.

#### CT6-0351 · Appearance menu keyboard behaviour

`a11y` · impact 3/5 · effort S

- **Where:** src/components/ThemePicker.tsx
- **What:** Opening with Enter leaves focus on the button, ArrowDown does nothing, and choosing a theme with Enter drops focus to <body> (all measured): role='menu' without menu behaviour.
- **How:** Focus the checked item on open, add ArrowUp/ArrowDown/Home/End, and return focus to the trigger button on select or Escape.
- **Why:** Keyboard users keep their place.

#### CT6-0352 · Book Online: 44px tall with a 14px sentence-case label

`visual` · impact 3/5 · effort S

- **Where:** Top bar primary button; src/App.tsx L649-661
- **What:** At 1280px and wider the Book Online button is 36px tall with 12px all-caps wide-tracked text. Make it 44px tall with a 14px sentence-case 'Book online' label (wide-tracked capitals read poorly for older eyes) and keep the breathing glow.
- **How:** App.tsx L653: py-3 px-5 text-sm font-bold normal-case tracking-normal; keep calm-cta, the Calendar icon and the external-link mark. Keep the aria-label beginning with 'Book online'. Wrapping control is in #3.
- **Why:** The key action should be the easiest target on the bar.

#### CT6-0353 · Plain-English names for the site-control search results

`content` · impact 3/5 · effort S

- **Where:** src/context/CommandContext.tsx labels and descriptions (L84-183); result rows in src/App.tsx
- **What:** Searching 'set', 'full' or 'open' shows 'Set Wallpaper: Fluid Dynamics - Changes the background engine to polymetric neural nodes', 'Toggle Fullscreen' and 'Open System Settings - ... behavioral settings panel' (American spelling), tagged SYSTEM or WALLPAPER. Relabel them in plain British English without the letters 'back' in any label, and show a plain tag.
- **How:** In src/context/CommandContext.tsx L84-183, for example 'Wallpaper: moving fluid', 'Wallpaper: connected dots', 'Full screen on or off', 'Open settings', 'Make the site dark' / 'Make the site light'; descriptions in short plain sentences; map category to words ('Settings', 'Screen', 'Go to') in the result row at App.tsx L614. Do not add a label containing 'back'. Grouping heading is #14's.
- **Why:** Patients should not meet jargon when they type an ordinary word.

#### CT6-0354 · Label the 'Hide menus' eye icon and move it out of first place

`content` · impact 3/5 · effort S

- **Where:** Top bar left end; src/App.tsx L493-500
- **What:** A struck-through eye is the very first control on every page and has only a hover tooltip, which touch screens never show. Move it to the right cluster after full-screen and add the words 'Hide menus' from xl up.
- **How:** Reorder the JSX and add <span className='hidden xl:inline text-xs font-bold'>Hide menus</span>; keep the aria-label and Esc.
- **Why:** Search should be the first thing the eye meets, and no control should need guessing.

#### CT6-0355 · Announce the new page to screen readers after each link

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx Layout focus effect (L749-755); src/components/ToastSystem.tsx live region
- **What:** After a link the code focuses <main>, which has no accessible name, so a screen reader says 'main' and learns of the new page only if it notices the title. Add a persistent visually hidden polite announcer that says the new page name ('Treatments, page loaded') and give <main> an aria-label with the same name.
- **How:** Mount one RouteAnnouncer (role='status', sr-only) in AppContent outside the keyed <Routes>, and set its text from the shared page-name list (#33) when location.pathname changes. Add aria-label to <main> in Layout (App.tsx L840). Keep focus on main.
- **Why:** Blind visitors learn they have arrived.

#### CT6-0356 · Quick links when the empty search box is focused

`feature` · impact 3/5 · effort S

- **Where:** Search drop-down, which stays hidden until a letter is typed (src/App.tsx L551)
- **What:** Focusing the empty box shows nothing, so a visitor with no word in mind gets no help. Show 'Try searching for' links straight to Back pain (Osteopathy), Sports massage, Foot care, Sleep (Hypnotherapy), Opening hours and Meet the team.
- **How:** Render links built from existing treatment ids when isSearchFocused and the query is empty; label it 'Try', never 'Popular', because nothing is measured.
- **Why:** Gives hesitant visitors an easy first tap.

#### CT6-0357 · Visible labels and tooltips for the top-bar icons at wide widths

`content` · impact 3/5 · effort S

- **Where:** Theme, bell/hours and full-screen buttons; src/App.tsx L634-675; src/components/ThemePicker.tsx L124-133
- **What:** The palette, bell and corner-bracket icons rely on guessing, and full-screen has no tooltip at all. Give every top-bar icon a title and a CSS tooltip on hover and keyboard focus, and show 12px text labels ('Appearance', 'Hours', 'Full screen') only from 1536px up.
- **How:** Add title to the full-screen button (App.tsx L667-673) and a shared data-tip ::after tooltip for the icon buttons; add <span className='hidden 2xl:inline'> labels. Re-check the layout at 1280 and 1440 after #3 and #6 are in.
- **Why:** Older visitors should not have to learn icons.

### Side menu, mobile dock, footer

#### CT6-0358 · Footer's last row hides behind the dock at the end of every phone page

`layout` · impact 5/5 · effort S

- **Where:** Footer bottom bar on every page, phones and tablets under 1024px; src/App.tsx footer (className 'pb-12'), src/components/MobileNavDock.tsx
- **What:** At the very bottom of a phone page the dock covers the Company no. line, the GOsC link and the Privacy/Cookie/Disclaimer links, so they cannot be read or tapped. Give the footer enough bottom padding to clear the dock.
- **How:** Measured on /contact at 375x812: policy links sit at y 728-764 while the dock spans y 717-796; at 768x1024 the dock also covers Company no., GOsC and the policy links. Change the footer to 'pb-[calc(var(--dock-h,6.5rem)+1rem)] lg:pb-12'; have the dock set --dock-h from its own height with a ResizeObserver so it stays right at large text sizes (see the two-row dock item).
- **Why:** The legal and policy links are exactly what a patient scrolls to the bottom to find, and right now they are unreachable on a phone.

#### CT6-0359 · Sidebar labels are 9.5px tracked capitals; raise them to a readable size

`a11y` · impact 5/5 · effort S

- **Where:** Left sidebar nav labels (all pages, desktop and drawer); src/App.tsx NAV_ITEMS span class 'text-[9.5px] font-black uppercase tracking-[0.3em]'
- **What:** Show the nine menu words as 14px semibold Title Case with normal letter-spacing, sized in rem so they still follow Settings > Text size.
- **How:** Measured 9.5px with 2.85px letter-spacing on desktop. In src/App.tsx NAV_ITEMS span replace 'font-black uppercase tracking-[0.3em] text-[9.5px]' with 'text-sm font-semibold tracking-normal' (labels are already Title Case). Use text-sm (rem), NOT text-[14px]: index.css remaps only text-[7px] to [11px] to rem, so a fixed 14px would stop growing at 150%. Measured at 14px semibold: Practitioners 86.5px, Recovery Tools 104px, Patient Guides 98.3px, all inside the roughly 157px label area at 100%. At 150% the same words are about 130-156px and need the wider menu from the menu-width item, so ship the two together. Keep text-white on the active pill and var(--panel-text) elsewhere so the contrast gate and Midnight pass are untouched.
- **Why:** The main menu is the first thing older patients use, and tiny widely-spaced capitals are the hardest form of text to read.

#### CT6-0360 · On short laptop screens the pulse ribbon pushes Contact out of sight

`layout` · impact 5/5 · effort S

- **Where:** Left sidebar on desktop windows under about 820px tall; src/App.tsx PulseRibbon and nav (overflow-y-auto)
- **What:** On windows shorter than about 820px the pulse ribbon and the Collapse bar cover the lower menu items. Keep the ribbon but make it compact there, and add a bottom fade so a scrollable list is obvious.
- **How:** Measured at 1366x650: nav box 409px tall against 652px of content; Locations, Questions and Contact are out of view with no cue (same at 1024x768). In src/App.tsx do not hide PulseRibbon with a height media query. Below 820px tall either move the ribbon (or the Book/Call card) inside the scrolling nav after Contact, or shrink it to a 24px strip; tighten the Collapse bar to py-2; and add a mask-image fade at the foot of #main-navigation when scrollHeight > clientHeight. This item owns the nav scroll fade; the scrollbar-style item must not build a second one.
- **Why:** Contact is the most important page and it is the one that disappears on the most common laptop size.

#### CT6-0361 · Collapsed sidebar cuts off the right side of every icon

`visual` · impact 4/5 · effort S

- **Where:** Left sidebar in collapsed state (80px rail); src/App.tsx Sidebar nav 'px-5' and link 'px-4 gap-4 overflow-hidden'
- **What:** Centre the icons in the collapsed rail so none are clipped, and give the active item a proper round tile instead of a 40px sliver.
- **How:** Measured: each link is 39px wide (x20-59) but its icon spans x43-65, so about 6px of every glyph is clipped by overflow-hidden; the active heart, book and envelope visibly lose their edges. When isCollapsed use nav 'px-3', links 'justify-center px-0 gap-0 w-14 h-14 mx-auto' and hide the empty label span instead of leaving it in the flex row.
- **Why:** The compact menu currently looks broken, which undermines the polish of the whole shell.

#### CT6-0362 · Mobile menu drawer has no visible Close button

`a11y` · impact 4/5 · effort S

- **Where:** Phone and tablet drawer header; src/App.tsx Sidebar header block (h-[var(--layout-header-height)])
- **What:** Add a 44px X button at the right of the drawer header labelled 'Close menu', with the drawer widened and the header text padded so the button never covers the clinic name. Escape and the dark backdrop keep working.
- **How:** Measured: no control with 'close' in its label inside #main-sidebar; wordmark and '@CT6 - Herne Bay' end at x=250 of 280. First set --layout-mobile-sidebar-width: min(88vw, 340px) (shared with the menu-width item; 330px at 375), add 'pr-16' to the header text block, then add a lucide X button (44x44, aria-label 'Close menu', absolute right-3 top-1/2 -translate-y-1/2, rendered only when isMobile) calling onCloseMobile. Right-3 leaves enough room inside the header's overflow-hidden for the 7px focus halo. Focus returns to the 'Open menu' button on close, as the Escape handler in Layout already does; the Tab trap picks the new button up automatically.
- **Why:** Many older users do not know that tapping the dimmed area closes a menu; an X is universally understood.

#### CT6-0363 · Open drawer is not a real dialog: page scrolls behind it and focus stays outside

`a11y` · impact 4/5 · effort S

- **Where:** Phone and tablet drawer; src/App.tsx Sidebar aside and the Layout drawer effect
- **What:** When the drawer is open, mark it as a modal dialog, move focus into it, and stop the page behind from scrolling.
- **How:** Measured: role and aria-modal are null, document.activeElement is still the 'Open menu' button, and a mouse wheel moved scrollY from 0 to 600 behind the open drawer. In the Layout effect set document.documentElement.style.overflow='hidden' while open (restore on close), add role='dialog' aria-modal='true' aria-label='Menu' to the aside only when isMobile && isOpenMobile, and focus the current page's link on open; add overscroll-behavior: contain to the nav.
- **Why:** Screen-reader and keyboard users are told nothing about the menu opening, and everyone loses their place in the page when it scrolls under the menu.

#### CT6-0364 · At 150% text size menu words are cut off ('TREATMEN', 'PRACTITIO')

`a11y` · impact 4/5 · effort S

- **Where:** Left sidebar and mobile drawer; src/index.css --layout-sidebar-width and --layout-mobile-sidebar-width (280px), src/App.tsx nav label span
- **What:** Let the menu width grow a little with the text size and cut the label letter-spacing so every word fits.
- **How:** Captured at 150%: TREATMENTS, PRACTITIONERS, RESOURCES, LOCATIONS and QUESTIONS are clipped by overflow-hidden in the fixed 280px menu. Set --layout-sidebar-width: clamp(280px, 17.5rem, 340px) and --layout-mobile-sidebar-width: min(88vw, 340px); change tracking-[0.3em] to tracking-normal (part of the label-size item) and let labels wrap with leading-tight.
- **Why:** Raising the text size is the visitor's own accessibility choice and it currently breaks the main navigation.

#### CT6-0365 · At large text or narrow widths the policy links run off both edges

`a11y` · impact 4/5 · effort S

- **Where:** Footer legal row; src/App.tsx footer 'flex gap-8' wrapper around GOVERNANCE_DOCS
- **What:** Let the three policy links wrap onto a second line instead of overflowing.
- **How:** At 375px and 150% text the row is wider than the screen and, because it is centred in a flex column, spills equally off both sides: only 'IVA' and 'AIM' of Privacy and Disclaimer are visible and the page cannot scroll sideways (overflow-x hidden). Change to 'flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2' with min-h-11 links.
- **Why:** A link that is clipped off-screen cannot be reached by anyone.

#### CT6-0366 · Put the word 'Menu' next to the hamburger icon

`a11y` · impact 4/5 · effort S

- **Where:** Phone and tablet top bar, left button; src/App.tsx Header (Menu icon button, aria-label 'Open menu')
- **What:** Show an icon plus the visible word 'Menu' on screens under 1024px, freeing the room by tightening gaps in the top bar rather than removing any button.
- **How:** In Header (src/App.tsx) add <span className='text-sm font-semibold'>Menu</span> beside the Menu icon, keep aria-label 'Open menu' (it contains the visible word, so voice control works). At 375px the search is already squeezed to an empty pill of about 75px; the left group uses gap-6 and the right group 'gap-3 ml-4', so change them to 'gap-2' and 'gap-2 ml-2' below sm, which frees about 50px with nothing removed. Check the search pill still shows its icon or placeholder at 360 and 375, and that the 44px tap target holds.
- **Why:** Three-line icons are not recognised by every older patient, and this button is the only route to Questions, Locations and Contact on a phone.

#### CT6-0367 · Footer address, hours and email are 14px light-weight grey; make them 16px regular

`a11y` · impact 4/5 · effort S

- **Where:** Footer 'The Clinic' and 'Opening Hours' columns and the intro paragraph; src/App.tsx footer
- **What:** Make the footer's practical details (address, hours, email, brand paragraph) easier to read: regular weight in a darker slate, and a larger size only where the column can hold it.
- **How:** Measured 14px weight 300 in slate-600. In the footer in src/App.tsx change font-light to font-normal and text-slate-600 to text-slate-700 on address, email, hours and the brand paragraph (contrast only improves; keep font-light for decoration). For size: address and brand paragraph can go to text-base, but the email and the hours rows need about 231px and 228px of text width at 16px against 202px and about 200px today. Take them above 14px only together with a column rebalance at 1440 (for example lg:grid-cols-[1.1fr_0.8fr_1.3fr_1.3fr]) or the two-column footer for narrower windows from the footer-grid items; otherwise keep them at 14px/400 and darken only. Use rem classes, never text-[15px].
- **Why:** Address, phone and hours are the reason people scroll to the footer, and thin 14px grey type is the hardest weight for older eyes.

#### CT6-0368 · Make the footer phone number the biggest, most tappable thing in it

`visual` · impact 4/5 · effort S

- **Where:** Footer 'The Clinic' column; src/App.tsx footer tel and mailto links
- **What:** Show 01227 366473 at about 22px bold in teal-800 with a small 'Call us' label, and tighten the gap before the email.
- **How:** Measured: the number is 14px bold, the same size as the address, with a 44px-high email row below it leaving a large gap. Use 'text-xl font-bold text-teal-800 min-h-12' for the tel link, a 'Call us' eyebrow, and reduce the mb-1 / min-h-[44px] stacking so phone and email read as one block.
- **Why:** Older patients phone rather than fill in forms; the number should be impossible to miss.

#### CT6-0369 · Move the 'Registered osteopaths' block out of Opening Hours and link the GOsC register

`trust` · impact 4/5 · effort S

- **Where:** Footer 'Opening Hours' column and legal row 'GOsC regulated' link; src/App.tsx footer, src/data/clinic.ts regulator
- **What:** Give the registration statement its own place under the brand paragraph, with a 'Check the register' link, and relabel the legal-row link honestly.
- **How:** Today the shield block sits under the 'Opening Hours' heading, and the legal row says 'GOSC REGULATED' beside the company name although the GOsC registers individual osteopaths. Add register: 'https://www.osteopathy.org.uk/register-search/' to CLINIC.regulator (returns 200 and is linked from GOsC's own home page), show 'Our osteopaths are registered with the General Osteopathic Council. Check the register', and change the legal-row link text to 'GOsC register'.
- **Why:** It fixes a misplaced block and lets a patient verify the claim instead of taking it on trust.

#### CT6-0370 · Show the Google rating and a review link next to Facebook and YouTube

`trust` · impact 4/5 · effort S

- **Where:** Footer brand column social buttons; src/App.tsx footer, src/data/reviews.ts REVIEWS_SOURCE, src/data/clinic.ts reviewsUrl
- **What:** Add a third button 'Rated 5.0 on Google (56 reviews)' linking to the listing, plus a small 'Leave a review' link.
- **How:** Read rating, count, label and url from REVIEWS_SOURCE (typed once in reviews.ts and already used on Home, Locations and Team) and writeUrl for the second link. No new numbers are typed, so updating reviews.ts updates every page; same noopener noreferrer pattern as the other social links.
- **Why:** Reviews are the main reassurance for a new patient, and the footer is the one place they currently are not.

#### CT6-0371 · Add 'Get directions' to the footer address

`feature` · impact 4/5 · effort S

- **Where:** Footer 'The Clinic' column; src/pages/LocationsPage.tsx DIRECTIONS_URL, src/constants.ts, src/App.tsx footer
- **What:** Make the address a link and add a 'Get directions' button that opens Google Maps with the clinic's address.
- **How:** Move DIRECTIONS_URL (already built from CLINIC.address) out of LocationsPage.tsx into constants.ts and reuse it. It is a plain link, so nothing third-party loads on the page; add 'opens Google Maps in a new tab' to the aria-label.
- **Why:** Phone users at the bottom of the page want to navigate to the clinic in one tap.

#### CT6-0372 · Shorten the footer: two-column link list on phones and desktop

`layout` · impact 4/5 · effort S

- **Where:** Footer 'Navigation' column; src/App.tsx footer nav (9 stacked links)
- **What:** Lay the nine footer links out in two columns on phones and tablets so the footer is not mostly one tall list; on desktop rebalance the grid rather than widening the list into a fifth column.
- **How:** The list is 9 rows of 44px plus gaps (about 430px on a phone) and sets the footer height (848px at 1440). Below lg use 'grid grid-cols-2 gap-x-6' on the nav, keeping min-h-11 targets: each column is about 160px at 375 and 'Patient Resources' is 138px at 16px, so it fits at 100% (it wraps inside its cell at 150%, which is acceptable). On desktop keep one column, or use the rebalanced grid from the footer-text item; do not make the nav span two of the existing four tracks.
- **Why:** On a phone the footer is several screens of scrolling before the practical details; this halves the link section.

#### CT6-0373 · Say 'Usually open today 8am - 8pm' in the footer, sidebar and drawer

`feature` · impact 4/5 · effort S

- **Where:** Footer Opening Hours heading, sidebar card, drawer foot; src/App.tsx todaysHoursNotice, src/data/clinic.ts openingHoursSpec
- **What:** Show a one-line live status derived from the clinic's published hours, and bold today's row in the hours list.
- **How:** Extract the day-of-week logic from todaysHoursNotice() into src/utils/clinicHours.ts (Intl en-GB, Europe/London) returning the slot or null. Word it 'Usually open today' / 'Usually closed on Sundays' and never 'open now', because bank holidays are not recorded. Reuse it for the bell toast so the two never disagree.
- **Why:** It answers 'can I ring now?' without reading a table, using only facts already in clinic.ts.

#### CT6-0374 · Collapsed menu needs real labels: hover and focus tooltips plus aria-label

`a11y` · impact 4/5 · effort S

- **Where:** Collapsed sidebar links; src/App.tsx NavLink 'title' attribute
- **What:** Show the page name in a small tooltip beside the icon on hover and on keyboard focus, and give each icon-only link an aria-label.
- **How:** Measured: collapsed links have empty text and only a title attribute (no aria-label), and native tooltips appear after a delay and never on touch or keyboard focus. Add aria-label={item.label}; render the tooltip in a portal using the link's getBoundingClientRect (the aside has overflow-hidden, which would clip an absolutely positioned child).
- **Why:** A rail of unlabelled icons forces guesswork, and 'Recovery Tools' versus 'Locations' icons are not self-explanatory.

#### CT6-0375 · Say who runs online booking and that it opens in a new tab, on every Book button

`trust` · impact 3/5 · effort S

- **Where:** Dock Book button, drawer foot, footer; src/constants.ts BOOKING_PROVIDER (unused), src/components/MobileNavDock.tsx
- **What:** Add the external-link glyph to the dock's Book button and say who runs online booking, and that it opens in a new tab, on the Book buttons that have room (drawer foot, footer).
- **How:** BOOKING_PROVIDER = 'Rushcliff' in src/constants.ts is defined with the comment 'Shown next to booking links so nobody is surprised by a new tab' but imported nowhere. In MobileNavDock.tsx keep the visible word 'Book' (the aria-label already starts with it, so voice control works) and add <ExternalLink size={12} aria-hidden='true'> as the header Book button has; there is no room for 'Book online' in the dock. Use the caption 'Booking opens in a new tab, on Rushcliff's page' under the Book buttons in the drawer foot and the footer, built from BOOKING_PROVIDER so it is typed once.
- **Why:** People are less likely to abandon a booking if they know they are leaving the site and who they are leaving it for.

#### CT6-0376 · Dock: mark the current page for screen readers and wrap it in a labelled nav

`a11y` · impact 3/5 · effort S

- **Where:** src/components/MobileNavDock.tsx outer div and Link elements
- **What:** Turn the dock into <nav aria-label='Quick links'> and put aria-current='page' on the active link.
- **How:** Measured: no dock link has aria-current and the dock is a div, so it is invisible as navigation. Add aria-current={isActive ? 'page' : undefined} to the three Links (the sidebar's NavLink already does this).
- **Why:** Blind and low-vision patients get no way to learn which page they are on or that the dock is a menu.

#### CT6-0377 · Dock: make the current page obvious with a filled pill, not just a 4px dot

`visual` · impact 3/5 · effort S

- **Where:** src/components/MobileNavDock.tsx active state ('text-teal-400', 4px layoutId dot)
- **What:** Give the active item a soft filled background and a 2px teal underline, keeping the dot animation as well.
- **How:** Add 'bg-white/10 rounded-2xl' plus a 2px bar via the existing motion layoutId element to the active Link; keep the spring. Check text-teal-400 on slate-950/80 still clears 4.5:1 over a white page and over the wallpaper.
- **Why:** The only cue today is a teal word and a dot the size of a full stop.

#### CT6-0378 · Remember whether the visitor collapsed the sidebar

`feature` · impact 3/5 · effort S

- **Where:** src/App.tsx AppContent useState(false) for isSidebarCollapsed; src/context/SettingsContext.tsx
- **What:** Remember whether the visitor collapsed the menu, stored with the other settings, so it is the same on the next visit.
- **How:** Add sidebarCollapsed to the Settings type and defaults in src/context/SettingsContext.tsx (its localStorage access is already wrapped in try/catch, so blocked storage still works). In src/App.tsx the isSidebarCollapsed useState lives in AppContent, which renders SettingsProvider and so cannot use useSettings(): move the toggle into Layout (inside the provider), read settings.sidebarCollapsed there and call updateSetting on the collapse button. Per-visitor convenience only; no cookie, nothing sent anywhere.
- **Why:** Someone who chose a narrow menu should not have to re-collapse it every time they come back.

#### CT6-0379 · Start collapsed between 1024 and 1279px wide

`layout` · impact 3/5 · effort S

- **Where:** Layout width logic in src/App.tsx (checkMobile) and the footer grid
- **What:** Stop the footer squeezing between 1024 and 1279px by changing the footer grid, not by collapsing the menu: four columns only when the page area is wide enough, two columns below.
- **How:** At 1024px the 280px menu leaves 744px and the four footer columns break the email as 'info@osteopath / yandwellbeing. / co.uk' and wrap 'Patient Resources'. The footer grid switches at lg (viewport 1024) although the page area is the viewport minus the 280px menu and padding. In src/App.tsx change the footer grid to 'md:grid-cols-2 min-[1440px]:grid-cols-4' (probe: four columns are 238px each at 1440 with the menu open and workable; at 1366 they are about 219px and the email breaks) and verify at 1024, 1280, 1366 and 1440. Leave the menu expanded at those widths.
- **Why:** Small laptops and tablets in landscape get a menu that is bigger than the page content area can afford.

#### CT6-0380 · Remove the 228px band of empty space above the footer on desktop

`layout` · impact 3/5 · effort S

- **Where:** Bottom of every page on desktop; src/App.tsx main 'pb-[calc(100px+var(--layout-safe-area))]' and footer 'pt-32'
- **What:** Apply the 100px dock clearance only below 1024px and use a smaller footer top padding.
- **How:** Measured at 1440: main bottom padding 100px plus footer top padding 128px = 228px before the first footer line. The dock is lg:hidden, so change to 'pb-[calc(100px+var(--layout-safe-area))] lg:pb-12' and footer 'pt-16 lg:pt-20'; keep room for the decorative spine.
- **Why:** It is dead space on every page that makes the footer feel disconnected from the content.

#### CT6-0381 · Stop the footer email breaking mid-word

`layout` · impact 3/5 · effort S

- **Where:** Footer 'The Clinic' column email link; src/App.tsx 'break-all'
- **What:** Break the footer email only after the @ sign and keep 'osteopathyandwellbeing.co.uk' whole on its own line, at a size that fits the column.
- **How:** In src/App.tsx replace 'break-all' on the footer email link with 'break-words' and render the address split at the @ (info@<wbr>osteopathyandwellbeing.co.uk, built from CLINIC.email). Keep the size at text-sm (14px, rem): the second line measures 198px at 14px/300 and 202px at 14px/400 in a 202px box, but 217px at 15px and 231px at 16px, which would still break mid-word. A larger email needs the Clinic column widened first (see the footer-text item; about 270px for 16px). Verify at 1440 and 1024.
- **Why:** A broken email address looks like an error and is harder to copy correctly.

#### CT6-0382 · Align the footer opening hours in two tidy columns

`visual` · impact 3/5 · effort S

- **Where:** Footer 'Opening Hours' list; src/App.tsx dl with 'flex justify-between'
- **What:** Align the footer opening hours in two tidy columns so the times line up under each other.
- **How:** In src/App.tsx replace the per-row 'flex gap-3 justify-between' with a grid: 'grid grid-cols-[auto_1fr] gap-x-4 gap-y-1' and 'tabular-nums' on the dl ('8am - 8pm', '8am - 12 noon' and 'Closed' are right-aligned, so their left edges sit at three different positions). Marking today's row is done by the live-hours item (#21) using the shared clinicHours helper; do not build it twice.
- **Why:** Hours are the most scanned information in a clinic footer and ragged columns slow the eye.

#### CT6-0383 · Make the clinic name in the sidebar and footer a link home

`a11y` · impact 3/5 · effort S

- **Where:** Sidebar header wordmark and footer brand lockup; src/App.tsx Logo replayIntroOnClick buttons
- **What:** Wrap the name in a link to the home page and keep the emblem as the 'play the film' button.
- **How:** Today the emblem is a button labelled 'Play the introduction film again' and the name beside it is plain text, so nothing in the logo area goes home. Wrap 'Osteopathy & Wellbeing' (sidebar) and CLINIC.name (footer) in <Link to='/' aria-label='Osteopathy & Wellbeing @CT6, home'>.
- **Why:** Clicking the name or logo to return home is the habit of every web user.

#### CT6-0384 · Fix the footer's dangling asterisk and the five-line wrapped disclaimer

`content` · impact 3/5 · effort S

- **Where:** Footer legal row; src/App.tsx text '*Clinical diagnosis requires in-person assessment.'
- **What:** Drop the asterisk (it points to nothing) and show the sentence as a calm full-width 14px line above the legal row.
- **How:** It is currently 10px italic capitals in a narrow box, wrapping to four or five lines at 1024 and 768 ('*CLINICAL / DIAGNOSIS / REQUIRES IN- / PERSON / ASSESSMENT.'). Keep the words, change to sentence case, place it above the legal row with max-w-prose.
- **Why:** An important clinical caution deserves a readable line, not a squeezed italic footnote with no footnote.

### Entrance, opening film, screensaver

#### CT6-0385 · Pin 'Enter to begin' to the bottom of the phone door

`layout` · impact 5/5 · effort S

- **Where:** Entrance door on phones under 640px wide: src/components/IntroPage.tsx (scroller ~line 416, motion.button ~line 543)
- **What:** On a 375x812 phone the door is about 1,500px tall and the only way in sits 1,303px down (1,389px on a 320px phone), below three cards, with no hint that it exists. Pin the button in a bottom bar with a fade so it is always on screen while the cards scroll behind it.
- **How:** Under 640px wrap the button in a fixed bottom-0 inset-x-0 bar with padding-bottom max(1rem, env(safe-area-inset-bottom)) and a slate-950 to transparent gradient, and add bottom padding to the scroller. Keep the exact label 'Enter to begin' and only one such button so scripts/audit-journey.mjs (GATES) still finds it.
- **Why:** An older patient on a phone currently sees a headline and one card and may never realise the door has a button.

#### CT6-0386 · Stop phones cropping the opening film to its middle slice

`layout` · impact 5/5 · effort S

- **Where:** Opening film on portrait phones: src/components/IntroVideo.tsx line 154 (object-cover)
- **What:** A 16:9 film in a 375x812 screen shows only the middle 26% of the picture: the @6t logo is cut off at both edges and the end card reads 'ahy and We'. On portrait screens show the whole frame instead, feathered into the slate backdrop.
- **How:** Under (max-aspect-ratio: 1/1) switch the video to object-contain with a radial mask-image so its edges melt into bg-slate-950, and place the live-text lockup beneath it. Longer term, ask the clinic for a 9:16 cut and serve it with a media-queried source.
- **Why:** Phone visitors, many of them patients, currently never see the logo or the name whole.

#### CT6-0387 · Name the clinic on the door, in live text

`brand` · impact 4/5 · effort S

- **Where:** Door header, between the logo and the 'HERNE BAY · SINCE' chip: src/components/IntroPage.tsx ~line 425
- **What:** On phones and any laptop narrower than 1280px the door never says the clinic's name: the logo is a picture, the headline is generic, and the only name is in the xl-only monospace corner list. Add a wordmark line under the logo showing the clinic name in Outfit.
- **How:** Render {CLINIC.name} in a text-lg sm:text-xl font-display text-white span under the Logo, inside the existing short-screen spacing classes, and include it in the dialog's accessible name.
- **Why:** Together with the cropped film, a phone visitor can pass both without ever reading who the clinic is.

#### CT6-0388 · Add Call and Book links to the door

`feature` · impact 4/5 · effort S

- **Where:** Door, under the Enter button: src/components/IntroPage.tsx ~line 559; BOOKING_URL in src/constants.ts; CLINIC.telephoneLink
- **What:** The door covers the whole site, so someone who only wants to ring or book must pass the film and door first, and the door's phone number is a non-clickable corner ornament hidden below 1280px. Add two quiet text links under the button: 'Call 01227 366473' (tel:) and 'Book online'.
- **How:** Two anchors, one with href tel:+441227366473 built from CLINIC.telephoneLink and one with BOOKING_URL, target _blank and rel noopener noreferrer, each with a 44px tap area and text-sm. Read both from CLINIC and constants, never typed.
- **Why:** It puts a patient with an urgent need on the phone in one tap and stops the door being a barrier to booking.

#### CT6-0389 · Make the idle screen a real dialog for keyboards and screen readers

`a11y` · impact 4/5 · effort S

- **Where:** src/components/Screensaver.tsx (root div ~line 208); useInertBehind exported from src/components/IntroPage.tsx
- **What:** When the idle screen rises, focus stays on the page behind it: nine Tab presses walked Open Settings, Skip to main content and the sidebar links under an opaque 'modal' screen, and after waking, focus is on BODY. Put the page behind it to sleep, focus the emblem on open, and return focus on wake.
- **How:** Call useInertBehind(saverRef, isIdle) (the screen already carries data-keep-live), and in an effect on isIdle focus the emblem button with preventScroll. The hook already restores the previously focused element.
- **Why:** Keyboard and screen-reader patients get a working dialog instead of a trail of invisible controls.

#### CT6-0390 · Idle screen opens full, not nearly empty

`motion` · impact 4/5 · effort S

- **Where:** Idle screen 'Guides' mode: src/components/Screensaver.tsx lines 220-250
- **What:** Every guide starts at top -320px and waits up to 19 seconds (delay = (i*1.7)%20, applied only to the first pass), so for roughly the first ten seconds the idle screen is black with one card in a corner. Make it full from the first frame without changing how each guide loops.
- **How:** Keep the -320px start and give each guide a negative start offset so it begins part-way down: a CSS keyframe on transform translateY (-320px to 112vh) with animation-duration = speed and animation-delay = -((i*7) % speed)s, added unlayered in index.css and switched off in the still branch and under .reduce-motion. This also moves the animation off the layout property 'top'. Check frames at 0.4s, 3s and 9s are already full.
- **Why:** A waiting-room display, or a patient who tries the idle screen from Settings, should see the picture at once.

#### CT6-0391 · Give the idle screen's instruction a solid plate and a readable size

`a11y` · impact 4/5 · effort S

- **Where:** Emblem label block: src/components/Screensaver.tsx lines 305-310
- **What:** 'TOUCH THE EMBLEM TO CONTINUE' is 10-11px teal with wide tracking and no backing, so a guide drifting behind it or a bright film makes it hard to read. Put the clinic name and the instruction on a solid dark pill and raise the instruction to 14px. Add 'or press Esc' only where a keyboard is likely.
- **How:** Wrap both lines in rounded-full bg-slate-950/90 px-5 py-2; instruction text-sm tracking-[0.2em] text-teal-200. Show the Esc wording only for fine pointers, for example a span with 'hidden [@media(pointer:fine)]:inline'. Check the pill against a bright guide and a bright film frame at 4.5:1 using the audit-contrast.mjs canvas-pixel method.
- **Why:** It is the only instruction on the screen and older eyes cannot read it at 10px over moving pictures.

#### CT6-0392 · Let Escape skip the film whichever control has focus

`a11y` · impact 3/5 · effort S

- **Where:** src/components/IntroVideo.tsx lines 65-77
- **What:** Once Tab lands on 'Turn sound on' or 'Skip intro', Escape does nothing because the key handler returns for any focused button. Let Escape always skip the film, leave Enter and Space to the focused button.
- **How:** In IntroVideo.tsx handle e.key === 'Escape' before the closest('button') guard. Optionally focus the Skip button on open with focus({preventScroll:true}) like the door does, but only if the founder accepts the white focus ring showing over the film on first visit; otherwise leave focus alone.
- **Why:** Escape is what keyboard users expect to close a full-screen dialog.

#### CT6-0393 · Stop decoding an invisible 1,194px video behind the door

`perf` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx line 382 (watermark Logo) and lines 594-595 (pulsing blobs)
- **What:** The door plays logo-mark.mp4 at 1,194px wide and 3% opacity, which nobody can see, and runs two 384px blurred blobs on animate-pulse. Render the watermark as the still logo-mark.jpg and make the blobs static radial gradients; nothing visible changes.
- **How:** Pass still to the 800px Logo always, and replace the blur-[120px] animate-pulse divs with bg-[radial-gradient(...)] without filters.
- **Why:** Phones stop decoding hidden video and repainting big blurs behind the headline.

#### CT6-0394 · Hold the wallpaper and header emblem videos back until the door has gone

`perf` · impact 3/5 · effort S

- **Where:** src/components/VideoBackground.tsx; src/components/Logo.tsx; src/App.tsx AppContent
- **What:** While the film and door cover the screen, emblem-close.mp4 (1MB) and three logo-mark.mp4 requests (308KB each) download and decode behind them. Defer them until the entrance has finished.
- **How:** Expose an entranceOpen flag from AppContent through context; while true VideoBackground and Logo render their posters or stills and use preload none.
- **Why:** The film gets the bandwidth, and a visitor on mobile data does not pay for pictures they cannot see.

#### CT6-0395 · Play the emblem film only on hover for sub-64px marks

`perf` · impact 3/5 · effort S

- **Where:** src/components/Logo.tsx lines 53-56 and 125-149
- **What:** The 42px sidebar emblem and 44px footer emblem each mount their own looping 308KB, 512px film even when off screen (the sidebar one sits in the closed drawer on phones). Keep them animating, but fetch the film only once the mark is actually seen.
- **How:** In Logo.tsx, for size < 64 render the logo-mark.jpg still (the same poster) until the IntersectionObserver first reports the mark in view, then mount the <video>; the closed phone drawer and the unscrolled footer then cost nothing, and the cached file is reused. Keep the door (88px) and idle (112px) marks unchanged.
- **Why:** It keeps the animation as a reward on interaction and drops two downloads and three decoders from every page.

#### CT6-0396 · Let readers pause the door's turning tips

`a11y` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx lines 239-244 and 508-534
- **What:** Quotes and answers swap every 7 seconds whatever their length, so a 22-word answer can vanish mid-read. Pause on hover, focus and touch, add a visible Pause and Next control, and time each panel by its word count.
- **How:** A paused state plus a setTimeout of about 4s + 0.4s per word per panel; two buttons labelled 'Pause the tips' and 'Next tip' outside the aria-hidden panel. Keep auto-advance under calm (the crossfade is not movement), but let Pause stop it. Listeners keep the full sr-only list.
- **Why:** WCAG 2.2.2 asks for a way to stop auto-changing text, and slower readers get time to finish.

#### CT6-0397 · Loosen the door headline so its words stop running together

`visual` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx line 438 (tracking-tighter leading-[0.95])
- **What:** At -0.05em tracking Outfit's word gaps nearly vanish: 'We take that seriously.' reads as one run at 1440px. Use tracking-tight, a small word-spacing of about 0.06em and line height 1.05.
- **How:** Replace tracking-tighter with tracking-tight, add style wordSpacing 0.06em and leading-[1.05], and re-check the two-line headline against short-screen sizes.
- **Why:** The first sentence on the site should be effortless for older eyes.

#### CT6-0398 · Bigger, clearer Background chips on the door

`a11y` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx lines 561-588
- **What:** The 'BACKGROUND' label is 9px, the three chips are 36px tall with 10px labels, and the explaining hints exist only as hover titles that touch and keyboard users never see. Use 12px labels and 44px chips, and show the chosen mode's hint in a line beneath.
- **How:** Change text-[9px] and text-[10px] to text-xs, py-2 to min-h-[44px], and render {BACKDROP_MODES.find(m => m.id === mode).hint} below with aria-live polite.
- **Why:** The control is currently small and cryptic for the people most likely to need clarity.

#### CT6-0399 · Make the door's way in appear first

`motion` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx delays at lines 419-566
- **What:** After an 8-second film the door staggers in over 2.8 seconds and the Enter button arrives last, at 2.3s. Compress the sequence to about 1.2s with the button visible by about 0.6s.
- **How:** Cut the logo and headline delays to 0.1-0.3s, staggerChildren to 0.08, the button delay to 0.6s and the chooser to 0.9s; calm already skips movement.
- **Why:** The film has already taught patience; the door should not teach it twice.

#### CT6-0400 · Move focus into the page when the door opens

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx completeEntrance (~line 1104); #main-content in the layout
- **What:** After Enter, keyboard focus drops to BODY (measured), so a screen-reader user hears nothing as the door closes and the page starts. Move focus to #main-content as the door leaves, the same way route changes already do.
- **How:** Do it inside useInertBehind's cleanup in IntroPage.tsx: when focus was lost and there is no returnTo element, focus an optional fallback (document.getElementById('main-content')?.focus({preventScroll:true})). That runs exactly when the site is un-inerted, with no timing race, and needs no new tabIndex or outline styles.
- **Why:** A screen-reader or keyboard visitor lands at the start of the page they came for.

#### CT6-0401 · Make the idle emblem's spoken name match what it shows

`a11y` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx line 290 (aria-label)
- **What:** The button's aria-label ('Return to Osteopathy & Wellbeing @CT6') does not contain its visible words, so someone using voice control who says 'touch the emblem to continue' cannot activate it. Make the accessible name begin with the visible text.
- **How:** Use aria-label 'Touch the emblem to continue. Return to Osteopathy & Wellbeing @CT6', built from CLINIC.name, or drop the aria-label and let the visible text name the button.
- **Why:** It meets WCAG 2.5.3 (label in name) for the one control that matters on this screen.

#### CT6-0402 · Show idle-screen guides at their true portrait shape

`visual` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx lines 227-240 (width = height squares)
- **What:** Each 788x1400 portrait guide is cropped to a 110-250px square showing only its top headline. Show them at the true 788:1400 shape, about 90-170px wide, as the door already does.
- **How:** Replace style width/height squares with width and aspect-[788/1400]; keep the size variety and rounded-2xl.
- **Why:** Each tile then reads as a patient guide instead of a random crop.

#### CT6-0403 · Give 'Reduce movement' a tidy still mosaic, not a pile

`layout` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx lines 242-246 (still branch)
- **What:** Under reduced motion the guides are fixed at top (i*7)%80 vh and random x, which stacks them over each other and over the instruction (seen in the reduced-motion capture). Lay them in a clean grid of two or three rows with a clear centre.
- **How:** In still mode compute row and column from the index, evenly spaced, skipping the middle 30% of the width where the emblem sits.
- **Why:** People who asked for stillness should get a calm picture, not a jumble.

#### CT6-0404 · Fade the idle screen in and out

`motion` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx (return null when not idle, ~line 191); src/App.tsx line 1222
- **What:** The idle screen appears and disappears with a hard cut: 200ms after tapping the emblem it is already gone. Wrap it in AnimatePresence with a 0.6s fade in and 0.4s out, and no fade under calm.
- **How:** Make the root a motion.div with initial, animate and exit opacity, and wrap the return in AnimatePresence; keep data-keep-live.
- **Why:** A soft arrival and return feel considered, and a waiting-room screen no longer snaps on.

#### CT6-0405 · Clean YouTube's own overlays out of the idle films

`visual` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx lines 200-204 and 263-273
- **What:** Films mode shows YouTube's own title text top-left, a '[Music]' caption box, a 'YouTube' mark bottom-right and the player's arrows behind the emblem. Over-scale the frame so the edge overlays fall outside the screen and darken the centre and foot with slim scrims.
- **How:** Leave the filmSrc query string as it is. Change the iframe to about 1.15x cover (for example w-[205vh] h-[64vw] with min-w-full min-h-full), keep the slate scrim, and add slim top and bottom gradient divs plus a soft dark circle behind the emblem to hide the arrows. For a fully clean result use the self-hosted Emblem mode in #30.
- **Why:** The idle screen should look like the clinic's, not YouTube's.

#### CT6-0406 · Make the geometry patterns visible from across a room

`graphics` · impact 3/5 · effort S

- **Where:** src/components/PolymetricField.tsx; Screensaver.tsx line 255 (opacity-90)
- **What:** Column, Range and Symmetry are drawn at 1.1 width with stroke opacities of 0.14-0.55 on near-black, and are barely visible at 1440px. Raise strokes to about 1.8, opacities to 0.5-0.8, and give the vertebrae a soft teal fill while keeping the clear centre.
- **How:** Edit the strokeWidth and strokeOpacity values and add fill with fillOpacity 0.06 on the rects; leave the animations as they are.
- **Why:** Three of the four patterns currently read as an empty screen.

#### CT6-0407 · Tidy the desktop control strip into labelled groups

`layout` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx lines 315-392
- **What:** On desktop the pattern buttons wrap so 'SYMMETRY' sits alone on a second line, film mode drops 'SOUND OFF' to a second line, and buttons are only 36-38px tall. Group into a main row and a labelled sub-row ('Pattern', 'Film'), with 44px targets.
- **How:** A two-row flex-col layout with a small caption span per sub-row; min-h-[44px] on every button and chevron.
- **Why:** A tidy, predictable strip looks professional and is easier to hit.

#### CT6-0408 · Show today's hours and phone on the idle screen

`feature` · impact 3/5 · effort S

- **Where:** src/components/Screensaver.tsx under the label; todaysHoursNotice() and formatClock() are private in src/App.tsx lines 326-353
- **What:** The idle screen shows only the clinic's name. Add one line such as 'Usually open today 8am to 8pm · 01227 366473', or 'Usually closed on Sundays', read from CLINIC.openingHoursSpec.
- **How:** Move formatClock and the day lookup to src/utils/hours.ts, export a todaysHoursLine(), reuse it in the bell and here; keep the word 'usually' because bank holidays are not recorded.
- **Why:** A waiting-room or passer-by screen becomes useful instead of purely decorative, without inventing anything.

#### CT6-0409 · Put the clinic emblem in the phone header

`brand` · impact 3/5 · effort S

- **Where:** Phone header in src/App.tsx (Header, ~line 355 onwards)
- **What:** On a phone the header shows hamburger, eye, search, palette, bell and fullscreen icons but no clinic mark or name once past the door; the emblem lives only in the closed drawer. Add a 36px still emblem to the phone header that goes to Home, without squeezing the search box.
- **How:** Render a Link to '/' with aria-label 'Home' around <Logo size={36} still /> when isMobile, and change the header's left group gap from gap-6 to gap-2 on phones. Check at 320 and 375px that the search pill stays at least 60px wide and nothing overflows. Keep the film replay on the drawer, footer and Settings.
- **Why:** Visitors on phones, which are most visitors, keep seeing who the site belongs to.

### Settings panel and personalisation

#### CT6-0410 · Choosing 'None' background makes headings and breadcrumbs vanish (white on white)

`a11y` · impact 5/5 · effort S

- **Where:** Settings > Canvas & Art > first tile 'None'; src/context/SettingsContext.tsx:194 (body background #f8fafc), every page's breadcrumb and white-on-ground headings
- **What:** Make 'None' a plain themed solid ground (var(--app-bg)) instead of near-white, and relabel the tile 'Plain colour'. Captured with None on: Contact shows only 'recovery.' of 'Let's start your recovery.', its sub-text is near-invisible, and every breadcrumb disappears.
- **How:** In the settings effect set body.style.backgroundColor to var(--app-bg) for 'none' too (keep the #f8fafc only if a light-page mode is ever built), and add a data-wallpaper attribute so CSS can react. Then run the contrast audit with activeWallpaper 'none' seeded.
- **Why:** The very first wallpaper button silently hides the page's own headings from anyone who tries it.

#### CT6-0411 · Make the reading aura and listen chip cover the treatment body, FAQ questions, address and hours

`a11y` · impact 5/5 · effort S

- **Where:** src/components/ListenButton.tsx:16 and ReadingHighlight.tsx:16 (TEXT_SELECTOR), src/index.css:668-669, pages/TreatmentDetailPage.tsx:156, PractitionersPage.tsx:426, ResourcesPage.tsx:111, LocationsPage.tsx, HomePage hours spans
- **What:** Make the reading aura and the Listen chip reach the text that carries the real information. TEXT_SELECTOR (p, li, blockquote, dd, dt, figcaption, h1-h6) misses: the treatment description on every treatment page (a single leaf div.whitespace-pre-line, TreatmentDetailPage.tsx:156, the longest copy on the site); the accordion questions on Practitioners (span in a button, PractitionersPage.tsx:426) and Resources (span in a button, ResourcesPage.tsx:111); and the address and opening-hours spans on Locations (LocationsPage.tsx:89,98) and Home.
- **How:** Add one shared readableSelector (new src/utils/readable.ts) that is the current list plus [data-readable], import it in ListenButton.tsx:16 and ReadingHighlight.tsx:16, and mirror [data-readable] in the four aura rule blocks in index.css (668-702). Put data-readable plus display:block on the accordion question spans and the address/hours spans (an inline span cannot draw the aura box). Render the treatment content as one <p data-readable> per blank-line-separated paragraph instead of one pre-line div, so each paragraph lights and reads on its own. Add a journey-audit check that each treatment page has at least one readable block over 60 words.
- **Why:** The most important copy on the site, what each treatment is and when to come, is currently the copy Read Aloud cannot reach.

#### CT6-0412 · Pin the Settings footer, say 'Done', and show a live 'Saved on this device' line

`layout` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:860-879 (footer) and :173-197 (handleReset/handleClose)
- **What:** Pin the Settings footer, say 'Done', and show a live, honest saved line. Reset and 'Apply & Close' sit at the end of the scrolling column, so they are invisible on every tab at 900px high until the user scrolls to the bottom; 'Apply' is also false because every change applies live. On phones the footer text sits 23px right of the content edge and 'Apply & Close' wraps to two lines.
- **How:** Make the footer sticky bottom-0 with a top shadow, rename the button 'Done', and fix the -mx/px mismatch. Replace the one-off toast with an aria-live status line that reuses handleClose's storage probe: 'Saved on this device' with a tick only when localStorage works, otherwise 'Kept until you leave or reload this page - this browser is not letting the site save'. Never show 'Saved' without the probe.
- **Why:** The close and reset controls are always where people look, and they say what really happens.

#### CT6-0413 · Reset asks first, or offers Undo, instead of wiping everything and closing

`a11y` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:173-177 (handleReset)
- **What:** Reset asks first, or offers Undo, instead of wiping everything and closing. One tap on a 10px-caption button next to 'Apply' resets text size, aura, background and idle delay and slams the panel shut. Keep the panel open and show 'Settings reset. Undo' inside the dialog.
- **How:** Keep the previous settings in a ref before resetSettings(), leave isOpen true, and show an inline 'Settings reset. Undo' line in the dialog footer (role=status, a real button) that stays until the next change or the dialog closes. The same Undo serves the Quick set-ups (#5).
- **Why:** An accidental tap should not undo a carefully chosen text size for someone who struggles to set it again.

#### CT6-0414 · Stop the listen hint bubble and chip from covering the passage they offer to read

`visual` · impact 4/5 · effort S

- **Where:** src/components/ListenButton.tsx:39-51 (placeBeside) and :141-157 (hint bubble)
- **What:** The chip sits on the block's top-right corner and the first-run bubble grows leftward over the paragraph: captured on /treatments/osteopathy the bubble hides 'Not on the list, or not sure? Ring the', and the same happens on a phone. Anchor the chip above the block or in the right gutter, and put the bubble above the chip.
- **How:** Set y to r.top - 26 clamped below the header (or to the gutter when 56px or more is free), render the bubble bottom-full with max-w-[16rem] wrapping text, and make the wording device-aware ('Press to hear this passage' with a mouse, 'Tap' on touch).
- **Why:** A hint must not hide the words it is about.

#### CT6-0415 · A separate 'Reading light' section: aura off switch, strength, and no aura when Read Aloud is off

`a11y` · impact 4/5 · effort S

- **Where:** src/index.css:668-676 (aura rules), src/components/SettingsPanel.tsx:656-699 (aura nested between the Read Aloud switch and Reading Speed), SettingsContext.tsx
- **What:** A separate 'Reading light' section with its own Off / Soft / Clear strength. Today the aura cannot be turned off, and with Read Aloud switched off it still orbits any hovered paragraph while the Settings text says it shows a passage 'can be read aloud'. Add readingAuraStrength (Off, Soft, Clear; Clear is today's look and the default, so nothing is taken away) and reword the section so it is honest in both states.
- **How:** SettingsContext sets an html class (reading-aura-off, reading-aura-soft) from readingAuraStrength; prefix the aura rules in index.css (668-702) accordingly (Soft halves the shadow alpha and never changes the background tint, so the contrast audit is unaffected). Do not remove the aura just because Read Aloud is off. Reword: 'A soft light round the passage under your cursor or finger. With Read Aloud on, a speaker button appears beside it', and when Read Aloud is off add 'Read Aloud is off, so the light is only a guide'. Order the panel Reading light, then Read Aloud (switch, voice, speed).
- **Why:** Visitors who find movement around text distracting can turn it off without losing anything else.

#### CT6-0416 · Say honestly what Midnight and High contrast change

`trust` · impact 4/5 · effort S

- **Where:** src/components/ThemePicker.tsx:33-39 and :48-55, src/context/CommandContext.tsx:143-148
- **What:** Captured: Midnight darkens only the header and sidebar; reading cards, forms and the hero panels stay bright white, so 'Dark panels, easier at night' overpromises. Relabel the notes ('Dark menus and background; reading cards stay light') until the deeper work lands.
- **How:** Edit the two note strings and the command descriptions; keep both themes. Honesty audit gets a rule that a theme's note must not contain 'night' or 'maximum' unless the matching CSS exists.
- **Why:** A label should describe what the visitor will actually see.

#### CT6-0417 · Phone Settings tabs: show the four words, not four mystery icons

`layout` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:301-314 and TabButton :922-939 (label is 'sr-only md:not-sr-only')
- **What:** Phone Settings tabs: show the four words, not four mystery icons. At 375px the tabs are icon-only squares (label is sr-only md:not-sr-only), the active tab's white ring is clipped at the panel edge and the fourth tab is half off screen, and at 150% text it is gone entirely.
- **How:** On small screens render the tabs as a 2x2 grid of full-width buttons (icon plus visible word, min-h-12, text in rem so it grows with the Text size slider, allowed to wrap to two lines) instead of a horizontal strip; drop overflow-x-auto and the p-8 on that strip (use p-3). Keep aria-pressed for now (#27 turns them into real tabs).
- **Why:** Older visitors cannot guess what an eye or a speaker icon opens.

#### CT6-0418 · Raise the Settings dialog's small grey text above the site's own 4.5:1 rule

`a11y` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx descriptions (text-xs font-light text-slate-600: lines ~493, 526, 563, 958), 10px teal section labels, sub-headings
- **What:** Make the Settings dialog's small grey text readable for older eyes: descriptions are 12px font-light slate-600 (SettingsPanel.tsx ~493, 526, 563, 958), section labels are 10px teal-700 (about 4.2:1 on the pale glass ground, below 4.5), and thin 12px strokes read far fainter than their nominal colour in rendered pixels.
- **How:** Set descriptions to 0.9375rem (15px), weight 400, slate-700; section labels to teal-800 and at least 0.75rem; sub-headings likewise. Describe this as legibility, not a gate failure. Add the dialog open on each tab to the contrast audit (see #9) so it stays fixed, and pair with the opaque surface in #30.
- **Why:** The accessibility panel is currently the hardest page on the site to read.

#### CT6-0419 · Teach Read Aloud to say phone numbers, 'CT6', 'GOsC' and opening hours properly

`a11y` · impact 4/5 · effort S

- **Where:** src/utils/readAloud.ts:37-38 (toSentences) and :53 (utterance text); sources CLINIC.telephone and page copy
- **What:** Raw innerText goes to the voice, so '01227 366473', 'CT6', 'GOsC', '8am – 8pm · Saturday' and '@' are left to each engine's guess, and the sentence splitter breaks on decimals. Add spokenForm(): digit groups for phones, 'C T six', 'G O S C', '–' to 'to', '·' to a pause, '@' to 'at', '&' to 'and'.
- **How:** Pure function applied inside speak() before splitting, with a small node test file of input/output pairs; split only on .?! followed by a space and a capital letter.
- **Why:** Contact details are exactly what patients most want read out correctly.

#### CT6-0420 · Show On and Off in words on every switch

`a11y` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:941-965 (ToggleOption)
- **What:** Show On and Off in words on every switch. State is shown only by teal versus grey and the knob position. Add a bold 'On' or 'Off' word beside the switch, enlarge the knob, and shorten the 500ms knob transition to 200ms.
- **How:** Render a span with the word at 0.75rem bold, colour at 4.5:1 or better against the row, and mark it aria-hidden (the switch already announces its state through aria-checked; do not also link it with aria-describedby). Keep role='switch' and aria-checked.
- **Why:** Colour alone fails colour-blind readers and leaves older users unsure which way is on.

#### CT6-0421 · Stop the page scrolling behind the open dialog, and use dvh

`a11y` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:207-246 (focus trap) and :298 (max-h-[90vh])
- **What:** Measured: with the dialog open, a wheel over the backdrop moved the page scrollY from 0 to 800; no scroll lock exists anywhere in the app and no dvh unit is used. Lock the body while open, add overscroll-behavior: contain on the dialog scroller, and use max-h-[min(90dvh,48rem)].
- **How:** Ref-counted lock (overflow hidden plus padding-right to avoid a jump) released on close; set inert on the sibling app root while open.
- **Why:** People using touch or a wheel lose their place on the page when they close Settings, and iPhone toolbars can hide the footer.

#### CT6-0422 · Give the Settings tabs real tab semantics and arrow-key movement

`a11y` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:310-313 and TabButton :922-939 (aria-pressed buttons, no tablist)
- **What:** Screen readers announce the tabs as 'pressed' toggle buttons. Use role=tablist with aria-orientation, role=tab with aria-selected and aria-controls, role=tabpanel with aria-labelledby, roving tabindex and Arrow/Home/End.
- **How:** Add ids to each h2 and panel wrapper, move initial focus to the selected tab instead of the dialog container, and keep the existing focus trap.
- **Why:** Keyboard and screen-reader users hear 'tab 2 of 4' and move with arrows as they expect.

#### CT6-0423 · Return each Settings tab to its top when opened

`layout` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:317 (single .custom-scrollbar scroller shared by all tabs)
- **What:** The scroller persists across tabs, so after scrolling Canvas & Art to the bottom, Visual Engine opens mid-way with its heading cut off (captured). Reset scrollTop to 0 and focus the tab heading on every tab change.
- **How:** Call scrollerRef.current?.scrollTo(0, 0) inside the tab onClick and focus the h2 with tabIndex={-1}.
- **Why:** Each tab starts at its title instead of in the middle of a list.

#### CT6-0424 · Make the dialog surface clean white instead of mud-grey

`visual` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx:298, :301, :317 (bg-white/40, bg-white/60 over a blurred dark page)
- **What:** Make the dialog surface clean white instead of mud-grey. The content area renders about #dfe1e3 because it is 60% white over the darkened, blurred page, which dims every small text. Raise it to roughly white at 95% for the content and 80% for the sidebar, keeping the blur.
- **How:** Three fills: the dialog root through .glass-premium (change that rule in index.css:415), the sidebar (SettingsPanel.tsx:301, bg-white/40) and the content (:317, bg-white/60). Do not put bg-white/95 on the root element (same-layer, later-in-source rule wins). Re-measure the small texts afterwards; define the colour as a token so #29 can reuse it per theme.
- **Why:** A brighter, cleaner panel reads as more professional and is easier to read.

#### CT6-0425 · Show what the device already asks for: reduced motion, Data Saver, dark, high contrast

`a11y` · impact 3/5 · effort S

- **Where:** Settings > Accessibility > Reduce movement; Settings > Canvas & Art film; src/components/VideoBackground.tsx:14, src/index.css:736
- **What:** Measured: with the device set to reduce motion, the 'Reduce movement' switch reads Off (aria-checked false) while the site is already still. Show 'On - your device asks for this' and, for Data Saver, 'the film shows as a still picture because Data Saver is on'.
- **How:** Read useReducedMotion() and navigator.connection.saveData in the panel; render a status line beside the switch and film choices; never change the stored setting, only tell the truth.
- **Why:** The control no longer contradicts what the person sees.

#### CT6-0426 · Make Brightness work on Picture backgrounds and cap it where text stays readable

`a11y` · impact 3/5 · effort S

- **Where:** src/components/StaticBackground.tsx:10-16 (no filter), SettingsPanel.tsx:436 (range 0.1 to 2)
- **What:** The Background brightness slider does nothing for a Picture, and at 200% the film turns bright grey-blue so the white breadcrumbs 'Home > Treatments' lose contrast (captured). Apply filter: brightness() to the picture and add a scrim that thickens above 130%.
- **How:** Share a useWallpaperFilter hook between VideoBackground and StaticBackground; set the scrim opacity from the slider; confirm with the audit passes at 0.1 and 2.0.
- **Why:** A slider that shows in every mode should work in every mode and never be able to hide the text.

#### CT6-0427 · Light a passage on touch only when the finger rests, not while scrolling

`motion` · impact 3/5 · effort S

- **Where:** src/components/ReadingHighlight.tsx:74-77 (touchstart and touchmove mark the block under the finger)
- **What:** Scrolling by thumb makes the orbiting aura flick across every block in turn and clear 900ms after lift. Require the finger to rest about 300ms within 10px before marking, and cancel on scroll.
- **How:** Start a timer on touchstart, cancel it on touchmove beyond 10px, mark on timeout; keep the 900ms linger so the chip stays tappable.
- **Why:** A calmer page while scrolling, and the aura appears only when someone pauses to read.

#### CT6-0428 · Add a short hover delay before the aura and chip appear

`motion` · impact 3/5 · effort S

- **Where:** src/index.css:668-676 (instant :hover aura with 30px blurred shadow animation), src/components/ListenButton.tsx:73-82 (chip shows immediately)
- **What:** Moving the mouse across a page lights and repaints every paragraph it crosses. Add animation-delay and transition-delay of about 300ms to the aura rules (mirrored under reduce motion) and a 350ms intent delay before the chip appears.
- **How:** Two CSS lines on each selector block plus a setTimeout in onMove cleared on the next move.
- **Why:** The cue appears when someone lingers to read, and less jank on older machines.

#### CT6-0429 · Make the Appearance menu opaque and let its notes wrap

`visual` · impact 3/5 · effort S

- **Where:** src/components/ThemePicker.tsx:146 (bg-[var(--panel-bg)] at 78-93% alpha) and :189 (truncate)
- **What:** Captured in Midnight and Sand: the hero headline 'Precise. Clinical.' ghosts through the menu between rows, and notes are cut ('The original - light panels, teal acc...'). Use a solid surface and allow two-line notes.
- **How:** Add --panel-solid tokens per theme (or mix the alpha to 100%) and drop truncate for line-clamp-2 with a min-height.
- **Why:** A menu should read cleanly whatever sits behind it.

### Photography, illustration and graphics

#### CT6-0430 · Footer logo is squeezed into a narrow pill and the medallion is cropped

`graphics` · impact 4/5 · effort S

- **Where:** App.tsx line 877 (footer <Logo size={44}>); Logo.tsx lines 99-106
- **What:** I measured the footer emblem at about 26x40 CSS pixels instead of 44x44. Its flex parent shrinks it, so object-cover cuts the right of the medallion off (the 't' is clipped). The sidebar copy passes shrink-0, the footer one does not.
- **How:** Add flex-none (and min-w equal to size) to the wrapper's base classes in Logo.tsx so no caller can shrink it. Check the footer and the door at 375px and 1440px.
- **Why:** The brand mark is visibly distorted at the foot of every page.

#### CT6-0431 · Show practitioner and treatment photos in colour by default

`visual` · impact 4/5 · effort S

- **Where:** PractitionersPage.tsx line 226; HomePage.tsx lines 467, 546, 693, 855 (grayscale, opacity-50 to 80, colour on hover only)
- **What:** Team portraits are greyscale until hovered on the Team page cards (PractitionersPage.tsx 226) and the Home 'Meet the team' cards (HomePage.tsx 467, also opacity-80). Phones and tablets have no hover, so most patients never see colour, yet each person's own page already shows colour.
- **How:** On those two images only, remove grayscale and opacity-80 and keep the hover lift (scale 1.03, not 1.10). Leave HomePage 546, 693 and 855 to #17, #34 and #33. Do it together with, or after, the cleaner Adrian file (#4), because colour exposes the blue smudge and the roughcast wall that greyscale currently masks. Re-run the contrast audit: the name overlays sit on lighter pixels.
- **Why:** This is the founder's own rule: do not hide something behind a hover. People choose a practitioner by looking at a friendly face.

#### CT6-0432 · Guide lightbox sits under the header and sidebar; render it in a portal

`a11y` · impact 4/5 · effort S

- **Where:** GalleryPage.tsx lines 353-408 (guide) and 410-441 (film); ResourcesPage.tsx line 393
- **What:** The guide lightbox (GalleryPage.tsx 353-408), the clinic film dialog (410-441) and the Resources video dialog (ResourcesPage.tsx 386-454) are fixed/z-modal but trapped in the page's stacking context. At 1440x900 the 80px header and the sidebar paint over the backdrop, the guide's title is hidden, and the Close, Download and Rotate buttons at the top are covered, so there is no visible Close.
- **How:** Wrap each dialog in createPortal(..., document.body) (the Dashboard already does this at DashboardPage.tsx 1208) so z-modal (90) wins over header 50 and sidebar 60. Re-test useDialogFocus (focus trap and return) and the inert behaviour from IntroPage, then check the focus-ring audit on the Close button.
- **Why:** Patients see the whole guide, headline included, and the modal actually feels modal.

#### CT6-0433 · Home hero photo crop per breakpoint so the face shows on phones

`layout` · impact 4/5 · effort S

- **Where:** HomePage.tsx lines 87-106 (hero img object-cover, left-to-right slate wash, 1.1 scroll scale)
- **What:** On phones and at 768px the Home hero photo (HomePage.tsx 85-111) is almost entirely hidden: the headline and paragraph fill the card, so only a darkened chin and white shirt show behind the badge (home-p-1, t768-home-1).
- **How:** Do this together with #2 (new photo). On screens under 640px give the photo its own 4:3 band at the top of the hero (object-position set for the new subject, no text over it) with the badge, headline and buttons on the solid dark panel below; keep the current full-bleed layout from md up. Cap the scroll zoom (heroScale 1.1) on phones. Re-run the contrast audit at 375px.
- **Why:** On phones the hero currently shows no person, which is where most patients arrive.

#### CT6-0434 · Per-treatment focal points so heroes and cards crop the right part

`graphics` · impact 4/5 · effort S

- **Where:** Treatment interface in src/data/index.ts lines 1-23; TreatmentsPage.tsx lines 70 and 190-191; TreatmentDetailPage.tsx lines 121-123; HomePage.tsx line 546
- **What:** Four treatment photos are wide banners (980x306 and 1170x250) forced into 16:10 cards and a 21:9 hero. The Osteopathy hero loses the osteopath's head at the top, the Face Lift card is cropped through the nose, and Thai Foot is upscaled about 1.8x. Add `imagePosition` to each treatment and use it everywhere.
- **How:** Add imagePosition?: string (for example '60% 20%'). Apply it as style={{objectPosition}} at the four call sites. Use the same value in the Treatments page header banner (which uses the Osteopathy picture at 40% opacity).
- **Why:** A cheap code fix makes every existing photo look deliberate while the real shoot is arranged.

#### CT6-0435 · Per-person portrait crops and one aspect ratio for all portrait slots

`graphics` · impact 4/5 · effort S

- **Where:** Practitioner interface in src/data/index.ts; PractitionersPage.tsx line 226 (4:5); HomePage.tsx lines 467 (3:4) and 590 (56px avatar); PractitionerDetailPage.tsx line 94 (4:5); TreatmentDetailPage.tsx line 352 (80px)
- **What:** Heads sit at different heights because everything uses centre crop: Keri's face fills the frame, Magdalena's is small and low, Leon's forehead meets the top edge. Add `imagePosition` and `imageZoom` per practitioner, and crop Leon above the sports-brand logo on his shirt.
- **How:** Store values like '50% 18%' beside each portrait. Use the same ratio in every slot (4:5 everywhere), and a 1:1 centred-on-face crop for avatars.
- **Why:** Faces line up across the team grid until the new portrait session lands.

#### CT6-0436 · Home treatment tiles: full-width colour photo, text no longer clipped

`layout` · impact 4/5 · effort S

- **Where:** HomePage.tsx lines 533-580 (TREATMENTS.slice(0,4), image column lg:w-56)
- **What:** At 1440px each tile's image is a 224x643 sliver cut from a 980x306 banner (about 2.1x upscaled, roughly 11% of the picture visible), in greyscale at 50% opacity, and it squeezes the text so it reads 'focusing on the body's na' and 'OR CAI'. Put the photo on top at 16:9 in colour and let the text use the full card width.
- **How:** Switch the card to flex-col at all widths, image aspect-[16/9] with the treatment's imagePosition, p-8 for the text block. Remove grayscale and opacity-50.
- **Why:** The text stops being cut off and the treatment photo becomes recognisable.

#### CT6-0437 · 'At a glance' progress bars all fill to 90% whatever the number

`graphics` · impact 4/5 · effort S

- **Where:** HomePage.tsx lines 363-389 (Google rating 5.0, Reviews 56, Practising since 2012)
- **What:** Each bar animates to a hard-coded width of '90%', so 5.0, 56 and 2012 look like three equal measurements. Replace them with true visuals: five filled amber stars for 5.0, '56 Google reviews' with a link, and a short timeline from the establishedYear in CLINIC to now.
- **How:** Delete the motion.div bars. Add a StarRow component (also used elsewhere) and a small 'Since 2012' line computed from CLINIC.establishedYear. Keep the figures read from REVIEWS_SOURCE and CLINIC.
- **Why:** A fake gauge undermines the honesty of the surrounding true numbers.

#### CT6-0438 · Phone gallery: one large guide per row so the text is readable

`layout` · impact 4/5 · effort S

- **Where:** GalleryPage.tsx line 255 (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- **What:** On a 375px phone each guide tile is about 150px wide (GalleryPage.tsx 255, grid-cols-2), so the printed text inside each picture is unreadable and the only 'open' cue is a hover icon that touch screens never show.
- **How:** Keep two columns by default. Add a visible 'Larger pictures / Smaller pictures' button above the grid (aria-pressed, component state only) that switches to grid-cols-1, and add an always-visible 'Open' chip to each tile (not hover-only). Keep the captions below each tile; they are what lets a patient choose.
- **Why:** Many patients are older and on phones; a guide they cannot read is no guide.

#### CT6-0439 · Use the same amber 5-star glyph for ratings everywhere

`visual` · impact 3/5 · effort S

- **Where:** HomePage.tsx line 703 (five teal Sparkles on the review card); TreatmentDetailPage.tsx line 377 and TreatmentsPage.tsx line 283 (amber Star)
- **What:** The home review card shows five teal sparkles where every other page shows amber stars, so the same 5.0 rating looks like two different things. Create one StarRow component (aria-label '5 out of 5') and use it on all pages.
- **How:** Add src/components/StarRow.tsx using lucide Star with fill-amber-400. Replace the Sparkles map on the home review card and the repeated Star loops.
- **Why:** Google-style gold stars are what older patients recognise as a rating.

#### CT6-0440 · Show all six practitioners on Home, not four faces plus five avatars

`layout` · impact 3/5 · effort S

- **Where:** HomePage.tsx line 456 (PRACTITIONERS.slice(0,4)) and line 588 (slice(0,5)) next to the text '6 practitioners'
- **What:** Home 'Meet the team' (HomePage.tsx 456, slice(0,4)) omits Magdalena (acupuncture) and Alexandra (hypnotherapy), and the avatar stack (line 588, slice(0,5)) shows five faces beside a label that says 6 practitioners.
- **How:** Remove both slice calls. Use md:grid-cols-2 lg:grid-cols-3 so six cards make a tidy 3x2, and a single column (or a compact 2-up) on phones, with no carousel. Show all six avatars. Keep the same card and aspect.
- **Why:** Two practitioners are invisible on the home page, and the count and the faces disagree.

#### CT6-0441 · Treatment page 'What patients said': replace the grey emblem tile

`visual` · impact 3/5 · effort S

- **Where:** TreatmentDetailPage.tsx lines 384-390 (emblem-close.jpg at 60% opacity beside two reviews)
- **What:** The right half of the review card is a grey rounded rectangle with the logo, which reads as a missing image. Replace it with a real rating panel: five stars, '5.0 from 56 Google reviews', and a 'Read them on Google' link, all read from REVIEWS_SOURCE.
- **How:** Reuse the StarRow component and the existing REVIEWS_SOURCE.url link. No avatars or invented names.
- **Why:** Uses the space for the one number patients care about instead of decoration.

#### CT6-0442 · Show real guides and a real film on the Home 'Guides & films' panel

`graphics` · impact 3/5 · effort S

- **Where:** HomePage.tsx lines 687-731 (emblem-grid.jpg in greyscale behind the review card)
- **What:** The panel about guides and films shows a wall of logos with a floating review. Show what the section links to: three real guide thumbnails fanned out and the clinic's real film thumbnail with a play badge, with the review card tucked below.
- **How:** Use 320w guide thumbnails (see the thumbnail item) and the YouTube thumbnail already used on /gallery. Keep the review card and its Google link.
- **Why:** The picture finally describes the content, and a click on it makes sense.

#### CT6-0443 · Screensaver guides are cropped to squares and start nearly empty

`graphics` · impact 3/5 · effort S

- **Where:** Screensaver.tsx lines 220-250 (width and height both `size`, object-cover; delay up to 20s)
- **What:** Portrait guides are shown as 110 to 250px squares, cutting off headings and conclusions, which is the same fault the gallery comment says it fixed. Four seconds after waking the screen showed one tile. Use the 788:1400 ratio and start the tiles already scattered.
- **How:** Set height to size*1400/788 and object-fit contain. Give each tile a staggered initial top (i*7 vh) so the screen is full at once.
- **Why:** The idle screen is what a waiting-room display shows for hours.

#### CT6-0444 · Curate what scrolls behind the entrance door

`visual` · impact 3/5 · effort S

- **Where:** IntroPage.tsx lines 249-251 (first 12 GALLERY_IMAGES) and 287-369
- **What:** The entrance door (IntroPage.tsx 249-251, first 12 or 18 GALLERY_IMAGES) scrolls rotated, half-legible diagrams behind the headline at 50% opacity.
- **How:** Step 1: export DOOR_IMAGES from src/data/images.ts, a hand-picked list of the cleanest shown guides (strong imagery, little small text) used by the cascade, wall and drift modes in place of slice(0, 12/18). Step 2, when #5 and #7 exist: mix in four real clinic photographs.
- **Why:** The door's artwork should say 'this is a real clinic', not 'a diagram wall'.

#### CT6-0445 · Qualification chip sits on top of the practitioners' faces

`layout` · impact 3/5 · effort S

- **Where:** PractitionersPage.tsx lines 227-243 (chip at top-4 right-4; scrim from-slate-950/80 over the lower half)
- **What:** On the Team cards (PractitionersPage.tsx 227-243) the dark qualification chip at top-4 right-4 covers hair or forehead (Adrian, Leon), and the dark scrim covers the whole photo for the name.
- **How:** Remove the chip from the photo and show the letters as a line at the top of the white card body above the bio (keep the sr-only 'Qualifications:' prefix). Shorten the scrim to the bottom third (from-slate-950/80 via-transparent at about 35%). Re-run the contrast audit for the name and role text.
- **Why:** The faces are the point of the card and nothing should sit on them.

### Motion and micro-interactions

#### CT6-0446 · Lightbox Close and Previous buttons are covered by the header and sidebar

`a11y` · impact 5/5 · effort S

- **Where:** Patient Guides lightbox and film dialog (src/pages/GalleryPage.tsx:352-443), Resources video dialog (ResourcesPage.tsx:386-453), Recovery Tools stage dialog (DashboardPage.tsx:489-602); cause is the content stacking context at App.tsx:819-829
- **What:** Measured in the browser: with a guide open, Close, Download (and Rotate) sit under the header on desktop and phone, and Previous sits under the sidebar on desktop; the dock and settings cog also float over the dimmed page. Make every dialog a true top layer so all its controls can be seen and pressed.
- **How:** Render each dialog through createPortal(..., document.body) at z-index above the chrome (keep useDialogFocus as it is), and add a journey/focus assertion that document.elementFromPoint at the centre of Close returns the Close button.
- **Why:** A patient on a phone can currently only leave a guide by tapping the backdrop or pressing Escape; the visible Close button does nothing because the header takes the tap.

#### CT6-0447 · Make the hero parallax obey Reduce movement and the device setting

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx:50-57 (useScroll/useTransform) and 81-83 (style y, opacity, scale on the hero background)
- **What:** Measured: after scrolling 500px the hero background computes matrix(1.038,0,0,1.038,0,155px) identically with prefers-reduced-motion on, with Reduce movement on, and with Page movement and film off, because scroll-linked MotionValues are not animations and MotionConfig cannot stop them. A setting parallaxEnabled exists (SettingsContext.tsx:76,126) that nothing reads.
- **How:** When calm (the same three-signal check already in HomePage.tsx:44) pass constant style values (y 0, scale 1, opacity 1) instead of the transformed values; either wire parallaxEnabled to the same flag or remove the dead setting honestly.
- **Why:** Scroll-linked zoom and drift is exactly the movement that makes vestibular-sensitive visitors feel unwell, and they have already asked the site and their device to stop it.

#### CT6-0448 · Make 'Page movement and film: off' stop every CSS loop too

`a11y` · impact 4/5 · effort S

- **Where:** src/context/SettingsContext.tsx:204 (classList.toggle('reduce-motion', !!settings.reduceMotion)) and src/index.css:728-745
- **What:** Measured: with Page movement and film turned off, Home still runs 15 infinite CSS animations (calm-cta-breathe x2, pulse x7, gradient-x x2, calm-halo x1, shimmer x3) because the stillness class is only set by the other switch. Tie both switches to the one rule.
- **How:** Toggle the reduce-motion class when settings.reduceMotion || settings.animationsEnabled === false; add a journey check that sets each switch and asserts the count of running infinite animations from document.getAnimations() is zero (plant the defect first, per the project's rule).
- **Why:** A switch labelled 'movement off' that leaves fifteen things moving is a broken promise to the people who use it.

#### CT6-0449 · Shorten page change: enter-only fade and no doubled fades

`motion` · impact 4/5 · effort S

- **Where:** src/App.tsx:682-703 (PageWrapper, mode="wait") plus the root motion.div fades in ContactPage.tsx:139, FaqPage.tsx:36, LocationsPage.tsx:49, TreatmentDetailPage.tsx:115, PractitionerDetailPage.tsx:73
- **What:** Sampled timeline: content is at 18% opacity 158ms after a tap, 0% from about 300ms, and back to full at about 730ms. Five pages (ContactPage.tsx:139, FaqPage.tsx:36, LocationsPage.tsx:49, TreatmentDetailPage.tsx:115, PractitionerDetailPage.tsx:73) then add a second opacity 0 to 1 fade of their own on top of PageWrapper's. Delete the doubled fades now and shorten the page change as an interim step until the persistent-frame item (#2) lands.
- **How:** Turn those five root motion.div fades into plain divs (PageWrapper already fades the page; keep the not-found branches as they are). In PageWrapper (App.tsx:682-703) make the change enter-only: about 200ms opacity plus 8px rise, exit 0 to 90ms, reduced motion stays a 100ms fade. Do not use mode="popLayout" at this level: the exiting child is the whole frame. The PageWrapper tweak is superseded once #2 lands; the five-fade deletion stays either way.
- **Why:** The page feels about half a second faster to a visitor, and nobody stares at an empty content area between pages.

#### CT6-0450 · Show practitioner and treatment photos in colour on touch screens

`visual` · impact 4/5 · effort S

- **Where:** src/pages/PractitionersPage.tsx:226; src/pages/HomePage.tsx:467 (team), 546 (treatment cards, also opacity-50), 693, 855
- **What:** Measured on a 375px touch device: every practitioner photo computes grayscale(1) at rest, and (hover: hover) is false, so phone visitors never see the colour that desktop visitors get on hover. Home's treatment photos also sit at 50% opacity. Colour should be the default wherever hover does not exist.
- **How:** Move grayscale/opacity rests inside @media (hover: hover) and (pointer: fine); elsewhere show full colour, or colour in as the card scrolls into view with whileInView. Mirror the same on group-focus-visible.
- **Why:** People choose a practitioner by looking at a face; grey ghost portraits are the opposite of warm for the many patients who browse on phones.

#### CT6-0451 · Replace the three identical 90% bars with honest figures

`trust` · impact 4/5 · effort S

- **Where:** Home 'At a glance' card, src/pages/HomePage.tsx:363-389 (width animates to the literal '90%' at line 380)
- **What:** Google rating 5.0, Reviews 56 and Practising since 2012 each animate to the same 90% bar with a shimmer, which reads as a measured score and is not one. Replace each bar with something that matches its figure.
- **How:** Rating: a five-star row that fills to parseFloat(REVIEWS_SOURCE.rating)/5; Reviews: a one-off count-up to REVIEWS_SOURCE.count; Practising since: the year with a thin static tick line and no fill; play the sheen once on reveal, not infinitely. All values read from src/data/reviews.ts and clinic.ts.
- **Why:** Honesty: a progress bar implies a percentage, and an identical 90% under three unrelated numbers is decoration pretending to be data.

#### CT6-0452 · Fetch the next page's code on hover, focus and touch

`perf` · impact 4/5 · effort S

- **Where:** src/utils/lazyWithRetry.ts, src/App.tsx NavLink (238-292) and footer Link (934), src/components/MobileNavDock.tsx:29-47
- **What:** All eleven pages are lazy and nothing warms them on intent, so a first-time visitor on a slow link waits for each page's file after the tap. (Returning visitors are largely covered because the service worker precaches every hashed .js file.) Add intent-based preloading for that first visit.
- **How:** Return Object.assign(lazy(...), { preload }) from lazyWithRetry (src/utils/lazyWithRetry.ts) where preload() calls the factory and swallows errors (it must never trigger reloadForFreshDeploy). Call it from onPointerEnter / onFocus / onTouchStart on the sidebar NavLinks (App.tsx:238), footer Links (934), MobileNavDock links and the card Links on Home, Treatments and Practitioners; skip when navigator.connection.saveData is true (same check as Logo.tsx:53). Do not add an idle warm-up of Treatments, Practitioners and Contact on first load.
- **Why:** The skeleton rarely needs to show, and the tap-to-page time drops to the animation alone on a normal connection.

#### CT6-0453 · Stop 38 breathing box-shadows running at once on Patient Guides

`perf` · impact 4/5 · effort S

- **Where:** src/index.css:375-387 and 705-709 (.crystal-glass carries calm-halo-breathe, 14s infinite); every guide tile in src/pages/GalleryPage.tsx:267-296 is a crystal-glass with backdrop-blur-2xl
- **What:** Measured: /gallery runs 44 infinite animations, 38 of them calm-halo-breathe, one per tile (src/index.css:375-387 and 705-709 put the 14s box-shadow animation on every .crystal-glass; each tile in GalleryPage.tsx:267-296 is a crystal-glass with backdrop-blur-2xl). Box-shadow keyframes repaint on the main thread. Keep the halo on every tile, but stop paying for the tiles nobody can see.
- **How:** Add one shared IntersectionObserver (a small hook used by the Gallery grid, and reusable on Practitioners/Treatments) that sets data-offscreen on a tile when it is more than about one screen away, plus a rule [data-offscreen] { animation-play-state: paused } beside .crystal-glass in index.css. A paused animation holds its current glow, so nothing visibly changes. Do not make the halo static or opt-in, and do not use content-visibility:auto on the tiles. Measure /gallery's running-animation count (document.getAnimations() filtered to running) before and after.
- **Why:** Lower battery and heat on a phone scrolling 38 tiles, and smoother scrolling on older devices, with the same calm look.

#### CT6-0454 · Lock page scroll behind every dialog and the phone menu

`a11y` · impact 3/5 · effort S

- **Where:** GalleryPage.tsx (lightbox 352, film 410), ResourcesPage.tsx:386, DashboardPage.tsx:489, SettingsPanel.tsx:278, mobile drawer in App.tsx:170-199
- **What:** Measured: with a guide lightbox open, a 700px wheel scroll moved the page behind it from 473 to 1173; no dialog locks scroll (no body overflow handling anywhere in src). On a phone, a swipe inside a dialog scrolls the page underneath.
- **How:** A ref-counted useScrollLock(open) hook that sets overflow hidden on html with padding-right equal to the scrollbar width (no jump), plus overscroll-behavior: contain on dialog roots; use it in all six places and remove it in cleanup.
- **Why:** Closing a guide returns the visitor to exactly where they were instead of somewhere else on the page.

#### CT6-0455 · Fix double easing: cards that lag on hover and tiles that overscale

`motion` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx:535-543 (motion.div whileHover y:-12 scale 1.02 with transition-all duration-700); src/pages/GalleryPage.tsx:267-275 and 290 (whileHover scale 1.05 plus img group-hover:scale-110)
- **What:** Measured: the Home treatment card's transform is still 1.00002 and -0.01px 150ms into a hover and only reaches matrix(1.02,0,0,1.02,0,-12) after over a second, because motion's per-frame transform is being eased again by the CSS transition-property: all 0.7s on the same element. The Gallery tile compounds 1.05 by 1.1 to 1.155x.
- **How:** Remove transition-all from motion-driven elements (use transition-[box-shadow,border-color,background-color] only), let motion own the lift, pick one scale source (tile 1.03 or image 1.06, not both), and use a 6px lift over about 200ms.
- **Why:** Hover answers straight away instead of rubber-banding, and big images stop looming over their neighbours.

#### CT6-0456 · Toasts: pause on hover, scale to length, sit clear of the header

`a11y` · impact 3/5 · effort S

- **Where:** src/components/ToastSystem.tsx:49-54 (fixed 6s/10s timers), 68 (fixed top-8 right-4), 111-146 (blur(12px) enter/exit), 189-204 (progress bar)
- **What:** The opening-hours note is 100 characters but lasts a fixed 6s whatever the reader does; hovering or focusing it changes nothing; and it lands on the header's Book Online, bell and cog buttons for those 6 seconds (screenshot G-toast).
- **How:** Pause the timer and progress bar on pointerenter/focusin and resume after; duration 4s plus 60ms per character (max 12s) with errors staying until dismissed; position below the header (top: calc(var(--layout-header-height) + 12px)) on desktop and above the dock (bottom about 6rem) on phones; animate opacity and translate only, not blur.
- **Why:** WCAG 2.2.1 timing, a calmer read for slow readers, and the Book button is never hidden by a notice.

#### CT6-0457 · Remove the white flash before the site's first paint

`perf` · impact 3/5 · effort S

- **Where:** index.html (empty <div id="root"> at line 177), src/context/SettingsContext.tsx:194 (dark body colour only set after React mounts), src/index.css (body background transparent)
- **What:** Measured with the JavaScript bundle held back: the page is pure white and #root is empty, then it turns dark when React mounts. Every cold load of a dark site starts with a white flash. Paint the dark ground and a small mark immediately.
- **How:** Add <style>html{background:#0f172a}</style> to the head (matches theme-color) and a tiny CSS-only emblem plus 'Osteopathy & Wellbeing @CT6' inside #root that React replaces on mount; keep it text-light so the honesty audit's static-meta agreement still passes.
- **Why:** The first half-second looks deliberate and branded, especially on slow phones where the bundle takes longest.

#### CT6-0458 · Reveal Treatments, Gallery and Resources cards one by one as seen

`motion` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx:156-180 (container whileInView, stagger .05 over 14 cards), GalleryPage.tsx:241-265 (stagger .1 over 38 tiles), ResourcesPage.tsx:176-198 and 235-258
- **What:** The stagger starts when the grid first touches the screen (container whileInView): Treatments (TreatmentsPage.tsx:156-180, 14 cards x 0.05s) and the Gallery (GalleryPage.tsx:241-265, 38 tiles x 0.1s = 3.8s) finish animating while still below the fold, so on the phone's 17,259px Treatments page a visitor mostly meets cards already in place, and one who jumps to the bottom meets half-faded tiles.
- **How:** Implement through the shared Reveal from item #11 in per-item mode, not a container stagger: each card/tile has its own whileInView with viewport once and margin 0px 0px -12% 0px, as PractitionersPage already does with CARD_* constants (lines 27-32), delayed by (index % columns) x 60ms only. Apply to Treatments cards, Gallery tiles and the two Resources grids (ResourcesPage.tsx:176-198 and 235-258).
- **Why:** Reveals happen where the eye is, and a fast scroller never sees empty holes.

#### CT6-0459 · Tighten the Home hero entrance so the Book button lands faster

`motion` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx:60-75 (stagger: delayChildren .2, each .1, 0.8s each) and 140-165 (CTA delay .8, duration .8)
- **What:** Measured on Home: the headline is fully visible at about 1.0s, the Book Assessment button at about 1.5s (1.6s on a phone) and the hero photo at 2.6s. On a 1440x900 laptop that button's box starts at y=901, below the fold, so the delay is spent on something not yet on screen.
- **How:** delayChildren 0, stagger 0.06, durations about 0.45s, CTA delay 0.25s; skip the choreography entirely (render at rest) when the visitor has already seen Home this visit (sessionStorage flag).
- **Why:** The primary action is usable in under a second, and returning to Home never replays a long show.

#### CT6-0460 · Hold the Home review quote still instead of bobbing 15px

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx:697-700 (motion.div y [0,-15,0], 7s, infinite, around a 24px quote)
- **What:** The page's own comment at lines 35-41 says the review is text people are reading and must be able to hold still, but by default it floats up and down continuously. Keep the glass card calm and let only the surrounding glow breathe.
- **How:** Make the card static; move the float to the blurred orbs behind it (or a 3px, 12s drift on the frame only); pause everything on hover, focus-within and touch; the existing calm gating stays.
- **Why:** Moving text is harder to read, especially for older eyes, and this is the one quote a visitor is most likely to stop and read.

#### CT6-0461 · Let Home's ten pulsing decorations play once, then rest

`motion` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx:121, 170-172, 385, 518, 733, 889 (animate-pulse x10 plus shimmer x3), 130 and 893 (gradient-x)
- **What:** Home runs seven animate-pulse decorations at once (HomePage.tsx lines 121, 170-172, 518, 733, 889), plus two gradient-x accent words and the booking button's calm-cta breathing. Keep the life but not the noise: each pulse plays once as it comes into view, then rests. (The three shimmering bars at line 385 belong to the honest-figures item #8.)
- **How:** Replace animate-pulse on those seven with a one-shot class (for example .pulse-once { animation: pulse 2s ease-in-out 1 both } in index.css) that runs on mount for the hero ones (121, 170-172) and is added by whileInView / IntersectionObserver for the lower ones (518, 733, 889); the three light trails then rest as static gradients; the calm-cta booking glow and the gradient-x words stay as the only continuous effects.
- **Why:** A clinic page should feel assured rather than restless, and the one thing that still breathes is the thing that should be clicked.

#### CT6-0462 · Count up the real totals (14, 6, 56) when they scroll in

`motion` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx:105-120 (Treatments 14, Practitioners 6), PractitionersPage.tsx:364-376, HomePage.tsx:363-367 (Reviews 56)
- **What:** Counted facts appear as static text: Treatments 14 and Practitioners 6 on /treatments (TreatmentsPage.tsx:105-120) and Practitioners 6 on /practitioners (PractitionersPage.tsx:364-376). Add a short count-up for these two true counts the first time they enter view (never the 5.0 rating, the 2012 year, or Home's 56 reviews, which item #8 already covers).
- **How:** useInView plus motion's animate(0, n, { duration: 0.7 }) writing to a span; keep the final value in the DOM text (or an sr-only copy) so search engines and screen readers see the real number; show the number at once under reduced motion; values come from TREATMENTS.length and PRACTITIONERS.length.
- **Why:** A small moment of life on figures that are genuinely countable, with no invented number involved.

#### CT6-0463 · Contact errors: animate in, nudge the field, scroll to the failure box

`motion` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx:126-136 (field error text), 315-353 (amber 'We could not send that message' box)
- **What:** Field errors and the amber failure box appear instantly, shifting the Send button down with no transition; on a phone with the keyboard open the box can land off screen. Animate them in and bring them into view.
- **How:** Wrap both in AnimatePresence with height 0 to auto plus opacity (180ms); a one-shot 6px horizontal nudge on the invalid input (skipped when calm); scrollIntoView({block:'center'}) and focus on the failure box (tabIndex -1) while keeping role="alert" and the mailto rescue button first.
- **Why:** The visitor sees what went wrong and what to do next, particularly the rescue-by-email route.

#### CT6-0464 · Fix the FAQ chevron that points left when open, site-wide

`visual` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx:28-63 (FAQItem: ChevronRight with rotate-180, aria-controls dropped when closed at line 39); compare ResourcesPage.tsx:101-133, FaqPage.tsx:89-93, PractitionersPage.tsx:429-434
- **What:** Seen in screenshot F-treatdetail-faq-open: the treatment page's open question shows a left-pointing arrow. Four accordions use three chevron conventions. Use one shared Disclosure component.
- **How:** Create Disclosure (button, ChevronDown rotating 180, height animation 220ms, aria-controls always set, role="region") and replace the three motion accordions with it; the native FAQ page uses the same icon rule.
- **Why:** One familiar open/close language and no arrow that contradicts the movement it describes.

#### CT6-0465 · Smooth open and close for the native FAQ page details

`motion` · impact 3/5 · effort S

- **Where:** src/pages/FaqPage.tsx:80-98 (<details> with group-open chevron)
- **What:** Measured: opening a question jumps the card from 75px to 203px in a single frame, while the other three FAQ lists on the site animate. Keep <details> (it keeps every answer in the page for search engines) and add a progressive animation.
- **How:** In index.css: :root{interpolate-size:allow-keywords} and details::details-content{block-size:0;overflow:clip;transition:block-size 220ms,content-visibility 220ms allow-discrete} details[open]::details-content{block-size:auto}, inside @media (prefers-reduced-motion: no-preference) and not under .reduce-motion; browsers without support simply stay instant.
- **Why:** The most-read FAQ page matches the rest of the site with no JavaScript and no loss of SEO.

#### CT6-0466 · Recovery Tools checklist: pop the tick, draw the strike-through

`motion` · impact 3/5 · effort S

- **Where:** src/pages/DashboardPage.tsx:632-664 (rows), 618-620 (x/4 Complete chip), 566-568 (progress width)
- **What:** Ticking an exercise swaps the box instantly, the line-through and colours jump, the '0/4 Complete' chip changes without motion, and the progress fill in the stage dialog changes width with no transition.
- **How:** Scale-pop the box with a short spring, draw the tick path, grow the strike-through with a background-size line, crossfade the chip number, add transition-[width] 500ms to the progress fill; all instant under reduced motion; keep the role="checkbox" semantics.
- **Why:** A practice list the patient actually uses feels responsive and rewarding, without a single new claim about progress.

#### CT6-0467 · Add a Back to top button for 12,000 to 22,000px pages

`feature` · impact 3/5 · effort S

- **Where:** New component in src/App.tsx Layout (near MobileNavDock); Home is 12,328px tall on desktop and 21,832px on a phone, Treatments 17,259px on a phone
- **What:** Long pages have no way back to the top except scrolling or the menu (Home is 12,328px tall on desktop and 21,832px on a phone, Treatments 17,259px on a phone, and ScrollToTop.tsx only resets on navigation). Add a 44px Back to top chip that appears after about one and a half screens.
- **How:** New BackToTop component in Layout (App.tsx) beside MobileNavDock: opacity and translateY toggled from scroll position; on phones bottom-left, bottom: calc(5.5rem + env(safe-area-inset-bottom)), left 1rem (the cog already occupies the bottom-right); on desktop bottom-right; window.scrollTo smooth unless calm (then instant); a real button with aria-label "Back to top" and the standard focus ring.
- **Why:** Saves a long thumb-flick on exactly the pages patients are most likely to browse on phones.

#### CT6-0468 · Copy buttons for phone, email and address with a tick confirmation

`feature` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx:165-192, LocationsPage.tsx:100-123, footer in src/App.tsx:947-962
- **What:** Desktop visitors cannot tap to call, and copying a number or an address means selecting text precisely. Add a small Copy button beside each that morphs to a tick for two seconds.
- **How:** A CopyButton using navigator.clipboard.writeText with a document.execCommand fallback; icon crossfade Copy to Check, aria-live="polite" announcing 'Copied'; 44px hit area; values come from CLINIC in src/data/clinic.ts, so nothing new is claimed.
- **Why:** The two things a patient most needs to take away from the site become one click.

#### CT6-0469 · Say 'Opening booking in a new tab…' after every Book press

`motion` · impact 3/5 · effort S

- **Where:** Book links in src/App.tsx:649, HomePage.tsx:147/843/901, MobileNavDock.tsx:73, TreatmentDetailPage.tsx:450, TreatmentsPage.tsx:338 and others
- **What:** Booking opens in a new tab via a plain link. In Safari and in-app browsers the new tab can open behind, and nothing on screen reacts, so visitors press again. Add acknowledgement without scripting the open.
- **How:** A shared BookLink component that keeps the real <a target="_blank" rel="noopener noreferrer"> and, on click, swaps its label to 'Opening booking…' with a check for 3 seconds (aria-live polite), then restores; keeps trackClick.
- **Why:** The site's most important action visibly confirms it has worked.

#### CT6-0470 · Print and Save-as-PDF show blank cards and the whole menu

`feature` · impact 3/5 · effort S

- **Where:** src/index.css (no @media print rules); src/pages/DashboardPage.tsx:1258 has the only print stylesheet
- **What:** Measured: printing /treatments without scrolling leaves 15 elements at inline opacity 0 (the grid and all 14 cards) because reveal animations never ran, there is no @media print rule in src/index.css, and every page would print the sidebar, header, dock, cog and Listen chip. Only DashboardPage.tsx:1258 has a print stylesheet. A patient printing Find the Clinic or Questions gets a mess.
- **How:** Add an unlayered @media print block to index.css in the same black-on-white style as the Recovery Tools PRINT_CSS (DashboardPage.tsx:1258, whose #visit-summary-print rule must keep working): hide the header, #main-sidebar, the mobile dock, the settings cog, [data-listen-chip], the wallpaper layers (StaticBackground, VideoBackground, WallpaperCanvas), .neural-grid and .noise-tile; inside #main-content force color #000, background none, box-shadow none, text-shadow none, backdrop-filter none, opacity 1, transform none and animation none (light headings sit straight on the dark wallpaper and would otherwise print white on white); match inline reveals with [style*="opacity: 0;"] rather than "opacity: 0"; add the address after external links with a[href^="http"]::after { content: " (" attr(href) ")" }; @page margin 15mm. Check by printing /treatments, /locations and /faq, and that the Recovery Tools summary still prints alone.
- **Why:** Printed hours, directions and answers are something older patients genuinely ask for.

#### CT6-0471 · Short labels for the icon-only header buttons on hover and focus

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx:493-499 (crossed-eye Hide the menus), 635-642 (bell), 667-673 (full screen); src/components/ThemePicker.tsx:130
- **What:** Four header controls are icons only and rely on the browser's slow native title (about a second, never on touch or keyboard focus). A crossed-out eye does not say 'hide the menus' to a non-technical visitor.
- **How:** A shared Tooltip: 150ms delay on hover, immediate on focus-visible, 12px label below the button ('Hide menus', 'Colours', 'Opening hours', 'Full screen'), role="tooltip" with aria-describedby, 4.5:1 contrast on the dark chip, no motion beyond a 100ms fade.
- **Why:** Hidden-meaning icons become self-explanatory without changing the clean header.

### Phone experience (320-430px)

#### CT6-0472 · Long treatment titles are clipped in the banner on phones

`layout` · impact 5/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx lines 121-127
- **What:** The banner is a fixed aspect-[21/9] strip (311x133px at 375) with p-12 and a text-5xl title, so 'Therapeutic Full-Body & Back Massage' is 192px tall and its first line rides up under the header; 'Digestive / Abdominal Massage' and 'Natural Face Lift Massage' do the same, 'Sports Massage' is cut at the top and 'Hypnotherapy' is cut off at the right edge.
- **How:** Below sm show the photo as its own 16:9 banner and put the h1 underneath in normal flow at text-3xl with break-words and no overlay padding; keep the overlaid title from sm up.
- **Why:** Five of the fourteen treatment pages lose part of their own name on a phone.

#### CT6-0473 · Add a 'not for emergencies' line above the contact Send button

`trust` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx lines 355-384
- **What:** The form invites people to describe symptoms, but nothing beside it says the inbox is not read in real time. Add a short amber note, 'This form is not for emergencies. Call 999, or NHS 111 if it is not an emergency', with two 48px tel: buttons, reusing the wording of the Emergency Info panel on the Resources page.
- **How:** A small role='note' block between the Message field and Send Message, with no advice about any condition.
- **Why:** Reduces the real risk of someone with urgent symptoms waiting for an email reply.

#### CT6-0474 · Video and film pop-ups: a 231px player wastes the phone screen

`layout` · impact 4/5 · effort S

- **Where:** src/pages/ResourcesPage.tsx lines 393-451; src/pages/GalleryPage.tsx lines 410-441
- **What:** The Resources video modal pads p-8 outside and p-10 inside, leaving a 231x130px player, and the Gallery film dialog gives a 193px-tall player a 3rem corner radius with its close button at top-8 under the header. On phones make both full-bleed: no outer padding, a p-3 card, a 343px-wide player, a 1rem radius, a 48px Close bar above and 'Watch on YouTube' below.
- **How:** Use p-0 sm:p-8 on the overlay, p-3 sm:p-10 on the card, rounded-2xl sm:rounded-[2.5rem], and max-h-[100dvh] overflow-y-auto so landscape works.
- **Why:** The clinic's films are some of its best content and are currently watched through a postage stamp.

#### CT6-0475 · Practitioner portraits and treatment photos never turn colour on touch

`visual` · impact 4/5 · effort S

- **Where:** src/pages/PractitionersPage.tsx line 226; src/pages/HomePage.tsx lines 467 and 546
- **What:** Tailwind v4 applies hover: styles only on devices that can hover, so on a phone the six practitioners stay black-and-white (computed filter grayscale(1) measured) and the home treatment photos stay grey at 50% opacity; a clinic's faces should look warm and trustworthy.
- **How:** Make colour the default and wrap the grey, dimmed look in a hover-capable query, e.g. [@media(hover:hover)]:grayscale and [@media(hover:hover)]:opacity-80, so desktops keep today's look.
- **Why:** Patients choose who to see by looking at faces; on phones they currently see grey ones.

#### CT6-0476 · Home treatment cards repeat the same four facts, in tiny capitals

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 26-31 and 564-570
- **What:** Each of the four home treatment cards lists 'Book online / Or call 01227 366473 / 180 High Street, Herne Bay / Open Monday to Saturday' in 11px tracked capitals in a two-column grid about 90px wide per column, and the phone number is plain text. Below lg show those four facts once, as tappable rows after the four cards, and keep the per-card lists from lg up.
- **How:** In src/pages/HomePage.tsx add hidden lg:grid to the per-card TREATMENT_FACTS list and render one lg:hidden block under the grid with all four facts as 48px rows: Book online (BOOKING_URL), Call (tel: from CLINIC.telephoneLink, text from CLINIC.telephone), the address (Maps link built from CLINIC.address), and 'Open Monday to Saturday'. All read from CLINIC, none typed.
- **Why:** Removes roughly 120px of repetition per card and gives the number a real tap target.

#### CT6-0477 · Home review card is cut off at the top on phones

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 687-730
- **What:** The floating glass review is absolute bottom-10 with p-10 and text-2xl inside a 4:5 photo only about 327px wide, so at 375px the quote begins mid-sentence ('...problems and also to treat short term injuries') and the card bobs up and down continuously. On phones place the card below the photo in normal flow (p-5, text-lg, no float) so the whole review and its Google link are readable and tappable.
- **How:** Use md:absolute md:bottom-10 and a static block below md; leave the float animation for md and up.
- **Why:** A review that starts mid-sentence undermines the one piece of social proof on the page.

#### CT6-0478 · Raise inline links, breadcrumbs and footer links to 44px tap height

`a11y` · impact 4/5 · effort S

- **Where:** src/components/Breadcrumbs.tsx 74-112; src/App.tsx 934, 956-961, 1000-1035; src/pages/LocationsPage.tsx 106-123; src/pages/ResourcesPage.tsx 220-225 and 296-301; src/pages/TreatmentDetailPage.tsx 246, 330, 357
- **What:** Measured at 375px: breadcrumb 'Home' 68x28, inline phone links 17-28px high, 'View All' 32px, 'See all 38 illustrated guides' 26px, the 'Regulated by' GOsC link on practitioner pages 20px, the footer governance links 36px and footer 'GOsC regulated' link 40px, and the hide-menus button 40x40.
- **How:** Add a .tap-area utility (inline-flex min-h-11 items-center) and apply it to src/components/Breadcrumbs.tsx 74-112, src/App.tsx 1000-1035 (governance links and GOsC link), src/pages/ResourcesPage.tsx 220-225 and 296-301, src/pages/TreatmentDetailPage.tsx 246, 330, 357, and the 'Regulated by' link in src/pages/PractitionerDetailPage.tsx (about line 300). Use py-2 -my-2 on in-sentence links so the layout does not move. Skip the footer nav rows (already 44px) and Locations (rebuilt in #23).
- **Why:** Older thumbs and tremors miss 20px targets; these are the links people use to go back or ring.

#### CT6-0479 · Use 16px text in every phone input; iPhone zooms below that

`a11y` · impact 4/5 · effort S

- **Where:** src/App.tsx line 548 (header search), src/pages/TreatmentsPage.tsx 151, src/pages/PractitionersPage.tsx 199, src/pages/DashboardPage.tsx 984
- **What:** These four fields measure 14px, 14px, 14px and 12px; iPhone Safari zooms into any field under 16px on focus and does not zoom back, throwing the layout sideways. The contact form fields are already 16px.
- **How:** Set text-base on phones, add type='search', enterKeyHint='search' and a visible clear (x) button on the two filters.
- **Why:** The page stops lurching when a patient taps into a search box.

#### CT6-0480 · Tighten 128px section gaps and the two stacked 'talk to us' panels

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 77, 253, 607, 740, 824, 862; src/App.tsx footer pt-32
- **What:** Home is 21,832px (27 screens at 375px) partly because sections are 128px apart (space-y-32) with py-20/py-24 inside and 192px of bottom padding, and the 'Not sure yet? Talk to us first.' panel is followed immediately by 'Ready when you are' with the same Ask and Book buttons. Use space-y-12, py-10 and pb-16 on phones, and shrink the 4:5 stock photo in the first panel to a 16:9 strip.
- **How:** Replace the fixed gaps with space-y-12 md:space-y-32 style pairs and make the panel image aspect-video below md.
- **Why:** Cuts roughly 1,500px of empty space without removing any content.

#### CT6-0481 · Home quick-access cards: 1,024px of tiles, two go to one page

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 201-249
- **What:** Four h-64 (256px) quick-access cards stack to 1,024px on phones, and 'Choose a Treatment' and 'Our Treatments' both link to /treatments.
- **How:** In src/pages/HomePage.tsx 201-249 below md use full-width compact rows of about 96px (p-4, 40px icon, title text-lg, the existing sub label and desc kept) instead of two-across tiles; keep h-64 cards from md. Merge the two /treatments cards into one that keeps both lines of wording ('Choose a treatment' / 'What we offer, then book online'). Use the freed slot for a 'Call' row built from CLINIC.telephone with a tel: link, with Recovery Tools last.
- **Why:** Gives each tile a different job and saves about 600px.

#### CT6-0482 · Hero panels on four pages use the whole first screen

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx 63-94; src/pages/PractitionersPage.tsx 136-167; src/pages/ResourcesPage.tsx 155-165; src/pages/FaqPage.tsx 50-62
- **What:** p-12 panels with text-2xl intros behind a 4px bar and pl-8 indent take about 650px: the 'Our treatments' intro runs eight lines at 24px and its two badges appear only on the second screen. On phones use p-6, text-lg, border-l-2 pl-3 and place the badges in one row.
- **How:** Add the phone values with sm: pairs back to the current classes, and cap h1 with clamp() so 'practitioners' and 'Questions people ask' wrap less.
- **Why:** Patients see the content they came for on the first screen instead of a decorative banner.

#### CT6-0483 · Filter chips take five rows; the empty Treatments result has no exit

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx 124-154 and 218-231; src/pages/PractitionersPage.tsx 170-202
- **What:** px-8 py-4 chips wrap one per row, filling about 320px before any card, and Treatments' 'No treatments match your search criteria' offers no Clear button or phone number (Team's empty state has a button). Use px-4 py-3 chips so three fit a row, and give Treatments' empty state 'Clear search' and 'Call 01227 366473'.
- **How:** Reduce padding and tracking below sm, and reuse the Team page's clearFilters pattern for Treatments.
- **Why:** Less scrolling before the list, and no dead end when a search finds nothing.

#### CT6-0484 · Replace 250px stat tiles and the meaningless 90% bars with compact figures

`trust` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx 97-121; src/pages/HomePage.tsx 357-390
- **What:** Treatments opens with four stacked 250px tiles (5.0 rating, 2012, 14, 6); the Home 'at a glance' card draws three bars that all fill to 90% whatever the value (rating 5.0, 56 reviews, year 2012), which implies a measure that does not exist. Show a 2x2 grid of 96px tiles on Treatments and a three-up row of plain figures on Home, with no bars.
- **How:** Keep the values read from REVIEWS_SOURCE and CLINIC; delete the width animation and the 90% constant.
- **Why:** Shorter, and every visual claim now means what it appears to mean.

### Tablet, large screens, zoom and print

#### CT6-0485 · Stop the header losing Book Online and Full screen at 1024-1180

`layout` · impact 5/5 · effort S

- **Where:** Every page header: src/App.tsx Header lines 474-676 (search wrapper 506, actions group 633, Book Online 653, full-screen 663)
- **What:** At 1024 the header's right-hand group runs past the window so Book Online reads 'BOOK ONLIN' and Full screen is off-screen; at 768 Book Online wraps onto two lines and the placeholder is cut to 'Search treatments or type a comman'. The search box keeps a fixed lg:w-[400px] and gap-6 spacing while the buttons cannot shrink.
- **How:** In Header (src/App.tsx 474-676): give the search wrapper min-w-0 flex-1 max-w-[400px] in place of lg:w-[400px]; make the actions group shrink-0 with gap-2 xl:gap-6 and ml-2 xl:ml-4; add whitespace-nowrap shrink-0 to the Book Online link. Budget at 1024: about 330px for the right group leaves roughly 300px for the search, so nothing needs hiding; only the two thin dividers may go below xl. Keep Full screen. If a shorter placeholder is still wanted use 'Search the website' (the box also finds conditions and commands, so 'treatments or people' would under-describe it); leave the aria-label as it is. Re-check at 150% text size separately; do not promise it is fixed.
- **Why:** Booking is the clinic's main action and must be whole on every iPad.

#### CT6-0486 · Keep Questions and Contact visible in the menu on short windows

`a11y` · impact 5/5 · effort S

- **Where:** Desktop menu on every page: src/App.tsx lines 226 (nav), 297 (PulseRibbon), 298-310 (Collapse button); src/index.css
- **What:** At 1366x768 (any window under about 880px tall) the menu runs out of room: 'Questions' is cut in half at the edge of the heartbeat ribbon and 'Contact' is out of sight with no scroll cue. Nine links need about 640px of nav plus the 80px header, ribbon and Collapse bar.
- **How:** Under @media (max-height: 880px) (unlayered block in index.css, hooked by a class on the nav and on the PulseRibbon wrapper) tighten the nav only: py-6 to py-3, link py-3 to py-2, space-y-2 to space-y-1. That takes the list from about 640px to about 510px, which fits at 768 tall with the ribbon kept. Hide the PulseRibbon only under max-height 700px. Add a 24px bottom fade on the nav whenever scrollHeight exceeds clientHeight (a small ResizeObserver in Sidebar) so a scrollable list is always signposted. Verify at 1366x768 and 1440x700 that Contact is visible.
- **Why:** Contact is the page a worried patient most needs, and it is invisible in the menu on most real laptop windows.

#### CT6-0487 · Print every FAQ answer, not only the questions

`feature` · impact 5/5 · effort S

- **Where:** src/pages/FaqPage.tsx line 80 (<details>); src/pages/PractitionersPage.tsx lines 405-460; src/pages/ResourcesPage.tsx lines 102-118
- **What:** The printed Questions page lists every question with the answers hidden, because closed <details> are not printed and the Practitioners and Resources accordions only render an answer while open (isOpen &&).
- **How:** Add a small usePrinting() hook (beforeprint/afterprint plus matchMedia('print')): on beforeprint set the open attribute on every <details> directly (synchronous, remember which were open and restore on afterprint), and for the two React accordions (PractitionersPage 404-445, ResourcesPage FAQItem 102-125) wrap the state change in flushSync from react-dom so it is committed before printing; render isOpen || printing. The same helper is called by the Print button (#24). Note Chrome's page.pdf does not fire beforeprint, so the print gate (#19) must dispatch it by hand.
- **Why:** A printed FAQ is what a patient hands to a worried relative, and it must carry the answers.

#### CT6-0488 · Print a clinic letterhead and footer line on every sheet

`trust` · impact 4/5 · effort S

- **Where:** src/App.tsx Layout (new print-only blocks around <main>, near lines 840-861); values from src/data/clinic.ts
- **What:** A printed page carries no clinic name or website at the top of the first sheet and no identity line on later sheets. The site footer already prints the address, phone, email and hours once at the end, so the gap is a letterhead on sheet one and a short repeating footer line.
- **How:** Print-only band at the top of Layout (hidden on screen, print:block) with the logo mark, CLINIC.name, website, telephone and address line, built from CLINIC. A second print-only line 'Printed from osteopathyandwellbeing.co.uk on <date>' set to position: fixed; bottom: 0 so it repeats on every sheet (fixed elements repeat in Chromium and Safari print); fill the date in a beforeprint handler with toLocaleDateString('en-GB'). Do not repeat the three opening-hours rows (the footer prints them). Extend scripts/audit-honesty.mjs so its address and phone check also covers these strings.
- **Why:** A sheet handed to a patient or a GP leads straight back to the clinic with correct details.

#### CT6-0489 · Make the Contact page print as one sheet of contact details

`feature` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx lines 144-222 (details cards) and 222-386 (form)
- **What:** Printing Contact prints the empty form, its 'John Doe' placeholders and the message box across most of five sheets, while the phone, email and address sit in smaller cards. Show the details large and drop the form in print.
- **How:** Add print:hidden to the form column and the message-handling panel, enlarge the three cards with print:text-2xl print:border print:border-black print:shadow-none, and list all three CLINIC.openingHours rows (the screen version omits Sunday).
- **Why:** One legible sheet people can stick on a fridge or give to a relative.

#### CT6-0490 · Fix the Contact page layout at 1024 and 1180

`layout` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx lines 144-146, 165, 178, 222-233, 268
- **What:** At 1024 the 12-column split gives the form 7/12 of 744px less 128px of padding, so Name, Email and Phone are about 130px wide ('John Do', 'john@exa'), the phone number breaks as '01227 / 366473' and the email breaks mid-word ('info@osteo / pathyandwe / llbeing.co.u / k').
- **How:** Change lg:grid-cols-12 and lg:col-span-5/7 to xl:, shrink the form padding to p-6 sm:p-10 xl:p-16, make the inner md:grid-cols-2 depend on card width (container query or xl:), add whitespace-nowrap to the telephone link and replace break-all on the email with [overflow-wrap:anywhere] plus a <wbr> after the @.
- **Why:** The contact form is the page's whole job, and a 130px name field is hard for an older person to use.

#### CT6-0491 · Stop the phone dock covering the footer's legal row

`layout` · impact 4/5 · effort S

- **Where:** src/App.tsx lines 872 (footer pb-12) and 992-1037 (legal row); src/components/MobileNavDock.tsx line 19
- **What:** Below 1024 the fixed dock (about 94px with its margin) sits over the foot of every page: at 768 the Company no., GOsC regulated, Privacy Statement, Cookie Policy and Disclaimer line is half hidden behind it, with the cog beside it.
- **How:** Change the footer's pb-12 to pb-[calc(7.5rem+env(safe-area-inset-bottom))] lg:pb-12 and change the legal row from md:flex-row to lg:flex-row (and the dots to lg:block) so the three clusters stack in one column with gap-3 until 1024, where there is room for a row.
- **Why:** The regulator and privacy links must be readable at the end of the page.

#### CT6-0492 · Stop focused links hiding under the fixed header and dock

`a11y` · impact 4/5 · effort S

- **Where:** src/index.css (new html rule)
- **What:** Nothing sets scroll-padding, so Tab and in-page jumps can leave the focused control under the 72-80px header or the phone dock; at 200% zoom (a 450px-tall window) header and dock together cover about a third of the screen.
- **How:** Add html { scroll-padding-top: calc(var(--layout-header-height) + 1rem); scroll-padding-bottom: 7rem } with the bottom value reset to 2rem from 1024px up, and give FAQ summaries and h2s a scroll-margin-top.
- **Why:** Keyboard and switch users on tablets and zoomed screens can always see where they are (WCAG 2.4.11).

#### CT6-0493 · Show web addresses after links on paper

`feature` · impact 3/5 · effort S

- **Where:** src/index.css print block; src/App.tsx footer links lines 1000-1035
- **What:** On paper 'Book Online', 'GOsC regulated', Facebook and YouTube are underlined words with no address, so a printed leaflet cannot be used to book or to check the regulator.
- **How:** Add @media print { main a[href^='http']:not([href*='osteopathyandwellbeing.co.uk'])::after, footer a[href^='http']::after { content: ' (' attr(href) ')'; font-size: .85em; word-break: break-all } } and leave tel: and mailto: alone because those values are already printed as text.
- **Why:** A printed page becomes something a patient can act on.

#### CT6-0494 · Set page-break rules so printed pages split cleanly

`layout` · impact 3/5 · effort S

- **Where:** src/index.css print block
- **What:** Printed sheets will split cards, FAQ items, reviews and the credentials list in half and can end a sheet on a lone heading.
- **How:** Add break-inside: avoid to cards, <details>, blockquote, figure and list groups; break-after: avoid to h1-h3; orphans: 3 and widows: 3; cap the practitioner photo at about 70mm so a profile fits two sheets.
- **Why:** Professional-looking printouts.

#### CT6-0495 · Add a Print this page button to the pages people print

`feature` · impact 3/5 · effort S

- **Where:** Contact, Locations, FAQ, practitioner and treatment pages (src/pages/*)
- **What:** There is no visible way to print: many older visitors and iPad users do not know Ctrl+P. Add a quiet 'Print this page' button near the title of Contact, Locations, FAQ, practitioner and treatment pages, hidden when printing.
- **How:** One shared PrintButton using the lucide Printer icon (add it to the import block; DashboardPage already imports it), a visible label 'Print this page', trackClick('Print page') and print:hidden. Its handler runs the details-opening helper from #6 (flushSync so the open state is committed) and then window.print(). No Share-menu tooltip.
- **Why:** Makes the new print layouts discoverable.

#### CT6-0496 · Print a single patient guide from the viewer

`feature` · impact 3/5 · effort S

- **Where:** src/pages/GalleryPage.tsx lines 359-405
- **What:** The guide viewer has Download and Rotate but no Print, and printing from it prints the whole site; the guides are portrait pictures made to be handed over.
- **How:** After #4 (dialog portalled to <body>), add a Print button beside Download and a print rule in the #5 block: body > :not(.guide-dialog) { display: none !important } with the dialog image object-contain on one A4 sheet (max-height 250mm) and the short letterhead line from #7 beneath. No flag is needed because the dialog exists only while a guide is open. Only the 38 shown guides can ever be printed.
- **Why:** Patients can hand a guide to a relative or a GP.

#### CT6-0497 · Give the practitioner's role line space before the About card

`layout` · impact 3/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx lines 156-160
- **What:** On every practitioner page from 768 to 1920 the line 'Principal Osteopath' sits flush against the top of the About card, most likely because the sr-only md:not-sr-only wrapper's margin:0 cancels the space-y-12 gap.
- **How:** Replace that wrapper with a visible hidden md:block md:mb-12 heading block plus a separate sr-only h1 for narrow screens, or simply add md:mb-12 to the existing wrapper.
- **Why:** Fixes a visible collision on all six practitioner pages.

#### CT6-0498 · Stop the practitioner profile column clipping qualifications on tablets

`layout` · impact 3/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx lines 87-153
- **What:** From 768 to 1023 the md:col-span-4 column is about 213px wide: 'QUALIFICATIONS' and 'BSc (Hons) Ost' are cut by the card edge and 'Call 01227 366473' breaks into 'Call 01227 / 366473'.
- **How:** Widen the column in that range instead: md:col-span-5 lg:col-span-4 on the left column and md:col-span-7 lg:col-span-8 on the right (src/pages/PractitionerDetailPage.tsx lines 87 and 153). Also p-5 lg:p-8 on the card, tracking-[0.12em] with min-w-0 and break-words on the label and value, and whitespace-nowrap on the phone number. Verify by capture at 768 and 1023.
- **Why:** Qualifications and the phone number are the facts a patient looks for here.

#### CT6-0499 · Fix the footer's columns and email wrapping at tablet widths

`layout` · impact 3/5 · effort S

- **Where:** src/App.tsx lines 872-1044 (footer)
- **What:** At 1024 and 1366 the email breaks mid-word ('info@osteopath / yandwellbeing. / co.uk'), the opening hours wrap and clip ('Monday - Friday' splits, times run under the cog), and the footer opens with 128px of empty padding (pt-32).
- **How:** Use md:grid-cols-2 xl:grid-cols-4, put the email on its own row with a <wbr> after the @ and before .co.uk instead of break-all, give the hours dl gap-x-4 with whitespace-nowrap on the times, and reduce pt-32 to pt-16 md:pt-24.
- **Why:** The footer carries the address, phone and hours, so it has to read cleanly.

#### CT6-0500 · Stop the phone dock overlapping itself at 320px and 150% text

`layout` · impact 3/5 · effort S

- **Where:** src/components/MobileNavDock.tsx lines 25-83
- **What:** At 320px wide the 'CALL' and 'TEAM' labels overlap, and at 150% text the Book pill is wider than the dock.
- **How:** Keep every label. Make the dock a grid of equal cells with min-w-0, cut its side margin to left-2 right-2 and its padding to px-1.5 under 360px, set Book to flex-1 min-w-0 with px-2, drop the 90% scale on labels in favour of tracking-normal below 360px, and let the dock wrap to two rows when text is scaled (150%). Verify by capture at 320 and at 375 with 150% text.
- **Why:** Keeps Call and Book usable on the smallest and largest-text screens.

#### CT6-0501 · Add Contact and Questions to the dock on tablets

`layout` · impact 3/5 · effort S

- **Where:** src/components/MobileNavDock.tsx lines 12-16 and 20
- **What:** From 640 to 1023 the dock is a 512px pill holding only Home, Treatments and Team; Contact, Questions, Locations, Resources and Guides all need the hamburger, although a tablet has room for five labelled items.
- **How:** Add Contact and Questions entries (hidden below sm), allow the pill to grow to max-w-3xl from 640px, and keep Call and Book on the right.
- **Why:** The pages patients ask about most are one tap away on a tablet.

#### CT6-0502 · Gate the :hover reading aura so iPads do not keep it glowing

`a11y` · impact 3/5 · effort S

- **Where:** src/index.css lines 668-702; src/components/ReadingHighlight.tsx line 26
- **What:** ReadingHighlight skips itself on pointer devices, but the CSS :hover rule has no such guard; touch browsers keep :hover on the last tapped paragraph, so it keeps its orbiting glow until another tap.
- **How:** Wrap the :hover selectors in @media (hover: hover) and (pointer: fine) { ... } and leave .reading-touch-active outside it, matching the JavaScript test.
- **Why:** Tablet readers get the highlight only while their finger is on a passage.

#### CT6-0503 · Stop iPad Safari zooming the page when search boxes are tapped

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx line 548; src/pages/TreatmentsPage.tsx line 151; src/pages/PractitionersPage.tsx line 199; src/pages/DashboardPage.tsx line 985
- **What:** The header search and the treatment and practitioner filters are text-sm (14px) and the Recovery Tools notes box is text-xs (12px); iOS and iPadOS Safari zoom the whole page when a field under 16px is focused and do not zoom back.
- **How:** Add @media (pointer: coarse) { input, textarea, select { font-size: max(16px, 1em) } } to index.css, or text-base on those four fields.
- **Why:** Tablet users are not left on a zoomed page after searching.

#### CT6-0504 · Stop headings breaking mid-word at 400% zoom

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx line 77; src/pages/PractitionersPage.tsx line 150
- **What:** At 320px 'treatments' breaks as 'treatmen / ts' because the h1 is a fixed text-5xl (48px) in a column left about 190px wide by the hero's p-12 padding.
- **How:** On TreatmentsPage line 77 and PractitionersPage line 150 use text-[clamp(1.875rem,9vw,6rem)] in place of text-5xl sm:text-6xl md:text-8xl and keep break-words as the safety net. The padding change (p-8 below sm) is handled in #41; apply both in one edit. Verify 'treatments' and 'practitioners' stay whole at 320.
- **Why:** Headings stay whole words at high zoom.

#### CT6-0505 · Use the empty side margin on wide screens for an FAQ index

`layout` · impact 3/5 · effort S

- **Where:** src/pages/FaqPage.tsx lines 47 and 64-103
- **What:** The faint fixed SpineMotif at xl:right-10 overlaps the right edge of the FAQ cards from 1280 to about 1500 wide, and on 1700-3440 screens the 896px FAQ column leaves wide empty margins that do nothing.
- **How:** Keep the SpineMotif. Add a sticky 'On this page' list (Getting started, Your appointment, Safety and regulation, Treatments) in the right margin from min-[1700px]: where about 220px is free, linking to the existing h2 ids (faq-getting-started etc.), print:hidden, with scroll-margin-top on those headings (see #14).
- **Why:** Wide screens get a real navigation aid and the overlap disappears.

#### CT6-0506 · Lighten the 64px glass blur on large screens

`perf` · impact 3/5 · effort S

- **Where:** src/index.css (utilities layer); cards using backdrop-blur-3xl across pages
- **What:** At 2560x1440 the Practitioners page shows 15 backdrop-blur elements covering 2.2 megapixels, 8 of them at 64px blur, which integrated graphics and 4K TVs repaint on every scroll frame.
- **How:** Add @media (min-width:1920px) { .backdrop-blur-3xl { backdrop-filter: blur(24px) } } after Tailwind's utilities in the same layer, and check scroll smoothness on a real 4K display before shipping. Re-run the contrast audit. Do not wire blurEffects (no visible switch exists); if prefers-reduced-transparency is honoured later, make the panels more opaque rather than just removing the blur.
- **Why:** Smoother scrolling on large displays without changing the look.

#### CT6-0507 · Pin 'Enter to begin' on short screens

`layout` · impact 3/5 · effort S

- **Where:** src/components/IntroPage.tsx lines 258-566
- **What:** On an 812x375 landscape phone the door's headline, three cards and quote fill about three screens and 'Enter to begin' sits far below the fold, with scrolling as the only cue.
- **How:** Add a max-height: 520px variant in IntroPage: cards in one compact row, tighter spacing, and an 'Enter to begin' bar fixed to the bottom of the door so the way in is always visible; keep the rotating quote (let it scroll). Skip the place() scroll-placement effect in that variant and test it at 812x375 and 667x375.
- **Why:** The first thing a sideways phone shows is a button that works.

### Themes and alternative modes

#### CT6-0508 · Keep a dark ground when Background is set to None

`a11y` · impact 5/5 · effort S

- **Where:** Settings > Canvas & Art > None; src/context/SettingsContext.tsx line 194; seen on /contact, /faq, /treatments, /practitioners (breadcrumbs)
- **What:** Background > None paints the page near-white (#f8fafc, measured rgb(248,250,252)) while page headings, intro lines and breadcrumbs are written in white or slate-300 straight on the ground, so on Contact 'Let's start your', its intro and the breadcrumb vanish (also the breadcrumb on Treatments and Practitioners). The Settings tile just says 'none'.
- **How:** SettingsContext.tsx line 194: always use 'var(--app-bg)' (dark in all nine looks) so None becomes a calm flat ground. Show the tile as 'Plain': the tile text is opt.replace('-', ' ') at SettingsPanel.tsx line 361, so add a small label map (Diagnostics already says 'Plain'). Add an activeWallpaper:'none' pass to scripts/audit-contrast.mjs by seeding ct6-settings. A genuinely light page ground is #14, for the three light looks only.
- **Why:** None is the first tile in Settings, so a patient who wants a calm plain page gets one they cannot read.

#### CT6-0509 · Make the Appearance menu opaque so page text stops showing through

`visual` · impact 4/5 · effort S

- **Where:** src/components/ThemePicker.tsx line 146 (menu) and 148 (sticky heading); --panel-* blocks in src/index.css
- **What:** The menu is rgba(255,255,255,.78) with backdrop blur, but it sits inside the header, which has its own backdrop-filter, so the blur does nothing and the hero headline reads straight through 'Deep blue, calm and cool' (probes clinical-picker-open, midnight-picker-open).
- **How:** Add --panel-solid per theme (the panel hue at about .98 alpha) and use bg-[var(--panel-solid)] on the menu and the sticky heading; or portal the menu to document.body so the blur has a backdrop to work on.
- **Why:** The control that explains the looks is itself hard to read.

#### CT6-0510 · Let each theme tint the background film so the nine looks really differ

`visual` · impact 4/5 · effort S

- **Where:** src/components/VideoBackground.tsx line 89; src/components/StaticBackground.tsx line 18; theme blocks in src/index.css
- **What:** Ocean, Forest and Graphite differ from Clinical only in the menu: the page area is the same neutral grey film under a fixed bg-black/30 (shots ocean-, forest-, graphite-home-cards). Give each look its own tint over the film. Sand, Blush and Ice take their ground from #14; use dark tints for them here only if #14 is declined.
- **How:** Define --wall-tint per look (Ocean rgba(4,24,48,.42), Forest rgba(3,28,18,.42), Graphite rgba(9,9,11,.38); fallback if #14 is declined: Sand rgba(40,28,18,.38), Blush rgba(43,29,31,.38), Ice rgba(8,30,40,.40); default rgba(0,0,0,.30)) in the theme blocks of index.css, and use style={{background:'var(--wall-tint)'}} on the overlay at VideoBackground.tsx line 89 and StaticBackground.tsx line 17. Each tint must be at least as dark as black/30 over the film; rerun the contrast gate.
- **Why:** 'Deep blue' and 'deep green' finally look like it across the whole page, not just the sidebar.

#### CT6-0511 · Put the nine looks inside Settings, where people look for them

`feature` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx lines 327-333 ('Theme & Canvas Layer'); export THEMES from src/components/ThemePicker.tsx
- **What:** Settings is headed 'Theme & Canvas Layer' yet offers no look: Midnight, Ocean or High contrast can only be chosen from the icon-only palette button in the header, and 'Reset' quietly undoes the choice along with everything else.
- **How:** Add an 'Appearance' block at the top of Canvas & Art: a 3x3 card grid built from the shared theme list (src/data/themes.ts from #52; until then export THEMES from ThemePicker.tsx) calling updateSetting('appTheme', id), with each note under its name. Rename the tab 'Look' and the heading 'Appearance and background', and change the Diagnostics tile text 'Change it under Canvas & Art' (SettingsPanel.tsx line 821) so it does not point at a tab that no longer exists.
- **Why:** Someone who opens Settings to 'make it darker' finds it straight away.

#### CT6-0512 · Give the main buttons a visible edge in Windows High Contrast

`a11y` · impact 4/5 · effort S

- **Where:** src/App.tsx line 653 (BOOK ONLINE, .calm-cta); src/pages/ContactPage.tsx Send Message; src/pages/HomePage.tsx Book Assessment; src/index.css
- **What:** In forced colours the teal fill is dropped, so BOOK ONLINE, Book Assessment and Send Message become bare text with no button outline (probes forced-contact, forced-home-top, forced-home-cards).
- **How:** @media (forced-colors: active) { .calm-cta, a[class*='bg-teal'], button[class*='bg-teal'] { border: 2px solid ButtonText; } }; keep the focus ring on system colours (see the nav/focus item).
- **Why:** The booking button is the page's main job and must look like a button for everyone.

#### CT6-0513 · Write On or Off beside every switch and tick the chosen tile

`a11y` · impact 4/5 · effort S

- **Where:** src/components/SettingsPanel.tsx lines 960-962 (ToggleOption), 349-373 (wallpaper tiles), 464-473, 567-576, 585-594 (segmented buttons)
- **What:** A switch's state is only a teal or grey track and a knob position, and a chosen option is only a darker fill, so state rests on colour alone for older and colour-blind patients in every mode.
- **How:** Render a 14px 'On'/'Off' label left of the track (aria-hidden, since role=switch already speaks) and a Check icon inside the selected tile or segment.
- **Why:** State shown in words and a tick survives poor eyesight, glare and forced colours.

#### CT6-0514 · Make the default Clinical menu really white, as its swatch promises

`visual` · impact 3/5 · effort S

- **Where:** src/index.css line 145 (--panel-bg); src/components/ThemePicker.tsx line 28
- **What:** Clinical panels are white at 78% over the dark ground, which measures rgb(207,207,210), a dull grey (probe), while the picker swatch shows #ffffff and Sand and Blush at 90 and 93% read as clean paper.
- **How:** Raise the clinical --panel-bg alpha to about .94, rerun the contrast gate (muted text only improves) and check BOOK ONLINE still stands out in the header.
- **Why:** Every first-time visitor sees the default menu, and it currently looks drab.

#### CT6-0515 · Make the search box follow the theme instead of glaring white

`visual` · impact 3/5 · effort S

- **Where:** src/App.tsx lines 515-548 (input) and 557-616 (results dropdown)
- **What:** The search box is bright white in every dark theme, a hard rectangle in Midnight's near-black header (shot home-m-1), because a comment says it must always be light after an earlier inherited-colour bug.
- **How:** Add --field-bg and --field-ink; dark themes get rgba(148,163,184,.14) with #f8fafc text and a #b4c0d0 placeholder (4.5:1 or better); the dropdown uses --panel-solid; keep the teal focus border.
- **Why:** The most-used header control matches the rest of the bar and still passes contrast.

#### CT6-0516 · Make the current-page pill readable in dark themes

`visual` · impact 3/5 · effort S

- **Where:** src/App.tsx line 245 (NavLink active classes)
- **What:** The active item is fixed bg-slate-900 border-slate-800, almost the same as Midnight's own panel, so 'you are here' relies on a thin teal bar (shot midnight-focus-10).
- **How:** Add --panel-active-bg and --panel-active-border: dark themes rgba(45,212,191,.16) with a 1px teal-300 at 45% border; light themes keep the navy pill.
- **Why:** Wayfinding is clearer on every page for dark-theme users.

#### CT6-0517 · Group the looks as Light, Dark and Easy to read, with honest plain notes

`content` · impact 3/5 · effort S

- **Where:** src/components/ThemePicker.tsx lines 23-96 (THEMES) and 148-197
- **What:** Add a group to each entry and sub-headings: Light (Clinical, Sand, Blush, Ice), Dark (Midnight, Ocean, Forest, Graphite), Easy to read (High contrast). Rewrite notes in plain words that say what changes today ('Dark menu and top bar'), drop 'panels', and wrap them instead of truncating ('The original — light panels, te...').
- **How:** Add group to the data, map groups to headings, remove truncate on line 189 and let rows grow; update the notes again as the dark-card items ship.
- **Why:** Older patients find the look they want by name, and the labels no longer promise more than the theme does.

#### CT6-0518 · Paint the ground and saved look before the first frame

`perf` · impact 3/5 · effort S

- **Where:** index.html head; src/context/SettingsContext.tsx lines 145-209
- **What:** html has no background (transparent until the settings effect runs after first paint), so every visit starts on a white canvas, and a returning Midnight or Ocean visitor's first frame is the light Clinical look before the saved one is applied.
- **How:** Do not copy colours into index.html. In index.css add an unlayered html { background-color: var(--app-bg); } (the base layer's bg-transparent on html must not win), and add a small inline script in index.html head that reads ct6-settings in try/catch and sets data-app-theme on <html> before first paint (ignore unknown ids). Clinical then paints navy from frame one and a saved look paints in its own colours with no flash. SettingsContext keeps setting the same attribute on mount.
- **Why:** No white flash when a dark-theme patient returns on a slow connection.

#### CT6-0519 · Make the Appearance menu a proper radio group with keyboard support

`a11y` · impact 3/5 · effort S

- **Where:** src/components/ThemePicker.tsx lines 104-118 and 136-160
- **What:** role=menu promises arrow-key navigation that does not exist, focus is not moved into the menu on open, and Escape closes it without returning focus to the palette button.
- **How:** Use role=radiogroup with role=radio buttons and a roving tabindex (Arrow keys move and choose, Home and End jump), focus the checked one when the menu opens, and return focus to the palette button whenever the menu closes (on Escape, on Done and on an outside click). Whether choosing a look closes the menu is #44's decision: it stays open.
- **Why:** Keyboard and screen-reader users get the behaviour the roles announce.

#### CT6-0520 · Add Light, Dark and Easy-to-read chips at the foot of the phone menu

`feature` · impact 3/5 · effort S

- **Where:** src/App.tsx Sidebar, mobile branch after the nav (lines 297-310)
- **What:** On phones the drawer ends in empty space below Contact (shot p-midnight-drawer) while the only look control is a 21px header icon; add three 48px chips (clinical, midnight, contrast) and a 'More looks' button that opens the picker.
- **How:** Render only when isMobile; buttons with aria-pressed that call updateSetting('appTheme', id).
- **Why:** A big, obvious place to change the look on a phone.

#### CT6-0521 · Let the header search find every look and accessibility setting

`feature` · impact 3/5 · effort S

- **Where:** src/context/CommandContext.tsx lines 142-157
- **What:** Only 'Dark theme (Midnight)' and 'Light theme (Clinical)' exist as commands, so typing 'ocean', 'sand' or 'contrast' finds nothing.
- **How:** Generate one command per theme from the shared theme list and add 'High contrast' and 'Larger text' (fontSizeMultiplier 1.25) with voicePhrases such as 'high contrast' and 'make text bigger'. Search matches labels only, so labels must contain those words.
- **Why:** Patients type what they want in plain words.

#### CT6-0522 · Honour a device request for more contrast

`a11y` · impact 3/5 · effort S

- **Where:** src/index.css; src/context/SettingsContext.tsx
- **What:** Nothing reacts to prefers-contrast: more, so a visitor who asked their device for more contrast still gets the soft glass look.
- **How:** When the look is 'auto' (or never chosen) and matchMedia('(prefers-contrast: more)') matches, apply the High contrast mode and show a one-line note 'Following your device's contrast setting' in Appearance.
- **Why:** People who set this once on their device should not have to set it again here.

#### CT6-0523 · Keep colour swatches visible in forced colours and mark the chosen one

`a11y` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx lines 529-552 and 664-684; src/components/ThemePicker.tsx lines 168-178
- **What:** In forced colours the six animated-background colours and the six reading-aura colours become identical empty boxes (probes forced-settings-visual, forced-settings-access), so a person cannot tell the colours apart or which one is chosen. The nine look swatches in the Appearance menu are handled by #37.
- **How:** SettingsPanel.tsx lines 529-552 and 664-684: add forced-color-adjust:none to those buttons so the fill survives, a 2px ButtonText border, and a Check icon inside the chosen one; names stay in aria-label.
- **Why:** A colour picker is no use if every colour looks the same.

#### CT6-0524 · Show the current page and keyboard focus clearly in forced colours

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx lines 242-248 (NavLink); src/index.css lines 830-851
- **What:** In forced colours the current menu item differs from the others only by a white fill and a faint lavender border (measured: a[aria-current=page] bg white, others transparent, same border colour; shot forced-home-top). Keyboard focus is NOT a problem there: it draws a clear 3px system-colour outline, so the focus rules are left alone.
- **How:** @media (forced-colors: active) { #main-navigation a[aria-current=page] { background: Highlight; color: HighlightText; forced-color-adjust: none; } #main-navigation a[aria-current=page] * { color: inherit; } } (NavLink already sets aria-current; the child rule is needed because the icon wrapper carries its own text-teal-400).
- **Why:** Windows High Contrast users keep their place and their focus.

#### CT6-0525 · Quieten the hero photograph in forced colours

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx hero image (lines 86-98); src/components/VideoBackground.tsx line 59
- **What:** In forced colours the Home hero photograph shows at full brightness (its gradient wash is dropped) and the browser draws separate white backplates behind each line of the headline and intro, which look chopped (shot forced-home-top). Dimming the photo alone does not remove the plates.
- **How:** In a forced-colors block: (1) give the hero text wrapper (HomePage.tsx, the 'relative z-10 max-w-5xl space-y-12' div) a class such as hero-copy with background: Canvas; color: CanvasText; border: 1px solid CanvasText and padding, so the plates read as one clean panel; (2) quieten the photo with opacity: .35 !important on the hero img (motion sets inline opacity .92, hence !important) and on the VideoBackground layer. A trial at .18 left only a faint ghost, so do not go that low. The photo stays, quieter.
- **Why:** The headline reads as one block instead of boxed fragments.

#### CT6-0526 · Give the Settings dialog one clean surface instead of stacked glass

`visual` · impact 3/5 · effort S

- **Where:** src/components/SettingsPanel.tsx lines 298, 301, 317 (glass-premium, bg-white/40, bg-white/60)
- **What:** Over a dark page the Settings dialog is stacked translucent whites (glass-premium, bg-white/40 and bg-white/60) that read as dirty grey rather than a sheet (shots midnight-settings-open, midnight-settings-access). glass-premium is used only here.
- **How:** SettingsPanel.tsx lines 298, 301 and 317: one --sheet-bg of rgba(248,250,252,.98) in every look, keeping the border, shadow and slate text so contrast does not move. A dark Settings sheet would need the dialog's text colours converted to tokens first, so leave that for after #3.
- **Why:** The settings panel looks as clean as the rest of the site.

### Accessibility as experience

#### CT6-0527 · Add A, A+, A++ text-size buttons to the header

`a11y` · impact 5/5 · effort S

- **Where:** Header (desktop) and top of the phone menu drawer: src/App.tsx Header right-hand controls (about l.633-676); src/context/SettingsContext.tsx fontSizeMultiplier; slider currently in src/components/SettingsPanel.tsx Accessibility tab
- **What:** Add three labelled buttons beside Book Online that set the text to 100%, 125% and 150%, with aria-pressed and the current size in the label; mirror them in the phone drawer. The slider stays in Settings.
- **How:** Render a role=group 'Text size' of three 44px buttons calling updateSetting('fontSizeMultiplier', 1 | 1.25 | 1.5); keep their own label text at 16px or larger so they do not shrink with the setting.
- **Why:** Bigger text is the single most useful aid for older patients and today takes cog, then Accessibility, then a thin 6px slider with 5% steps to find.

#### CT6-0528 · Idle screen must never rise over a half-written message

`a11y` · impact 4/5 · effort S

- **Where:** src/components/Screensaver.tsx somethingIsPlaying() l.61-72 and idle listeners l.150-155; default delay 60s in src/context/SettingsContext.tsx
- **What:** The idle screen must never rise over a half-written message: it should wait while a text field has focus, and while Settings or a guide lightbox is open. If it does appear, focus should return to where it was on wake.
- **How:** In src/components/Screensaver.tsx somethingIsPlaying(), return true when document.activeElement is an INPUT, TEXTAREA, SELECT or contenteditable, or when a [role=dialog][aria-modal=true]:not(.screensaver-field):not([data-keep-live]) is open. The existing 15-minute WATCHING_HOLD_MAX_MS cap still bounds it on an unattended waiting-room screen. Remember document.activeElement when the screen rises and restore it in wake().
- **Why:** Stops patients losing their place or typing blind, and protects slow readers too.

#### CT6-0529 · Contact form: show friendly errors, not the browser bubble

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx form l.232 and handleSubmit l.41-93
- **What:** The form has no noValidate, so Send on an empty form shows the browser's grey 'Please fill in this field' bubble over the next label (captured) and the site's own plain messages ('Please enter your name.') never appear.
- **How:** Add noValidate, keep required and aria-required, show a role=alert summary at the top that links to each problem field plus the inline text, and move focus to the summary on a failed submit.
- **Why:** One readable message that stays on screen is easier for older and anxious people than a bubble that vanishes.

#### CT6-0530 · Contact form labels, hints and dropdown arrow in plain form

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.235-312
- **What:** Labels are 12px capitals; Phone is optional but nothing says so; placeholders 'John Doe', 'john@example.com' and '+44 7000 000000' look like answers and vanish when typing; the Subject dropdown has no arrow (appearance-none) so it looks like a text box.
- **How:** Use 16px sentence-case labels with '(required)' or '(optional)' in the text, hint lines under fields ('We only use this to reply'), empty placeholders, and a ChevronDown icon over the select.
- **Why:** Plain labelling reduces mistakes and doubt for the patients who find forms hardest.

#### CT6-0531 · Phone dock: separate Team from Call, larger labels, real nav

`layout` · impact 4/5 · effort S

- **Where:** src/components/MobileNavDock.tsx l.18-88
- **What:** On phones 'TEAM' and 'CALL' touch and read as one word, labels are 9px scaled by 0.9 (about 10px), the dock is a div not a nav, and the current page is shown by colour only; at 150% text labels print over each other and 'Book' is cut to 'BOO' (captured).
- **How:** Wrap in <nav aria-label='Quick links'>, add aria-current='page' to the active Link, use 12px labels with no scale-90, put the divider and a 12px gap between Team and Call, and add min-w-0 with truncation or a wrapping row above 125% root size.
- **Why:** The dock is the most-used control on the device older patients use most.

#### CT6-0532 · Put 'Urgent? Call 999 or NHS 111' where people wait for a reply

`content` · impact 4/5 · effort S

- **Where:** Above the contact form (src/pages/ContactPage.tsx), FAQ intro (src/pages/FaqPage.tsx l.50-62), footer (src/App.tsx l.992-1010), Resources sidebar order on phones (src/pages/ResourcesPage.tsx aside l.305)
- **What:** Put one plain safety line where people wait for a reply: above the Contact form, in the FAQ intro (not only after fourteen collapsed questions), in the footer, and first on the phone Resources page. Wording: 'This clinic does not handle emergencies. In an emergency call 999. For non-emergency medical advice call NHS 111.'
- **How:** A shared UrgentNote component. Tap-to-call tel:999 and tel:111 links only on Contact and Resources, where Resources already has them. In the footer and FAQ intro use plain text, or a link to the Resources Emergency Info box. On phones give the Resources aside order-first (order-first lg:order-none). Do not add any symptom advice beyond what the FAQ already says.
- **Why:** Health-safety signposting at the moment of writing to the clinic, with no new medical claims.

#### CT6-0533 · Show the phone number beside every Book Online button

`content` · impact 4/5 · effort S

- **Where:** Header (src/App.tsx l.649-661), home hero (src/pages/HomePage.tsx l.146-161), treatment sidebar (src/pages/TreatmentDetailPage.tsx l.400-460), FAQ end card (src/pages/FaqPage.tsx l.131)
- **What:** Every call to action says Book online and opens another website in a new tab; only the phone dock and footer give a number. Add 'or call 01227 366473' as a text link beside or under each Book button.
- **How:** A small shared CallLine component reading CLINIC.telephone and telephoneLink; on the desktop header show it next to Book Online from 1280px up.
- **Why:** Many older patients would rather ring than use an online system and should not have to hunt for the number.

#### CT6-0534 · Replace the bell with an 'Open today until 8pm' button

`feature` · impact 4/5 · effort S

- **Where:** src/App.tsx header bell l.635-642 and todaysHoursNotice l.342-353
- **What:** Replace the bell with a labelled clock button reading 'Usual hours today: 8am to 8pm' (or 'Usual hours: closed today, opens Monday 8am'). It opens a panel with the usual week. Never label it 'Open now' or 'Open today'.
- **How:** Reuse CLINIC.openingHoursSpec and the Europe/London logic in todaysHoursNotice(). Render a disclosure that stays until dismissed (Escape closes). On phones the same panel is the 'Opening hours' row in the drawer from #12.
- **Why:** Hours are what patients look for, and they should not disappear after six seconds.

#### CT6-0535 · Small teal and grey text directly on the wallpaper is too faint

`a11y` · impact 4/5 · effort S

- **Where:** FAQ group labels (src/pages/FaqPage.tsx l.69-74), Gallery eyebrow (GalleryPage.tsx l.232), Patient Voices (TreatmentsPage.tsx l.236), Continuous Development (PractitionersPage.tsx l.319), home 'Meet the team' paragraph (HomePage.tsx l.448), 'View All' (TreatmentDetailPage.tsx l.331)
- **What:** Small teal and grey text sitting directly on the moving wallpaper is too faint: Gallery eyebrow (GalleryPage.tsx l.232), Patient Voices eyebrow (TreatmentsPage.tsx l.236), Continuous Development (PractitionersPage.tsx l.319), home 'Meet the team' paragraph (HomePage.tsx l.448), 'View All' (TreatmentDetailPage.tsx l.331), plus the teal-600 words inside the h1/h2 headings on the wallpaper. The Google Reviews link (TreatmentsPage.tsx l.244) relies on colour alone.
- **How:** Use teal-300 or slate-200 for text on the wallpaper, or put the block on a solid slate-900/85 plate; underline in-text links; re-measure on rendered pixels (the existing gate samples one median ground per page, so see #18).
- **Why:** Section labels and intro lines are the signposts older readers lean on.

#### CT6-0536 · Heavier, darker body copy and a bold first sentence in answers

`a11y` · impact 4/5 · effort S

- **Where:** Long copy site-wide (95 uses of font-light): treatment About text in src/pages/TreatmentDetailPage.tsx, FAQ answers src/pages/FaqPage.tsx l.96, bios src/pages/PractitionersPage.tsx l.246, review quotes src/pages/TreatmentsPage.tsx l.261
- **What:** Move long prose from weight 300 to regular and slate-600 to slate-700; drop italics from review quotes. Leave FAQ answers' structure as it is.
- **How:** Swap font-light for font-normal and text-slate-600 for text-slate-700 on prose paragraphs only (treatment About text in TreatmentDetailPage.tsx, FAQ answers, bios in PractitionersPage.tsx, review quotes in TreatmentsPage.tsx l.261 and the practitioner and home reviews). Remove italic from the quotes. Re-run audit-contrast with the default and Midnight passes. If short answers are wanted, write them as clinic-approved content rather than splitting text.
- **Why:** Heavier, darker text with a clear first sentence is easier on older eyes and quicker to scan.

#### CT6-0537 · Main menu: 15px sentence-case labels and one name per page

`a11y` · impact 4/5 · effort S

- **Where:** src/App.tsx NAV_ITEMS l.91-103 and label l.268-284; src/components/MobileNavDock.tsx; src/components/Breadcrumbs.tsx l.35-52; footer links src/App.tsx l.923-933
- **What:** Use one name per page everywhere a visitor sees it, in sentence case at about 15px in the main menu instead of 9.5px bold capitals with 0.3em spacing.
- **How:** A single PAGE_NAMES constant used by NAV_ITEMS (App.tsx l.91-103), MobileNavDock, Breadcrumbs getBreadcrumbLabel, the footer list (App.tsx l.923-933) and the home 'Meet the Team' card. Do not change PageMeta document titles (written for search). Drop uppercase and tracking on the sidebar labels. Check the fixed 280px sidebar at 150% text.
- **Why:** People find pages by remembering a name, and the main menu should be the easiest text on the screen to read.

#### CT6-0538 · After a page change, focus the page heading and announce it

`a11y` · impact 4/5 · effort S

- **Where:** src/App.tsx Layout l.749-755; Suspense fallback l.1165-1171; each page's h1
- **What:** After a change of page, focus the page's h1 (which has an accessible name) instead of the unnamed <main>, so a screen reader announces the new page. Give the 'Loading page' status real text.
- **How:** In the Layout effect at App.tsx l.749-755, find #main-content h1, set tabindex=-1 if missing, focus({preventScroll:true}), and fall back to main when there is no h1. Add h1[tabindex='-1']:focus{outline:none;box-shadow:none} unlayered, since it is not a Tab stop. Put visible-hidden text inside the Suspense status element.
- **Why:** Screen-reader users are told which page they have arrived on.

#### CT6-0539 · One-click Pause button for the moving background film

`motion` · impact 4/5 · effort S

- **Where:** src/components/VideoBackground.tsx; control beside the cog in src/components/SettingsPanel.tsx and in the phone drawer
- **What:** A film loops behind every page automatically for far longer than five seconds, and the only way to stop it is Settings > Visual Engine > 'Page movement and film' (three clicks, and it also changes page transitions). Add a visible Pause background button.
- **How:** Add a filmPaused setting that swaps the <video> for its poster exactly as the stillOnly branch does, and show a 44px Pause/Play button by the cog and in the phone drawer.
- **Why:** A visible pause is the standard remedy for motion that distracts or makes people feel unwell.

#### CT6-0540 · Make the skip link the first Tab stop, not the settings cog

`a11y` · impact 3/5 · effort S

- **Where:** src/App.tsx AppContent l.1156 (SettingsPanel mounted before Layout), skip link l.807, cog src/components/SettingsPanel.tsx l.267-276
- **What:** Make the skip link the first Tab stop, ahead of the Settings cog, and add a second skip link to the Book online and contact details.
- **How:** Move the skip link out of Layout (App.tsx l.807) into AppContent so it renders before SettingsPanel (l.1156), keeping the cog early in the Tab order. Add the second skip link next to it.
- **Why:** The skip link must be the first thing a keyboard visitor meets.

#### CT6-0541 · Contact form after Send: focus, busy state, length limit, kept draft

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx l.355-373 and l.387-417; unused autoSaveDrafts setting in src/context/SettingsContext.tsx
- **What:** After Send: focus the 'Message sent' heading, say 'Sending your message...' with aria-busy, add maxLength with a counter near the limit, and keep the draft only while the visit lasts, in memory.
- **How:** tabIndex=-1 ref on the success h2 focused in an effect; aria-live text on the button; maxLength=5000 with 'x characters left' from 4,500; hold the draft in a module variable or React context (not localStorage or sessionStorage), cleared on success and when the idle screen rises.
- **Why:** Clear confirmation and no lost words for people who write slowly.

#### CT6-0542 · FAQ group headings: larger, sentence case, readable

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/FaqPage.tsx l.64-75
- **What:** The four group headings (Getting started, Your appointment, Safety & regulation, Treatments) are 11px teal capitals on the wallpaper at about 2.3-3:1, too small to act as signposts.
- **How:** Render them as 22px sentence-case h2 in slate-50 with a teal underline bar and link them from the jump chips in the next item.
- **Why:** Patients scanning for 'Will treatment hurt?' need to see the groups.

#### CT6-0543 · Hover-only cues: portraits, cards and reading glow need focus and touch too

`a11y` · impact 3/5 · effort S

- **Where:** Team portraits src/pages/PractitionersPage.tsx l.226 and src/pages/HomePage.tsx l.~466; home treatment pictures HomePage.tsx l.541; Treatments card cues TreatmentsPage.tsx l.191-200; reading aura src/index.css l.668-702
- **What:** Team portraits and home treatment pictures stay grey and dim on touch screens and under keyboard focus (tested: grayscale(1) on focus), and card cues appear only on hover. The gold hover glow also shows when Read Aloud is off and its colour list has no 'Off'.
- **How:** Add group-focus-within: variants beside each group-hover: class, show portraits in colour by default, set data-read-aloud on <html> from SettingsContext and scope the aura CSS to it, and add an 'Off' swatch.
- **Why:** Touch and keyboard patients should see what mouse users see, and a glow that offers nothing is noise.

### Performance and perceived speed

#### CT6-0544 · Collapse twelve duplicate font files into three variable fonts

`perf` · impact 5/5 · effort S

- **Where:** src/index.css lines 24-130 (12 @font-face rules); public/fonts/*.woff2; index.html lines 72-73 (preloads); vite.config.ts globPatterns
- **What:** public/fonts holds the same bytes under 12 names: all six Inter weights are one 48KB variable font, all four Outfit weights one 32KB variable font, both Inter italics one 51KB file (md5 identical, fvar/gvar tables present). Home downloads 10 of them (428KB measured) where two files (80KB) would render every weight.
- **How:** Keep three files (inter-var.woff2, inter-italic-var.woff2, outfit-var.woff2) and three @font-face rules with `font-weight: 100 900`; repoint the two <link rel=preload> in index.html; delete the nine duplicate copies and rules. The new file names also bust the one-year cache.
- **Why:** About 350KB less on every first visit (10 font requests become 2 or 3) and the service worker install shrinks by roughly 430KB.

#### CT6-0545 · Keep the menu and header on screen while a page loads

`perf` · impact 5/5 · effort S

- **Where:** src/App.tsx lines 1157-1221 (the only Suspense wraps AnimatePresence and Routes) and Layout <Outlet /> at line 860; src/components/ui/Skeleton.tsx (exists, used nowhere)
- **What:** Because the only Suspense boundary is outside Routes, the first visit to any page makes the whole site (sidebar, header, footer) vanish, leaving wallpaper, the cog and a 3px bar until the chunk arrives (see scratchpad/probe-motion/B-slow-chunk-700ms.jpg; the progress bar showed on every click in probe-perf). Put a Suspense inside <main> around <Outlet /> with a card-shaped placeholder.
- **How:** Wrap <Outlet /> in <Suspense fallback={<PageSkeleton/>}> where PageSkeleton is a hero block plus three Skeleton cards, min-h-[70vh] so the footer does not jump, role=status aria-label='Loading page'; leave the outer boundary as a safety net.
- **Why:** A patient on a weak signal sees their menu and a placeholder instead of the whole site blinking out on every first tap.

#### CT6-0546 · Fetch the next page's code before it is tapped

`perf` · impact 5/5 · effort S

- **Where:** src/App.tsx lines 44-54 (11 lazyWithRetry imports); Sidebar NavLinks (line 238); src/components/MobileNavDock.tsx; footer links (line 934); HomePage.tsx line 208 cards; TreatmentsPage cards
- **What:** No route chunk is requested until the click (measured 0.6-0.9s click-to-visible on a fast laptop, 1.3-1.5s at 4x CPU). Prefetch the next page's code on pointerenter, focus and touchstart. After window load, also idle-prefetch Treatments, Practitioners and Contact. Never prefetch Dashboard (121KB gz).
- **How:** Hoist the 11 factories in src/App.tsx into one pageLoaders map used by both lazyWithRetry and prefetchRoute(path). prefetchRoute sets a module flag while it runs and has a .catch(()=>{}). Make the vite:preloadError listener in main.tsx return early while that flag is set, so a stale-deploy prefetch failure never triggers reloadForFreshDeploy(). Skip the idle prefetch when document.activeElement is an input or textarea. Skip everything when navigator.connection.saveData is true. Keep the first-visit idle list short: the service worker already precaches every chunk after load.
- **Why:** The 10-60KB chunk is already in memory when the patient taps, so the page appears in one animation instead of after a network wait.

#### CT6-0547 · Stop making every click wait for a 0.28s exit fade

`motion` · impact 4/5 · effort S

- **Where:** src/App.tsx lines 1173-1175 (AnimatePresence mode='wait', Routes keyed by pathname) and 682-703 (PageWrapper exit 0.28s)
- **What:** With AnimatePresence mode='wait' the new page cannot start until the old one has faded out. Today both legs cost 0.28s each (0.56s of dead time per click). Shorten it, keeping mode='wait' while Layout still lives inside the keyed Routes.
- **How:** Preferred: change the single shared duration to 0.16-0.18 for both directions and drop the exit y shift. To get a very short exit (0.08s) only, put it inside the exit object ({opacity:0, transition:{duration:0.08}}) and run the patient-journey gate on desktop and phone, since a stuck exit blocks navigation. Do not drop mode='wait' until #17 is done.
- **Why:** Every page change feels about a quarter of a second quicker, on every device and with no network involved.

#### CT6-0548 · Paint the dark ground and the visitor's own theme before JavaScript

`perf` · impact 4/5 · effort S

- **Where:** index.html <head> (no <style>); src/context/SettingsContext.tsx lines 145-209 (theme and text size applied in useEffect)
- **What:** Until the entry bundle runs, html has no background, so the page is white. The visitor's own theme and text size are applied in a useEffect, one frame after first commit, which flashes and reflows the whole page for large-text patients (probe9: theme null and no font-size at first commit, midnight and 150% a frame later).
- **How:** 1) In src/index.css give html a background-color of var(--app-bg, #0f172a). All nine themes' --app-bg values are dark and clinical is #0f172a. Leave body transparent so the wallpaper still shows. 2) Add a 10-line try/catch inline script in index.html that reads localStorage ct6-settings and sets data-app-theme and the html font-size percentage before first paint. 3) Add a rule to scripts/audit-honesty.mjs (plant-tested) that its fallbacks equal the SettingsContext defaults. 4) Run the contrast gate on both the clinical and Midnight themes.
- **Why:** No white flash, and older patients who chose bigger text no longer watch the page jump.

#### CT6-0549 · Don't load the wallpaper and logo videos behind the opening film

`perf` · impact 4/5 · effort S

- **Where:** src/components/VideoBackground.tsx lines 69-86; src/components/Logo.tsx lines 133-148; src/App.tsx lines 1146-1155
- **What:** On a first visit the 1MB wallpaper (emblem-close.mp4) and the 300KB sidebar and footer logo clips download while the 3.4MB film plays above them. Measured on Slow-4G the film had buffered only 4.4 of 8s after 24s and the wallpaper finished at 20s. Hold back the videos that are hidden behind the film and door.
- **How:** Expose a siteRevealed value from AppContent (true once the door has completed, or at once for returning visitors). VideoBackground renders only its poster <img> and the sidebar and footer Logo instances render logo-mark.jpg until it is true, then mount the <video>. The door's own Logo (size 88) is exempt: it keeps its video as soon as the film has finished. Check that the poster hand-over to video does not flash.
- **Why:** The film gets the whole connection, and nothing is removed because the moving versions appear the moment the door opens.

#### CT6-0550 · Home: stop the heading shimmer and glow orbs repainting forever

`perf` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 130 and 893 (animate-gradient-x on bg-clip-text spans), 170-172 (three blurred pulsing light trails), 504 (1000px blur-[200px] orb), 733 (256px blur orb pulse)
- **What:** Home runs 21 infinite animations. A/B scroll test at 4x CPU, median frame: baseline 32-45ms, all CSS animation off 17-26ms, animate-pulse off alone about 27ms, gradient-x off alone about 30ms. Text-clip background-position and blur filters on huge layers are paint-heavy.
- **How:** Keep the look, end the repaint: run gradient-x for two cycles on load (animation-iteration-count: 2) then rest; replace blur-[...] orbs with static radial-gradient backgrounds (no filter); if a glow still breathes, animate only opacity on a small promoted layer.
- **Why:** Smoother scrolling and less battery drain on mid-range phones while the visitor still sees the light and shimmer.

#### CT6-0551 · Show a branded first screen before the 575KB bundle arrives

`perf` · impact 4/5 · effort S

- **Where:** index.html <div id="root"></div> (empty); src/main.tsx
- **What:** #root is empty until the entry runs: measured blank for 2-3.5s on slow 4G. Put static markup inside #root (the logo still, clinic name, a working 'Call 01227 366473' tel link, address, 'Book online' link) with inline CSS only; createRoot replaces it on mount.
- **How:** Use the same fields as the existing <noscript> block (audit-honesty already checks street, postcode and phone in index.html) so there is one copy to keep in step.
- **Why:** The first paint on the worst connection is real content with a link that works, not a white screen.

#### CT6-0552 · Trim what the service worker downloads at install

`perf` · impact 3/5 · effort S

- **Where:** vite.config.ts lines 26-142 (globPatterns, includeAssets, manifest icons, runtimeCaching); dist/sw.js
- **What:** The worker precaches all 25 JS chunks (354KB gz, including Dashboard 118KB), 12 duplicate fonts (510KB) and six icon files (400KB): about 1.3MB starting at page load, competing with the film. Precache only the entry, CSS, Home chunk and the three variable fonts; add globIgnores for DashboardPage-*.js and includeManifestIcons:false; runtime-cache other hashed chunks with CacheFirst (safe: names change with contents).
- **How:** Also delete the dead fonts.googleapis.com route (fonts are self-hosted) and, once photos are local, the Unsplash opaque-response cache.
- **Why:** First-visit background download falls from about 1.3MB to about 0.4MB.

#### CT6-0553 · Treat a slow connection like Save-Data for film and wallpaper

`perf` · impact 3/5 · effort S

- **Where:** src/components/IntroVideo.tsx lines 49-57; VideoBackground.tsx line 14; Logo.tsx line 53
- **What:** The code already yields to connection.saveData. Extend the same rule to effectiveType of slow-2g, 2g or 3g, or downlink under 1.5: go straight to the door and keep the still wallpaper and logo frames. The film stays one tap away from the emblem.
- **How:** One shared helper, shouldSaveBytes(), used by all three files; browsers that do not report connection (Safari, Firefox) behave exactly as now.
- **Why:** The patients with the weakest signal no longer wait on 4-5MB of decoration.

#### CT6-0554 · Use a 128px logo clip for the 42px emblem

`perf` · impact 3/5 · effort S

- **Where:** public/video/logo-mark.mp4 (512x512, 16s, 308KB) and logo-mark.webm (384KB); src/components/Logo.tsx lines 133-148 used at 42px (sidebar), 44px (footer) and 88px (door)
- **What:** A 512px film (308KB mp4, 384KB webm) plays inside a 42px circle on every desktop page and again in the footer. Encode 128px versions of about 30KB each and use them for the small header, sidebar and footer marks only.
- **How:** ffmpeg -vf scale=128:128 -crf 28 -movflags +faststart for mp4 and webm. In Logo.tsx choose the 128px clip when size <= 64, otherwise the existing 512px clip, so the 88px door emblem and the Screensaver's 112px emblem keep full quality. Keep logo-mark.jpg as the poster.
- **Why:** Saves about 270KB on every first page and reduces decode work in the always-visible sidebar.

#### CT6-0555 · Gallery: remove layout animation and a 3.8-second tile stagger

`perf` · impact 3/5 · effort S

- **Where:** src/pages/GalleryPage.tsx lines 241-265 (motion.div layout plus staggerChildren 0.1), motion.figure layout, tile class 'crystal-glass holographic-border' at line 275
- **What:** A 0.1s stagger over 38 tiles means the last tiles stay invisible up to 3.8s after the grid enters view; layout on the grid and every figure re-measures 39 elements on each lightbox state change (ArrowRight keydown measured 72-376ms at 4x CPU) though the filters were removed and nothing reorders.
- **How:** Remove layout from both, give each tile its own whileInView with once:true, wrap a GalleryTile in React.memo with a stable onOpen(index), and drop crystal-glass (blur plus a 14s halo animation x38) from tiles hidden under opaque images.
- **Why:** Tiles appear as they are scrolled to, and lightbox arrows stay responsive on slower devices.

#### CT6-0556 · Gallery lightbox: preload neighbours and show the thumbnail first

`perf` · impact 3/5 · effort S

- **Where:** src/pages/GalleryPage.tsx lines 384-406 (motion.img key={selectedIndex}, initial scale 0.9 opacity 0)
- **What:** Opening or stepping to a guide waits for a 100KB file, then fades in. Preload next and previous (new Image().src) when the lightbox opens and on every step, and show the 400w thumbnail as an instant backdrop until the full image has decoded.
- **How:** useEffect on selectedIndex that touches GALLERY_IMAGES[(i+1)%n] and [(i-1+n)%n]; swap src on the full image's onLoad.
- **Why:** Arrow-key browsing of the guides becomes instant instead of a fresh wait each time.

#### CT6-0557 · Make Home's code arrive in parallel with the entry bundle

`perf` · impact 3/5 · effort S

- **Where:** src/App.tsx line 50 (HomePage lazy); vite.config.ts
- **What:** On '/', the Home chunk (58KB raw, 15KB gz) is requested only after the 575KB entry has downloaded and run, a third link in the chain HTML, entry, Home, hero. Inject <link rel='modulepreload' href='/assets/HomePage-<hash>.js'> for '/' only, using a 25-line Vite plugin (transformIndexHtml reads ctx.bundle); do not make Home eager, which would add 15KB gz to every deep link.
- **How:** Plugin finds the chunk whose facadeModuleId ends with pages/HomePage.tsx and writes an inline script: if(location.pathname==='/') document.head.append(link).
- **Why:** One fewer round trip before the home page can render on every first visit.

#### CT6-0558 · Hero image: don't start invisible and fade in for 2.5 seconds

`motion` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 87-98 (motion.img initial {scale:1.15, opacity:0} animate {scale:1, opacity:0.92} duration 2.5)
- **What:** The photograph is held at opacity 0 and scaling for 2.5s after it has arrived, so even on a fast connection the hero looks unfinished, and a fully transparent image is not an LCP candidate until it starts to show. Start at the final opacity with a gentle 1.04 to 1 scale, or a 400ms CSS fade over the dark placeholder.
- **How:** Change initial to {scale:1.04, opacity:0.92} with duration 1.2, or drop to a CSS animation so it does not wait for JavaScript to start.
- **Why:** The hero reads as loaded the moment its bytes land.

#### CT6-0559 · .htaccess: cache every file type the host really labels

`perf` · impact 3/5 · effort S

- **Where:** public/.htaccess lines 83-108 (ExpiresByType and FilesMatch)
- **What:** Expires rules name application/javascript, but the project notes record this host answering application/x-javascript; fonts (font/woff2), svg, ico and text/javascript have no rule, and nothing says immutable. Add those types and a Cache-Control: public, max-age=31536000, immutable for /assets/.
- **How:** After deploying, check with curl -I https://<host>/assets/index-<hash>.js that content-type and cache-control agree; do the same for /fonts/.
- **Why:** Returning visitors stop re-validating the largest files on every visit.

#### CT6-0560 · .htaccess: compression for the types the host sends, Brotli too

`perf` · impact 3/5 · effort S

- **Where:** public/.htaccess lines 113-120 (AddOutputFilterByType DEFLATE)
- **What:** The list misses application/x-javascript, text/javascript, application/manifest+json and image/x-icon, and has no Brotli. If the 575KB entry or the 162KB stylesheet arrive uncompressed, first load is about three times heavier.
- **How:** Add the missing types and a mod_brotli block where available; verify with curl -I -H 'Accept-Encoding: br, gzip' that content-encoding appears on the entry JS and CSS.
- **Why:** Confirms the biggest two files are sent at their compressed size (182KB and 22KB).

#### CT6-0561 · Warm the connection when a visitor reaches for Book or Play

`perf` · impact 3/5 · effort S

- **Where:** src/App.tsx line 649 (Book Online link); HomePage.tsx line 147; ContactPage; ResourcesPage.tsx line 259 (play buttons); src/constants.ts BOOKING_URL (ob.rushcliff.com)
- **What:** Warm the connection for a third party only when the visitor reaches for it. Do it for the film play button (the iframe is embedded in this page). For the Book links expect little more than a DNS lookup, so use rel=dns-prefetch there rather than a full preconnect.
- **How:** A small useWarmConnection(origin, kind) hook returning pointerenter, focus and touchstart handlers that inject one <link> once. Use preconnect for https://www.youtube-nocookie.com on the Resources and Gallery play buttons and dns-prefetch for ob.rushcliff.com on Book links. Measure the click-to-first-byte difference with Chrome DevTools before keeping the Book part.
- **Why:** The booking page and the first film frame begin about 300ms sooner on mobile.

#### CT6-0562 · Home floating review card: stop looping a moving backdrop blur

`motion` · impact 3/5 · effort S

- **Where:** src/pages/HomePage.tsx lines 696-700 (motion.div animate y [0,-15,0], repeat Infinity, bg-white/10 backdrop-blur-3xl)
- **What:** The floating review card (HomePage.tsx lines 696-700) rises and falls 15px forever with backdrop-blur-3xl over a static photo, so the 64px blur is recomputed every frame. Keep the float, but make each frame cheaper.
- **How:** Change backdrop-blur-3xl to backdrop-blur-md. If more legibility is wanted, add a dark tint (for example bg-slate-950/30) rather than more white, then re-run the contrast gate on Home. Optionally move the float to a transform-only wrapper around an inner card whose blur is static. Keep the calm branch as is.
- **Why:** Removes an always-on repaint from the Guides and films section.

#### CT6-0563 · Back button should return the patient to where they were

`feature` · impact 3/5 · effort S

- **Where:** src/components/ScrollToTop.tsx (scrollTo(0,0) on every pathname change)
- **What:** Pressing Back from /treatments/osteopathy to the 14-card Treatments list lands at the top, because ScrollToTop also fires for Back and Forward. Save scrollY per location.key and restore it on a POP navigation once the lazy page has rendered; scroll to the top only on PUSH.
- **How:** useNavigationType() plus a Map of positions; restore inside requestAnimationFrame after the Suspense content mounts.
- **Why:** Patients comparing treatments do not lose their place each time they go back.

#### CT6-0564 · Contact form: add a timeout and a 'still sending' message

`feature` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx lines 66-92 (fetch('/api/contact') with no AbortController)
- **What:** ContactPage.tsx lines 66-92 call fetch('/api/contact') with no AbortController, so on a flaky phone connection the Send button can spin with no end. After 4s say the message is still being sent. After 15s stop waiting and show an honest 'we could not confirm it arrived' state with the existing email rescue.
- **How:** AbortController plus a 4s timer setting a sendingLong state announced in the button's status text ('Still sending - your message is kept here'). On abort show wording like 'We could not confirm that your message arrived. Please send it by email or call 01227 366473', reusing the sendFailed card and rescueMailto(). Do not clear the typed text. Add a case to the journey gate with a stalled /api/contact.
- **Why:** The one conversion path never leaves a patient guessing.

### SEO, local search and social sharing

#### CT6-0565 · Rewrite the 28 titles and descriptions to fit a search result, town in each

`seo` · impact 4/5 · effort S

- **Where:** src/components/PageMeta.tsx (STATIC_META, resolve()), src/data/index.ts (optional seoTitle/seoDescription fields)
- **What:** 13 of the 28 page titles run over 66 characters (FAQ 85, Therapeutic Full-Body & Back Massage 85, Digestive 78, Treatments 76, Resources 74, Leon Benning 74) and 10 of the 14 treatment descriptions exceed 155 because resolve() appends a fixed sentence to desc. Write titles of 60 characters or fewer with Herne Bay in each ('Treatments in Herne Bay | Osteopathy & Wellbeing @CT6' is 53) and a written description of 70-155 characters per page; the home description can read 'Osteopathy, massage, acupuncture, foot care and hypnotherapy at 180 High Street, Herne Bay. GOsC-registered osteopaths. Open until 8pm on weekdays.'
- **How:** Add optional seoTitle and seoDescription to Treatment and Practitioner (src/data/index.ts), falling back to a generated pattern that drops the brand rather than the keywords when too long; practitioner descriptions built from real fields only (name, role, first bio sentence, specialisations); hours and street read from CLINIC, never typed. The over-length check goes into the SEO gate (item 35).
- **Why:** Truncated titles lose the town and the brand in the results list, and six practitioner descriptions that differ only by name all read alike.

#### CT6-0566 · Add 'Treatments' and 'Our team' link columns to the footer on every page

`seo` · impact 4/5 · effort S

- **Where:** src/App.tsx footer, lines 917-990 (grid-cols-4 block)
- **What:** The footer links only the nine top-level pages; none of the 14 treatment pages or six practitioner pages is linked from every page. Add 'Treatments' and 'Our Team' link lists to the footer, each name a real Link to its page.
- **How:** Inside the existing footer in src/App.tsx, render TREATMENTS titles and PRACTITIONERS names as two compact lists: a two-column grid on phones (about 7 rows for the treatments) and a wider second row under the four columns on desktop, not a fifth column. Keep each link at least 44px tall on phones (24px minimum is fine on desktop pointer widths), text-slate-600 or darker on the white footer, and run npm run focus on /contact and a treatment page afterwards.
- **Why:** Site-wide links are the strongest internal-link signal for pages that otherwise depend on one listing page, and patients on a phone use the footer as the menu.

#### CT6-0567 · Harden the old-site redirects and test all 24 old addresses

`seo` · impact 3/5 · effort S

- **Where:** public/.htaccess lines 36-48, server.ts OLD_SITE_REDIRECTS, scripts/audit-journey.mjs, new scripts/old-urls.json
- **What:** Add [NC] to every old-address rule (the router accepts /Services/Osteopathy but the rules are case-sensitive), 301 the old sitemap files (sitemap_index.xml, page-, services-, practitioners-sitemap.xml) to /sitemap.xml so Search Console's stored sitemap does not 404, and add a gate that requests all 24 URLs from the old site's three sitemaps and asserts one 301 hop to a page whose title is not 'Page not found'.
- **How:** Put the 24 URLs in old-urls.json (page 8, services 9, practitioners 7); the three policy pages are expected to resolve once item 11 exists. Run against the local build in gates.
- **Why:** Launch-day search standing rides on those redirects, and today nothing proves they work.

#### CT6-0568 · Add a permanent /book address and describe booking in the structured data

`seo` · impact 3/5 · effort S

- **Where:** public/.htaccess, server.ts, src/constants.ts (BOOKING_URL), index.html JSON-LD
- **What:** /book answers with a 302 to BOOKING_URL; the Business Profile appointment link, QR codes, leaflets and emails use https://osteopathyandwellbeing.co.uk/book. In the clinic JSON-LD add contactPoint (contactType 'appointments', telephone, hours) and a ReserveAction whose target is /book.
- **How:** `RewriteRule ^book/?$ <booking url> [R=302,L]` with the target written once by the build from BOOKING_URL; leave it out of the sitemap and add Disallow: /book; test it in audit-journey. In-app buttons keep using BOOKING_URL.
- **Why:** The constants file records that the booking address already changed once and broke; with this, every printed or listed link survives the next change.

#### CT6-0569 · Add six local-intent questions the clinic's own data already answers

`content` · impact 3/5 · effort S

- **Where:** src/data/faq.ts (new 'Visiting us' category), src/pages/FaqPage.tsx CATEGORY_ORDER
- **What:** 'Where is the clinic?', 'When are you open?', 'Are you open on Saturdays?', 'Can I book online outside opening hours?' (Locations already says any time), 'Do you do home visits?' (foot care, from Clare's bio: for people who cannot get to the clinic) and 'Which treatments do you offer?'.
- **How:** Build the answers with template literals from CLINIC and the bios so they cannot drift; the FAQPage JSON-LD in FaqPage.tsx picks them up unchanged.
- **Why:** These are the exact questions typed to Google and asked of voice assistants for 'osteopath Herne Bay'.

#### CT6-0570 · Show 'Related treatments' at the foot of each treatment page

`seo` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx (after 'Who provides this treatment', about line 330), src/data/index.ts
- **What:** A three-card strip 'Also at the clinic' at the foot of each treatment page (after 'Who provides this treatment', about line 330 of TreatmentDetailPage.tsx) with the treatment photo, title and short desc of sibling pages. Pairings limited to what the clinic's own copy supports: osteopathy to sports massage and acupuncture (Adrian's approach text), each massage to two other massages plus the massage hub (item 19); hypnotherapy and foot care show a fixed 'Also at the clinic' trio.
- **How:** Data-only RELATED: Record<string,string[]> beside PROVIDED_BY in src/data/index.ts; render Links; a fixed trio (osteopathy, massage hub, acupuncture) as the fallback, with no 'most viewed' wording because there are no analytics.
- **Why:** Treatment pages are dead ends today (one 'View all' link), so every page is more than one hop from most others.

#### CT6-0571 · Add a 'Send this page' button using the phone's own share sheet

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx, PractitionerDetailPage.tsx, GalleryPage.tsx lightbox, FaqPage.tsx
- **What:** One button, 'Send this to someone', calling navigator.share({title, url}) where available; elsewhere a small menu of WhatsApp (wa.me link), email (mailto with subject and body) and 'Copy link' with a toast.
- **How:** Pure links and the Web Share API, no third-party scripts or cookies; the URL is always CLINIC.website plus the path, never window.location (which could be the staging host).
- **Why:** Patients, especially older ones, pass clinics on by WhatsApp and Facebook, which works best when the link is easy to send and previews properly.

#### CT6-0572 · Give every FAQ answer a shareable anchor and a 'read more' link

`feature` · impact 3/5 · effort S

- **Where:** src/pages/FaqPage.tsx (details at line 80), src/data/faq.ts
- **What:** Add slug ids (/faq#do-i-need-a-gp-referral) that open the matching details element on arrival, a small 'Copy link' control per question, and an optional link field on FaqItem (osteopathy to /treatments/osteopathy, insurance and urgent symptoms to Contact) shown under the answer.
- **How:** Slug from q; a useEffect reads location.hash and sets the open state; the JSON-LD stays answer text only.
- **Why:** The clinic and patients can paste one exact answer into WhatsApp or email, and Google can offer jump-to links straight to an answer.

#### CT6-0573 · Write real alt text for the guides, portraits and treatment photos

`seo` · impact 3/5 · effort S

- **Where:** GalleryPage.tsx:290, PractitionersPage.tsx:226, PractitionerDetailPage.tsx:94, TreatmentsPage.tsx:191, HomePage.tsx:467 and 546, LocationsPage.tsx:72
- **What:** Portraits say only the person's name and treatment photos only the title (some are alt=''). Use 'Portrait of Adrian Hatcher, Principal Osteopath at Osteopathy & Wellbeing @CT6' and a plain description of what each treatment photo shows after looking at it (a stock massage photo is described as what it shows, never as the clinic's staff or rooms). Leave the guide tiles' button and aria-label as they are; set the thumbnail alt to 'Patient guide: <topic>' only so image search can read it, since a button's children are not announced separately.
- **How:** Optional imageAlt field on Treatment and Practitioner in src/data/index.ts; update PractitionersPage.tsx:226, PractitionerDetailPage.tsx:94, TreatmentsPage.tsx:191, HomePage.tsx:467 and 546, LocationsPage.tsx:72 and the GalleryPage thumbnail; never name a person who is not shown; run audit-honesty.
- **Why:** Without alt text the guides cannot appear in Google Images and the portraits cannot tie names to the clinic.

#### CT6-0574 · On Locations, set the hours as a table and lead with the address

`content` · impact 3/5 · effort S

- **Where:** src/pages/LocationsPage.tsx lines 32, 54-60, 93-100
- **What:** On Locations, render the hours as rows (Monday – Friday 8am – 8pm; Saturday 8am – 12 noon; Sunday Closed) instead of one wrapped string with pipes, and put the address in a real <address> element. Keep the h1 'Find the Clinic' unless the clinic wants 'Find the Clinic in Herne Bay'.
- **How:** Reuse CLINIC.openingHours with dt/dd rows exactly as the footer's dl does (App.tsx about line 960); keep the card's look; remove the .join(' | ') in LocationsPage.tsx line 32; re-run contrast and phone-width checks.
- **Why:** This is the landing page for 'osteopath Herne Bay opening times', and its first screen should answer it in plain, crawlable text.

### Trust and the booking journey

#### CT6-0575 · Put Book and Call above the fold on laptops and phones

`layout` · impact 5/5 · effort S

- **Where:** src/pages/HomePage.tsx hero section (line 80 min-h-[850px] and lg:p-32; h1 clamp up to 8rem at 128; CTA row 140-165)
- **What:** The hero's own 'Book Assessment' button sits below the first screen on laptops and desktops (min-h-[850px], lg:p-32, an h1 up to 8rem, then a long paragraph) and on a 375x812 phone it is half hidden behind the dock (home-p-1). Bring the hero's primary action into the first screen: cap the h1 at about clamp(2.25rem,6vw,5.5rem), make the hero min-h-[min(850px,calc(100svh-5rem))], cut lg:p-32 to lg:py-20, and put the Book button (plus Call, see #3) directly under the headline, above the paragraph.
- **How:** Keep 'Precise. Clinical. Transformative.' unchanged apart from size; keep its 375px fit (the word 'Transformative.' must not overflow). Add bottom padding to clear the mobile dock. Re-shoot 1280x720, 1440x900, 375x812 and 360x640 and confirm the hero button is fully visible without scrolling; run the contrast audit because the paragraph and chips move over the photo.
- **Why:** The page's whole job is to get a patient to book or ring, and on the most common screens the button cannot be seen until they scroll.

#### CT6-0576 · Put the phone number beside every primary Book button

`trust` · impact 5/5 · effort S

- **Where:** src/App.tsx header 649-661, HomePage.tsx hero 146-161 and final CTA 900-932, TreatmentDetailPage.tsx 450-460, PractitionerDetailPage.tsx 373-385, FaqPage.tsx 131-144
- **What:** On desktop there is no phone number anywhere in the header (App.tsx 633-661), and the hero (HomePage 146-161), home final CTA (900-913), treatment booking card (TreatmentDetailPage 450-460), practitioner page (PractitionerDetailPage 373-385) and FAQ (FaqPage 131-144) show Book with no Call beside it, though many older patients ring rather than book online. Add a secondary 'Call 01227 366473' next to each; show a phone pill left of Book Online from xl up (at lg the header is already tight beside the 280px sidebar); add the number as a fourth fact in the home final CTA row; and make the plain-text number on the home 'Our Clinic' card (HomePage 789) a tel link.
- **How:** Shared CallButton used by the shared BookButton (#12). Text from CLINIC.telephone and CLINIC.telephoneLink so the hardcoded-phone gate stays green; 44px minimum height; teal-700 on white or white on teal-700 for contrast. Re-run audit-contrast and audit-focus on the pages touched.
- **Why:** If the booking site is slow, blocked by a privacy extension or simply confusing, the visitor still has a one-tap way to reach a person.

#### CT6-0577 · On phones, show a Book and Call strip before the long treatment text

`layout` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx hero 121-127 and the 'Your first appointment' card 396-464
- **What:** On a phone the card with the Book button is the last block: 4,345px down a 6,501px Footcare page (67 percent), after the reviews. Until then the only route is the small dock button. Add a compact two-button 'Book online / Call' strip directly under the hero on screens below lg, and leave the full card where it is.
- **How:** A lg:hidden <TreatmentActions> using the shared BookButton and CallButton, with the treatment name in its aria-label. No change to the desktop sticky card.
- **Why:** Someone who has read two lines of 'Osteopathy' and is ready to book should not have to scroll past nine sections to find the button.

#### CT6-0578 · Explain the booking hand-off before the new tab opens

`content` · impact 4/5 · effort S

- **Where:** HomePage.tsx 158-160, src/constants.ts 12-15 (BOOKING_PROVIDER is defined but unused), every BookButton
- **What:** Book opens ob.rushcliff.com in a new tab with only 'Opens our secure booking system in a new tab' beneath the hero button. Say what happens, using the unused BOOKING_PROVIDER constant: 'You will go to Rushcliff, the clinic's online booking service. Choose your treatment, practitioner and time there, then come back to this tab whenever you like.' Drop the unproven word 'secure' and add 'Page not loading? Ring 01227 366473.' (number from CLINIC).
- **How:** Caption under the hero and treatment-card buttons at 13px minimum (14px on phones) in a contrast-safe colour; a short form ('Opens Rushcliff in a new tab') in the header and dock. If the clinic can say what confirmation a patient receives (email, text), add one sentence; otherwise say nothing about it.
- **Why:** Landing on an unfamiliar third-party site makes cautious patients worry they have left the clinic; a sentence of warning removes the doubt.

#### CT6-0579 · Give each practitioner's contact card a Book button

`trust` · impact 4/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx 135-152 (Call and Email only); Book is at 373-385, last on the page
- **What:** The left-hand card offers 'Call 01227 366473' and 'Email about Adrian'; the Book button is the final element, after four review and credential sections. Put a primary 'Book online' button first in that card, keep Call second, and make the email a text link.
- **How:** Use the shared BookButton (size 'card'); on phones the card already stacks first, so the button appears within the first screen after the portrait.
- **Why:** A visitor who has decided on Adrian should be able to act on the first screen of his page.

#### CT6-0580 · Show the real Google rating beside the Book buttons

`trust` · impact 4/5 · effort S

- **Where:** BookButton caption; HomePage.tsx 158, TreatmentDetailPage.tsx 450, PractitionerDetailPage.tsx 373, FaqPage.tsx 131; src/data/reviews.ts REVIEWS_SOURCE
- **What:** The 5.0 from 56 Google reviews appears only mid-page (home 'At a glance', Locations badge, Team stats). Add a one-line proof under each primary Book button: five stars, '5.0 · 56 Google reviews', linking to the listing, with the numbers read from REVIEWS_SOURCE so they cannot drift.
- **How:** <RatingLine> component: real star glyphs with sr-only 'Rated 5.0 out of 5 from 56 Google reviews'; 12px text on the dark hero (slate-200) or slate-700 on white; link opens REVIEWS_SOURCE.url in a new tab with noopener.
- **Why:** Reassurance works best at the moment of decision, not three screens earlier.

#### CT6-0581 · Fix the clipped phone number and hours on the home treatment cards

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx 533-580 (TREATMENT_FACTS grid, lg:flex-row cards inside md:grid-cols-2)
- **What:** At 1440px the four home treatment cards cut off their own text ('OR CAL 01227 36647', 'OPEN MONDA', the description) because lg:flex-row puts a 224px photo beside a narrow text pane inside md:grid-cols-2 once the 280px sidebar has taken its share. The same four bullets repeat on every card. Fix the clipping, keep the facts once, and use the card for something that differs per treatment.
- **How:** Stack the card (flex-col) until 2xl or narrow the photo, and give the text pane min-w-0. Keep the four TREATMENT_FACTS but show them once in the section footer line, not on every card. On each card add a Book button, a 'Read about' button, and practitionersFor(t.id) faces; where that list is empty (therapeutic-massage and thai-oil-massage today) show 'Ring to ask who offers this', the wording TreatmentDetailPage already uses at 339-346.
- **Why:** A phone number cut in half on the home page is a visible defect in the one place a patient looks for it.

#### CT6-0582 · Show the 999 and NHS 111 line wherever someone books or writes

`trust` · impact 4/5 · effort S

- **Where:** FaqPage.tsx 105-115 (amber aside), ResourcesPage.tsx 307-325; missing from ContactPage.tsx and the TreatmentDetailPage.tsx 396-464 booking card
- **What:** The red-flag list exists on the FAQ page (FaqPage 105-115) and, as 999 and NHS 111 buttons, on Resources (307-325), but not on the Contact page, which is where people type symptoms. Add a compact UrgentCareNote above the Contact Send button (loss of bladder or bowel control, numbness around the saddle area, sudden severe leg weakness: call 999 or go to A&E; other urgent advice: NHS 111) plus 'Please do not put detailed health information in this form.' (clinic to approve that sentence). Under the treatment Book card (TreatmentDetailPage 396-464) use only a one-line 'In an emergency call 999; for urgent advice call NHS 111'.
- **How:** Hold the wording once in faq.ts so the FAQ aside and the note cannot drift. Existing amber palette (text-amber-900 on amber-50, already contrast-checked). Show the full list on osteopathy and massage treatment pages only if the clinic wants it.
- **Why:** A website must not be the only thing between a patient with an emergency symptom and the right help.

#### CT6-0583 · Tidy contact form labels, placeholders and reply expectations

`content` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx 235-313 (labels and placeholders 'John Doe', '+44 7000 000000', 'john@example.com'), Subject select 282-296, 'Professional Advice' chip 380-383, 'We answer as soon as we can' line 181
- **What:** Example-looking placeholders ('John Doe', 'john@example.com', '+44 7000 000000') read as pre-filled answers to older visitors; the phone field is optional but not labelled so; the 'Booking Request' subject implies the form books an appointment; the 'Professional Advice' chip under the button suggests a health answer from a web form. Use plain hints ('Your name'), label phone '(optional)', add a note under Subject 'This form does not book an appointment: use online booking or ring', replace the chip with 'A member of the clinic team replies', and add the two extra questions ('Which treatment is it about?' and 'How should we reply: phone or email?') as optional choices.
- **How:** Fold the two new choices into the existing subject/message text sent to the server, or extend server.ts, the rescueMailto body and audit-contact.mjs together; do not add form fields only to the client. State a reply time only if the clinic agrees one; otherwise keep 'as soon as we can'. Keep the aria-describedby error wiring as it is.
- **Why:** Every unclear field is a reason to abandon a form, and a form that sounds like it gives health advice breaches the site's own rule.

#### CT6-0584 · Rebuild the 'could not send' box for phones

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx 315-353 and the two showToast calls at 83 and 88
- **What:** Reproduced at 375px: the two buttons are about 140px wide with labels wrapped onto three lines, a duplicate red toast sits over the header, the text says 'call us' with no number to tap, and the box is not scrolled into view, so on a phone it can appear above the screen. Stack three full-width buttons (Call, Email instead, Book online), scroll and focus the alert heading when it appears, and drop the duplicate toast.
- **How:** useEffect on sendFailed to call ref.scrollIntoView({block:'center'}) and focus the heading (tabIndex -1); tel button uses CLINIC.telephoneLink.
- **Why:** The failure state is the one place the patient needs perfectly clear next steps.

#### CT6-0585 · Match reviews to the treatment page they sit on

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx 365-393 ([REVIEWS[6], REVIEWS[8]] on every page), src/data/reviews.ts reviewsForPractitioner 148-166
- **What:** Hypnotherapy, Foot care, Swedish massage and every other treatment page quote the same two generic reviews. Add reviewsForTreatment(id) reusing the practiceWide.treatments tags (foot care reaches angela smith's review; osteopathy reaches the back-pain reviews) and fall back to the heading 'What patients say about the clinic' when no review mentions that treatment.
- **How:** Never imply a hypnotherapy review exists when none does; keep the order rule in reviews.ts (append only).
- **Why:** The same quote on fourteen pages looks like marketing; a relevant quote looks like a patient.

#### CT6-0586 · Make every review card the same, still, and linked to its source

`visual` · impact 3/5 · effort S

- **Where:** HomePage.tsx 697-731 (floating card with Sparkles icons and a bobbing animation), TreatmentsPage.tsx 255-271 and 365-372, TreatmentDetailPage.tsx 374-383, PractitionerDetailPage.tsx 337-342
- **What:** There are four review layouts: Sparkles icons instead of stars on the home page, a one-letter grey avatar on Treatments, amber stars elsewhere, a 'Patient Spotlight'. The home card also floats up and down 15px while someone reads it. Build one <ReviewCard>: five real star glyphs with sr-only 'Rated 5 out of 5', the quote in dark text on white, the name, and 'Google review' linking to REVIEWS_SOURCE.url; no movement.
- **How:** Replace the four inline versions; the home card keeps its emblem background but loses the y-loop in motion; check 4.5:1 for the quote text.
- **Why:** Consistency signals a real, checkable source, and text that sits still can be read.

#### CT6-0587 · Stop the email address breaking in the middle of a word

`visual` · impact 3/5 · effort S

- **Where:** src/pages/ContactPage.tsx 178 (break-all), LocationsPage.tsx 120 and 170, App.tsx footer 959-961
- **What:** Screenshots show the email address broken mid-word: 'info@osteopathyandwellbei / ng.co.uk' on Contact, 'info@osteopathyandwellbeing. / co.uk' in the footer, and splits inside the Locations paragraph (break-all at ContactPage 178, LocationsPage 120 and 170, App.tsx 959). Someone reading it aloud or typing it from the screen can drop a letter.
- **How:** Replace break-all with an EmailLink component that renders 'info@<wbr>osteopathyandwellbeing<wbr>.co.uk' (only natural break points: after the @ and before .co.uk), overflow-wrap: normal, with the Contact card text sized so the longest unbroken piece (osteopathyandwellbeing, about 150px) fits at 360px. Keep the mailto link and the text from CLINIC.email.
- **Why:** An email address that cannot be read cleanly looks careless and is easy to mistype.

### Information architecture and microcopy

#### CT6-0588 · Add one 'In an emergency call 999 / NHS 111' line to the footer, Contact form and top of the FAQ

`trust` · impact 5/5 · effort S

- **Where:** src/App.tsx footer; src/pages/ContactPage.tsx (above the Message field); src/pages/FaqPage.tsx (amber 'If symptoms are urgent' aside is the LAST thing on the page)
- **What:** The only urgent-help wording today is the Emergency box on Resources and a note at the very bottom of the FAQ. The contact form invites free-text symptoms and then promises a reply 'as soon as we can', with no warning.
- **How:** Make one small <UrgentHelp/> component with tel:999 and tel:111 links, reusing the exact wording already on ResourcesPage. Place it in the footer, under the Contact heading ('Please do not use this form for anything urgent'), and move the FAQ aside above the first question group.
- **Why:** Someone typing a worrying symptom into a form must be told, before they press Send, where to go instead.

#### CT6-0589 · Home quick tiles: replace two identical 'Treatments' tiles and a sample-data tile with four distinct jobs

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx quick-access array (~lines 201-205); screenshot home-d-2
- **What:** Home quick tiles (HomePage.tsx ~201-205): 'Choose a Treatment' and 'Our Treatments' both go to /treatments (the hero already has a third 'Our Treatments' button), and the first tile's copy is cut off by line-clamp-2. Make the four tiles distinct: Treatments (count read from the data), Meet the Team, Find us (address and today's hours), Questions answered (/faq). Drop line-clamp-2 and write each description as one complete sentence. Keep Recovery Tools reachable from home as a small 'Preview' link in the 'Guides & films' block instead of deleting it. Leave booking to the hero button, which is directly above.
- **How:** Edit the array and remove the clamp; the h-64 tile may need h-auto or min-h-64. Today's hours come from the same lookup as #43/#28, never typed.
- **Why:** The first thing under the hero should offer four different next steps, with no clipped sentences.

#### CT6-0590 · Stop the home treatment cards clipping their own text and repeating the same four facts

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx TREATMENT_FACTS (~26-31) and the card markup (~564-570); screenshots home-d-7, home-d-8, home-p-12
- **What:** Home treatment cards (HomePage.tsx TREATMENT_FACTS ~26-31, card markup ~564-570) print the same 2x2 facts on every card and clip them at desktop widths; the 'n OF 14' badge reads like a ranking and crowds the title on a phone. Delete the per-card facts grid, show address, phone and hours once in a strip under the card grid, and put the discipline name where the badge was. Build it inside #2's new card; if #2 is not taken, still do this to the current cards.
- **How:** Remove TREATMENT_FACTS from the card; the strip reads CLINIC (tel link from telephoneLink). Add min-w-0 and overflow-wrap to the card's text column so nothing can clip between 1024 and 1280px.
- **Why:** Clipped phone numbers look broken and are useless; repeating contact facts four times pushes real information down.

#### CT6-0591 · Contact form: add noValidate so the friendly inline error messages actually appear

`a11y` · impact 4/5 · effort S

- **Where:** src/pages/ContactPage.tsx <form onSubmit={handleSubmit}> (~line 232), `required` on name, email and message, `fieldError` logic (~54-65), and the duplicate toast at lines ~83/88
- **What:** The fields carry `required` and the form has no `noValidate`, so the browser's own bubble ('Please fill out this field') intercepts Submit. The carefully written messages ('Please enter your name', 'It should look like name@example.co.uk') and the focus-to-field logic never run for blank or malformed fields. After a failed send, a red toast and an amber box also say the same thing twice.
- **How:** Add `noValidate` to the form, keep `required` for assistive tech, show an error summary above the button, and drop the duplicate error toast so only the inline box speaks.
- **Why:** Older visitors see plain, specific help next to the field instead of a browser pop-up, and failures are said once.

#### CT6-0592 · One name per page, from a single table (Our Team, Find us, Patient Guides, Resources, Questions, Foot care)

`content` · impact 4/5 · effort S

- **Where:** NAV_ITEMS and footer array in src/App.tsx; getBreadcrumbLabel in src/components/Breadcrumbs.tsx (~38-52); sectionLabels in src/components/PageMeta.tsx (~193-202); MobileNavDock.tsx; H1s in PractitionersPage and LocationsPage; 'Footcare' in src/data/index.ts and TreatmentsPage CATEGORIES vs 'Foot Care' in PractitionersPage
- **What:** The team page is 'Practitioners' (menu), 'Our Team' (footer, breadcrumb), 'Team' (dock), 'Meet the Team' (home) and 'Meet the practitioners' (H1). Locations is also 'Find the Clinic' and 'Where to Find Us'. Resources is 'Patient Resources' in three places. Questions is also FAQ, 'Frequently Asked Questions' and 'Common questions'. Foot care is spelled three ways.
- **How:** Create src/data/pages.ts with a PAGE_LABELS record and import it everywhere above. Add a rule to scripts/audit-honesty.mjs that fails if the old strings reappear. The clinic's own site uses 'Practitioners'; either name is fine if only one is used.
- **Why:** A patient who reads 'Locations' in the menu and 'Find the Clinic' on the page wonders whether they are in the right place.

#### CT6-0593 · Use two action words everywhere: 'Book online' and 'Ask us a question'; make phone links show the number

`content` · impact 4/5 · effort S

- **Where:** Book variants in App.tsx header, HomePage, TreatmentsPage, TreatmentDetailPage ('Book Assessment'), PractitionerDetailPage ('Book Now'), MobileNavDock ('Book'), LocationsPage, FaqPage. Ask variants: 'Contact Us', 'Ask us a question', 'Talk to us first', 'Ask a practitioner', 'Send Message'. tel: links labelled 'Ask when you book' (TreatmentDetailPage ~410) and 'Ask about fees' (TreatmentsPage ~443)
- **What:** At least eight spellings of 'book' exist. 'Book Assessment' sits on the Swedish massage, hypnotherapy and foot care pages, though an assessment is not what those are. The clinic's own site says 'Book online' and 'Book an appointment online'. 'Ask a practitioner' implies a practitioner reads the form, which nothing on the site says. The two tel: links dial a phone but read like page links.
- **How:** Create BOOK_LABEL and ASK_LABEL constants beside BOOKING_URL in src/constants.ts. Use 'Book online' with the same aria-label pattern and the 'opens in a new tab' caption under primary buttons. Use 'Ask us a question' for links to /contact and 'Send message' for the submit. Label phone links 'Call 01227 366473'.
- **Why:** Consistent button words are the cheapest way to make a site feel calm and trustworthy to older, non-technical patients.

#### CT6-0594 · Treatment cards: say who gives it and give a full sentence, not 'Read about this treatment' x14

`content` · impact 4/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx card footer (~205-207) and `line-clamp-3` description (~203); screenshot treatments-d-3 ('…felt comfortable and at ease durin…')
- **What:** Treatment cards (TreatmentsPage.tsx ~203-207): description clamped to three lines and cut mid-word ('…at ease durin…'), every card ends 'Read about this treatment'. Remove line-clamp-3 so the whole description shows (they are one or two sentences). Add a 'With Keri Browne' line from practitionersFor() only where it returns names (6 treatments); where it returns none, show no line rather than repeating 'Ring to ask' (the detail page already says it). Keep a visible 'read more' cue: make the chevron always visible instead of hover-only.
- **How:** Delete the clamp class; render the 'With …' line conditionally above the footer; footer shows the chevron at all times. Do not repeat the long 'Read about this treatment' text unless the founder prefers it.
- **Why:** Each card then shows something that tells treatments apart, not fourteen identical calls to action.

#### CT6-0595 · Search box: plain placeholder, grouped results, 'See all N results', and a useful empty state

`content` · impact 4/5 · effort S

- **Where:** src/App.tsx header search (~516-630); labels and descriptions in src/context/CommandContext.tsx
- **What:** Header search (App.tsx ~516-630) says 'Search treatments or type a command...', offers 'Set Wallpaper: Fluid Dynamics' with a technical description, and hides results after six ('massage' has 11) with no hint. Group rows under small headings (Treatments, People, then Site settings), relabel commands plainly in CommandContext.tsx ('Change the background', 'Full screen', 'Open settings') and list them last. Add a 'See all N results' row going to the #3 /search?q= page (or /treatments with the query until then). Empty state: 'Ask the clinic' (/contact), 'Browse all treatments', and the phone number read from CLINIC. Placeholder 'Search treatments or people' until #3 lands, then 'Search treatments, questions or pages'.
- **How:** Keep the existing rule that Enter opens exactly the first row on screen and that commands match on label only from two characters (project law: a key does what the screen shows).
- **Why:** The search is the fastest route for non-technical patients, and today it speaks in developer terms and fails without a way forward.

#### CT6-0596 · Practitioner cards: lead with what they treat, not the life story; rename 'Clinical Focus Areas'

`content` · impact 4/5 · effort S

- **Where:** src/pages/PractitionersPage.tsx card body (~245-254); screenshot team-d-2 ('…before a wat…')
- **What:** Practitioner cards (PractitionersPage.tsx ~245-254) clamp the bio to three lines (Adrian's starts with football) and label the chips 'Clinical Focus Areas:'. Show one complete sentence about their work instead of the bio, remove the clamp, and rename the label to 'Special interests' (the same word #17 uses). Do not use 'Treats' or 'Offers'. Leave the chips as plain text.
- **How:** Add an optional `cardLine` to Practitioner holding one existing sentence from that person's own `approach` or `philosophy` (no new words), falling back to the first sentence of `approach`. Read all six on the screen before choosing, and note that Magdalena's approach lists conditions, so use her philosophy line.
- **Why:** On the card, visitors choose who to see by what the person does.

#### CT6-0597 · FAQ: category jump chips, deep-linkable questions and 'Open all'

`feature` · impact 4/5 · effort S

- **Where:** src/pages/FaqPage.tsx (<details> items have no id, ~80); the four categories (~9-14)
- **What:** Fourteen questions in four groups with no index, no direct links, and nothing opens from a link, so the header search, the home page and the treatment pages cannot send a visitor to the exact answer.
- **How:** Give each <details> an id from a slug of the question and open it when location.hash matches. Add chips at the top for the four categories. Add an 'Open all / Close all' control and a small 'Copy link' button per question.
- **Why:** Direct answer links are what the search and 'Common questions' blocks elsewhere need, and what a receptionist can text to a patient.

#### CT6-0598 · Plain-words pass: replace 'Clinical Focus Areas', 'Browse Full Clinical Menu', 'Clinical Reach' and 11 similar phrases

`content` · impact 4/5 · effort S

- **Where:** PractitionersPage ('Clinical Focus Areas:'); PractitionerDetailPage ('Core Specialisations', 'Clinical Services', 'Credentials'); HomePage ('Browse Full Clinical Menu', kicker 'CLINICAL REACH', 'The CT6 Standard'); TreatmentDetailPage ('Clinical Approach', 'Session Focus', 'Aftercare & Recovery'); ResourcesPage ('Governance & Rights'); DashboardPage ('Health Progress'); TreatmentsPage ('criteria')
- **What:** One plain-words pass over wording not owned by #16, #17, #32 or #45: 'Browse Full Clinical Menu' to 'See all 14 treatments' (count from TREATMENTS.length), kicker 'CLINICAL REACH' to 'Find us', kicker 'The CT6 Standard' to 'How we work' or similar, 'Session Focus' to 'What a session is for', 'Aftercare & Recovery' to 'After your session', 'Health Progress' to 'Progress chart (sample)', and TreatmentsPage 'No treatments match your search criteria' to 'No treatments match. Try another word.'
- **How:** Search-and-replace in HomePage, TreatmentDetailPage, TreatmentsPage and DashboardPage; then npm run gates. None of the audits key off these strings (the journey audit looks for /Osteopathy/ and href patterns).
- **Why:** Words like 'Clinical Reach' and 'Governance' slow down patients and make a friendly clinic sound like an institution.

#### CT6-0599 · One OpeningHours component instead of four different renderings

`content` · impact 3/5 · effort S

- **Where:** HomePage ~758 (run-on 'Monday – Friday: 8am – 8pm · Saturday: …'), LocationsPage line 32 (pipe-separated), ContactPage lines ~168 and ~378 (`slice(0, 2)` drops Sunday), footer dl in App.tsx
- **What:** Each page formats the hours its own way, and Contact leaves out that Sunday is closed. Build <OpeningHours/> that reads CLINIC.openingHours and renders the same three-row table, highlighting today (Europe/London).
- **How:** Use formatClock and the existing todaysHoursNotice logic. Keep a compact one-line variant for the hero.
- **Why:** Hours are the most-checked fact on a clinic site; one table means one place to be right.

#### CT6-0600 · Email address breaks mid-word ('info@osteopathyandwellbei / ng.co.uk')

`layout` · impact 3/5 · effort S

- **Where:** ContactPage.tsx email card (`break-all`, ~178); LocationsPage.tsx (~120 and the 'Questions before your first visit' panel); footer email in App.tsx; screenshots contact-d-1, locations-d-2
- **What:** `break-all` splits the address anywhere, so it wraps as 'inf / o@osteopathy…' and 'osteopathyandwellbei / ng.co.uk'.
- **How:** Render the address as info@<wbr>osteopathyandwellbeing<wbr>.co.uk (from CLINIC.email) and use `overflow-wrap:anywhere` only as a fallback.
- **Why:** A split email address looks like a mistake and is hard for older visitors to copy or read aloud.

#### CT6-0601 · Treatments page: put the list before the stats strip (three phone screens of stat cards come first)

`layout` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx stats section (~96-121); screenshots treatments-p-1 to treatments-p-3
- **What:** On a phone the four stat cards (5.0, 2012, 14, 6) stack to three screens before the filter tabs. Move the strip below the grid, or make it one line ('5.0 from 56 Google reviews · 14 treatments · 6 practitioners').
- **How:** Reorder the sections; compress the stats to a single flex row that wraps.
- **Why:** Visitors came for treatments; the first scroll should show them.

#### CT6-0602 · Treatments page: merge the three 'not sure / ask us' sections and use plain wording

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentsPage.tsx 'Need assistance choosing?' (~301), 'Not sure which one you need? Just ask.' (~392) and 'What it costs' (~414)
- **What:** Treatments page: 'Need assistance choosing?' (~301), 'Not sure which one you need? Just ask.' (~392) and 'What it costs' (~414) all say ring or ask us, and 'Ask a practitioner' promises someone the site cannot name. Merge the calls to action into one 'Not sure which treatment? Ask us' block: phone number, 'Ask us a question' link and the fees line ('Ring {phone} for fees') as a side panel. Keep the three bullets, the Patient Spotlight review, the 'Read the Patient Guides' link and the Leave-a-review link; only the repeated asks go.
- **How:** Fold the teal block's wording into the dark block, delete the duplicate button, keep the fees section's content as a panel. Labels per #8; phone from CLINIC.
- **Why:** One clear route for hesitant visitors beats three that repeat each other.

#### CT6-0603 · Treatment pages: replace the two hollow cards ('Clinical Approach' and 'Your first appointment')

`content` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx 'Clinical Approach' card (~262-290) and the sticky sidebar (~396-464); screenshot treat-hypno-d-2
- **What:** Treatment pages: the teal 'Clinical Approach' card (TreatmentDetailPage.tsx ~262-290) repeats one sentence on all 14 pages and on non-osteopathy pages says only 'Training: Set out on each practitioner's page'. Replace it with 'Training and registration': for each provider from practitionersFor(), their published letters (Alexandra: HPD DSFH MNCH(Reg) AFSH CNHC), keeping the regulator line for osteopathy; where nobody is named, say 'Ring {phone} to ask who gives this'. The sidebar 'Your first appointment' rows belong to #23.
- **How:** Reuse p.qualifications (shown only where the person publishes letters). Do not duplicate #13's names-and-faces strip; this card adds the letters.
- **Why:** Cards that fill space but say nothing teach visitors to skip the rest.

#### CT6-0604 · Treatment pages: add 'Next treatment' and 'All 14 treatments' at the foot

`feature` · impact 3/5 · effort S

- **Where:** End of src/pages/TreatmentDetailPage.tsx; end of PractitionerDetailPage.tsx
- **What:** A page ends on reviews with no onward link, so the visitor must use the menu to compare. Add a footer row: '← Previous · All 14 treatments · Next →' and 'Other massage treatments' chips on massage pages. Add 'Next: Leon Benning →' on practitioner pages.
- **How:** Use the order in TREATMENTS and PRACTITIONERS; no new data.
- **Why:** People compare treatments or people one after another; the page should make that effortless.

#### CT6-0605 · Team page: stop duplicating the FAQ; source its four answers from data/faq.ts and link to /faq

`content` · impact 3/5 · effort S

- **Where:** src/pages/PractitionersPage.tsx FAQS array (~39-67) and the accordion (~383-459)
- **What:** The team page carries its own copy of four answers under 'Frequently Asked Questions', while the menu calls the FAQ page 'Questions'. Pick these by question from FAQS (as ResourcesPage already does), rename 'Your questions about the team', and add 'More questions' to /faq.
- **How:** Add 'How do I book an appointment?' and 'What qualifications do your practitioners hold?' to FAQS and filter by a `tags: ['team']` field.
- **Why:** Answers copied into four places drift apart, as ResourcesPage's history shows.

### New sections, pages and features

#### CT6-0606 · Make one shared 'Get urgent help instead' component and use it everywhere

`trust` · impact 4/5 · effort S

- **Where:** New src/components/UrgentHelp.tsx; faq.ts ('When should I seek urgent medical help' answer); FaqPage.tsx amber aside; ResourcesPage.tsx 'Emergency Info'; ContactPage.tsx (none today); TreatmentsPage.tsx and /new-patients beside Book buttons
- **What:** The red-flag wording exists in three drifting copies (FAQ answer, FAQ aside, Resources card) and nowhere on the Contact form or beside Book buttons. One component reads the single FAQ answer and shows 999, NHS 111 (tel:111) and 111.nhs.uk, and sits above the contact form and beside every primary booking button.
- **How:** Export the urgent-help answer from faq.ts as a constant, render it in an amber landmark with 44px tap targets; it lists symptoms already on the site and adds no new advice and no triage questions.
- **Why:** Someone with cauda equina warning signs should see the emergency route before typing a message to a clinic that is shut on Sundays.

#### CT6-0607 · Lift the safety sentences out of treatment paragraphs into a 'Before you book' callout

`trust` · impact 4/5 · effort S

- **Where:** src/data/index.ts (acupuncture, footcare, pregnancy-massage content); src/pages/TreatmentDetailPage.tsx (render above the sidebar Book Assessment box)
- **What:** The blood-thinner and bleeding-disorder warning on Acupuncture is the last sentence of a long paragraph, as are 'see your GP about foot infection' on Footcare and 'sudden swelling: midwife or GP' on Pregnancy Massage. Add a beforeYouBook?: string[] field filled with those exact sentences and show them in an amber box beside the booking button, keeping the paragraph text where it is.
- **How:** No new wording: copy the three existing sentences verbatim into the new field; add a regression check in audit-honesty that the field text still appears in content.
- **Why:** Safety information should be seen before booking, not found at the end of a paragraph.

#### CT6-0608 · Rebuild the footer legal row as a proper link list with new pages

`layout` · impact 4/5 · effort S

- **Where:** src/App.tsx lines ~1009-1037 (GOVERNANCE_DOCS row, 11px uppercase, 'PRIVACY STATEMENT' and 'COOKIE POLICY' wrap onto two lines beside 'DISCLAIMER'); src/constants.ts
- **What:** Replace the cramped 11px uppercase legal row in the footer (App.tsx ~992-1038) with a labelled <nav aria-label='Legal'> in sentence case with 44px targets linking only to pages that exist: Privacy, Cookies and storage, Accessibility, Disclaimer, Feedback and complaints. Add a Book online button and a Getting here link to the footer's clinic column, which has neither. The clinic address block stays.
- **How:** Make GOVERNANCE_DOCS internal routes (Link, not new-tab anchors) and update BOTH consumers: the App.tsx footer and ResourcesPage 'Governance & Rights'. Use min-h-11 like the footer navigation, and keep new rules inside @layer so the focus-ring audit still sees the unlayered outline.
- **Why:** The footer is where phone users look for policies, and the current links are tiny and lead off-site to pages that are empty.

#### CT6-0609 · Show 'Open now' and a proper hours table instead of a pipe-separated line

`feature` · impact 4/5 · effort S

- **Where:** src/pages/LocationsPage.tsx line 32 (hours joined with ' | '); App.tsx (todaysHoursNotice, formatClock); Contact phone card; footer
- **What:** Locations prints 'Monday – Friday: 8am – 8pm | Saturday: 8am – 12 noon | Sunday: Closed' as one wrapped line. Replace it with a three-row definition list like the footer's plus a chip computed in Europe/London from CLINIC.openingHoursSpec, worded 'Usually open now, until 8pm' or 'Usually closed now, opens 8am Monday', never a bare 'Open now'.
- **How:** Add isOpenNow() beside todaysHoursNotice() in App.tsx, refresh each minute with a cleared interval, and make the chip text (not colour alone) carry the state. When a notice from #17 is active, show that notice's text instead of the chip.
- **Why:** 'Can I ring them now?' is the most common question for a patient in pain and the answer needs no clinic input.

#### CT6-0610 · Put a visible Text size A A A control where people can find it

`a11y` · impact 4/5 · effort S

- **Where:** New TextSize control in the footer, /new-patients, /accessibility and the mobile drawer; useSettings().updateSetting('fontSizeMultiplier') in SettingsContext.tsx; today only SettingsPanel.tsx Accessibility tab (slider 80% to 150%)
- **What:** Three buttons (normal, large, largest) mapping to 1, 1.25 and 1.5 of the existing fontSizeMultiplier, with aria-pressed and a visible label 'Text size', so an older patient does not have to find the cog, open Settings and choose the Accessibility tab.
- **How:** Reuse the existing setting and the html font-size percentage in index.css (~line 527); only enlarge, so the contrast gate is unaffected, and check each new page at 150% in the audits.
- **Why:** The feature that matters most to the oldest visitors is currently buried three clicks deep.

#### CT6-0611 · Add Call, Directions, Book and Email buttons at the top of the phone menu

`feature` · impact 4/5 · effort S

- **Where:** src/App.tsx Sidebar (lines ~161-300) when isMobile; src/data/clinic.ts (directionsUrl moved from LocationsPage.tsx)
- **What:** A four-button row at the top of the drawer with 56px targets. The bottom dock has no room for Directions (its labels already collide, 'TEAM CALL', on every phone shot), and the menu is where a lost patient looks.
- **How:** Move DIRECTIONS_URL into CLINIC so the drawer, footer and Contact reuse one value; the drawer is already inert when closed and traps focus, so the new links inherit both.
- **Why:** On a phone the three things a patient needs are ring, find, book, and one of them has no button.

#### CT6-0612 · Add 'New here?' and 'Find us' cards to Home's four action cards

`layout` · impact 4/5 · effort S

- **Where:** src/pages/HomePage.tsx lines ~201-206 (Choose a Treatment and Our Treatments both link to /treatments; Recovery Tools is a sample-data preview)
- **What:** Add two cards, 'New here? Your first visit' linking /new-patients and 'Find us and when we are open' linking /locations, making three columns by two on desktop; nothing is removed, and the duplicated treatments pair can be merged into one card with two buttons.
- **How:** Extend the actions array and the grid class; keep the same card component so focus and contrast already pass.
- **Why:** Two of the four prime cards are the same link while the two questions every new patient has, where and what to expect, have none.

#### CT6-0613 · Link each practitioner to the register where they can be checked

`trust` · impact 4/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx Credentials block (lines ~286-316); src/data/index.ts (new registers field on Practitioner)
- **What:** The Credentials box says osteopaths 'must be registered... You can check the register yourself' but links only to osteopathy.org.uk. Link directly to the GOsC register search (https://www.osteopathy.org.uk/register-search/, which searches by surname) for Adrian and Leon, and to the CNHC register search (https://search.cnhcregister.org.uk/) for Alexandra, whose bio states CNHC membership. Add a row for others only when the clinic names the body.
- **How:** Add registers?: {name,url}[] to Practitioner and render 'Check the register (opens in a new tab)' with rel noopener. Do not use cnhc.org.uk/search-the-register. No registration numbers are typed unless the clinic supplies them.
- **Why:** Verifiable credentials are what separates a trustworthy practitioner profile from a claim.

#### CT6-0614 · Add New patients to the menu and footer, and move the Recovery Tools preview lower

`layout` · impact 3/5 · effort S

- **Where:** src/App.tsx NAV_ITEMS (lines ~91-103) and footer links (~923-933); new lucide icon must be added to the import block
- **What:** Insert 'New patients' second in the sidebar and footer, and move 'Recovery Tools' (labelled 'preview', sample data) below Contact; it stays reachable, just not second in line ahead of Treatments. Update the breadcrumb and page-title labels to match.
- **How:** Reorder the array, add the icon import (the build does not fail on a missing one; it crashes at runtime), and run the journey gate on desktop and phone.
- **Why:** The first thing a new patient should see in the menu is the page for them, not an unfinished tool.

#### CT6-0615 · Add an 'Other treatments at the clinic' row and previous/next to treatment pages

`feature` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx (ends with reviews, around line 393); src/data/index.ts (new related? field)
- **What:** Today each treatment page is a dead end after the reviews. Add three neutral cards (heading 'Other treatments at the clinic', no 'works well with' claims) and a Previous and Next link in the order of the Treatments page.
- **How:** related?: string[] per treatment, with massage types pointing at each other and osteopathy at sports massage and acupuncture; reuse the Treatments page card at small size.
- **Why:** A patient reading about Swedish massage who wants hot stone currently has to go back to the list.

#### CT6-0616 · List the treatments each practitioner gives, with links, on their page

`feature` · impact 3/5 · effort S

- **Where:** src/pages/PractitionerDetailPage.tsx 'Clinical Services' (lines ~249-265, plain strings); src/data/index.ts PROVIDED_BY and practitionersFor (lines ~414-429)
- **What:** Add 'Treatments Adrian gives', built by inverting practitionersFor, linking to /treatments/osteopathy, /treatments/sports-massage, /treatments/acupuncture; the existing 'Clinical Services' list stays. Treatments with no named provider simply do not appear.
- **How:** Export treatmentsFor(practitioner) from data/index.ts using the same PROVIDED_BY map, so the two directions cannot disagree.
- **Why:** The page that introduces a person should lead to what they do, as the treatment page already leads to who does it.

### Cross-cutting gaps (completeness critic)

#### CT6-0617 · Add a 'Tell us something is wrong' link with the details filled in

`trust` · impact 3/5 · effort S

- **Where:** src/components/ErrorBoundary.tsx card, the footer small print (App.tsx near line 996), Settings diagnostics tab
- **What:** A mailto link to the clinic with the subject 'Website problem' and the body pre-filled with page, build, screen size and browser name, leaving a blank line for what happened.
- **How:** Build the body from location.pathname, __BUILD_ID__, window.innerWidth and navigator.userAgent; no personal data is added.
- **Why:** When a patient says 'the website is broken' the clinic currently learns nothing about where or why.

#### CT6-0618 · Make treatment, FAQ and guide pages read well in Reader mode

`a11y` · impact 3/5 · effort S

- **Where:** src/pages/TreatmentDetailPage.tsx, FaqPage.tsx, ResourcesPage.tsx, GalleryPage.tsx
- **What:** Wrap the main reading text in one <article> with a single <h1>, real paragraphs and lists, and no words drawn by CSS; check Safari Reader and Edge Immersive Reader show the title, body and nothing duplicated.
- **How:** Open each page in both readers and fix anything missing; add a note to the markup rules.
- **Why:** Many older and dyslexic readers use Reader mode, and it is the first place a div-only layout falls apart.

#### CT6-0619 · Write the six rules every upgrade is checked against

`brand` · impact 3/5 · effort S

- **Where:** New docs/AUDIENCE-RULES.md, linked from the README and the approval sheets
- **What:** Write the six rules every upgrade is checked against in docs/AUDIENCE-RULES.md: Book and Call are visible without scrolling on 375x812 and on a 1366x768 laptop at 125% (today the desktop header shows Book but no phone number); body text is 16px or more at regular weight; tap targets are 48px with space between; one main action per screen; any new movement has a still version and respects the existing Reduce movement setting (rule applies to new work, existing films stay); every claim traces to the clinic's own words.
- **How:** Each rule names the exact check beside it (which audit, or which manual test in the approval sheet, #16). Link from the README.
- **Why:** With this many upgrades from this many people, a short shared test keeps the site coherent for older, anxious, phone-using patients.

## Wave 3: Core experience

### Home page: first impression

#### CT6-0620 · Size the headline from the hero's own width, not the viewport

`layout` · impact 5/5 · effort M

- **Where:** Home hero h1, src/pages/HomePage.tsx line 128 (text-[clamp(2.5rem,11vw,8rem)])
- **What:** Stop 'Transformative.' clipping or wrapping. Measured: at 1024x768 it is cut to 'Transformati' (11vw ignores the 280px sidebar); at 1366 and 1280 the headline wraps to three lines (h1 326px tall); at Settings > Text size 150% it is clipped to 'Transformat' because the 2.5rem floor grows with the root font size inside a 247px column. (At 320px wide it overflows its 224px column by about 30px but still lands inside the card, so it is not clipped there.)
- **How:** Put container-type: inline-size on the hero's text wrapper (the div.relative.z-10.max-w-5xl at HomePage.tsx line 113) and set the h1 to font-size: clamp(28px, 100cqw / 6.8, 8rem). cqw already measures the container's content box, so do NOT subtract the hero padding. 'Transformative.' is about 6.4em wide in Outfit, so 6.8 leaves about 6% slack. Use a px floor, never a rem floor. Replace the <br/> with two display:block spans and add text-wrap: balance. Result: about 123px at 1440, 102px at 1280, 67px at 1024, 41px at 375, 36px at 150% text. #0 adds a height term to this same clamp, so build them as one rule. If #5 splits the hero, make the text column the container.
- **Why:** The brand headline is the first thing read and is currently broken at iPad-landscape width and for the older visitors who raise text size.

#### CT6-0621 · Phone hero: bottom-weighted wash so the practitioner's face shows

`visual` · impact 5/5 · effort M

- **Where:** Home hero overlays, src/pages/HomePage.tsx lines 104-106 and img at 87-98
- **What:** On a 375px phone the left-to-right wash covers about the left half at 75% or more, so the photograph is a dark smear and the practitioner's face is half behind the badge and headline (home-p-1, p-320x568). Text runs from y=123 to y=775 of the hero, so the fix is a stacked phone hero: photograph first, text on solid dark second, not a clear top zone with text over it.
- **How:** Below sm: render the photo as its own band at the top of the hero card, height clamp(6rem, 24svh, 13rem), full brightness, with only a 40px bottom feather (bg-gradient-to-b from-transparent to-slate-950); the text block sits below on solid slate-950 and the left-to-right wash is removed under sm. Use object-[68%_center] (X only: the image is scaled to the band's height, so a Y value changes nothing). Put the 'Illustrative photograph' caption (#6) on the band. sm and up keep the current wash (or #5). The text never sits on the bright photo, so the contrast gate is unaffected. Budget and the dock are covered in #4.
- **Why:** The warm, smiling treatment photograph is the best reassurance on the page and phone visitors never see it.

#### CT6-0622 · Fix the header and hero clipping at 1024px (iPad landscape)

`layout` · impact 4/5 · effort M

- **Where:** Header src/App.tsx lines 460-678 and hero h1; sidebar default at App.tsx line 1172 area (isSidebarCollapsed)
- **What:** At 1024x768 the Book Online button spans x=943-1080 on a 1024px viewport, so about 56px is cut off (reads 'BOOK ONLIN'), and the sidebar leaves a 744px column for the page. The cause is a rigid right-hand group beside a search box fixed at 400px.
- **How:** In the Header (App.tsx around lines 474-676): left group and search wrapper min-w-0, search lg:w-[240px] xl:w-[400px]; right group shrink-0 with gap-3 xl:gap-6; hide the two vertical dividers below xl; Book link whitespace-nowrap shrink-0. Nothing is hidden and the sidebar stays expanded with its labels. Check: at 1024 the inner width is 680px and the items add up to about 633px. Acceptance: no header control crosses the viewport edge at 1024, 1100, 1180 and 1280. This is the same fix as #30 at a narrower width; build them together.
- **Why:** iPad landscape is a very common size and the main booking button is cut in half there.

#### CT6-0623 · Phone dock: no overlapping labels, bigger type, 48px targets

`a11y` · impact 4/5 · effort M

- **Where:** src/components/MobileNavDock.tsx lines 18-84
- **What:** At 320px and at Settings > Text size 150% the dock labels collide (TEAM drawn over CALL, TREATMENTS over CALL, BOOK cut to 'BOO'); even at 375 TEAM and CALL read as one word. Labels are 9px floored to 11px then scaled to 90%, about 10px.
- **How:** MobileNavDock.tsx: a 5-column grid with min-w-0 per cell, labels at least 11px (text-[0.6875rem]) without scale-90, icons 22px, each target min-h-12; the Book cell reads 'Book online' (#23) and may wrap to two lines. Below 340px wide or at 125% text size and above, swap Treatments and Team for one 'Menu' cell that opens the same drawer (they are both in it), giving Home, Menu, Call, Book. Every page stays one tap away; nothing is removed.
- **Why:** The dock is on screen for every phone visit and is the booking and calling route for older patients.

#### CT6-0624 · Phone header: show the clinic's name and emblem

`layout` · impact 4/5 · effort M

- **Where:** Header, src/App.tsx lines 474-500 and 633-676; emblem/lockup in the Sidebar at lines 203-225
- **What:** On a phone the first screen shows a hamburger, eye-off icon, a 75px search pill containing only a magnifier (at 200% zoom it reads 'Sea'), palette, bell and full screen, with no clinic name anywhere until the menu opens (home-p-1). Show the emblem and 'Osteopathy & Wellbeing' in the phone header.
- **How:** On isMobile render the Logo at 34px plus a one-line wordmark between the hamburger and the right-hand group; turn Search into a single icon button that opens a full-width search bar; move the eye-off and full-screen buttons into the menu drawer. Nothing is deleted, only relocated.
- **Why:** A visitor arriving from Google on a phone should see whose site this is, and the header is currently six unlabelled icons.

#### CT6-0625 · Make the four quick cards four different jobs

`layout` · impact 4/5 · effort M

- **Where:** Home quick-action grid, src/pages/HomePage.tsx lines 201-206
- **What:** Cards 1 and 2 ('Choose a Treatment' and 'Our Treatments') both link to /treatments, and card 1 wears a calendar icon although it does not book anything. Make them: Book online (BOOKING_URL, new tab, labelled), Our Treatments, Meet the Team, Find us and opening hours (/locations). Recovery Tools moves to a quieter text link under the cards.
- **How:** Edit the array; give the booking card the external-link icon and 'Opens in a new tab'; add a Recovery Tools text link row below with 'A preview' wording. Nothing is removed from the site; it stays in the menu.
- **Why:** Four distinct, honest choices; today two of the four are the same door.

#### CT6-0626 · Move the floating settings cog off the hero and the Book button

`layout` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx lines 258-273 (fixed bottom-28 right-4 lg:top-20 lg:right-8)
- **What:** Measured: on a 375 phone the cog (x=309-359, y=650-700) overlaps the right end of the Book button (x=48-327, y=671-775); on desktop it sits on the hero's top-right rounded corner. It floats over page content on every page.
- **How:** Desktop: a labelled 'Settings' button (cog plus word) in the header icon group where #9's width budget allows, icon-only below xl. Phone: a 'Settings' row at the foot of the drawer (#28) and a link in the footer. Keep the floating cog (40px, bottom-left above the dock) only while the header is absent: the 'Hide the menus' view and Clean View's small 'Settings' tab, so there is never a state with no way in. No script in scripts/ looks for the cog's aria-label today, but re-run the journey and focus gates.
- **Why:** Removes a collision at the most important tap target and a stuck-on look in the hero corner.

### Home page: everything below the hero

#### CT6-0627 · Treatment cards are sliced off at laptop widths; make them container-aware

`layout` · impact 5/5 · effort M

- **Where:** Home, dark 'What we treat' panel: src/pages/HomePage.tsx lines 533-580
- **What:** At 1440px the card text and the 'Read about this treatment' button overflow the card edge by about 30px (measured: card right edge 844, button right edge 872); at 1280px titles read 'Osteopa' and 'Swedish Massag'; at 1024px the text column vanishes and only photos show. The cards switch to a row on browser width, but the 280px sidebar leaves each card only about 436px.
- **How:** Tailwind 4.1 has container variants built in (src has none yet). Wrap each card (the motion.div at HomePage.tsx:535) in a plain div with className '@container h-full'; keep the card h-full inside it; change the card's lg:flex-row to @2xl:flex-row and the photo's lg:w-56 to @2xl:w-56. Make the unprefixed classes the narrow stacked layout so browsers without container queries (Safari older than 16, some older iPads) just stay stacked. Add min-w-0 to the text column, and give the photo aspect-[16/9] @2xl:aspect-auto or the stacked 980x306 banners collapse to thin strips (see #19). Test 1024, 1280, 1440, 1920 with the sidebar open AND collapsed (the container reacts to both). Re-run audit-contrast (Light and Midnight) and audit-focus.
- **Why:** Anyone on a common 1280-1440px laptop currently sees cut-off words on the page's main treatment cards.

#### CT6-0628 · Feature one card per discipline, not Osteopathy plus three massages

`content` · impact 5/5 · effort M

- **Where:** Home treatments panel: src/pages/HomePage.tsx line 534 (`TREATMENTS.slice(0, 4)`)
- **What:** The four featured cards are Osteopathy, Swedish Massage, Therapeutic Full-Body & Back Massage and Thai Oil Body Massage. Acupuncture, hypnotherapy, foot care and sports massage never appear, though the hero and the panel intro promise them.
- **How:** Pick by id: osteopathy, sports-massage, acupuncture, hypnotherapy, footcare (all exist in TREATMENTS). The sixth tile is 'More treatments': list the other nine titles from TREATMENTS (minus the five picked), each a link to /treatments/:id, so Swedish, Therapeutic and Thai Oil Body Massage stay reachable from Home, with one 'See all' link owned by #50. Needs #38 at the same time, because '2 of 14' becomes false once the cards are not the first four.
- **Why:** A visitor looking for acupuncture or foot care currently finds no sign of it on the home page.

#### CT6-0629 · Add a real reviews strip: 16 verified reviews exist, Home shows one

`trust` · impact 5/5 · effort M

- **Where:** Home, new block after the team section (or before the closing banner); data in src/data/reviews.ts
- **What:** Add three review cards (Bob Eager, karen kendall, angela smith: none names a practitioner or a condition) under a line '5.0 on Google from 56 reviews', with 'Read them on Google' and 'Leave a review' (REVIEWS_SOURCE.writeUrl). Today the only social proof is one floating quote.
- **How:** Select with REVIEWS.filter(r => r.practiceWide) and drop Derek Harris ('chiropody' is the protected-title wording reviews.ts says to avoid): that leaves angela smith, karen kendall and Sharon Moon, none naming a practitioner or condition, and Bob Eager stays in the floating card. Render quotes verbatim (CSS capitalize on the author name only). Header '{REVIEWS_SOURCE.rating} on Google from {REVIEWS_SOURCE.count} reviews'. Until #37 is done label the link with the existing REVIEWS_SOURCE.label and keep 'Leave a review' on writeUrl; do not say 'Read them'. md:grid-cols-3, quote in font-display on a paper surface.
- **Why:** Real patient voices are the strongest reassurance for a nervous first-time visitor.

#### CT6-0630 · Give each treatment card its own facts instead of four identical lines

`content` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 24-31 (TREATMENT_FACTS) and lines 564-570
- **What:** Every card repeats 'Book online / Or call 01227 366473 / 180 High Street, Herne Bay / Open Monday to Saturday' in 10px capitals: sixteen identical lines and nothing about the treatment. 'Book online' and 'Or call' look like links but are plain text.
- **How:** Per card show the first three of t.conditions ?? t.whoFor ?? t.techniques (massages have techniques and sessionFocus, not lists), verbatim, under an honest label such as 'The clinic lists:'; add 'With ...' from practitionersFor(t.id) and omit it when empty. Then add one real row under the grid: 'Book online' (BOOKING_URL, new tab icon) and 'Call 01227 366473' (tel:). Remove TREATMENT_FACTS and its four icons once replaced.
- **Why:** Cards start to say something useful about each treatment and get much shorter on phones.

#### CT6-0631 · Fill the empty right half of 'Where to find us' with a directions panel

`layout` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 752-818; reuse DIRECTIONS_URL from src/pages/LocationsPage.tsx line 20
- **What:** The location card is the only child of a two-column grid, so the right half of the section is blank at every width above 768px (home-d-11, home-d-12). Fill it with the address in large type, a 'Get directions' button, a 'Copy postcode' button (try/catch clipboard with a toast) and the emblem-close.jpg backdrop the Locations page already uses.
- **How:** Move DIRECTIONS_URL into src/constants.ts so both pages share it; link only, with no map iframe, so there is no third-party request and no CSP change.
- **Why:** Removes the biggest hole on the page and puts the visit-planning tools next to the address.

#### CT6-0632 · Stop practitioner names covering faces; align captions across the row

`layout` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 465-481; optional `imageFocus` field in src/data/index.ts Practitioner
- **What:** The chip, a two-line name and the role overlay the lower face (Adrian's chin, Clare's neck; at 1024px the chip sits on the face) and sit at different heights per card because names and roles wrap differently (hover-team.jpg). Leon's shirt print shows through.
- **How:** Move the caption beneath the photo on a solid bg-slate-950/90 strip with min-h-[7rem] (also makes the text measurable by audit-contrast, which currently skips text over photos). Name text-xl line-clamp-2 (text-lg below 640px so 'Magdalena Lius-Youard' fits a 2-column phone grid); portrait aspect-[4/5], gap-3 on phones. Add an optional imageFocus string to Practitioner in src/data/index.ts and apply it as object-position (Keri's source is 1267x2048, Leon's shirt print shows). Re-run audit-contrast and audit-focus.
- **Why:** Faces are the point of a team section; captions should not hide them.

#### CT6-0633 · Merge the two near-identical dark CTA panels into one closing block

`layout` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 820-858 ('Talk to us first') and 861-934 ('Ready when you are')
- **What:** 'Talk to us first' (Ask us a question / Book an appointment) is followed about 800px later by 'Ready when you are' (Book an appointment / Talk to us first): the same two actions twice, reversed, in two dark panels (home-d-12 to home-d-14).
- **How:** One banner that keeps both headline messages ('Talk to us first' as its supporting copy), three actions: Book online (primary), Ask us a question, Call 01227 366473 (tel:); keep the hours, postcode and GOsC strip. No text or action is lost.
- **Why:** Less repetition and about 900px less phone scrolling, with a clearer final decision.

#### CT6-0634 · Answer the first three patient questions on Home from the FAQ

`content` · impact 4/5 · effort M

- **Where:** New block before the closing banner; data in src/data/faq.ts
- **What:** Home never answers 'Do I need a GP referral?', 'What happens at a first appointment?' or 'What should I wear?', although FAQS already holds them.
- **How:** Show those three questions with their full answers (all are short) or the first two sentences, always visible, no toggle; pick by exact q string with the same pattern as ResourcesPage RESOURCE_QUESTIONS so a renamed question drops out instead of going stale. 'Read the full answer' and 'See all {FAQS.length} questions' go to /faq (ScrollToTop resets to the top, so there is no deep link).
- **Why:** Older and first-time patients decide to book on exactly these answers.

#### CT6-0635 · Sentence case for sentence-like labels; keep capitals for two-word eyebrows

`a11y` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx: facts lines 27-30, roles/captions 479 and 484, buttons 279, 392, 572, 599, 676, features 795, band captions 920-930
- **What:** Phrases such as 'OPEN MONDAY TO SATURDAY', 'READ ABOUT THIS TREATMENT', 'OSTEOPATH & SPORTS SPECIALIST' and 'MONDAY - FRIDAY . SATURDAY 8AM - 12 NOON' are set in black-weight capitals with 0.2-0.3em tracking, which slows reading, especially for older eyes.
- **How:** Drop `uppercase tracking-widest font-black` on these, use `font-semibold tracking-normal` at 14px or more; leave capitals only on two-word eyebrows.
- **Why:** Plain sentence case is measurably easier to read for older patients.

### Treatments overview page

#### CT6-0636 · On phones, turn the 510px cards into compact picture-left rows

`layout` · impact 5/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx card markup (Link > div, aspect-[16/10] image block, p-7, mb-8)
- **What:** On a 375px phone each card is about 477 to 510px tall, so the 14 cards stack to roughly 7,000px of scrolling. Below md, lay each card out as a row: a 112px square thumbnail on the left, then title, the full description and a visible arrow. Keep every word of the description and the link. Tablet and desktop keep the large cards.
- **How:** Use flex-row below md with a w-28 aspect-square image, p-4 and a smaller gap; keep h3 and p unchanged, remove the 'Read about' footer border on phones and show the arrow instead. Combine with the description fix so nothing is truncated.
- **Why:** An older visitor on a phone can scan all treatments in about three screens instead of nine.

#### CT6-0637 · Shorten the desktop hero so the filter bar shows in the first screen

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx <header> (p-12 md:p-24, text-8xl h1, space-y-8)
- **What:** At 1440x900 the hero is 610px tall and the tab and search bar starts at about y=1170 (610px of hero plus four stat cards of roughly 290px), so the first screen shows no treatment and no way to filter. Tighten the hero and let #4's compact stat strip follow it, so the bar lands in the first screen.
- **How:** Hero: md:p-14 instead of p-24, h1 'Our treatments' on one line at md:text-7xl, intro on at most two lines, min-h about 360px; keep the photo and gradient. Do not move the bar above the stats; #4 keeps them between hero and list. Re-run npm run contrast over the photo.
- **Why:** Visitors who came to find one treatment reach the list on the first scroll.

#### CT6-0638 · Group the All view under headings, using the clinic's own massage groups

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx grid; category helpers inCategory/CATEGORIES
- **What:** Fourteen cards run on, ten of them massage, so acupuncture, hypnotherapy and foot care sit three rows down. In the All view only, group the cards under full-width headings in this order: Osteopathy; Massage, with the clinic's three groups as sub-headings (Swedish massage; Sports massage; Alternative massage therapies); Acupuncture; Hypnotherapy; Foot care. The clinic's own alternative-massage-therapies page covers exactly Therapeutic Full Body and Back, Thai Oil, Digestive, Pregnancy, Natural Face Lift, Indian Head, Thai Foot and Hot Stone, so the grouping traces to its site.
- **How:** Add a group field per treatment (or derive it from #44's category field). Render col-span-full headings (real h2/h3, see #35) with scroll-mt-28 inside the existing grid. The tabs keep filtering exactly as now, so they do not become scroll links, and filtered views stay flat. Each single-card group leaves two empty slots in its row; accept that, or show the group as a small label above the card instead of a heading.
- **Why:** The page gains a map, and the lower treatments are findable.

#### CT6-0639 · Merge the two 'not sure which treatment?' sections into one

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx 'Need assistance choosing?' panel and the teal 'Not sure which one you need? Just ask.' panel
- **What:** Two full-width panels in a row, 'Need assistance choosing?' (dark) and 'Not sure which one you need? Just ask.' (teal), say nearly the same thing and together add about 900px on desktop and 1,000px on phone. Merge them into one panel without losing any wording.
- **How:** Keep the dark panel with the review spotlight on its right. Carry the teal panel's sentence ('Tell us what hurts and how long it has been going on. A practitioner will tell you whether we can help, and say so plainly if we cannot.') into the dark panel's intro, and its 'Ask a practitioner' link to /contact in the dark panel's action row beside 'Book online' and 'Read the Patient Guides'. Apply #12's wrapping fix to that row, and #31's heading tweak to whichever headline stays. Then delete the teal section.
- **Why:** Less repetition and one obvious next step.

### Treatment detail pages

#### CT6-0640 · Fill the empty teal Clinical Approach card with a first-visit outline

`layout` · impact 4/5 · effort M

- **Where:** 'Clinical Approach' card, TreatmentDetailPage.tsx lines 262-290
- **What:** The teal card stretches to match the list beside it, leaving about 490px of empty teal on Osteopathy and 300px on Hypnotherapy; on the 13 non-osteopathy pages its credential line reads 'Training: Set out on each practitioner's page'.
- **How:** Set the grid to items-start, retitle it 'How we work with you', show a three-step 'Your first visit' only where the data has the steps (Osteopathy: case history, examination, explanation and plan before treatment, from the FAQ page's answer), and replace the Training line with each provider's qualifications string (e.g. Alexandra: HPD DSFH MNCH(Reg) AFSH CNHC).
- **Why:** The card says something concrete instead of padding out a row.

### Practitioner pages

#### CT6-0641 · Shrink the team hero and show six faces above the fold

`layout` · impact 5/5 · effort M

- **Where:** /practitioners hero header; src/pages/PractitionersPage.tsx lines 136-167 (and the first card images, line 226)
- **What:** The hero is 613px tall on desktop and 676px on a phone, so the first practitioner card starts at y=1071 (desktop) and y=1390 (phone): a page called 'Meet the practitioners' shows nobody on the first screen. Cut the hero to about 300px and put the six portraits (round, each linking to its profile, name beneath) inside it.
- **How:** Change p-12 md:p-24 to p-6 md:p-10 and h1 md:text-8xl to md:text-6xl; replace the repeated subhead ('Meet the practitioners at the Herne Bay clinic') with '{PRACTITIONERS.length} practitioners, one clinic at 180 High Street. Choose by what you need, or meet each person first.'; map PRACTITIONERS to 64-88px Link avatars in the hero's right half (3x2 grid under the heading on phones) and keep emblem-field.jpg as background texture; set loading='eager' on the first three card images once they are above the fold.
- **Why:** Visitors see real people the moment the page opens, and on a phone the filters and first card arrive a full screen sooner.

#### CT6-0642 · Rebuild the phone profile top: face, name, Call and Book together

`layout` · impact 5/5 · effort M

- **Where:** /practitioners/:id on phones; PractitionerDetailPage.tsx lines 82-154
- **What:** On a 375px phone the name sits above a full-width 343x428 photo, so the Call/Email card starts about 950px down and the About text about 1,160px down: more than a screen of scrolling before the visitor reads anything about the person. (The dock already carries Call and Book, so the buttons are reachable; the fault is page order and photo size.) Put a compact header first: a small portrait beside the name, role and qualification letters, then About, with the large portrait kept further down so nothing is lost.
- **How:** Turn the aria-hidden md:hidden name block (PractitionerDetailPage.tsx 82-85) into a real compact header: 104x130 rounded portrait left, name, role and qualifications right. Keep the sr-only h1 in the right column as the one h1 (never two). Keep the full 4:5 photo from md up; on phones show it again lower down (same src, so no extra download) at the top of the About card. Do not add Call/Book buttons beside the dock. Re-run audit-contrast and audit-focus on a phone profile.
- **Why:** Older patients on phones can ring or book without scrolling past a screen-sized photo.

#### CT6-0643 · Give phones a compact practitioner card (about 300px, not 800px)

`layout` · impact 4/5 · effort M

- **Where:** Team page below sm; PractitionersPage.tsx card markup lines 222-267
- **What:** Each card is 799px tall on a phone, so six cards plus hero and filter make a 12,765px page. Below sm lay the card out horizontally: 104x130 photo left; name, role, qualification, summary and the chips right; one full-width 'View profile' row. Nothing is removed.
- **How:** max-sm:flex max-sm:gap-4 on the inner wrapper, photo max-sm:w-[104px] max-sm:shrink-0 keeping aspect-[4/5]; keep every chip; the current full card stays at sm and up.
- **Why:** Two or three people per screen instead of one makes the team scannable on a phone.

### Guides, films and resources

#### CT6-0644 · Group the 38 guides by problem with jump chips and headings

`layout` · impact 5/5 · effort M

- **Where:** Gallery page, grid: src/pages/GalleryPage.tsx (GUIDE_TOPICS ~27, grid ~239-308)
- **What:** The grid is one unbroken wall in which about 13 of the 38 are sciatica-related, so a patient looking for 'knee' or 'neck' scans 10 rows. Extend GUIDE_TOPICS with a group per guide and render section headings (Sciatica and back, Neck, head and desk work, Knees, feet and ankles, and so on) with a row of anchor chips above. Everything stays visible by default, nothing is hidden behind a filter.
- **How:** Change the map to {topic, group}; derive chips and counts from the data so an empty group is structurally impossible (the EMPTY-TAB LAW in the project notes); sections get scroll-mt-28 so the sticky header does not cover the heading.
- **Why:** Patients find their problem by reading headings instead of squinting at 38 thumbnails.

#### CT6-0645 · Replace the icon-only viewer buttons with a labelled bottom bar

`layout` · impact 4/5 · effort M

- **Where:** Gallery guide viewer: src/pages/GalleryPage.tsx (buttons ~366-382)
- **What:** Close, Download and Rotate are bare 28px white icons in the top corner (plus tiny 'R' hint in a tooltip) and the viewer shows no guide name at all, only a counter. Move to a bottom bar: Back, Next, Save, Turn, Close, each 48px high with a word under the icon, and show the guide's topic and 'Guide 7 of 38' above it, honouring env(safe-area-inset-bottom).
- **How:** fixed bottom-0 inset-x-0 flex with five buttons (icon + text-xs label); chevrons get bg-slate-950/70 rounded-full so they stay visible over cream artwork.
- **Why:** Each control says what it does and sits where a thumb reaches.

#### CT6-0646 · Show a few real guides on Resources instead of one lonely card

`layout` · impact 4/5 · effort M

- **Where:** Resources page, 'Patient guides' section: src/pages/ResourcesPage.tsx (~169-226), src/data/resources.ts PDFs
- **What:** The Resources 'Patient guides' section is one half-width card with a 10px 'Open the guide' label and a pale download arrow (slate-200 on white, about 1.2:1) that promises a download: the link just opens the raw image in a new tab with no site around it. Add a row of small thumbnail tiles under 'A few guides to start with' (never 'most popular'), keeping the existing guide 57 as the first tile and adding a headache, a knee and a desk-neck guide. Each opens the viewer through a deep link (needs #21). Fix the 10px label and the misleading arrow.
- **How:** A GUIDE_STARTERS list of file ids in src/data/resources.ts (it includes the id of the current PDFs entry); ResourcesPage renders each thumbnail with its topic, read from GUIDE_TOPICS (move that map to a shared data file instead of importing it from the page) and links with <Link to={`/gallery?guide=NN`}>. Keep 'See all N illustrated guides'.
- **Why:** Patients see what the guides are and stay inside the site.

#### CT6-0647 · Cut the grid's image weight with 400px thumbnails

`perf` · impact 4/5 · effort M

- **Where:** Gallery tiles: src/pages/GalleryPage.tsx (~290), new public/images/thumbs/
- **What:** Each tile downloads the 788x1400 file (about 95KB) to draw it 240px wide on desktop and 144px on a phone, so the page pulls about 3.5MB for 38 tiles. Generate 400px-wide WebP thumbnails (about 25KB), use srcSet/sizes, and load the first four eager with fetchPriority high; also drop the needless layout props and cap the 0.1s x 38 stagger.
- **How:** ffmpeg -vf scale=400:-1 per file; <img srcSet="thumbs/gallery-NN.webp 400w, gallery-NN.webp 788w" sizes="(min-width:1024px) 240px, 46vw">; remove layout from motion.div/motion.figure; staggerChildren 0.03.
- **Why:** A metered phone downloads about a quarter of the data and the first row appears at once.

#### CT6-0648 · Add 'On this page' chips and anchors to Resources

`layout` · impact 4/5 · effort M

- **Where:** Resources hero and sections: src/pages/ResourcesPage.tsx (~155-165, section tags), src/components/ScrollToTop.tsx
- **What:** The Resources hero's right half is empty and the page has no anchors (no id attributes anywhere). Add 'On this page' chips, with a count only where the section really shows that many things: 'Films (4)' and 'Questions (5)', derived from VIDEOS and the FAQ list, plus 'Guides' and 'Emergency numbers' with no count (the Guides section shows one card and a link, so '38' would mislead).
- **How:** id plus scroll-mt-28 on each section and on the emergency aside in ResourcesPage.tsx; the chips are plain <a href="#films"> (same-page hash links already scroll natively and ScrollToTop only reacts to pathname). Add a location.hash branch to src/components/ScrollToTop.tsx only for links arriving from another page, e.g. <Link to="/resources#emergency">: the page is lazy-loaded, so retry on the next frame until the element exists.
- **Why:** Phone visitors reach a section in one tap instead of scrolling 6,200px.

### Locations, Contact and FAQ

#### CT6-0649 · Find the Clinic: one wide two-panel card instead of a lone third-width card

`layout` · impact 5/5 · effort M

- **Where:** /locations, card grid; src/pages/LocationsPage.tsx lines 24-43 (LOCATIONS array) and 62-142 (`lg:grid-cols-3`)
- **What:** The single clinic sits in a 3-column grid, so at 1440px it is a 328px card at the left with two empty thirds beside it (half the row empty at 768px; offset under the centred heading at 1920px). Make one wide card: details on the left (name, address, hours, phone, email, Directions), map or photo on the right, stacking on phones.
- **How:** Delete the one-item array and `.map`; use `grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-8` inside a `max-w-5xl mx-auto` wrapper, with the right panel `min-h-[320px]` ready for the map/photo items below.
- **Why:** The page whose only job is to show one address currently looks unfinished and lopsided on every wide screen.

#### CT6-0650 · Locations: replace the decorative emblem tile with real first-visit answers

`content` · impact 4/5 · effort M

- **Where:** /locations dark panel; src/pages/LocationsPage.tsx lines 200-219 (emblem-field.jpg at 50% opacity, rating badge)
- **What:** Locations dark panel: put real first-visit answers in the right half instead of a faded logo tile with a half-hidden '5.0' badge. Show three questions from faq.ts ('What happens at a first appointment?', 'What should I wear?', 'Do I need a referral from my GP to see an osteopath?') as native expandable items with a 'More questions' link. Keep the emblem field as a faint backdrop behind them so nothing is taken away. Move the rating to a normal text link under the buttons.
- **How:** Pick by question with `FAQS.find((i) => i.q === ...)`, the same method as ResourcesPage's RESOURCE_QUESTIONS, so answers cannot drift. Render with <details>/<summary> using the existing `focus-inset` class; use the shared accordion if #47 lands. The page stops fetching emblem-field.jpg only if the backdrop is dropped; the file stays for the wallpaper either way. Recheck the 4.5:1 contrast gate for text over the dark panel.
- **Why:** The panel is headed 'Questions before your first visit?' but currently offers a picture instead of answers.

#### CT6-0651 · FAQ answers: larger, heavier, shorter paragraphs, real lists

`a11y` · impact 4/5 · effort M

- **Where:** /faq answers; src/pages/FaqPage.tsx line 96 (`text-slate-600 font-light`, 16px); src/data/faq.ts (`a: string`)
- **What:** Answers of 60-90 words are one grey, thin-weight paragraph, the weakest text on the site for older readers. Use 17-18px, weight 400, slate-700, a 65ch measure, and let `a` be `string | string[]` so long answers split into short paragraphs and the four urgent symptoms become a real list; wording unchanged.
- **How:** Render arrays as separate `<p>`/`<ul>`; JSON-LD joins the pieces so the markup still matches the visible text.
- **Why:** This is the content people actually came to read.

### Recovery Tools page

#### CT6-0652 · Start sliders as 'not set' so no unentered reading is printed

`trust` · impact 5/5 · effort M

- **Where:** 'How far your neck moves' sliders, summary slip, print sheet and note; src/pages/DashboardPage.tsx lines 102-104, 206-210, 718-781, 896-930, 1216-1221
- **What:** The three sliders begin 'not set' (grey thumb at the midpoint, readout 'Not set yet'). A reading exists only after the visitor moves or presses that slider. Unset ones print as 'not entered' on the sheet, note, summary slip and stage pop-up, and the movement score shows a dash until both angle sliders are set. The advice block stays in place but shows a neutral line ('Set the sliders to see a guide') instead of grading the defaults; the high-discomfort wording appears only once pain has been set.
- **How:** Change the three useState numbers to number|null and render value={val ?? midpoint} with a muted class until set. Mark a slider as set on onChange AND on pointerdown/keydown: a native range input fires no change event when the thumb is pressed without moving, so someone whose true answer is the midpoint could never set it. Update every consumer: bioScore and advice (lines 229-240), stage pop-up (545-549, 581), summary slip (912-920), note text (208-210), print copy (1218-1220) and the aria-valuetext strings. Use 'not entered' where there is no value.
- **Why:** Verified: pressing 'Make my summary' without touching anything shows Looking down 65, Turning 55, Pain 4 out of 10, which the visitor never entered, and the same numbers print on a sheet handed to a practitioner.

#### CT6-0653 · Live paper preview of the sheet replaces the 'Make my summary' receipt

`layout` · impact 5/5 · effort M

- **Where:** Summary section; src/pages/DashboardPage.tsx lines 830-1023
- **What:** Show the printable sheet at all times as a white paper-style card that updates as the visitor types, with the notes box above it in reading order and 'Print my summary' as the one main button. 'Make my summary' becomes that Print button and 'Clear' becomes 'Start again' (the single reset defined here and reused by #40).
- **How:** Build one SheetPreview component and render it twice: visibly in the page, and portalled into body for print (PRINT_CSS hides every other child of body, so the on-screen copy cannot be the print copy). Delete the AnimatePresence swap, triageReport state and focusOnMount; compute the 'Made on' date at render. Note the side effect: today an ordinary Ctrl+P without a summary prints the page; with an always-present sheet it prints the sheet. That is better, but it makes #42's print banner unnecessary, so choose one. Effort is L rather than M.
- **Why:** Today the Make button only reveals a dark monospace 'slip' that looks nothing like the page that prints, sits above the notes it will include, and swaps a 350px button for a 390px card so the layout jumps.

#### CT6-0654 · Slider restyle: 28px thumbs, thicker filled track, big value readout

`a11y` · impact 5/5 · effort M

- **Where:** The three range inputs; src/pages/DashboardPage.tsx lines 724-781 plus a new .range-calm block in src/index.css
- **What:** Give every slider a 28px thumb with a white ring, a 12px rounded track that fills up to the thumb, a 44px tall touch area, and show the value as a 24-28px bold pill above the track instead of 14px mono text at the far right.
- **How:** Add ::-webkit-slider-thumb, ::-moz-range-thumb, runnable-track and range-progress rules for a .range-calm class, with appearance:none, and a --pct variable set from React for the fill. REMOVE h-2, bg-slate-100, rounded-lg and accent-* from the three inputs (lines 732, 753, 774): utilities sit in a later layer than components and would win. The unlayered focus ring wins regardless of layer, so no special placement is needed for it. Keep value text at 4.5:1 or better.
- **Why:** Measured: the tracks are 8px high with the browser's default small thumb and the readout is a 14px mono number a finger covers; for older visitors the sliders are the whole point of the page.

### Header, search, toasts, breadcrumbs

#### CT6-0655 · Phone search: a tap opens a full-width sheet with readable results

`layout` · impact 5/5 · effort M

- **Where:** Top bar on every page at phone width; src/App.tsx Header() search wrapper (about L506-631)
- **What:** Below 768px (not 640: the search is still 76-80px wide at 640 and 700) the search field is squeezed to a 76px icon pill and its result list is 76px wide ('Osteopa' cut off). Replace it with a 44px 'Search' icon button; a tap opens a full-width sheet directly under the bar with a 16px input, a visible 'Cancel' button and full-width result rows at least 52px tall. The desktop field is unchanged.
- **How:** In Header() (src/App.tsx L506-631) render the icon button below md and the existing field from md up. On tap set searchSheetOpen and mount a panel with absolute/fixed inset-x-0 top-full (inside the header, whose backdrop-blur makes it the containing block, so full width works only while the header spans the viewport). It holds the same input plus the same contentMatches and filteredCommands. Pull the result rows into one shared component so both layouts render identically. Autofocus the input, close on Cancel, Escape, choosing a result or a route change, and return focus to the icon. aria-label the icon 'Search treatments, people and questions'.
- **Why:** A patient on a phone cannot currently read a single search result, yet finding 'my problem' is the main reason to search.

#### CT6-0656 · Move the floating settings cog out of the page content

`layout` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx (L267-276, fixed top-20 right-8 / bottom-28 right-4); every page
- **What:** The floating cog sits over page content and covers real controls (LEARN MORE, practitioner cards, FAQ questions, film play buttons). From 1280px up give Settings a gear button in the top bar's right cluster. On phones and below 1280px keep a floating button but make it smaller (40px) and add a 'Settings' row to the foot of the menu drawer as a second route.
- **How:** Render the same open-settings trigger in the header cluster at xl and hide the floating cog from xl up (SettingsPanel.tsx L267-276). Keep the 'open-settings' event, the Clean View 'Settings' tab and Ctrl+, unchanged. In immersive mode the floating control must remain available. Re-run the hit-test sweep after.
- **Why:** Nothing is removed; it simply stops hiding the things visitors came to press.

#### CT6-0657 · Search as a proper combobox with a spoken result count

`a11y` · impact 3/5 · effort M

- **Where:** src/App.tsx search input (L516-549) and results container (L550-630)
- **What:** The search input has no role, aria-expanded or aria-controls, the field is not inside a search landmark, and nothing is announced when results appear. Do the low-risk parts: a role='search' wrapper, aria-expanded and aria-controls on the input, and a visually hidden polite line such as '6 results. Press the down arrow to move through them.' Only adopt role='combobox'/listbox if the arrow-key code is reworked to keep focus in the input.
- **How:** Use a <div role='search'> (not a <form>, which submits on Enter) around the field; give the results container an id for aria-controls; update a sr-only role='status' line from the same contentMatches and filteredCommands counts, including 'No results'. Keep the current focus-into-rows behaviour unless doing the full combobox rework, then re-run audit-focus.
- **Why:** Screen-reader users can then use the search at all.

#### CT6-0658 · Compact toast: smaller card, title plus message, thin progress line

`visual` · impact 3/5 · effort M

- **Where:** src/components/ToastSystem.tsx card markup (L138-205)
- **What:** A one-line message becomes a 440x161px card: p-6, a 56px black icon disc, rounded-[2.75rem], 20px bold text and an 8px black progress bar, with the 'Note' tag competing with the message. Make it 380px at most, p-4, rounded-2xl, a 36px tinted icon, a bold title with a normal 16px body, and a 3px progress line in the type colour.
- **How:** Add an optional title to showToast(message, type, { title }), restyle the card, keep a 44px dismiss target, and make 'info' teal-tinted rather than black.
- **Why:** A message should inform without taking over a corner of the screen.

### Side menu, mobile dock, footer

#### CT6-0659 · Dock: 'Team' and 'Call' overlap and collide on common phone widths

`layout` · impact 5/5 · effort M

- **Where:** Bottom dock on phones, src/components/MobileNavDock.tsx
- **What:** Stop 'Team' and 'Call' overlapping in the phone dock by making each label narrower and the row unable to overlap: sentence-case 11px labels with normal letter-spacing, tighter link padding, and no forced equal columns.
- **How:** Measured at 375px: Home 52px, Treatments 99px, Team 52px, then Call starts 13px inside Team (28px at 360, 44px at 344). Do NOT use grid-cols-[1fr_1fr_1fr_1fr_1.5fr] with 12px labels: sentence-case 'Treatments' is 66.1px at 12px and 60.6px at 11px, but an equal column in the 323px pill is 58.7px at 375, 56px at 360 and 48.7px at 320, so it overflows again. Instead keep the flex row in src/components/MobileNavDock.tsx and change the three label spans to 'text-[11px] font-semibold normal-case tracking-normal' (drop 'uppercase tracking-wider scale-90'; text-[11px] is in the rem-remap list in index.css, so it still follows Settings > Text size). Today's tracked capitals make 'Treatments' 77.4px, so this saves about 17px a label. Give the page links 'px-1', make the action group 'shrink-0' instead of 'flex-1 min-w-0', use 'justify-between', and below 380px change left-4/right-4 to left-2/right-2. Natural widths (about 253px plus separator and gaps) then fit from 344px up; at 320px also drop the separator. Re-run the width probe at 320/344/360/375/390/412.
- **Why:** At 360px, the most common Android width, the labels read 'TEAL' and two tap targets overlap, which older patients will misfire.

#### CT6-0660 · At 150% text size the dock overlaps itself; give it a two-row layout

`a11y` · impact 4/5 · effort M

- **Where:** Bottom dock when Settings > Text size is 130% or more; src/components/MobileNavDock.tsx, SettingsContext fontSizeMultiplier
- **What:** When the text size is 130% or higher the dock becomes two rows: Call and Book online as two big buttons on top, Home, Treatments and Team underneath. Below that size it stays one row.
- **How:** Captured at 375px with fontSizeMultiplier 1.5: 'TREATMENTS', 'CALL' and 'TEAM' print on top of each other and BOOK is clipped at the pill edge. Read useSettings() in the dock; when >= 1.3 render grid-cols-2 for actions then grid-cols-3 for pages, labels 14px; publish the dock height as --dock-h for footer clearance. (A CSS media query cannot detect the root font size, so this must be JS.)
- **Why:** The patients who most need big text are the ones who get an unusable dock.

### Entrance, opening film, screensaver

#### CT6-0661 · Stop the phone idle-screen strip covering the instruction

`layout` · impact 4/5 · effort M

- **Where:** Control strip: src/components/Screensaver.tsx lines 315-392, phones
- **What:** At 375px the three mode chips wrap onto three rows (strip 156px tall in Guides, about 270px in Films) and sit over 'Touch the emblem to continue' and the lower emblem. Make Guides, Geometry and Films fit on one row at 320 and 375px, put the pattern or film controls on a second wrapping row, and keep the emblem group clear of the strip.
- **How:** Compact chips on phones (px-3, tracking-wider, icon plus short label), flex-wrap with smaller gaps, bottom offset max(1rem, env(safe-area-inset-bottom)), and bottom padding on the emblem container equal to the strip's height (measure with ResizeObserver or a CSS variable). No horizontal scrolling. Build the same two-row structure as the desktop strip item (#32) so one layout serves both.
- **Why:** On a phone the strip currently hides the one instruction and part of the way out.

#### CT6-0662 · Make the door fit 768px laptops and landscape phones

`layout` · impact 4/5 · effort M

- **Where:** src/components/IntroPage.tsx (spacing classes; place() lines 192-220); @custom-variant short-screen in src/index.css line 293
- **What:** The door is 899px tall at 1366x768 and 1280x720, so the logo is half cut off and the Background chips sit below the fold; on an 812x375 landscape phone 'Enter to begin' sits at y=580 and is never on screen.
- **How:** Add a custom variant for max-height 800px beside short-screen in index.css and tighten the door there: h1 text-5xl, card padding p-4, smaller gaps, quote panel h-20, logo about 64px. For very short screens (max-height 500px) reuse the pinned bottom button bar from #0 instead of changing place(). Leave the innerWidth < 640 early return alone. Style the scroller with scrollbar-width: thin and a slate thumb.
- **Why:** 1366x768 is the most common Windows laptop and it currently gets a clipped door.

#### CT6-0663 · Use small thumbnails for the door and idle-screen artwork

`perf` · impact 4/5 · effort M

- **Where:** src/components/IntroPage.tsx lines 249-251 and 341-366; src/components/Screensaver.tsx lines 220-250; src/data/images.ts; public/images
- **What:** Door tiles are 190-340px wide but load the full 788x1400 guides (measured 13 images and 1.33MB on a phone), and the idle screen loads up to 26. Use roughly 320px-wide webp thumbnails of about 15KB in both places, made only for guides that are currently shown.
- **How:** Run a one-off ffmpeg or sharp script kept in scripts/ and commit the output to public/images/thumbs/gallery-NN.webp (no new build dependency). Derive THUMBS from GALLERY_IMAGES by mapping each shown path to its thumb, so withheld guides can never appear. Under navigator.connection.saveData or the calm flag draw only four tiles.
- **Why:** It removes about a megabyte from the door on a phone before anyone has pressed a button.

#### CT6-0664 · Re-encode the 3.5MB opening film, with a smaller phone version

`perf` · impact 4/5 · effort M

- **Where:** public/video/intro.mp4 (3,457,540 bytes, 1920x1088, 8s); src/components/IntroVideo.tsx line 142
- **What:** public/video/intro.mp4 is 3,457,540 bytes at 1920x1088 (about 3.3Mbps video for mostly flat teal gradients). Re-encode to 1920x1080 at about CRF 26 and add a 1280x720 version for narrow screens.
- **How:** ffmpeg -i intro.mp4 -vf scale=1280:720 -c:v libx264 -crf 27 -preset slow -c:a aac -b:a 64k -movflags +faststart intro-720.mp4, and the same at 1080 for desktop (the original is already faststart). Choose the file in IntroVideo.tsx with window.matchMedia('(max-width: 899px)') (and saveData) when the film opens, not with media attributes. Do the trim in item #43 and, ideally, the corrected end card from #1 in the same pass, from the source project if the clinic has it.
- **Why:** Roughly two megabytes less on a phone before the visitor sees the site.

### Settings panel and personalisation

#### CT6-0665 · Text size at 150% breaks the sidebar, hero, header and phone dock

`a11y` · impact 5/5 · effort M

- **Where:** Settings > Accessibility > Text size slider; src/index.css:231 (--layout-sidebar-width: 280px), App.tsx sidebar/header, HomePage hero h1, src/components/MobileNavDock.tsx
- **What:** Make the shell survive the Text size slider's own 150% maximum. Captured at 150% on desktop: sidebar labels read 'TREATMENT' and 'PRACTITION', the hero word 'Transformative.' is cut to 'Transformativ', 'BOOK ONLINE' wraps to two lines and the search placeholder clips. On a phone the dock labels 'TREATMENTS' and 'TEAM' overlap and 'BOOK' is cut.
- **How:** Causes: --layout-sidebar-width and --layout-mobile-sidebar-width are fixed 280px (index.css:231,233) while the labels grow with the root; the home h1 caps at 8rem (192px at 150%) which outgrows the space beside the sidebar; the dock labels are fixed text-[9px] while its rem padding grows. Fix: set both sidebar widths in rem (17.5rem) so they scale with the setting; let the header search shrink (min-w-0) and keep Book Online on one line (whitespace-nowrap); cap the h1 with min(8rem, calc((100vw - var(--layout-sidebar-width) - 4rem) / 7)) so the longest word always fits (it measures about 6.4em); have SettingsContext set html data-text-scale='large' when fontSizeMultiplier >= 1.25 and let MobileNavDock reflow into two rows (Home/Treatments/Team over Call/Book) instead of truncating any label. Add a 150% pass to audit-journey at 1440 and 375 asserting document scrollWidth <= innerWidth and no nav label with scrollWidth > clientWidth.
- **Why:** The people who most need big text get a visibly broken site at the top of the range the clinic itself offers.

#### CT6-0666 · A 'Listen to this page' button that keyboard and screen-reader users can reach

`a11y` · impact 5/5 · effort M

- **Where:** Top of #main-content on every page (new component) plus Settings > Accessibility; src/components/ListenButton.tsx:108-110, src/utils/readAloud.ts
- **What:** Read Aloud currently starts only from a mouse hover or a touch (ListenButton listens to mousemove and touchend only), so a keyboard, switch or screen-magnifier user can never start it. Add a persistent labelled 'Listen to this page' button that reads the main content in order, heading by heading.
- **How:** Build a speakPage() in readAloud.ts that collects the readable blocks in #main-content (same selector as the chip) into the existing sentence queue; render the button after the h1 and make Alt+R a shortcut. The button honours settings.readAloudEnabled and disappears with an honest note when speechSupported() is false.
- **Why:** The clinic's one free accessibility feature is currently unusable by exactly the people who rely on the keyboard.

#### CT6-0667 · Real sliders: big hit area, step buttons, labelled ends and a sample sentence

`a11y` · impact 4/5 · effort M

- **Where:** All six range inputs in src/components/SettingsPanel.tsx (h-1.5 = 6px tall, e.g. :434, :449, :630, :707)
- **What:** Real sliders: big hit area, step buttons, labelled ends and a sample sentence. All five range inputs in SettingsPanel.tsx (brightness, background speed, idle delay, text size, reading speed) are a 6px track (h-1.5). Build one RangeField with a 44px touch height, a filled track, - and + step buttons, end labels (Smaller/Larger, Dimmer/Brighter, Slower/Faster) and words for values ('Normal', 'Large', 'Paused' at 0x). Under Text size add a live sample sentence at the chosen size, since the page behind the dialog is blurred.
- **How:** Keep the native input[type=range] for accessibility, wrap it in a 44px-high hit area, keep aria-valuetext, and replace the '1.00x' and '1x' strings with the word scale. This item owns the Reading Speed wording; #21 must not repeat it.
- **Why:** A 6px bar with a 16px thumb is hard for older hands, and a percentage means little without seeing the result.

#### CT6-0668 · Move the settings cog off the page content and give it a word

`layout` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx:267-276 (fixed bottom-28 right-4 lg:top-20 lg:right-8); phone drawer in App.tsx
- **What:** Move the settings cog off the page content and give it a word. The icon-only tile floats over the corner of page cards on desktop (the Home hero, the 'What's included' card) and, on phones, over the hero text and teal cards. Put a labelled 'Settings' button in the header cluster on desktop and a 'Settings and text size' row at the top of the phone drawer, and keep the floating cog.
- **How:** Reuse handleOpen via the existing 'open-settings' event so Clean View, the command bar and the new button all go one road. Keep the floating cog at full contrast (smaller, not fainter, and moved clear of the hero and the dock, e.g. a fixed edge tab); only hide it at xl when the header button is visible if the founder agrees, otherwise keep both. Coordinate the header-cluster width with #1 and #2.
- **Why:** Settings is easier to find, and nothing sits on top of the content people are reading.

### Motion and micro-interactions

#### CT6-0669 · Give every hover effect a keyboard-focus twin (182 hover, 3 focus)

`a11y` · impact 3/5 · effort M

- **Where:** Cards and tiles across src/pages (HomePage.tsx 49 group-hover uses, TreatmentsPage.tsx 14, TreatmentDetailPage.tsx 10, PractitionersPage.tsx 8, ResourcesPage.tsx 8) and App.tsx 8
- **What:** A keyboard user tabbing to a practitioner or treatment card sees only the focus ring: the colour-in photo, arrow chip, Learn More overlay and lift never appear (PractitionersPage.tsx:226 and 262, HomePage.tsx:467, 486, 572, TreatmentsPage.tsx:191-205). Add group-focus-visible: variants beside each group-hover: and whileFocus beside whileHover.
- **How:** Search for group-hover: and append the matching group-focus-visible: class on the same element (Tailwind v4 supports it); keep movement to colour, opacity and 4px lifts so the unlayered focus ring and the pixel focus audit still read; re-run npm run focus.
- **Why:** Keyboard, switch and screen-magnifier users get the same feedback as mouse users when they land on something.

### Phone experience (320-430px)

#### CT6-0670 · Rebuild the bottom dock as equal cells: Team and Call overlap

`layout` · impact 5/5 · effort M

- **Where:** src/components/MobileNavDock.tsx lines 19-86 (pairs with the header wordmark item; keep the word 'Book', because the Team page FAQ tells phone users to tap Book)
- **What:** Measured at 375px, Team (x 182-234) and Call (x 221-260) overlap by 13px so a tap on Team's edge can dial the clinic, and at 320px the labels collide into 'CALTEAM'. Labels are 11px shrunk by scale-90 to about 10px, Call is only 39px wide, and its teal matches the active tab so Call reads as selected on the Team page. Rebuild the dock as five equal cells that keep every current destination: Home, Treatments, Team, Call, Book.
- **How:** In src/components/MobileNavDock.tsx replace the two flex groups and the separator with one grid grid-cols-5 of min-h-14 cells (about 68px each at 375px). Keep Home and keep the word 'Book' (the Team page FAQ tells phone users to tap Book). Labels in sentence case at 12px (11px at 320px, tracking-tight so 'Treatments' fits), with no scale-90. Give Call a filled teal circle behind its icon (white glyph) so it is never mistaken for the active-tab teal text; Book stays the single gradient button. Keep trackClick calls and the aria-labels.
- **Why:** Five reliable thumb-sized targets with no accidental calls, and the menu reachable from the bottom instead of the top-left corner.

#### CT6-0671 · Home first screen: bring Book and Call above the dock

`layout` · impact 5/5 · effort M

- **Where:** src/pages/HomePage.tsx hero, lines 80-166
- **What:** At 375x812 the Book Assessment button spans y 671-775 while the dock starts at y 717, so the main call to action is half covered, and on a 375x667 phone it is not on screen at all; the hero is min-h-[850px] with p-8, space-y-12, mb-10 and pt-8 gaps, and the 'Herne Bay - since 2012' chip wraps onto two lines.
- **How:** Below sm use min-h-0, p-5, space-y-6, a text-lg intro with border-l-4 pl-4, tracking-[0.2em] on the chip, and put Book Assessment and a 'Call 01227 366473' button straight after the headline so both show before the first scroll.
- **Why:** The first thing a phone visitor sees should include the two actions the clinic most wants them to take.

#### CT6-0672 · Contact page: lead with the form, shrink the info cards

`layout` · impact 5/5 · effort M

- **Where:** src/pages/ContactPage.tsx lines 144-219
- **What:** The form starts 1,479px down the page, after three 136-180px info cards and a privacy panel, so a phone user scrolls almost two screens to reach the box they came for. Under lg replace the three cards with one row of three 56px buttons (Call, Email, Directions) under the intro, then the form, then the 'What happens to your message' panel.
- **How:** Add a phone-only grid-cols-3 button row using the tel:, mailto: and Maps links the project already has, and move the existing long cards below the form with order-last on small screens (nothing removed).
- **Why:** Writing to the clinic is the page's job, and it should be on the first screen.

#### CT6-0673 · Treatments list: fourteen 480px cards become compact rows on phones

`layout` · impact 5/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx lines 172-211
- **What:** The 14 cards measure 477-509px each (6,806px in total), each with a 16:10 photo, title, three-line description and a footer label. Below md lay each out as a row with an 88px square photo at left and the title, the same description and a 'Read about this treatment' link at right, about 150px tall, with the whole row still one Link.
- **How:** Switch the card to flex-row with p-3 below md, keep TreatmentMotif behind it, and restore the stacked card at md and above.
- **Why:** A patient can scan every treatment in about three screens instead of eight.

#### CT6-0674 · Team list: six 800px cards become compact portrait rows

`layout` · impact 5/5 · effort M

- **Where:** src/pages/PractitionersPage.tsx lines 213-269 (home team cards: src/pages/HomePage.tsx 455-493)
- **What:** Each practitioner card is 799px tall (about 4,750px for six) and the bio is cut mid-sentence ('before a...'). Below md use a 112x140 portrait at left with name, role, qualifications chip, the same three-line bio, the focus chips and the 'Book or ask about fees' row at right, about 300px per person, with nothing removed.
- **How:** flex-row on the inner card with a fixed-width portrait and wrapping chips under the bio; keep the 4:5 card from md up.
- **Why:** All six practitioners become visible in under two screens, which is what a first-time patient is looking for.

#### CT6-0675 · Treatment page: move the booking summary up from 5,000px down

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentDetailPage.tsx aside (lines 396-465) and banner (121-160)
- **What:** On Osteopathy the 'Your first appointment' card (fee wording, length wording, what's included, Book Assessment) sits at y=5,035 of a 7,191px page because the aside renders last on phones. Move that information up the page without adding duplicate buttons (the dock already has Book and Call).
- **How:** In src/pages/TreatmentDetailPage.tsx restructure the lg:grid so that below lg the aside card sits between 'Who is this for' and 'Common questions' (use order-* utilities or display:contents on the two columns; do not render the card twice, which would double it for screen readers). Under the banner add one plain line using the card's own wording, 'Fee and length are confirmed when you book'. Desktop sticky card unchanged.
- **Why:** Someone convinced by the first paragraph should not have to scroll six screens to book.

#### CT6-0676 · Practitioner profile: Call and Email start below the first screen

`layout` · impact 4/5 · effort M

- **Where:** src/pages/PractitionerDetailPage.tsx lines 79-154
- **What:** Practitioner profile: the 4:5 portrait is 427px tall so Call and Email start below the first screen (y=927). On phones Role is printed three times (name block, contact card, Credentials) and Qualifications twice (contact card, Credentials).
- **How:** In src/pages/PractitionerDetailPage.tsx below md use aspect-[4/3] with the per-person objectPosition from #50 (4:5 from md up), place the Call and Email buttons directly under the portrait, and hide the duplicate Role and Qualifications rows in the contact card below md only (the Credentials card keeps them). Word the second button 'Book online', not 'Book with [first name]'.
- **Why:** The next step after reading someone's name should be visible without scrolling.

#### CT6-0677 · Phone reading type: regular weight and a 16px floor for body text

`visual` · impact 4/5 · effort M

- **Where:** src/index.css (phone floor block, lines 547-578); font-light, text-xs and text-sm across src/pages
- **What:** Home alone has 11 font-light paragraphs, 17 text-xs/text-sm lines and 25 micro labels; Contact hours are 12px and the method-step descriptions 14px slate-500 on white. For older readers outdoors that is thin and small. Raise body copy to weight 400 and a 16px floor on phones, leaving uppercase labels as they are.
- **How:** In src/index.css, inside the existing @media (max-width: 640px) block after the 11px floor, add '#main-content .font-light { font-weight: 400 }' (specificity 1,1,0 beats the utility) and a rem-based floor for body copy only, for example '#main-content :is(p, li, dd).text-sm:not([class*="uppercase"]) { font-size: max(1rem, 16px); line-height: 1.6 }'. Check the line-clamp cards (Treatments, Team, Home quick cards) still fit, then re-run the contrast and honesty gates.
- **Why:** Body copy is what people actually read on the site, and it is currently its smallest and lightest text.

#### CT6-0678 · Drawer: plain labels, sensible order, Call and Book at the foot

`layout` · impact 4/5 · effort M

- **Where:** src/App.tsx lines 226-296 (nav), 297-310 (foot) and NAV_ITEMS (91-103)
- **What:** Drawer items are 11px bold capitals with 0.3em tracking ('RECOVERY TOOLS'), Recovery Tools (a sample-data preview) is second, above Treatments, the lower third of the drawer is empty, and nothing locks the page behind it. On phones use 17px sentence-case 56px rows, put Treatments, Practitioners and Contact first, and add Call and Book buttons plus the usual hours at the bottom, keeping every current link.
- **How:** Map NAV_ITEMS through a phone ordering and a larger row style when isMobile; add overscroll-contain to the nav and a scroll lock while open.
- **Why:** The drawer is the only route to Locations, Questions and Resources on a phone, and it should read like a list of words, not a row of codes.

#### CT6-0679 · The settings cog floats over text on every phone screen

`layout` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx lines 256-276; drawer in src/App.tsx
- **What:** A 50x50px white cog sits at bottom-28 right-4 on every phone page and covers words (the footer's 'IN-PERSON', the 5.0 stats, paragraph ends). It is also the only door to Settings, including Text size and Accessibility, so on phones its job must move, not vanish.
- **How:** In src/components/SettingsPanel.tsx and src/App.tsx add three phone entry points: a 'Text size A- 100% A+' row (updateSetting('fontSizeMultiplier') in 0.05 steps, clamped 0.8 to 1.5) and a labelled 'Settings' button at the top of the drawer, and a Settings link in the footer. Hide the floating cog below lg only once the header (see #2) carries a Display/Settings entry, so Settings stays one tap from every screen; keep the floating cog from lg up unchanged.
- **Why:** Removes a permanent obstruction and puts the setting older patients most need one tap from the menu.

#### CT6-0680 · Settings dialog: icon-only tabs, Accessibility third, thin text-size slider

`a11y` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx lines 301-313, 630-637 and 922-937
- **What:** On phones the four tab labels are sr-only so users see four unlabelled icons, the fourth tab runs off the right edge (x 307-381), Accessibility (the tab older patients need) wears a speaker icon and sits third, and Text size is a 6px-high slider. Show the words under the icons in a 2x2 grid, open on Accessibility on phones, use lucide's Accessibility icon, and add A-, 100%, A+ steppers beside the slider.
- **How:** Drop sr-only md:not-sr-only on TabButton in favour of a visible 12px label, set the initial activeTab from isMobile, and change max-h-[90vh] to max-h-[90dvh].
- **Why:** The one control that makes the site readable for a patient is currently the hardest to find.

### Tablet, large screens, zoom and print

#### CT6-0681 · Fold the 280px menu into the 80px rail between 1024 and 1279

`layout` · impact 5/5 · effort M

- **Where:** Layout shell: src/App.tsx lines 193, 712, 729, 824 (Sidebar width, isMobile, paddingLeft); src/index.css lines 273-284
- **What:** From 1024 to 1279 wide the 280px menu leaves a 744-900px column, so Home's action cards read 'Assessmen', Contact's fields read 'John Do' and the header loses 'BOOK ONLINE'. Do not default to the 80px icon rail (it hides every label until pressed and tooltips never show on touch). Keep the labelled menu but narrower in that band, and let the page grids switch later.
- **How:** In the :root block of src/index.css (around line 231) set --layout-sidebar-width: clamp(236px, 23vw, 280px); Sidebar width, Header left and the Layout paddingLeft already read that variable so all three follow. Drop nav label tracking from 0.3em to 0.2em (same edit as #3) so 'RECOVERY TOOLS' stays whole. Keep the existing Collapse button and remember its choice (#51) so a visitor who wants the rail picks it once. Pair with #10 and #20 so the heavy grids switch at xl:, not lg:, in the 1024-1279 band. Verify by capture at 1024 and 1180 that every label is whole and the column gained about 44px at 1024.
- **Why:** iPad landscape (1024, 1080, 1180) and small laptops get a 944px reading column while the whole menu stays one tap away.

#### CT6-0682 · Make the menu survive the 150% text-size setting

`a11y` · impact 5/5 · effort M

- **Where:** src/index.css line 231 (--layout-sidebar-width); src/App.tsx lines 193, 216-221, 274; src/context/SettingsContext.tsx line 203
- **What:** With Settings > Text size at 150% the menu text grows but its 280px box does not: labels are cut to 'TREATMENT' and 'PRACTITION' and the logo line breaks into '@CT6 -  HERBAY'. Only the text follows the slider, not the boxes around it.
- **How:** Make the shell width follow the root size: --layout-sidebar-width: max(280px, 15rem) and --layout-sidebar-collapsed-width: max(80px, 5rem) (360px and 120px at 150%, 280px and 80px at 100%, so nothing changes for most visitors). Drop nav label tracking from 0.3em to 0.18em, use overflow-wrap: break-word (words wrap at spaces first, never mid-letter) on the label span, and min-w-0 on the logo block. Check that at 1366 wide and 150% the content column stays near 1000px, and that this lands before #17 (which scales rem further).
- **Why:** The text-size slider exists for older patients, and today it breaks the main navigation for exactly them.

#### CT6-0683 · Fit the Home headline and keep Book Assessment on the first screen

`layout` · impact 4/5 · effort M

- **Where:** Home hero: src/pages/HomePage.tsx lines 80, 113, 128, 176-190
- **What:** The Home headline is sized from the window (clamp(2.5rem,11vw,8rem)) but lives in a column narrowed by the menu and lg:p-32, so 'Transformative.' is cut off at 1024 and 1180; the hero is about 1000px tall at 1024, so Book Assessment sits well below the first screen at 1024x768 and 1366x768.
- **How:** Make the hero a size container ([container-type:inline-size], safe here: no fixed descendants) and size the h1 text-[clamp(2.25rem,9cqi,8rem)], padding lg:p-[clamp(2rem,7cqi,8rem)]. Also trim the vertical stack: paragraph md:text-3xl to text-xl lg:text-2xl, pt-8 on the button row to pt-4, and min-h-[min(850px,calc(100svh-var(--layout-header-height)-2rem))]. Acceptance test: Book Assessment fully visible without scrolling at 1366x768 and 1024x768 (capture both); the header's own Book Online is the fallback.
- **Why:** The first screen on an iPad or small laptop shows the whole headline and the booking button.

#### CT6-0684 · Re-lay the Locations page around one clinic, not a three-card grid

`layout` · impact 4/5 · effort M

- **Where:** src/pages/LocationsPage.tsx lines 32, 62-142
- **What:** The single clinic card sits in a lg:grid-cols-3 grid, so from 768 to 2560 it hugs the left with two thirds of the row empty; opening hours are one string joined by ' | ' that wraps mid-phrase, the phone number wraps at 1024 and the HYPNOTHERAPY chip spills out of the image at 1180.
- **How:** Centre a max-w-5xl two-column composition: left, the details, with opening hours as a <dl> of days and times from CLINIC.openingHours (Sunday 'Closed' included); right, the emblem image with wrapped chips and the Get Directions button. Mark today's row using the same Europe/London logic as todaysHoursNotice() in App.tsx, labelled 'Today (usual hours)' because bank holidays and closures are not recorded. Add whitespace-nowrap to the phone link.
- **Why:** It is the page patients open on the way to the clinic and it should look finished at every size.

#### CT6-0685 · Move the floating settings cog into the header

`layout` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx lines 258-276; src/App.tsx line 633 (header actions)
- **What:** The fixed cog sits at top-20 right-8 from 1024 and bottom-28 right-4 below it, and covers content as the page scrolls: it hid the footer's '8am - 8pm' at 1366, body text on a practitioner page at 1024 and card text at 768.
- **How:** Export a SettingsButton from SettingsPanel and render it in the header actions group from 640px up (using the same handleOpen), after the width budget in #1 is done. Below 640 keep the existing floating cog (the phone pass already moved it clear of titles) and ADD a Settings row in the drawer rather than replacing it. In immersive mode keep the small floating Settings tab so Text size is never unreachable. Keep the Clean View 'Settings' tab behaviour.
- **Why:** Removes a permanent obstruction from every tablet and desktop page.

#### CT6-0686 · Free the screen on landscape phones and at 400% zoom

`layout` · impact 4/5 · effort M

- **Where:** src/App.tsx lines 460-473 (header classes); src/components/MobileNavDock.tsx line 19; src/index.css lines 273-284
- **What:** The fixed header (72px) plus fixed dock (about 94px) cover about 45% of an 812x375 landscape phone and about 70% of a 320x256 window at 400% zoom, leaving a 70-130px strip of page.
- **How:** Add @media (max-height: 520px), (max-width: 360px) rules in an unlayered block: header position static so it scrolls away (set --layout-main-offset-top to 1rem in the same block, since main reads it inline); dock shrinks to a single 44px row with the icon and label side by side (labels stay visible); the Settings cog stays reachable (place it inside the now-static header row rather than into the menu). Test by capture at 812x375 and 320x256.
- **Why:** People who need 400% zoom, or hold a phone sideways, get their reading room back (WCAG reflow).

#### CT6-0687 · Collapse the header search to a magnifier on narrow windows

`layout` · impact 4/5 · effort M

- **Where:** src/App.tsx lines 506-631
- **What:** At 200% zoom (720x450) the search field is a 100px stub showing 'Sea'; at 375 and 320 it is a 75px empty box and its results list is as narrow ('Osteopa', 'Therape / Full-Bod'), because the field is the flexible item squeezed between fixed buttons.
- **How:** Below 768px (md) render only a magnifier button (aria-expanded, aria-controls) that opens a full-width search bar under the header, with the results list fixed left-2 right-2 (the header's backdrop blur makes it the containing block, which works because the header is full width below 1024); keep the arrow-key and Enter behaviour already in the component. From 768 up the field stays inline (see #1).
- **Why:** Search stays usable for visitors who enlarge the page.

#### CT6-0688 · Scale the interface up on 1920, 2560 and ultra-wide screens

`visual` · impact 4/5 · effort M

- **Where:** src/index.css lines 229-285; src/context/SettingsContext.tsx line 203; src/App.tsx line 274 (menu labels)
- **What:** Nothing scales above 1440: 16px body text, 9.5px menu labels, a 1440px column and a 280px menu on a 2560 screen read like a page zoomed to 60%, and on 3440 the content is a narrow band in the middle.
- **How:** After #3 (rem-based shell widths), add --display-scale on :root (1, then 1.125 from 1920 and 1.25 from 2560) and change SettingsContext line 203 to write the root font-size as calc(var(--display-scale,1) * <percent>%) so the Text size slider still multiplies. Convert the remaining fixed px labels that matter (menu labels, dock labels) to rem, raise --layout-content-max-width to 1680px from 2560, then re-run the contrast, focus and journey gates and capture 1920, 2560 and 3440.
- **Why:** Desk monitors and waiting-room screens show text that older eyes can read.

### Themes and alternative modes

#### CT6-0689 · Make settings switches and chosen tiles visible in Windows High Contrast

`a11y` · impact 5/5 · effort M

- **Where:** src/components/SettingsPanel.tsx ToggleOption (lines 949-963), wallpaper tiles (349-354), segmented buttons (464-473, 567-576, 585-594); src/index.css
- **What:** With forced colours on, every switch renders as the same empty pill, so Read Aloud ON looks identical to Reduce movement OFF, and the chosen background tile and chosen Card glow option look like their neighbours (probe forced-settings-access, forced-settings-visual, forced-settings-canvas).
- **How:** Add @media (forced-colors: active) rules keyed on the attributes already present: [role=switch][aria-checked=true] track {background:Highlight} with a knob {background:HighlightText;forced-color-adjust:none}; [aria-pressed=true] {background:Highlight;color:HighlightText;forced-color-adjust:none} plus a 3px outline.
- **Why:** Windows High Contrast users currently cannot tell what any setting is set to.

#### CT6-0690 · Rebuild the Appearance menu as a phone-width grid sheet

`layout` · impact 4/5 · effort M

- **Where:** src/components/ThemePicker.tsx lines 136-198
- **What:** At 375px the 288px menu (absolute right-0 w-72) runs off the left edge (shot p-midnight-picker) and its nine 64px rows (about 630px) scroll inside the 70vh cap; at 320x640 only about six rows show. The 11px notes are cut off by truncate.
- **How:** Below lg render the menu as fixed inset-x-3 top-[calc(var(--layout-header-height)+8px)] max-h-[calc(100dvh-var(--layout-header-height)-24px)] overflow-y-auto, as a two-column grid of cards: 40px swatch, the name, and the note wrapped (not truncated) at 11px, with a Check and 2px teal border on the current one. Nine cards make five rows (about 450px), so all fit on 375x812 and the sheet still scrolls on a 320x640. Keep every note; keep the single-column list on desktop.
- **Why:** On the phones most patients use, the theme menu is cut off and half hidden.

#### CT6-0691 · Dark Contact page: fields, placeholders and info cards that follow the theme

`visual` · impact 4/5 · effort M

- **Where:** src/pages/ContactPage.tsx lines 159-199 (info cards) and the form panel and inputs below
- **What:** In the dark themes the form is a white sheet with pale grey fields (shot contact-m-1), and the Subject select opens a light native list.
- **How:** Use the --field-bg/--field-ink tokens: field rgba(148,163,184,.10), border rgba(148,163,184,.30), text #f8fafc, placeholder #a9b6c8 (4.5:1 or better), focus border teal-300, style color-scheme:dark on the form under dark: so the native select matches; use red-300 for error text under dark:.
- **Why:** The contact form is where a visit becomes a booking, and it should not glare at night.

#### CT6-0692 · Dark Treatments overview and treatment detail cards

`visual` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx lines 111, 136; src/pages/TreatmentDetailPage.tsx lines 73, 131, 181
- **What:** Treatment cards, filter chips, the 'About the Treatment' panel and the 'Your first appointment' side card are white in every theme (shot treat-osteo-m-1).
- **How:** Apply the card tokens under dark:; the selected filter chip stays teal; Fee and Length rows use --card-ink-soft; the crystal-glass halo stays.
- **Why:** Treatment pages are the most-read pages after Home and are the longest, so glare is worst here.

#### CT6-0693 · Dark practitioner cards and profile panels, portraits untouched

`visual` · impact 4/5 · effort M

- **Where:** src/pages/PractitionersPage.tsx lines 184, 199; src/pages/PractitionerDetailPage.tsx lines 101, 147, 167
- **What:** The pale mint-gradient cards, grey bio copy and the white filter search box stay bright in dark themes (shot team-m-2); the portraits and qualification badges are fine as they are.
- **How:** Under dark: swap the mint gradient for a deep teal-to-slate gradient, borders rgba(148,163,184,.25), 'Clinical focus areas' labels slate-300; add no filter to the portrait images.
- **Why:** Patients meeting their practitioner see warm, readable cards instead of a glowing slab.

#### CT6-0694 · Make the footer follow the theme instead of a flat grey slab

`visual` · impact 3/5 · effort M

- **Where:** src/App.tsx lines 872-1050 (footer block)
- **What:** The footer is bg-white/80 over the dark ground, a flat grey (about rgb 208, shot contact-m-3) in every theme, ignoring the look the header and sidebar follow.
- **How:** Use bg-[var(--panel-bg)] border-[var(--panel-border)] text-[var(--panel-text)], --panel-text-muted for the slate-600 copy and teal-300 hovers on dark panels; about 30 class swaps in one block.
- **Why:** The page ends in the same look it began in.

#### CT6-0695 · Add an Easy-read text switch with a hyper-legible font

`a11y` · impact 3/5 · effort M

- **Where:** public/fonts (new Atkinson Hyperlegible woff2), src/index.css, src/components/SettingsPanel.tsx Accessibility tab, src/context/SettingsContext.tsx
- **What:** An 'Easy-read text' switch that sets Atkinson Hyperlegible (open licence, self-hosted like Inter and Outfit), line-height 1.75, and relaxes the very wide letter-spacing on uppercase labels (41 uses of tracking-[0.3em], 13 of 0.4em) to .06em so labels read as words. Word the switch plainly and do not claim it helps dyslexia or any other condition.
- **How:** Add Atkinson Hyperlegible woff2 (Latin, 400 and 700) to public/fonts with @font-face in index.css; html.easy-read {--font-sans:'Atkinson Hyperlegible',system-ui,sans-serif; --font-display:'Atkinson Hyperlegible',system-ui,sans-serif; line-height:1.75} and html.easy-read [class*='tracking-['] {letter-spacing:.06em !important}, all unlayered; toggled like reduceMotion at SettingsContext line 204. The service-worker precache glob already includes woff2.
- **Why:** A real reading aid for patients who struggle with the site's stylised type.

#### CT6-0696 · Dark FAQ and Resources accordions, with the 999 link kept unmistakable

`visual` · impact 3/5 · effort M

- **Where:** src/pages/FaqPage.tsx line 82; src/pages/ResourcesPage.tsx lines 105, 203, 260, 316
- **What:** Question rows and resource cards are white in every theme (shot m2-faq). The emergency 999 link (line 316, red-600 on white) must stay a high-contrast red button in dark themes rather than being dimmed.
- **How:** Card tokens under dark:; open answer panels use --card-inset; the 999 link becomes solid red-700 with white text under dark:.
- **Why:** Dark readers get comfortable long-form reading and the safety link stays impossible to miss.

### Accessibility as experience

#### CT6-0697 · Phone search field is 76px wide and typed words are invisible

`a11y` · impact 5/5 · effort M

- **Where:** Every page on phones, header search: src/App.tsx Header (search container about l.506-549, results list l.550-630)
- **What:** On a 375px phone six header icons squeeze the search input to 76px: the placeholder is gone, the words you type cannot be seen, and the results dropdown is also 76px wide so 'Sports Massage' wraps into a sliver (captured). Make the magnifier open a full-width search bar with a full-width results list.
- **How:** Below 1024px render the input in a bar positioned left-0 right-0 under the header (autofocus, 48px high, 16px text so iOS does not zoom), reuse contentMatches/filteredCommands for 56px-high rows, and close on Escape or a visible Close button. The desktop layout stays exactly as it is.
- **Why:** Phone patients cannot see what they are typing, so the one tool for finding 'back pain' or 'sports massage' fails on the device many of them use.

#### CT6-0698 · Largest text size clips headlines on phones: make headings fit

`a11y` · impact 5/5 · effort M

- **Where:** Phones at Settings > Text size 150%: home hero h1 (src/pages/HomePage.tsx l.128), treatment hero h1 (src/pages/TreatmentDetailPage.tsx l.125), 'About the Treatment' h2 (l.141), Treatments and Practitioners heroes; src/index.css
- **What:** At 150% on a 375px screen the headlines are cut off at the card edge ('Transformat...', 'Osteop...', 'About the Treatmen...') because their sizes are in rem, which the setting multiplies, inside cards that hide overflow (captured). Cap heading growth so the setting enlarges body text but never pushes a headline off the screen.
- **How:** Size headings with min(Xrem, Yvw) instead of bare rem or clamp(...vw...rem) and add an unlayered rule #main-content :is(h1,h2,h3){overflow-wrap:anywhere;hyphens:auto}. Re-check every page at 375px and 150% (see the gate item).
- **Why:** The feature built to help low-vision patients currently cuts off the first words they read at its largest setting.

#### CT6-0699 · Tell people the contact form cannot send before they type

`a11y` · impact 5/5 · effort M

- **Where:** Top of the form: src/pages/ContactPage.tsx; /api/health is already queried by src/components/SettingsPanel.tsx Diagnostics
- **What:** Today a patient writes a whole message and only learns afterwards that it cannot be sent (the host may run no server). On page load ask /api/health; if it does not answer with contactReady, show a calm box above the form with a large Call button, the email address as selectable text, and 'Send by email' opening their mail app.
- **How:** fetch('/api/health') with a 3-second AbortController timeout, treat 404, HTML or no answer as unavailable, and add a 'Copy my message' button that puts name, phone and message on the clipboard for webmail users; reuse rescueMailto() and put the same Call button inside the existing failure panel.
- **Why:** Prevents the worst moment in the journey: an older, anxious patient losing ten minutes of typing to a form that never could send.

#### CT6-0700 · Easy-read mode: dyslexia-friendly font, spacing and plain text

`a11y` · impact 5/5 · effort M

- **Where:** New switch in Settings > Accessibility and the header: src/context/SettingsContext.tsx (easyRead -> html[data-easy-read]), src/index.css, public/fonts
- **What:** One switch that sets Atkinson Hyperlegible, line-height 1.8, wider letter and word spacing, left-aligned text, regular weight instead of font-light (95 uses), sentence case instead of the 212 uppercase labels, no italics, and solid colour instead of gradient-clipped headline text.
- **How:** Self-host the Atkinson Hyperlegible woff2 files (open SIL OFL licence) next to Inter and add unlayered html[data-easy-read] rules overriding .uppercase, .font-light, .italic and .text-transparent.bg-clip-text; run audit-contrast with the flag on.
- **Why:** Even spacing, heavier sentence-case text and a clear typeface are the biggest legibility gain for dyslexic and older readers, and the default look is untouched.

#### CT6-0701 · Build the High contrast mode that currently does nothing

`a11y` · impact 5/5 · effort M

- **Where:** src/context/SettingsContext.tsx l.173-177 (adds html.high-contrast), src/index.css (no rule uses it), src/components/ThemePicker.tsx 'High contrast' theme
- **What:** The saved highContrastMode flag adds a class that no CSS reads (tested: class present, 0 rules) and has no switch, and the 'High contrast' theme only recolours the header and menu, leaving cards, glass and wallpaper as they were. Build a real whole-site mode: black on white text, 2px solid borders, no blur or translucency, no wallpaper, underlined links.
- **How:** Write unlayered html.high-contrast rules making .crystal-glass and .glass* opaque with a 2px slate-900 border, hiding VideoBackground/WallpaperCanvas, forcing #main-content text to #0f172a and links underlined; expose it as 'High contrast (whole site)' in Appearance and default it on when prefers-contrast: more is set.
- **Why:** People with low vision or cataracts need real contrast, and the existing setting promises it and delivers nothing.

#### CT6-0702 · Phone header: fold unlabelled icons into the menu and add Call

`layout` · impact 4/5 · effort M

- **Where:** Header on phones: src/App.tsx Header l.459-678
- **What:** Six icons (menu, an unlabelled eye-with-slash, search, palette, bell, full screen) share a 375px bar, and at 150% text the bell and full-screen buttons sit at right edges of 442px and 516px, off a 375px screen. Keep Menu, Search and Call in the bar and move Hide menus, Appearance, opening hours and Full screen into the menu drawer with words beside the icons.
- **How:** At under 1024px render those four as labelled rows at the top of the Sidebar drawer and add a 48px Call button (tel: from CLINIC) to the bar. Nothing is removed.
- **Why:** A first-time phone user stops facing a row of unlabelled symbols, and nothing falls off the screen at large text.

#### CT6-0703 · Settings: open on reading aids, plain tab names, real tabs, keyboard theme menu

`a11y` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx (default tab l.32, TabButton l.922-939); src/components/ThemePicker.tsx l.137-199
- **What:** Settings opens on 'Canvas & Art' (19 background patterns) with Accessibility third; tabs are aria-pressed buttons and on phones are four unlabelled icons with the fourth clipped (captured). The Appearance menu has role=menu but focus never moves into it and arrow keys do nothing (tested).
- **How:** Open on a first tab 'Make it easier to read' (text size, reduce movement, listen, colours); rename the others 'Background', 'Looks' and 'Check this device'; use role=tablist, tab and tabpanel with arrow keys and visible labels on phones; give the Appearance menu roving focus with Escape returning to the button, or drop role=menu.
- **Why:** Everything an older patient wants should be on the first screen they see in Settings.

#### CT6-0704 · Search box: proper combobox, result count, plain wording, new commands

`a11y` · impact 4/5 · effort M

- **Where:** Header search input src/App.tsx l.516-549, results l.550-630; src/context/CommandContext.tsx labels l.84-180
- **What:** The input has no combobox semantics (tested: role, aria-expanded, aria-controls and aria-autocomplete are all empty), says 'type a command', offers 'Set Wallpaper: Fluid Dynamics' and 'Open System Settings', and tags rows with 'settings' and 'wallpaper' badges.
- **How:** Add role=combobox with aria-expanded, aria-controls and aria-activedescendant, role=listbox and option rows, a polite 'N results' live region, the placeholder 'Search treatments, aches or names', and plain commands such as 'Make text bigger', 'Read this page aloud' and 'Reduce movement'.
- **Why:** Search is how many patients find a treatment; it should be spoken and worded for patients, not engineers.

### Performance and perceived speed

#### CT6-0705 · Serve the Home hero from this site, responsive and preloaded

`perf` · impact 5/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 87-98 (hero motion.img from images.unsplash.com ...w=2400&q=85); index.html line 70 (Unsplash preconnect); new public/images/hero/
- **What:** The Home LCP element (HomePage.tsx lines 87-98) is a 2400px Unsplash stock JPEG (303KB, verified) from another origin. It is requested only after HTML, the 575KB entry and the Home chunk, and measured LCP is 11.4-12.5s on Slow-4G with 4x CPU. Serve it from this site as responsive AVIF and WebP, preloaded in the head. The alt text stays the existing honest one for a stock photo.
- **How:** A scripts/ file runs ffmpeg to write 800/1280/1600/2400w AVIF and WebP into public/images/hero/. In HomePage wrap the existing motion.img in <picture> with avif and webp sources. Set sizes to the real rendered width (about 1520px, because the box is 850px tall and 16:9 cover), or use sizes='1520px'. Add an inline script in index.html that appends <link rel=preload as=image fetchpriority=high imagesrcset imagesizes> only when location.pathname === '/', with srcset and sizes identical to the img. Remove the Unsplash preconnect only after the other Unsplash hotlinks have gone (see #5).
- **Why:** Removes a cross-origin hop and roughly 200KB on phones from the one picture every visitor waits for.

#### CT6-0706 · Make small picture files for the guide grid, door and idle screen

`perf` · impact 4/5 · effort M

- **Where:** src/data/images.ts (GALLERY_IMAGES); src/pages/GalleryPage.tsx line 290; src/components/IntroPage.tsx lines 312 and 353; src/components/Screensaver.tsx lines 221-237; src/components/SettingsPanel.tsx line 421; public/images/
- **What:** Every guide is one 788x1400 WebP of about 95KB, used as a ~270px grid tile, 180-340px door tiles, 110-250px idle-screen squares and settings thumbnails. Generate 400w (and 800w for retina) thumbnails and use them everywhere except the lightbox and Download.
- **How:** scripts/make-thumbs.mjs with ffmpeg (-vf scale=400:-2 -c:v libwebp -q:v 72) writing public/images/thumbs/; export thumbOf(src) from images.ts; add srcset to the grid tile.
- **Why:** Scrolling the 38-guide gallery moves about 3.6MB today and roughly 0.8MB after; the door and idle screen stop pulling 12 and 26 full-size files.

#### CT6-0707 · Lighten the glass panels that re-blur the moving wallpaper

`perf` · impact 4/5 · effort M

- **Where:** src/App.tsx line 190 (sidebar), 463 (header), 872 (footer) all backdrop-blur-3xl; HomePage.tsx line 700; 25 backdrop-blur-3xl, 21 -md and 16 -xl in src/
- **What:** The fixed header and sidebar sit over a video that changes every frame, so each frame re-blurs them at 64px. In a test, switching all backdrop-filter off cut Home scroll p95 from 121ms to 33ms at 4x CPU. Use backdrop-blur-md (12px) or a more opaque panel colour on the fixed chrome and keep the heavy blur for static cards.
- **How:** Change the three fixed surfaces (and the footer's bg-white/80 to bg-white/90 without blur), then run npm run gates, because contrast is measured on real pixels over the wallpaper.
- **Why:** Cheaper frames on every page for the surfaces that are always visible.

#### CT6-0708 · Phone-size version of the 3.4MB opening film

`perf` · impact 4/5 · effort M

- **Where:** public/video/intro.mp4 (1920x1088, 8s, 3.3Mbps, AAC audio); src/components/IntroVideo.tsx lines 140-153
- **What:** A full-HD 3.4MB film (1920x1088) plays on a 375px phone. Encode a 960x540 version of about 1MB and pick it for narrow screens, keeping the 1080p for desktops.
- **How:** ffmpeg -i intro.mp4 -vf scale=960:-2 -c:v libx264 -crf 27 -preset slow -movflags +faststart -c:a aac -b:a 96k public/video/intro-540.mp4. In IntroVideo.tsx compute the src once with window.matchMedia('(max-width: 767px)').matches and render <video src={...}> with the existing poster. Keep intro.mp4 for everything else. Check the end-of-film and skip paths still call finish().
- **Why:** On the measured slow 4G the film had buffered 4.4 of 8 seconds after 24s; the phone file would be ready in about 7s.

### Trust and the booking journey

#### CT6-0709 · One Book button, one wording, everywhere

`trust` · impact 4/5 · effort M

- **Where:** new src/components/BookButton.tsx; replaces markup in App.tsx 649, HomePage.tsx 147/843/901, TreatmentDetailPage.tsx 450, TreatmentsPage.tsx 338/430, PractitionerDetailPage.tsx 373, LocationsPage.tsx 179, FaqPage.tsx 131, ContactPage.tsx 341, MobileNavDock.tsx 73
- **What:** The same action is labelled 'Book Assessment', 'Book Online', 'Book an appointment', 'Book an assessment', 'Book Now', 'Book an Appointment' and 'Book', with different icons and aria-labels. 'Assessment' is also the wrong word for a massage, foot care or hypnotherapy visit. Build one component with the label 'Book an appointment' (short form 'Book'), the same icon, the same new-tab hint and the same analytics string.
- **How:** BOOK_LABEL beside BOOKING_URL in constants.ts; aria-label `${label} - opens our booking system in a new tab` (keeps the WCAG 2.5.3 pattern already used); size variants (header, hero, card, dock). Add an audit-honesty rule that fails on href={BOOKING_URL} outside the component.
- **Why:** One familiar button is learned once; eleven slightly different ones make a visitor wonder whether they lead to the same place.

#### CT6-0710 · On phones, put 'Enter' and 'Call' above the fold on the entrance door

`layout` · impact 4/5 · effort M

- **Where:** src/components/IntroPage.tsx content layer 416-560, Enter button 543-559, monospace contact list 394-405 (xl screens only)
- **What:** On a 375x812 phone the door shows 'Something feels wrong.' and two of its three cards; 'Enter to begin' is about 1,400px further down (the code comment at IntroPage 380-384 records the measurement), and the phone number appears only in a corner list hidden below xl (line 395). Move the primary action up on phones: render 'Enter to begin' directly under the headline at small widths (same button, same ref and autofocus, moved with flex order), with 'Call 01227 366473' and 'Book online' as small text links beneath it, and open with a welcome line ('Welcome to Osteopathy & Wellbeing @CT6, Herne Bay') above the worry line.
- **How:** Keep the visible text 'Enter to begin' so audit-journey's GATES still match, and keep the inert-behind logic and enterRef focus. Numbers from CLINIC. Check at 360x640 and 375x812 that Enter is visible without scrolling, and that the film-to-door hand-off is unchanged.
- **Why:** A first-time patient on a phone reads an alarming headline with no obvious way in or out, which is the worst possible first impression.

#### CT6-0711 · Add a booking group to the FAQ and merge the three FAQ lists

`content` · impact 4/5 · effort M

- **Where:** src/data/faq.ts, FaqPage.tsx 9-14 (CATEGORY_ORDER), PractitionersPage.tsx 39-67 (own FAQS), TreatmentDetailPage.tsx 303-323 (four FAQItems typed inline), ResourcesPage.tsx 38-48
- **What:** The main FAQ has no 'How do I book?'; that answer lives only in the Team page's private list, and the treatment pages type four answers inline. Move the Team page's four questions and the treatment page's four into src/data/faq.ts and add a 'Booking' category (how to book - online, phone, or the form; opening hours; who will I see; can I bring someone or ask for a chaperone, using the existing wording). Home visits: only 'Foot care home visits are available for people who cannot get to the clinic. Ring to arrange', as Clare's bio states, never a clinic-wide promise.
- **How:** Add a stable id to FaqItem and add 'Booking' to CATEGORY_ORDER in FaqPage.tsx; Team and treatment pages call getFaqs(ids); optionally move Resources from question-text matching to ids. The FAQPage JSON-LD already builds from FAQS, so search results update. Avoid duplicating the home-visit call-out in #53: the FAQ line points to it.
- **Why:** Booking questions are the ones asked last and most often; they belong on the page headed 'Before you book'.

### Information architecture and microcopy

#### CT6-0712 · Group the menu into three labelled sets; move Recovery Tools last with a 'Preview' tag

`layout` · impact 5/5 · effort M

- **Where:** Sidebar and phone drawer: NAV_ITEMS in src/App.tsx (~lines 91-103); footer link list (~923-932)
- **What:** Replace the flat nine-item list with short headed groups: The clinic (Treatments, Our Team, Find us), Before you come (Questions, Patient Guides, Resources), Get in touch (Contact, Book online). Recovery Tools drops to the end of the list with a small 'Preview' chip.
- **How:** Add a `group` field to each NAV_ITEMS entry and render a small non-link heading above each run of links. Add the chip beside the Recovery Tools label. Every route stays; only order and labelling change.
- **Why:** Today a sample-data preview sits second, above Treatments, and three overlapping help pages (Guides, Resources, Questions) look equally important.

#### CT6-0713 · Home: show one card per discipline, not the first four treatments (three are massages)

`content` · impact 5/5 · effort M

- **Where:** src/pages/HomePage.tsx 'Find the treatment that suits you' section, `TREATMENTS.slice(0, 4)` (~line 534)
- **What:** Home 'Find the treatment that suits you' (HomePage.tsx ~534, TREATMENTS.slice(0, 4)) shows Osteopathy plus three massages. Replace with five discipline cards: Osteopathy, Massage, Acupuncture, Hypnotherapy, Foot care. Each links to /treatments?type=<discipline> and shows a count read from the data ('10 massages'). Name who gives it only where practitionersFor() backs it: osteopathy, acupuncture, hypnotherapy, foot care. On the Massage card name nobody, or write 'Swedish and sports massage: Keri Browne, Adrian Hatcher, Leon Benning' built from practitionersFor('swedish-massage') and ('sports-massage'). Keep the 'Browse all 14 treatments' link, with the number read from TREATMENTS.length.
- **How:** Move inCategory out of TreatmentsPage into src/data/index.ts and build a shared DISCIPLINES list (id, label, treatments) from it; the Treatments page, footer and contact select reuse it. TreatmentsPage reads ?type= with useSearchParams to pre-select its tab. Never credit people with a title or role regex; use the keyed PROVIDED_BY map.
- **Why:** A visitor who wants hypnotherapy or acupuncture sees nothing for it on the home page, and Magdalena and Alexandra are invisible there.

#### CT6-0714 · Treatments page: group the 14 cards by discipline with headings and counts on the tabs

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx CATEGORIES and the card grid (~38-212); screenshots treatments-d-3, treatments-d-5
- **What:** 'All' is a flat grid of 14 equal cards in which ten are massage types, so Acupuncture, Hypnotherapy and Footcare look like afterthoughts. Add section headings (Osteopathy, Massage (10), Acupuncture, Hypnotherapy, Foot care) in the All view and counts on the tab buttons. Nothing is hidden by default.
- **How:** Reuse the shared DISCIPLINES list (see the home discipline item). Render one <section> with an h2 per discipline when activeCategory is All. Read and write `?type=` so a tab can be linked.
- **Why:** Visitors scan by discipline first; headings let them jump past nine massage cards to the thing they came for.

#### CT6-0715 · Treatment pages: open with an at-a-glance strip and add 'On this page' links

`layout` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentDetailPage.tsx, between the hero image and 'About the Treatment' (~129-161); 'Who provides this treatment' now sits near the bottom (~327)
- **What:** The page starts with a wall of the clinic's long paragraphs (see treat-osteo-p-2). Add a four-cell strip: what it is (t.desc), who gives it (names and faces from practitionersFor), where (180 High Street), how to book. Add a sticky row of jump links (About, Who it's for, Questions, Who gives it, Reviews); on phones make them a scrolling chip row.
- **How:** Reuse practitionersFor and CLINIC. Give each section an id. Keep all existing sections; only the order of the practitioners block moves up.
- **Why:** Visitors need 'who will treat me' and 'where' early, and a jump row makes a long page scannable on a phone.

#### CT6-0716 · Home: merge the three stacked 'talk to us / book' blocks into one closing section

`layout` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx 'Where to find us' (~740-818), 'Talk to us first.' (~820-858) and 'Ready when you are.' (~862-934); screenshots home-d-11 to home-d-14
- **What:** Home closing run (HomePage.tsx ~740-934): a lone 'Where to find us' card with the right half of its grid empty, then 'Talk to us first.', then 'Ready when you are' with 'Talk to us first' again. Merge into one closing section: one heading, the phone number as a large tap-to-call link, 'Book online' and 'Ask us a question' once each, and the address, hours and directions block beside it. Carry over the five service lines, the 'Full details' link to /locations and the GOsC / postcode / hours strip; only the repeated calls to action go. Say 'Ask us before you book' once.
- **How:** Single grid with the clinic card left and the call block right; reuse the OpeningHours component from #28; keep id='contact' on the section if anything links to it.
- **Why:** Repeating the same invitation three times reads like padding and puts the practical details (phone, hours, address) behind two screens of repetition.

#### CT6-0717 · Phone header: label the icons, make search usable, group display controls

`a11y` · impact 4/5 · effort M

- **Where:** src/App.tsx Header (~459-680); screenshots home-p-1, p-search-focus.png
- **What:** On a 375px phone the bar holds six unlabelled icons (hamburger, eye-slash, a 76px search pill with no visible text, palette, bell, full screen). The search field cannot show what is being typed.
- **How:** Show the word 'Menu' beside the hamburger. Make search a full-width field that opens under the bar. Put eye-slash, palette and full screen under one 'Display' button. Keep Book and Call in the dock.
- **Why:** Icon-only controls are guesswork for older users; clear words and one big search are friendlier.

#### CT6-0718 · Practitioner pages: link to the treatments each person gives and remove the triple Role/Qualifications

`layout` · impact 4/5 · effort M

- **Where:** src/pages/PractitionerDetailPage.tsx side card (~103-130), 'Core Specialisations' and 'Clinical Services' (~234-266), 'Credentials' (~279-317); screenshot clare-d-2 and clare-d-4
- **What:** Practitioner pages repeat Role and Qualifications (under the name, in the side card and again in 'Credentials') and Clare's two lists overlap. Remove the duplicate Role/Qualifications rows from 'Credentials' and move its 'Regulated by' row (osteopaths only) into the side card. Rename 'Core Specialisations' to 'Specialisations' and 'Clinical Services' to 'Services'. Add 'Treatments with Clare' as links to the treatment pages.
- **How:** Add treatmentsFor(id) = TREATMENTS.filter((t) => practitionersFor(t.id).some((p) => p.id === id)); it yields Swedish and Sports massage for Keri, Osteopathy, Sports massage and Acupuncture for Adrian, Foot care for Clare. Render nothing when empty. No new claims.
- **Why:** Moving between a person and the treatment they give is the most natural journey, and it dead-ends today.

#### CT6-0719 · Footer: add a Treatments column and Book online, fix the orphan asterisk and the order

`layout` · impact 4/5 · effort M

- **Where:** src/App.tsx footer (~872-1040); screenshots home-d-16, p footer-end375.jpg
- **What:** Footer (App.tsx ~872-1040) lists nine pages but none of the 14 treatments, and its note '*Clinical diagnosis requires in-person assessment.' has an asterisk that points at nothing, in 11px capitals. Add a Treatments column grouped by discipline (the shared DISCIPLINES list from #2), add a 'Book online' button (external, with the usual 'opens in a new tab' hint), and order the page links as in the menu (PAGE_LABELS from #7). Rewrite the note without an asterisk: 'Nothing on this website can diagnose a problem. For that you need to be seen in person.' The urgent-help line is #1's, not repeated here.
- **How:** Footer grid is lg:grid-cols-4: either go to five columns or fold 'Opening Hours' under 'The Clinic'. Check phone width and the contrast gate for the new links.
- **Why:** On a phone the footer is where people look for the next step, and it should name the services.

#### CT6-0720 · Patient Guides: group the 38 guides under topic headings and number look-alike captions

`layout` · impact 4/5 · effort M

- **Where:** src/pages/GalleryPage.tsx GUIDE_TOPICS (~27-70) and the grid (~257-307)
- **What:** 38 guides run in one long wall; 12 are sciatica and several share identical captions ('Headaches that start in the neck' x3, 'Knee pain: easing pressure on the joint' x3). Add topic headings (Sciatica, Neck and headaches, Knee, Hip, Posture and desk, Pregnancy, Other) and add '(1 of 3)' to the repeated captions. Rename the lightbox 'Download' to 'Save this guide' and name the file after the topic.
- **How:** Extend GUIDE_TOPICS with a `group` field. Render headings in the grid. Replace `ct6-patient-guide-5.webp` with a slug of the topic.
- **Why:** Visitors looking for sciatica or headache information can find the right guide without scrolling 38 pictures.

#### CT6-0721 · Visible 'Text size' control in the header

`a11y` · impact 4/5 · effort M

- **Where:** src/App.tsx header right cluster (~633-677); existing Text size slider in src/components/SettingsPanel.tsx (~627) and `fontSizeMultiplier` in SettingsContext
- **What:** Many patients are older, but the only way to enlarge text is the cog, then a tab called 'Accessibility', then a slider. Add an 'A / A+' control in the header with three steps (100, 125, 150%) that writes the same setting.
- **How:** Small popover or two-button group using updateSetting('fontSizeMultiplier', …). Check the layout at 150% (the nav already wraps 'Herne Bay' at that size).
- **Why:** Making text bigger is the most common accommodation older visitors need, and it should be one tap, not four.

### New sections, pages and features

#### CT6-0722 · Group the 38 patient guides by subject with jump links

`layout` · impact 4/5 · effort M

- **Where:** src/pages/GalleryPage.tsx (GUIDE_TOPICS lines ~27-70; flat grid line ~255, page is 7,140px desktop and 10,164px phone); src/data/images.ts
- **What:** Add a group to each guide from the topics already written (Sciatica and back, Neck and headaches, Knee and hip, Foot and ankle, Arm and elbow, Pregnancy, Desk and posture, Massage and stress, About the clinic) and show headings with counts plus a chip row that jumps down the page. Every guide stays visible under its heading and the filter-by-position tabs the code removed do not return.
- **How:** A GUIDE_GROUPS map beside GUIDE_TOPICS; render grouped <section> blocks with ids, keep the lightbox order as the grouped order, and leave duplicate topics (three 'Headaches that start in the neck') alone.
- **Why:** A patient looking for knee pain currently scrolls a mixed wall of pictures to find it.

### Cross-cutting gaps (completeness critic)

#### CT6-0723 · Run four screen-reader walk-throughs and write them up

`a11y` · impact 4/5 · effort M

- **Where:** New docs/SR-TEST.md
- **What:** Spend 30 minutes each on NVDA with Firefox (Windows), VoiceOver on an iPhone, TalkBack on Android and Narrator with Edge, doing the same tasks (book, find hours, read a treatment, use the Contact form, open a guide), and log what was announced, skipped or confusing.
- **How:** All free tools; one table per tool; findings become fixes in the existing a11y items; repeat before launch.
- **Why:** Automated checks catch only part of what a screen-reader user meets; this is the only way to know the door, search box and pop-ups really work.

## Wave 4: Delight and depth

### Home page: first impression

#### CT6-0724 · Split hero on desktop: dark text panel, bright photograph beside it

`visual` · impact 5/5 · effort L

- **Where:** Home hero, src/pages/HomePage.tsx lines 80-111; wash divs at 104-110
- **What:** At desktop make the hero a split: a solid slate-950 text panel on the left, the photograph at full brightness on the right with a 120px feather where they meet. The raw photograph is bright, airy and warm; four stacked overlays plus the teal grid turn it into a murky panel with his face behind 'Clinical.'. The headline then sizes from the text column, about 76px at 1440 instead of 128px.
- **How:** Make the hero section a container (container-type: inline-size) and use a container query, not lg:, so the split starts when the hero itself is about 900px wide (1280 viewport and up with the sidebar open); below that keep the stacked layout (#3). Grid grid-cols-[1.25fr_1fr]; the image fills the right cell with object-cover object-[62%_center] (Y does nothing on a cover-fit image); one gradient-to-r from slate-950 to transparent over the first 120px of the image only; remove the to-t and to-b washes. Apply the #1 formula to the text column as the container. Ship with #6's 'Illustrative photograph' caption and keep the neural grid and light trails on the dark panel (see #45). Text stays on solid dark, so the contrast gate is safe.
- **Why:** Shows a real-looking treatment scene at full strength and removes the muddy look that is the page's weakest first impression.

#### CT6-0725 · Add an A-/A+ text size control to the header

`feature` · impact 4/5 · effort M

- **Where:** Header right-hand group, src/App.tsx near line 633; setting fontSizeMultiplier in src/context/SettingsContext.tsx line 105
- **What:** The site already enlarges all text through Settings > Text size, but the only way in is an unlabelled cog. Add a visible 'Text size' control (A, A+, A++ = 100%, 125%, 150%) that writes the existing setting.
- **How:** Small segmented control using const { settings, updateSetting } = useSettings(); updateSetting('fontSizeMultiplier', 1 / 1.25 / 1.5); aria-pressed true when settings.fontSizeMultiplier is within 0.025 of the step, label 'Text size', each button min 44px. Place it in the header only from xl (1280) where #9's budget allows; below that at the top of the menu drawer and in the sidebar footer above Collapse. Keep the Settings slider (it allows 80% to 150%). Pair with the #1 and #11 fixes so 150% looks right.
- **Why:** A large share of patients are older; one visible tap to bigger text is a genuine first-impression kindness.

#### CT6-0726 · Header 'Open today until 8pm' pill replaces the mystery bell

`feature` · impact 4/5 · effort M

- **Where:** Header bell button, src/App.tsx lines 335-353 (todaysHoursNotice) and 635-642
- **What:** The bell promises notifications but only shows a toast of today's hours (todaysHoursNotice, App.tsx 342-353). Replace it with a visible pill with a Clock icon showing today's published hours with a time-of-day state: before opening 'Usual hours today: 8am-8pm', during the day 'Usual hours today: until 8pm', after closing 'Closed for today, opens 8am tomorrow', Sunday 'Closed today, opens 8am Monday'.
- **How:** Reuse formatClock and the Europe/London weekday lookup, and add hour and minute from the same Intl.DateTimeFormat; compare against CLINIC.openingHoursSpec; recompute once a minute with one interval cleared on unmount. Word it 'usual hours' because bank holidays are not recorded; never say 'Open now' as a promise. Show the pill from lg; below that keep the bell icon with a visible-text aria-label. Tapping still opens the full toast. Re-use the same helper for the hero trust strip (#2).
- **Why:** Honest, useful, live information in the first glance, with no invented availability.

### Home page: everything below the hero

#### CT6-0727 · One section-surface system: paper, dark glass, one radius scale, steady rhythm

`layout` · impact 5/5 · effort L

- **Where:** Whole Home page, src/pages/HomePage.tsx; shared classes in src/index.css @layer components
- **What:** Sections alternate between bare wallpaper (CT6 block, team, guides, locations head), a pale wash, a white panel and three dark panels with different radii (4rem, 4rem, 5rem) and paddings; on a 343px phone a 64-80px corner radius eats the content corners.
- **How:** Define .surface-paper, .surface-dark, --panel-radius (2rem below 640px, 3rem above) and --panel-pad in @layer components (the crystal-glass law: components layer, so any explicit bg-* still wins). Build one <Section tone> and adopt it one section at a time, with #1 and #2 as its first two users so they are not competing local patches; align with #12 (gaps), #34 (headings) and #35 (eyebrows). Change a section's tone only where it fixes a measured defect, and after each section re-run audit-contrast (Light and Midnight), audit-focus and the 375px overflow check.
- **Why:** Ends the text-on-wallpaper legibility problems at the root and gives the page one calm, professional rhythm.

#### CT6-0728 · Hours as a short list with today highlighted, one shared component

`feature` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx lines 410-414, 758, 783-786, 915-926; helper logic in src/App.tsx lines 326-353
- **What:** Hours appear in three different wordings: 'Weekdays 8am - 8pm, Saturday...', a run-on 'Monday - Friday: 8am - 8pm . Saturday: ... . Sunday: Closed' that wraps over three lines, and a capitalised caption.
- **How:** Extract formatClock and the Europe/London weekday logic from App.tsx into src/utils/hours.ts; build `<HoursList>` rows (day left, hours right) with a 'Today' pill and the caption 'usual hours', as the bell already words it; use it in the tile, the card and the band.
- **Why:** Faster to scan and one source of wording; it claims no open-now status, only the published hours.

### Treatments overview page

#### CT6-0729 · Keep filter and search in the web address so Back and links work

`feature` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx (useState for searchQuery/activeCategory), public/.htaccess and server.ts redirect map
- **What:** Measured: choose Massage, search 'oil', open a card, press Back, and the page returns to All with an empty search at the old scroll position. Store the filter as ?type=massage&q=oil with useSearchParams (replace: true so typing does not flood history). Point the old clinic address /services/alternative-massage-therapies at /treatments?type=massage instead of the bare list.
- **How:** Read the params on mount, validate type against CATEGORIES, write on change. Update the two redirect lines (QSA) for alternative-massage-therapies in .htaccess and the server.ts map.
- **Why:** Back works, a receptionist can text a link to the massage list, and old Google results land on the right tab.

#### CT6-0730 · Put the practitioners' faces and first names on each card

`feature` · impact 4/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx card footer; practitionersFor() already exported from src/data/index.ts
- **What:** Add a small overlapping stack of 28px portraits and 'With Adrian, Leon' on cards where practitionersFor(t.id) returns people (Osteopathy, Swedish and Sports Massage, Acupuncture, Hypnotherapy, Footcare). Cards with no match show nothing.
- **How:** Map practitionersFor(t.id) to img (alt='' with names in text), loading=lazy, width/height 28. Because the card is one big link, render as non-link content.
- **Why:** Older patients choose a person, not a technique, and the data is already verified.

#### CT6-0731 · Build an illustrated fallback tile for cards with no honest photo

`graphics` · impact 4/5 · effort M

- **Where:** new component beside src/components/AnatomyMotif.tsx; src/pages/TreatmentsPage.tsx image block
- **What:** Build an illustrated TreatmentTile (teal-to-emerald gradient, the existing TreatmentMotif drawn large in white lines, the treatment name). Use it only (a) where a treatment has no photo at all, (b) as the onError fallback for any hotlinked or missing picture, and (c) as the stand-in #5, #14 and #49 name until a proper photo arrives. The five Unsplash photos (Therapeutic, Thai Oil, Digestive, Pregnancy, Face Lift) stay unless the founder decides to replace them with clinic photos.
- **How:** New component beside src/components/AnatomyMotif.tsx. Allow an empty image on Treatment, render the tile instead of the img, and add onError={() => setBroken(true)} on the card img. Reuse TreatmentMotif at about 25% opacity and w-32. The Hypnotherapy and Footcare 0x0 readings are only lazy loading, not a failure.
- **Why:** Replaces stock photos presented as the clinic with honest, on-brand art, and no broken-image icons.

#### CT6-0732 · Let the page search read the whole treatment text, best match first

`feature` · impact 3/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx filteredTreatments useMemo
- **What:** The page search reads only title, desc, conditions and whoFor. 'feet' finds Thai Foot Massage (its desc says 'feet and lower legs') but misses Footcare, whose content says 'Our feet are our foundation'. Widen it to the visible body copy, rank title matches first and tolerate simple plurals.
- **How:** Haystack per treatment = title + desc + content + conditions + whoFor, lowercased. Do not index benefits, techniques, aftercare or sessionFocus: much of that text was written on this site rather than by the clinic (the clinic's Swedish massage page does not say 'improves sleep quality'; it lists insomnia), and a search for 'sleep' or 'pain' would then present those lines as clinic claims. Score title 3, desc 2, the rest 1, strip a trailing s from the query, sort by score. Keep the 'not medical advice' wording from #52 nearby.
- **Why:** Fewer 'nothing found' dead ends, with every match traceable to the clinic's text.

#### CT6-0733 · Keep the chip row in reach while scrolling the long phone list

`feature` · impact 3/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx filter bar wrapper
- **What:** After the list starts, the tabs scroll out of sight and the phone list is thousands of pixels long. Make the single chip row sticky just under the 72px header on phones once the user is past the hero, with a slim background.
- **How:** sticky top-[72px] z-20 on a compact chip-only wrapper below md; check it does not collide with the floating bottom dock or the settings cog.
- **Why:** Switching category never needs a scroll back up.

#### CT6-0734 · Add a print version of the treatments list

`feature` · impact 3/5 · effort M

- **Where:** src/index.css (@media print), src/pages/TreatmentsPage.tsx print-only block
- **What:** There is no print stylesheet for this page; printing in the test came to 11 pages and 11.5MB with the sidebar, header, wallpaper and photos. Add print rules: hide shell, wallpaper, photos and CTAs; show a clean two-column list of titles and descriptions with the clinic's address and phone at the top.
- **How:** @media print { #main-content ... } plus a print-only header using CLINIC. Keep it unlayered only if it must beat utilities.
- **Why:** Patients print lists for relatives and carers.

### Treatment detail pages

#### CT6-0735 · Add 'Also at the clinic' cards and previous/next treatment links

`feature` · impact 4/5 · effort M

- **Where:** New section after 'Who provides this treatment' in TreatmentDetailPage.tsx; relatedTreatments() in src/data/index.ts
- **What:** The page ends on reviews with no way to reach a neighbouring treatment except going back to the list.
- **How:** relatedTreatments(id) returns treatments sharing a provider via practitionersFor (Adrian: Osteopathy, Sports Massage, Acupuncture; Keri: Swedish, Sports Massage), topped up from the same TreatmentsPage category. Render three image cards labelled 'Also given by Adrian Hatcher', then Previous / Next links in TREATMENTS order.
- **Why:** Patients exploring massage or osteopathy find the connected treatments, using relationships the data already proves.

#### CT6-0736 · Prerender 14 treatment pages so shared links show the right preview

`seo` · impact 4/5 · effort M

- **Where:** scripts/generate-seo.mjs, scripts/build-live.mjs, new dist/treatments/<id>/index.html; PageMeta.tsx
- **What:** Title, description and og tags are set by JavaScript in PageMeta, but WhatsApp, Facebook and many crawlers do not run it, so a treatment link patients send to family shows the homepage title and card. On static hosting nothing else can fix this.
- **How:** In scripts/generate-seo.mjs, after its staging-guard step (so the copies inherit the live/non-live state automatically), write a copy of the final dist/index.html for each treatment id (it already reads the ids) with that treatment's own <title>, meta description (reuse #22's metaDescription), canonical, og:title/description/url, and a <noscript> paragraph of t.desc. Use og:image = /og-image.png (or a self-hosted header once #3/#21 land), not the hot-linked hero. Pick the layout against .htaccess: either also write dist/treatments/index.html beside dist/treatments/<id>/index.html (Apache then 301s to the trailing-slash form, which PageMeta's canonical already normalises), or write dist/treatments/<id>.html and add a RewriteCond/RewriteRule for ^treatments/([a-z0-9-]+)$ before the SPA fallback. Test /treatments, /treatments/osteopathy and /treatments/nope on the Apache rules and the Node server, and extend audit-honesty: each copy's title matches its treatment and none carries data-staging-guard after build:live.
- **Why:** Shared treatment links look like the treatment, which is how older patients pass the clinic on.

### Practitioner pages

#### CT6-0737 · Make the search understand what patients type, like 'back pain'

`feature` · impact 4/5 · effort M

- **Where:** Team page filter box; PractitionersPage.tsx lines 103-116
- **What:** Typing 'back pain' returns 'No practitioners match that search' (probed: 0 results) and 'back' alone finds only Keri, via 'Remedial Back Therapy', though both osteopaths see back problems. The box matches the whole phrase only against name, role, specialisations and services. Make it match each typed word against everything the site says about the person, including the treatments they give and the clinic's own condition lists for those treatments.
- **How:** Split the query on spaces and require every word to match the START of a word in one lower-cased haystack per practitioner (so 'back' does not match 'background'): name, role, bio, philosophy, approach, specialisations, services, plus, for each treatment they give (new treatmentsFor(p) in src/data/index.ts, the inverse of PROVIDED_BY), that treatment's title, conditions and whoFor. Under the box add one line: 'This lists who offers what; it is not medical advice. Ring us if you are unsure.' with the tel link. Results are people only; no wording that tells a visitor what they should have.
- **Why:** Patients search by problem, not by job title, and a dead end on the commonest query loses them.

#### CT6-0738 · Add 'What do you need help with?' chips in plain words

`feature` · impact 4/5 · effort M

- **Where:** Above the treatment tabs, PractitionersPage.tsx lines 170-190
- **What:** The tabs use trade names (Osteopathy, Sports, Massage), which many older patients do not connect with 'bad back'. Add a first row of 8-10 chips in the clinic's own condition phrases (Lower back pain, Neck pain, Sciatica, Sports injuries, Migraines, Sleep Issues and Insomnia, Anxiety, Removal of corns and hard skin) that filter to the people who give the treatment whose list holds that phrase. Keep the existing tabs.
- **How:** Const NEED_PHRASES holding exact phrases, each resolved against TREATMENTS[].conditions and whoFor to a treatment id, then practitionersFor(id) (Migraines resolves to acupuncture: Adrian and Magdalena; Lower back pain to osteopathy: Adrian and Leon). Add an honesty rule that every phrase exists verbatim in a treatment list, so no chip can be invented. Show only phrases that resolve to at least one person (the empty-tab law). Add a 'More' button that reveals the rest of the clinic's phrases (adds, hides nothing that exists today). activeNeed state beside activeSpecialty; chips are toggle buttons with aria-pressed. Share the phrase-to-people helper with #10.
- **Why:** Patients can find 'who treats my problem' without knowing what osteopathy or hypnotherapy is called.

#### CT6-0739 · Rebuild a real 'Training and career' timeline from the bios

`feature` · impact 4/5 · effort M

- **Where:** Profile, new section between Credentials and reviews; src/data/index.ts; the removal comment at PractitionerDetailPage.tsx lines 268-278
- **What:** The invented 'Professional Timeline' was rightly removed, leaving no career story. The bios hold dated facts: Adrian 2001 injury, 2002 starts studying, 2007 graduates (European School of Osteopathy), 2008 buys the practice; Leon 2016 qualifies and joins, 2017 postgraduate diploma; Magdalena 2002 graduates, 2012 moves to the Kent coast. Show them as a short 'Training and career' timeline.
- **How:** Add timeline?: {when, what}[] filled only from dated sentences in the bios. Render as a vertical teal line with dots between Credentials and the reviews. Show the section only with two or more dated entries: that is Adrian, Leon and Magdalena; Clare (June 2012), Keri (2017) and Alexandra get none and nothing is invented to fill the gap. Single-date entries still feed the team-page strip (#32).
- **Why:** Restores a feature honestly and shows each person's experience at a glance.

#### CT6-0740 · Rebuild the team card: clean photo, name and role below it

`visual` · impact 4/5 · effort L

- **Where:** Team grid cards, PractitionersPage.tsx lines 222-267; later reusable by HomePage.tsx 456-480 and TreatmentDetailPage.tsx 350
- **What:** Name and role overlay the lower photo: 'Magdalena Lius-Youard' and 'Alexandra Gibson' wrap to two lines across the shoulders (seen on the 1440 shot), Leon's role wraps to two lines over a visible shirt print, and a qualification chip covers the top corner. Put a clean photo on top and a solid text block beneath: name (text-2xl text-balance), role, qualification line.
- **How:** New PractitionerCard.tsx with variants full | compact | face (compact is #17, face is #23). Keep names as plain text: wrap the surname in <span className='whitespace-nowrap'> so 'Magdalena' / 'Lius-Youard' breaks at the space, rather than inserting U+2011. Photo clean on top; below it a text block on the card's near-white surface (dark text also helps the contrast gate). The whole card stays a single link; see #2 if a second link is wanted.
- **Why:** Faces stay unobstructed, names never wrap awkwardly, and one component replaces three hand-rolled cards.

### Guides, films and resources

#### CT6-0741 · Add 'make it bigger' zoom to the guide viewer

`feature` · impact 5/5 · effort M

- **Where:** Gallery guide viewer: src/pages/GalleryPage.tsx (motion.img ~384-406)
- **What:** The guides are pictures of small print. On a 375px phone a guide renders 343px wide against 788px native (43%), so most body text is about 5px with no way to enlarge it inside the viewer. Add a Zoom button, double-tap/double-click, and + / - keys that switch from 'fit' to 100% width inside a scrollable, pannable area, with a '100%' chip and reset on Next/Previous.
- **How:** Zoomed state swaps the img to w-[788px] max-w-none inside an overflow-auto wrapper with touch-action: pan-x pan-y pinch-zoom; disable swipe-to-change while zoomed. If the clinic still has full-size originals, a 2x file can later load only when zoomed.
- **Why:** Older patients can actually read the guide text on the device they hold.

#### CT6-0742 · Swipe left and right to change guide on touch screens

`motion` · impact 4/5 · effort M

- **Where:** Gallery guide viewer: src/pages/GalleryPage.tsx (motion.img ~384)
- **What:** Phones expect swipe; today the only way to the next guide is a chevron overlapping the picture edge (white on cream artwork it can vanish). Add horizontal drag on the image with an 80px threshold and a short slide transition, and keep the arrows for keyboard and mouse.
- **How:** drag="x" dragConstraints={{left:0,right:0}} on the motion.img; onDragEnd compares info.offset.x with 80 and calls next/prev. Set touch-action: pan-y pinch-zoom (not pan-y alone, which would kill pinch-zoom). Disable drag while #3's zoom is active. Respect the reduce-motion setting for the slide.
- **Why:** Moving through guides feels natural on a phone.

#### CT6-0743 · Give each guide a stable address that survives restoring guides

`feature` · impact 4/5 · effort M

- **Where:** Gallery: src/pages/GalleryPage.tsx, src/data/images.ts, links from Resources and the Dashboard
- **What:** The open guide is identified by its position in the filtered list, so when any of the 20 withheld guides returns, every index, the 'Patient guide N' fallback name, the download name (ct6-patient-guide-17) and any saved link shifts. Identify each guide by the number in its file name instead, so a link such as /gallery?guide=07 always opens the same guide, and use that id for the tile's data-guide-id (needed by #46), the aria-label and the download name (#36).
- **How:** id = the zero-padded digits of gallery-NN.webp. Use ONE shared 'guide' search parameter, with #8 owning the history behaviour (push on open, Back closes): read it on mount with useSearchParams, find the index with GALLERY_IMAGES.findIndex, and ignore a value that is not in the shown list (a withheld or unknown id just shows the grid). Resources, the Dashboard and the clinic's emails can then link straight to one guide.
- **Why:** The clinic can point a patient to exactly one guide, and links never silently change.

#### CT6-0744 · Turn the guide that was saved on its side the right way up

`graphics` · impact 4/5 · effort M

- **Where:** Guide 24, public/images/gallery-24.webp, grid index 15; src/pages/GalleryPage.tsx
- **What:** Gallery-24 ('Knee pain: easing pressure') is landscape art saved sideways: its tile and its viewer both show headline and body text running bottom-to-top, and the Rotate button that fixes it is the one hidden under the header. Re-save the file rotated 90 degrees clockwise, which makes it a 1400x788 landscape image, and let landscape art sit on a letterboxed tile.
- **How:** ffmpeg -i gallery-24.webp -vf transpose=1 out.webp; in the tile switch to object-contain with a blurred copy behind when naturalWidth > naturalHeight; keep the Rotate control for any future case.
- **Why:** The patient reads this guide without turning their head or finding a hidden button.

#### CT6-0745 · Add a real print option for each guide

`feature` · impact 4/5 · effort M

- **Where:** src/index.css (no @media print rules exist: confirmed by grep) and the guide viewer in src/pages/GalleryPage.tsx
- **What:** Older patients like paper, but printing the page prints the whole app. The only print stylesheet in the repo is the visit-summary one injected by DashboardPage.tsx (PRINT_CSS); src/index.css has none. Add a Print button in the guide viewer that prints only the open guide, scaled to A4 portrait, with the clinic's address and phone from CLINIC beneath it. The artwork is 788px wide, so on A4 it prints at about 105 dpi and small text will be soft; sharper originals from the clinic would help later.
- **How:** Follow the DashboardPage pattern: a #guide-print root portalled to document.body (the same portal #0 adds) and a small unlayered <style> injected only while the viewer is open: @media print { body > :not(#guide-print) { display:none !important } #guide-print img { width:100%; max-height:250mm; object-fit:contain } }. Injecting it only while open means it can never clash with the visit-summary rule. Button calls window.print().
- **Why:** A guide can go on the fridge or to a relative without a screenshot.

#### CT6-0746 · Offer a 'bigger pictures' view and a tighter phone grid

`feature` · impact 4/5 · effort M

- **Where:** Gallery grid: src/pages/GalleryPage.tsx (~255)
- **What:** At 375px two columns make tiles 144px wide, too small to see any detail, with 24px gaps eating space. Use gap-3 on phones, and add a small 'Bigger pictures / Smaller pictures' switch that moves between one and two columns, remembered per visitor (try/catch around localStorage). Default stays two columns.
- **How:** state cols (1|2) -> grid-cols-1 vs grid-cols-2 below md; aria-pressed buttons with text labels.
- **Why:** A patient with poor eyesight can read the thumbnails without opening each one.

### Locations, Contact and FAQ

#### CT6-0747 · FAQ: every question gets its own link that opens and scrolls to it

`feature` · impact 4/5 · effort M

- **Where:** src/pages/FaqPage.tsx; src/components/ScrollToTop.tsx (keys on pathname only, ignores any #hash); src/data/faq.ts (new `id` per item)
- **What:** `/faq#pregnancy` cannot work: ScrollToTop always jumps to the top and nothing reads the hash. Give each item a fixed slug `id`, open the matching `<details>` on load and on hashchange, scroll it clear of the header, and add a small 'Copy link to this answer' button in each open answer.
- **How:** Stable ids stored in faq.ts (not derived from wording); ScrollToTop skips its top-jump when `location.hash` exists; then link from Resources and treatment pages straight to the relevant answer.
- **Why:** The clinic can send a patient to one exact answer by text or email.

#### CT6-0748 · FAQ: 'Search these answers' with a not-found route to the clinic

`feature` · impact 4/5 · effort M

- **Where:** /faq, above the categories; src/pages/FaqPage.tsx; header search in src/App.tsx (contentMatches, ~line 395)
- **What:** Patients look for one word ('pregnant', 'insurance', 'referral') in a list they must open one by one. Add a search box filtering questions and answers with '3 of 14 match', and an empty state offering 'Ask us' (contact) and the phone number; also feed the questions into the top-bar search so 'pregnant' finds the answer.
- **How:** Filter with the `hidden` attribute so every answer stays in the page for search engines; nothing is hidden until the visitor types; plain label 'Search the questions'.
- **Why:** Faster than opening fourteen items, and it catches the questions the headings do not name.

### Recovery Tools page

#### CT6-0749 · Let visitors list their own exercises; stop printing sample ones as ticked

`feature` · impact 5/5 · effort M

- **Where:** 'Daily Rehab Checklist', summary and print copy; src/pages/DashboardPage.tsx lines 64-69, 611-704, 1223-1232
- **What:** Add a 'My exercises' box where the visitor types what their practitioner gave them (name and how often, add and remove rows, each tickable); the four sample rows stay on screen labelled 'Example list' and are not printed as the visitor's.
- **How:** New state myExercises {id,text,done}[] with a text input and Add button; completedCount for the sample chart keeps counting the example rows only; the print sheet lists myExercises, or 'None entered'.
- **Why:** The printed sheet currently says 'Practice exercises I ticked: Cervical Retraction (Isometric) (3 sets of 10s)' for exercises the clinic never gave the patient, and a list the visitor writes is what a practitioner actually wants to read.

#### CT6-0750 · Rebuild the printed sheet: clinic phone, date lines, ruled writing boxes

`feature` · impact 5/5 · effort M

- **Where:** Print copy and PRINT_CSS; src/pages/DashboardPage.tsx lines 1208-1273
- **What:** Rebuild the printed sheet as one tidy A4 page: clinic name, address, phone and website from CLINIC, 'Date of my appointment' and 'Practitioner' lines beside the Name line, readings in a small table, and empty ruled boxes for 'What I would like help with', 'When it started' and 'Questions to ask'. The 'My notes' part prints only what the visitor typed, not the whole generated note.
- **How:** Extend #visit-summary-print in PRINT_CSS with .vs-box {border:1px solid #000; min-height:28mm; break-inside:avoid}. Read CLINIC.telephone, website and openingHours (never literals; the honesty gate checks). The generated note (lines 204-212) bakes the slider values in when the button is pressed, so moving a slider afterwards makes the printed note contradict the live readings table above it. Print the typed words live from state (soapSymptoms, or the edited note if #14 is adopted) and keep the full generated text for Copy/Share/email (#12, #15, #32).
- **Why:** In print emulation the readings appear twice (under 'My readings' and again inside 'My notes'), the sheet has no clinic phone number, and it ends with a lone '-' under 'Questions I want to ask' that cannot be filled in; older patients write by hand.

#### CT6-0751 · Head-and-neck illustration that follows the sliders and fills the empty gap

`graphics` · impact 5/5 · effort M

- **Where:** Right-hand slider card; src/pages/DashboardPage.tsx lines 707-819
- **What:** Draw a simple side-view head and neck in SVG with an arc that opens as 'Looking down' grows and a second top-view arc for 'Turning', captioned 'Illustration only, not a measurement', placed in the dead space under the sliders. It shows only the visitor's own guess: no healthy-range band, no target mark and no colour that grades the angle.
- **How:** Inline SVG (about 60 lines), transform rotate driven by the slider values (or a fixed neutral pose while they are 'not set', see #1), aria-hidden, strokes in slate/teal tokens. Drop justify-between on the card so the score block sits right after it. Keep the drawing simple and icon-like rather than anatomical so it looks deliberate.
- **Why:** On a 1440px screen the card has 249px of empty white between the pain slider and the Movement score, and 'Looking down 65 degrees' means nothing to most people without a picture.

#### CT6-0752 · Make the note an editable paper-white card with an example when empty

`feature` · impact 4/5 · effort M

- **Where:** Notes helper draft panel; src/pages/DashboardPage.tsx lines 1000-1021
- **What:** Show the generated note in an editable textarea on a white card in 16px sans-serif (not 11px monospace on near-black), pre-fill a greyed example when nothing is drafted, fix the 'DRAFT' tag overlapping the banner and drop the stray empty span.
- **How:** Hold the note in state instead of soapNoteResult-as-string-only, render <textarea> with the same content the print copy reads, use a placeholder-style example under the empty state, give the DRAFT label its own row.
- **Why:** The draft cannot be edited, so 'Questions I want to ask: -' is a dead end, the text is hard to read at 11px mono (it wraps to 'Notes for my / appointment, 25 October / 2026' on a phone) and the DRAFT label clips the banner on desktop.

#### CT6-0753 · Add Share, Save as PDF and email-to-myself for people without a printer

`feature` · impact 4/5 · effort M

- **Where:** Summary actions; src/pages/DashboardPage.tsx lines 935-958
- **What:** Beside 'Print my summary' add 'Share' (phone share sheet), a hint 'Choose Save as PDF in the print window', and 'Email it to myself' that opens the visitor's own mail app with the note pre-filled and no recipient.
- **How:** navigator.share({title,text}) when available, a mailto:?subject=...&body=encodeURIComponent(noteText) link, and one line of help text next to the Print button.
- **Why:** Many older patients have no printer, and window.print on a phone gives a confusing dialog; offering the other ways to keep the sheet makes the feature usable for them without sending anything to the clinic.

#### CT6-0754 · Replace Recharts with a hand-built SVG chart to cut 118 KB gzip

`perf` · impact 4/5 · effort L

- **Where:** DashboardPage chunk; src/pages/DashboardPage.tsx lines 29-39 and 421-446, dist/assets/DashboardPage-*.js
- **What:** Draw the three-series chart as a small inline SVG component (about 120 lines) carrying the legend, end labels, dual axis, sample watermark and keyboard-reachable values. Recharts is imported only by this page, and its chunk (about 100 KB gzip) is precached for every first-time visitor, so removing it speeds up the whole site's first visit.
- **How:** Scale functions from chartData for paths and ticks; keep tap/hover values and keyboard access (the #18 table) so nothing is lost; implement #6, #10, #41 and #42 inside this component if adopted, otherwise do them in Recharts first; then remove recharts from the imports and package.json. Effort L.
- **Why:** The built DashboardPage chunk is 413,880 bytes (120,666 gzipped), almost all Recharts, for one eight-point chart on a noindex preview page; an SVG of a few KB loads instantly on slow phones.

### Header, search, toasts, breadcrumbs

#### CT6-0755 · Search the pages, hours, phone, address and every FAQ question

`feature` · impact 5/5 · effort M

- **Where:** Top bar search; src/App.tsx contentMatches (L417-443); new src/data/searchIndex.ts built from src/data/clinic.ts, faq.ts, resources.ts; src/pages/FaqPage.tsx for anchors
- **What:** Typing hours, opening, phone, address, where, book, team, questions, insurance, pregnant or home visit returns 'Nothing matches', although the site holds answers: the hours, address and phone (Locations and Contact pages), 14 FAQ questions (insurance, pregnancy, what to wear) and Clare Rogers's Home Visits service. Add pages, clinic facts, FAQ questions and resource titles as result sources, each tagged 'Page', 'Question' or 'Clinic details'.
- **How:** New src/data/searchIndex.ts built at load from: page names (the nav labels, plus 'Our Team' and 'Opening hours'), CLINIC (address, phone, email and hours words, each linking to /locations or /contact), FAQS (q to /faq#faq-<slug>), RESOURCES and VIDEOS titles (/resources), and each practitioner's services array (so 'home visits' reaches /practitioners/clare-rogers). Give each FaqPage <details> an id and add an effect that reads location.hash, opens that <details> and scrolls it into view (ScrollToTop only handles pathname changes). Index only words the source really contains so 'parking' or a price still reaches the no-match panel.
- **Why:** These are the first things patients type and today nearly all of them dead-end.

#### CT6-0756 · Replace the bell's six-second toast with an Opening hours panel

`feature` · impact 4/5 · effort M

- **Where:** Top bar bell; src/App.tsx todaysHoursNotice() (L342-353) and the bell button (L635-642); new HoursPopover component
- **What:** The bell's six-second toast gives no sign the clinic is shut at 9.30pm. Make it a clock-icon 'Opening hours' popover that stays until closed: the three rows from CLINIC.openingHours, a computed line ('Usually open until 8pm today', 'Usually closed now, next usual opening Monday 8am', or 'Usually closed on Sundays'), plus 'Call 01227 366473' and 'Book online' buttons.
- **How:** Compute from CLINIC.openingHoursSpec using Intl.DateTimeFormat with timeZone 'Europe/London' and hour/minute parts (today's code only formats the weekday). Never print the bare words 'Open now' and keep 'usual'. Swap Bell for Clock (already imported), keep the aria-label 'Opening hours', and close on Escape and outside click like ThemePicker. Buttons use CLINIC.telephoneLink and BOOKING_URL (new tab, noopener).
- **Why:** Opening hours are the most wanted fact on a clinic site and deserve a stable, readable home.

#### CT6-0757 · Search results with icons, highlighted letters, group headings and a count

`graphics` · impact 3/5 · effort M

- **Where:** Search drop-down result rows; src/App.tsx L580-618
- **What:** Result rows are plain text plus a tag, and 'massage' shows 6 of 10 matches with no sign that 4 are hidden. Add a small icon per kind (Stethoscope, User, HelpCircle, Clock), bold the typed letters, put light group headings ('Treatments', 'Our team', 'Questions') and end a capped list with 'Showing 6 of 10, see all'.
- **How:** Replace slice(0, 6) with a per-group cap plus a count row linking to /treatments?q=<query> (#36). Split labels with the same match positions the scorer used (#4) into <mark> with a light teal background and no colour change, so the contrast gate is unaffected. Keep the existing 'why it matched' hint. Do not add new kind chips (#2) or the settings group heading (#31).
- **Why:** Faster to scan, and visitors never wonder where the missing results went.

#### CT6-0758 · Print stylesheet for every page, with a clinic letterhead

`feature` · impact 3/5 · effort M

- **Where:** Every page when printed; no @media print outside src/pages/DashboardPage.tsx (L1258); src/index.css; src/App.tsx header, aside and dock
- **What:** Printing any page produces the fixed bar, menu and dock on every sheet and pale-on-dark text. Add an unlayered print stylesheet: hide the bar, menu, dock, cog, toasts, screensaver and film; force text to black on white (headings and breadcrumb included); and add a one-line letterhead (name, address, phone, website from CLINIC) plus the breadcrumb as plain text at the top.
- **How:** Unlayered @media print block in src/index.css (the Dashboard does the same; its PRINT_CSS must keep winning). Static fixed elements set to display:none, main padding-top zeroed, headings and links forced to #000. Letterhead is a print-only block in Layout fed by CLINIC (display:none on screen). Check it with a real print preview of /locations and /treatments/osteopathy, since screenshot emulation shows backgrounds.
- **Why:** Patients print treatment pages and directions to bring to an appointment or hand to a relative.

### Side menu, mobile dock, footer

#### CT6-0759 · Turn the decorative pulse ribbon into a Book / Call / hours card

`feature` · impact 5/5 · effort M

- **Where:** Foot of the left sidebar (expanded and collapsed); src/App.tsx PulseRibbon, src/index.css .pulse-trace
- **What:** Turn the decorative pulse ribbon into a small card: the teal heartbeat line as its top strip, then a Book online button, a tap-to-call number and today's usual hours. Collapsed, show two icon buttons (calendar, phone) with aria-labels.
- **How:** Replace PulseRibbon in src/App.tsx with SidebarContactCard: the existing SVG at h-6 on top; below it a BOOKING_URL link (target _blank, rel noopener noreferrer, 'Book online' plus ExternalLink glyph), a tel: link from CLINIC.telephoneLink, and the shared 'Usually open today' line from the live-hours item. White text on the existing slate-950 card keeps contrast. Do NOT hide it on short windows: below 820px tall switch to a compact one-row variant (two buttons) placed at the end of the scrolling list, as set out in the short-laptop item. Collapsed rail: 80px wide with 9 icons already needs 624px, so put the two icon buttons inside the scroll region too and give them focus-inset styling because the aside is overflow-hidden.
- **Why:** The sidebar has no booking or phone action at all; the 64px ribbon is the only spare real estate and currently carries no information.

#### CT6-0760 · Give the phone drawer a foot: Call, Book online and today's hours

`feature` · impact 4/5 · effort M

- **Where:** Bottom of the mobile drawer under the 'Contact' row; src/App.tsx Sidebar (mobile branch)
- **What:** Under the nine links add a compact foot: a Book online button and a tap-to-call number side by side, with today's usual hours as one line underneath. It sits at the end of the scrolling list so large text never loses menu rows.
- **How:** In the mobile branch of Sidebar (src/App.tsx) reuse the sidebar contact card in a compact variant (about 96px: two buttons and one hours line). Probe: last link bottom is y=701 on a 375x812 phone, leaving roughly 100px, not a tall card. Change phone rows from py-3/space-y-2 to py-2.5/space-y-1 so the foot fits at 812; at 375x667 and at 150% text the nav scrolls, so place the foot inside the scroll region rather than as a shrink-0 block. The quick text-size buttons and any install note (separate items) must share this one foot as a single compact block, not three stacked cards.
- **Why:** The drawer is where phone visitors look for how to contact the clinic and today it offers neither the phone number nor booking.

#### CT6-0761 · Add a 'Back to top' control for very long pages

`feature` · impact 4/5 · effort M

- **Where:** Every long page, especially Home (21,832px tall at 375px) and Patient Guides; new src/components/BackToTop.tsx, footer
- **What:** Show a round Up button after about two screens of scrolling and a 'Back to top' link at the end of the footer.
- **How:** ScrollToTop.tsx only resets on route change. Add a button that appears when scrollY > 1.5*innerHeight, placed above the settings cog on phones (bottom: calc(var(--dock-h)+4.5rem), right-4), scrolling smoothly unless useStillMotion() is true, then focusing #main-content.
- **Why:** Phone pages are 8 to 31 screens tall and the only way back to the menu is a long swipe.

#### CT6-0762 · Quick text-size buttons (A / A+ / A++) in the drawer and footer

`feature` · impact 4/5 · effort M

- **Where:** Drawer foot and footer; src/components/SettingsPanel.tsx slider (min 0.8, max 1.5), 'open-settings' event in CommandContext
- **What:** Add three labelled buttons that set the real text-size setting in one tap, plus a 'More settings' link that opens the existing panel.
- **How:** Buttons call updateSetting('fontSizeMultiplier', 1 | 1.25 | 1.5) with aria-pressed, so the Settings slider stays in sync; 'More settings' dispatches window.dispatchEvent(new CustomEvent('open-settings')). Style the A buttons at 16/20/24px so they preview themselves.
- **Why:** The setting exists but is behind an unlabelled cog; patients who need bigger text should not have to find a slider.

### Settings panel and personalisation

#### CT6-0763 · A visible 'Text size  A- A A+' control outside Settings

`feature` · impact 5/5 · effort M

- **Where:** Header cluster beside the palette button (App.tsx ~line 634); phone drawer and dock; src/context/SettingsContext.tsx
- **What:** Add a labelled three-step control (Normal 100%, Large 125%, Extra large 150%) that calls updateSetting('fontSizeMultiplier'). Today text size sits behind an icon-only cog, then the Accessibility tab, then a 6px slider.
- **How:** Small TextSizeControl component using aria-pressed buttons with the words 'Text size' visible on desktop and a single 'Aa' button on phones that cycles the three steps; reuse the same setting so the Settings slider stays in sync. Ship after the 150% shell fix.
- **Why:** Older patients can enlarge the text in one tap instead of three discoveries.

#### CT6-0764 · One-tap 'Quick set-ups' filling the empty Settings sidebar

`feature` · impact 5/5 · effort M

- **Where:** Settings sidebar below the four tabs (about 60% of its height is empty on desktop), src/components/SettingsPanel.tsx:301-314, SettingsContext.tsx
- **What:** One-tap 'Quick set-ups' filling the empty lower half of the Settings sidebar (about 60% of its height is empty on desktop): 'Easier to read' (text 125%, High contrast look, still pictures instead of films), 'Calm and still' (Reduce movement on, Page movement and film off, Card glow and Grid pattern off) and 'As the clinic made it'. Each shows one plain sentence about the visual change only (no health claim) and can be undone.
- **How:** Add applyPreset to SettingsContext: each preset is a batch of existing updateSetting keys applied in ONE setSettings call, with the previous settings kept in a ref. Undo is an inline 'Applied. Undo' line inside the dialog (role=status, a real button), not a toast. Ship after #0 and #6 so no preset selects a broken combination, and leave the None background out of 'Calm and still' until #0 is fixed. 'As the clinic made it' is the same reset as #11 and must share its Undo.
- **Why:** Non-technical patients will not tune 14 controls, but they will press one button that says what it does.

#### CT6-0765 · Wallpaper tiles with preview pictures, plain names and groups

`graphics` · impact 5/5 · effort M

- **Where:** Settings > Canvas & Art > Background grid; src/components/SettingsPanel.tsx:155 (wallpaperOptions) and :340-372; new stills under public/img/
- **What:** Wallpaper tiles with preview pictures, plain names and groups. The 19 choices are text-only tiles in tiny capitals (Hyperspace, Matrix, Polyrhythm, DNA) with an orphan last row. Give each a still preview and a plain description of what it draws, grouped (Quiet, Patterns, Playful, Your own pictures) with the calm ones first. Nothing is removed and the stored ids stay the same.
- **How:** Sixteen are canvas patterns (fluid, polymetric, hyperspace, network, waves, grid, matrix, rain, circuit, aurora, particles, constellation, orbs, ripple, polyrhythm, dna): capture one 16:9 webp each from the real WallpaperCanvas with a throwaway playwright script (default teal, still frame) into public/images/wallpaper-<id>.webp (about 5KB each, loading=lazy). The other three need no capture: 'video' reuses the chosen film's poster from VIDEO_WALLPAPERS (/video/*.jpg), 'static-image' shows the chosen guide thumbnail, 'none' is a flat swatch of the ground colour (see #0). Add an id to {label, blurb, group} map in SettingsPanel and write each blurb by looking at its still so it only says what is drawn.
- **Why:** Visitors can choose by looking instead of guessing what 'Polymetric' means.

#### CT6-0766 · Make the 'High contrast' look actually high contrast

`a11y` · impact 5/5 · effort L

- **Where:** src/index.css:175-182 (:root[data-app-theme='contrast']), src/components/ThemePicker.tsx:48-55, src/context/SettingsContext.tsx:173-177 (dead highContrastMode)
- **What:** The theme only recolours the header and sidebar; captured on /treatments/osteopathy the body copy stays light-weight grey on a translucent card despite the label 'Strong edges, maximum legibility'. Add real rules for body copy, card edges, links and glass.
- **How:** Under :root[data-app-theme='contrast'] add unlayered rules: body text #0f172a at weight 400 or more, solid white cards with 2px dark borders (no blur or alpha), underlined links. Map any saved highContrastMode:true to appTheme 'contrast' instead of the dead .high-contrast class, and add the theme to the contrast audit's theme passes.
- **Why:** A low-vision patient who picks the theme named for them should get it, not a recoloured menu.

#### CT6-0767 · Read Aloud follows the sentence being spoken, with Pause and Next

`feature` · impact 5/5 · effort L

- **Where:** src/utils/readAloud.ts:44-60 (sentence queue), src/components/ListenButton.tsx, src/index.css (new ::highlight rule)
- **What:** Read Aloud follows the sentence being spoken. The queue in readAloud.ts speaks sentence by sentence but exposes no progress and no way to skip. Add an onSentence callback, paint the current sentence with the CSS Custom Highlight API, and add Pause/Resume and Previous/Next sentence (their buttons live in the docked bar from #13).
- **How:** In speakNext call onSentence(index, count). Map each sentence to a Range by walking the block's text nodes with the same whitespace normalisation toSentences uses, and fall back to no highlight if offsets do not line up. Use CSS.highlights.set('ct6-reading', new Highlight(range)) only when 'highlights' in CSS, and style ::highlight(ct6-reading) as the aura colour at about 25% alpha with no text-colour change. Do not rely on speechSynthesis.pause(): implement Pause as cancel() while remembering the sentence index, Resume as re-speaking from that sentence, and Next/Previous the same way. Announce 'Sentence 2 of 5' in an aria-live=polite status.
- **Why:** Listeners with low vision or reading difficulty can keep their place instead of hearing a voice with nothing to follow.

#### CT6-0768 · Dock a 'Reading aloud - Pause - Stop' bar instead of a chip stranded mid-page

`feature` · impact 4/5 · effort M

- **Where:** src/components/ListenButton.tsx:53-58 (pinned while speaking) and :141-171
- **What:** Dock a 'Reading aloud - Pause - Stop' bar instead of a chip stranded mid-page. While reading, the stop chip stays at its old screen position: after scrolling 700px it floats over the 'ADRIAN HATCHER' name on an unrelated card. Replace it with a bar docked at the bottom centre above the phone dock. The bar hosts the Pause/Resume, Previous/Next and 'sentence 2 of 5' controls whose engine is built in #8; this item is their placement and the announcements.
- **How:** When speaking is true render a fixed bar (bottom-24 on phones, bottom-6 on desktop) with Stop always present and the #8 controls once they exist; keep the aura on the passage being read; announce start and stop in an aria-live region; make sure it never sits over the dock's Call/Book buttons.
- **Why:** The stop control is always in the same place and never hides someone's name or phone number.

#### CT6-0769 · Put the nine colour looks inside Settings, not only behind an icon in the header

`feature` · impact 4/5 · effort M

- **Where:** Settings > Canvas & Art (heading says 'Theme & Canvas Layer' but has no theme); src/components/ThemePicker.tsx:23-96, App.tsx:634, src/context/CommandContext.tsx:140-156
- **What:** Add a 'Colour look' block at the top of the first tab with the nine swatch cards, applied live. Keep the header palette button.
- **How:** Move THEMES to src/data/appThemes.ts so the index.css tokens, ThemePicker, command bar and panel share one list; render the same swatches in SettingsPanel using updateSetting('appTheme').
- **Why:** The only place patients expect to find a colour choice currently does not contain one.

#### CT6-0770 · A voice choice and a 'Hear a sample' button beside Reading Speed

`feature` · impact 4/5 · effort M

- **Where:** src/components/SettingsPanel.tsx:701-716 (Reading Speed shown as '1.00x'), src/utils/readAloud.ts:31-35 (pickVoice fixed to en-GB)
- **What:** A voice choice and a 'Hear a sample' button beside Reading Speed. pickVoice() is fixed to en-GB then any English voice (readAloud.ts:31-35). Add a list of the device's English voices (labelled 'from your device') and a 'Hear a sample' button; store the choice as readAloudVoice (a voiceURI) and fall back to pickVoice().
- **How:** Read speechSynthesis.getVoices() again on 'voiceschanged', filter lang starting 'en', keep the sample text a neutral sentence, and hide the picker when no voices exist. Speed wording is covered by #19.
- **Why:** Visitors can hear the effect of the speed slider and pick a voice they find easy to follow.

#### CT6-0771 · An 'Easier-to-read lettering' option: hyperlegible font, roomier lines, bolder weight

`feature` · impact 4/5 · effort M

- **Where:** New Settings > Accessibility rows; public/fonts/ (only Inter and Outfit today), src/index.css, pages using font-light such as TreatmentDetailPage.tsx:156
- **What:** Add three independent switches: self-hosted Atkinson Hyperlegible lettering (OFL licence, about 40KB woff2), 'Roomier lines' (line-height 1.9, 62ch measure) and 'Bolder text' (font-light 300 becomes 400). No health claims, only the visual change.
- **How:** Set html classes from SettingsContext and add unlayered overrides so the Tailwind-layer order cannot fight them; ship the licence text alongside the font.
- **Why:** Body copy is weight 300 grey on glass, and some readers need steadier letters and more space.

#### CT6-0772 · A true dark reading surface for Midnight, Ocean, Forest and Graphite

`visual` · impact 4/5 · effort L

- **Where:** src/index.css (unlayered theme rules), card surfaces across pages that use bg-white/ bg-white/80
- **What:** Today only the header and sidebar go dark; the reading cards stay bright white. Add theme-scoped overrides so cards use the theme's dark surface with light text, then let the Midnight contrast pass prove it.
- **How:** Introduce --card-bg and --card-text tokens per theme and unlayered selectors targeting the card classes inside #main-content; rerun audit-contrast's theme passes (seed appTheme) and fix what fails before shipping.
- **Why:** Night-time readers get a page that is actually dark instead of dark menus around white glare.

### Photography, illustration and graphics

#### CT6-0773 · Draw a 14-icon treatment set and show it on every card and hero

`graphics` · impact 4/5 · effort L

- **Where:** src/components/AnatomyMotif.tsx (4 sketches); TreatmentsPage.tsx lines 185-189; TreatmentDetailPage.tsx lines 135-139 (opacity 6 to 7%)
- **What:** The only treatment drawings are a spine, neck, leg and foot sketch at 6 to 7% opacity, so they are practically invisible (the Face Lift and Digestive cards show only a faint '@6t'). Draw one matched icon per treatment (same 64px grid, 1.75 stroke, rounded) and show it as a visible teal tile on each card and detail hero.
- **How:** Design 14 SVGs (osteopathy, Swedish, therapeutic, Thai oil, digestive, pregnancy, face, head, foot, hot stone, sports, acupuncture, hypnotherapy, footcare). Add them to AnatomyMotif.tsx and key them by treatment id as TREATMENT_MOTIFS already does.
- **Why:** A consistent icon family makes the treatment list scannable and looks designed.

### Motion and micro-interactions

#### CT6-0774 · Pinch, double-tap and button zoom for the patient guide lightbox

`feature` · impact 5/5 · effort M

- **Where:** /gallery lightbox, src/pages/GalleryPage.tsx:384-406 (the motion.img), controls row at 366-382
- **What:** On a 375px phone each 788x1400 guide is shown about 340px wide (screenshot N-lightbox-phone), so the small print inside the infographics cannot be read, and the only tools are Rotate and Download (the page's own pinch-zoom is clumsy inside a fixed dialog). Add proper zoom and pan to the guide lightbox in src/pages/GalleryPage.tsx (motion.img at 384-406, controls row at 366-382).
- **How:** Use Pointer Events and set touch-action: none on the image (otherwise native page pinch fires pointercancel and the custom pinch never works); track two pointers for pinch; double-tap/double-click jumps between fit and about 2.2x at the tap point, capped at the file's native 788px so it never blurs; drag pans when zoomed; add visible Plus, Minus and Fit buttons (44px hit area) for older visitors and arrow-key pan while zoomed; reset zoom on next/previous and on close; keep the existing rotation; apply zoom without a spring under reduced motion.
- **Why:** The guides are pictures of text; zooming is the difference between reading them and not, and older patients should not have to rely on browser page-zoom while a dialog is open.

#### CT6-0775 · Show a page-shaped skeleton inside the frame while a page loads

`motion` · impact 5/5 · effort M

- **Where:** src/App.tsx:1157-1172 (root Suspense fallback) and the <Outlet/> at 861; src/components/ui/Skeleton.tsx (written but used nowhere)
- **What:** Measured with a slow page chunk: the whole interface vanishes (no menu, header, footer or dock), leaving only the wallpaper emblem, the cog and a 3px line (screenshot B-slow-chunk-700ms). A cold deep link from Google to /treatments looks identical until the chunk arrives. Keep the frame and show a calm page-shaped skeleton where the page will be.
- **How:** Wrap <Outlet/> (or the animated page container from the persistent-frame item #2) in its own <Suspense fallback={<PageSkeleton/>}> inside Layout (App.tsx:861). PageSkeleton: a hero-shaped block (rounded-[4rem], about 16:6) plus three cards built from src/components/ui/Skeleton.tsx (written but used nowhere), but tinted translucent (bg-white/10) instead of its solid bg-slate-200, with role="status" aria-busy and aria-label "Loading page". Fade it in after a 150ms CSS animation-delay so a cached chunk (the service worker precaches every page) never flashes it. Slow shimmer, flat tint under .reduce-motion; keep the 3px route-progress line at the root.
- **Why:** On mobile data the visitor sees the clinic's frame and a clear 'loading here' shape instead of a near-empty screen that looks broken.

#### CT6-0776 · Keep the menu, header and footer in place when changing page

`motion` · impact 5/5 · effort L

- **Where:** src/App.tsx:1173-1220 (Routes key={location.pathname} wrapping the Layout route), PageWrapper 682-703, Layout 705-1075; src/components/MobileNavDock.tsx:42
- **What:** Measured: tapping a menu link destroys and rebuilds the whole frame. The sidebar and header are replaced about 0.45s after the tap, the pulse ribbon clock jumps from 4,876ms to 0, the page content sits at zero opacity from roughly 0.3s to 0.6s and is fully visible at about 0.73s. The sidebar pill (layoutId sidebar-active, App.tsx:254) and dock dot (layoutId dock-active-indicator, MobileNavDock.tsx:42) can therefore never glide. Keep the frame mounted and animate only the page.
- **How:** Keep Layout mounted as the parent route and move the keyed animation inside it: in Layout replace <Outlet/> (App.tsx:861) with const location = useLocation(); const outlet = useOutlet(); <AnimatePresence mode="wait" initial={false}><PageWrapper key={location.pathname}>{outlet}</PageWrapper></AnimatePresence> (AnimatePresence holds the exiting child's element, so the old page keeps rendering while it exits); remove key={location.pathname} from <Routes> and the AnimatePresence around it (App.tsx:1173-1220) and drop the per-route PageWrapper wrappers. Things that currently reset by accident and must now be handled on purpose: (1) ListenButton's navigate handler listens to hashchange/popstate, which never fire for router links, so today speech stops only because the frame unmounts; call stop() from src/utils/readAloud.ts on every pathname change; (2) isImmersive and isOpenMobile now survive a page change, so decide that immersive stays on (Escape and Show menus still restore) and keep the drawer closing on a link tap; (3) module globals shellHasAppeared and lastFocusedPath can go, keep the effect that focuses #main-content; (4) header search text and toasts now persist, clear the search on navigate (openResult already does). Re-run npm run gates, npm run journey and npm run focus.
- **Why:** The frame stops flickering on every tap, the header search text and menu scroll survive, the header and footer emblem films stop restarting, and the active-page indicators finally slide between items.

#### CT6-0777 · One shared Reveal component instead of seven scroll-reveal recipes

`motion` · impact 4/5 · effort M

- **Where:** src/pages/HomePage.tsx (15 whileInView blocks between lines 194 and 866), TreatmentsPage.tsx:156-180, GalleryPage.tsx:241-265, ResourcesPage.tsx:176-198 and 235-258
- **What:** Home alone mixes slide from left 30px, left 40px, up 20, 30 and 40px, scale 0.95 and scale plus rise, with durations of 0.7 to 0.8s and delays up to 0.6s; every other page re-declares its own variants. Replace them with two tokens.
- **How:** Create src/components/Reveal.tsx exporting Reveal and RevealList: rise 14px, 420ms, ease [0.22,1,0.36,1], stagger 60ms, viewport once with margin 0px 0px -12% 0px; move useStillMotion (App.tsx:124) into a hook it reads so reduced motion becomes a 100ms opacity fade.
- **Why:** The whole site arrives with one consistent, quieter rhythm, and a future page cannot add a new style by accident.

#### CT6-0778 · Swipe between guides with direction-aware slides and preloaded neighbours

`motion` · impact 4/5 · effort M

- **Where:** src/pages/GalleryPage.tsx:384-406 (key={selectedIndex} scale 0.9 to 1) and the next/prev handlers at 184-194
- **What:** Moving between guides re-mounts the image with a scale-in and no sense of direction, there is no swipe on touch, and each neighbour is only fetched after the tap. Add gestures and direction.
- **How:** motion drag="x" on the image with a 80px or velocity threshold; AnimatePresence custom={direction} mode="popLayout" so the old guide slides out as the new one slides in; new Image().src preload for index plus and minus one after open; arrow keys and buttons stay; when zoomed, drag pans instead.
- **Why:** Phone visitors expect to swipe through a set of pages, and neighbouring guides appear instantly instead of popping in blank.

#### CT6-0779 · Add press feedback and tap handling for touch screens

`motion` · impact 3/5 · effort M

- **Where:** src/index.css (no -webkit-tap-highlight-color or touch-action anywhere); card links in TreatmentsPage.tsx:181, PractitionersPage.tsx:222, ResourcesPage tiles; src/components/MobileNavDock.tsx:29-47
- **What:** There are 33 active: states, all on primary buttons. Cards, tiles and every dock item give no response when pressed, and the browser's default grey tap box is the only feedback on most other links. Add one shared press language, and remove the default tap box only where the replacement exists.
- **How:** In src/index.css add a .press class (transition: transform 80ms, background-color 80ms; :active { transform: scale(.985); background tint }) and apply it to card links (TreatmentsPage.tsx:181, PractitionersPage.tsx:222, ResourcesPage tiles) and MobileNavDock links; set -webkit-tap-highlight-color: transparent only on .press elements, and touch-action: manipulation on a, button and [role=button] globally (removes the double-tap delay). Give plain text links and footer links an :active colour change rather than stripping their tap box. Under reduced motion use the background tint only (no scale).
- **Why:** On a lazy-loaded page a silent tap looks like a miss, so patients tap twice; instant visual acknowledgement stops that.

#### CT6-0780 · Fade photos in when they have loaded, not when they mount

`motion` · impact 3/5 · effort M

- **Where:** src/pages/HomePage.tsx:87-98 (hero motion.img fades over 2.5s from mount); every loading="lazy" photo in PractitionersPage.tsx:226, TreatmentsPage.tsx:191, HomePage.tsx:467/546
- **What:** The hero fade runs from the first frame, so a 2400px photo that arrives later simply pops in with no fade, and lazy portraits and treatment photos snap in hard as they decode. Drive the fade from the image's own load.
- **How:** A small FadeImage component: opacity 0 to 1 on onLoad (check img.complete in a ref for cached images), a flat bg-slate-800 behind it, and for the hero start the scale/opacity animation from onLoad; under reduced motion show the image at once.
- **Why:** Slow connections get a graceful arrival rather than a jump, and nothing changes for fast ones.

### Phone experience (320-430px)

#### CT6-0781 · Make phone search a full-width sheet: it is 76px wide today

`feature` · impact 5/5 · effort M

- **Where:** src/App.tsx lines 506-631 (search field and results dropdown)
- **What:** At 375px the header search input and its results dropdown are both 76px wide, so results read 'Osteopa' and 'Full-Bod Back Massage'. A search icon should open a full-width sheet under the header with the same treatment, condition and practitioner results as 56px rows (keeping the 'Treats this' / 'Who it is for' hints) and shortcuts to Treatments, Team and Contact when empty.
- **How:** On isMobile render an icon button in Header that toggles the sheet, but render the sheet through createPortal(document.body) or from Layout, not inside Header, because the header's backdrop-filter traps fixed children. Sheet: fixed inset-x-0 top-[var(--layout-header-height)] with max-h in dvh, containing the existing input (text-base, which also settles the header-field part of #27), contentMatches and filteredCommands lists as 56px rows; close on Escape, Back, or a tap outside. Leave the desktop box untouched.
- **Why:** Search currently exists on phones but cannot be used to read a single result.

#### CT6-0782 · Give the phone header a clinic wordmark and stop it overflowing

`layout` · impact 5/5 · effort L

- **Where:** src/App.tsx Header (lines 459-678) and Sidebar foot (lines 297-310)
- **What:** The phone header is six icon buttons (menu, eye-slash, search, palette, bell, fullscreen) with no clinic name anywhere, and the fullscreen button ends at x=386 on a 375px screen (completely off-screen at 320px). Show menu, the 'Osteopathy & Wellbeing @CT6' wordmark (links Home), a search icon and a Call icon, and move palette, hours, hide-menus and fullscreen into a 'Display' section of the drawer so every control stays reachable.
- **How:** When isMobile render the existing Logo plus a two-line wordmark in place of the four utility buttons and reuse those same components in the drawer footer; header height can fall from 72px to 56px.
- **Why:** Visitors arriving from Google can see whose site it is, nothing is clipped, and 16px of every screen is returned to the page.

#### CT6-0783 · Guide viewer needs swipe, pinch zoom and a read-larger mode

`feature` · impact 5/5 · effort L

- **Where:** src/pages/GalleryPage.tsx lines 366-406 (viewer controls and image)
- **What:** Each guide is 788x1400px of small print but opens fitted to the screen at 343x608 (43% size). Native page pinch-zoom works but is awkward over a fixed overlay, there is no swipe between guides, and the 64px prev/next arrows sit on the artwork's edges. Add a 'Read larger' toggle that shows the image at natural width in a pannable container, swipe left/right between guides in fit mode, and move prev/next and the counter to a 56px bottom bar.
- **How:** In src/pages/GalleryPage.tsx fit mode: motion drag='x' with dragSnapToOrigin and a 60px offset threshold calling next()/prev(). Read-larger mode: switch drag off and put the image in an overflow-auto container with touch-action: pan-x pan-y pinch-zoom so panning and swiping never compete; reset to fit mode when moving to another guide. Keep the keyboard arrows and R. Build it on the portal from #0 so the bottom bar is not under the dock.
- **Why:** The guides are pictures of text, so on a phone they cannot currently be read.

#### CT6-0784 · Add a phone padding scale: cards in cards leave 229px of text

`layout` · impact 5/5 · effort L

- **Where:** Card padding across src/pages/*.tsx, e.g. TreatmentDetailPage.tsx 131/194/293/365, ContactPage.tsx 197/230, HomePage.tsx 333/357/416/824, LocationsPage.tsx 84/144, ResourcesPage.tsx 155, PractitionerDetailPage.tsx 167/187/279
- **What:** On a 343px column, 40px of section padding inside 40px of card padding leaves a 229px text column (measured on the Osteopathy 'About' text), roughly 28 characters a line, and nested white boxes inside tinted panels take another 32px. Introduce a phone scale of p-5 for cards, p-4 for nested cards and p-6 for hero panels, with 1.5-2rem corner radii, restoring today's p-8 to p-12 from sm up.
- **How:** Replace the fixed paddings with p-5 sm:p-8 md:p-10 style pairs on the roughly 25 largest panels, then re-run npm run gates because text positions move (contrast and focus audits).
- **Why:** Wider lines mean fewer breaks, shorter pages and much easier reading for older patients.

#### CT6-0785 · Restore scroll position when Back returns to a long list

`feature` · impact 4/5 · effort M

- **Where:** src/components/ScrollToTop.tsx; src/App.tsx Routes (lines 1173-1176)
- **What:** ScrollToTop sends every route change to the top, Back included, so a patient who opened the tenth of fourteen treatments returns to the top of a 17,000px list and has to find their place again.
- **How:** In src/components/ScrollToTop.tsx use useNavigationType(): save window.scrollY per location.key in sessionStorage when leaving; on POP restore it, retrying in a requestAnimationFrame loop for about 1.5s until document height is tall enough (the lazy page mounts after the exit animation); PUSH still scrolls to 0. Note Treatments and Team filter and search state is not kept across Back, so restore only helps the unfiltered list.
- **Why:** Comparing treatments or practitioners is the main thing phone visitors do, and Back is their main gesture.

#### CT6-0786 · Show 'usual hours today' beside Call and Book

`feature` · impact 4/5 · effort M

- **Where:** src/App.tsx todaysHoursNotice (lines 342-353); Home hero; Contact telephone card (src/pages/ContactPage.tsx 159-170); top of the drawer
- **What:** The site already works out today's usual hours for the bell toast but shows them only on request. Add a small chip such as 'Usual hours today: 8am - 8pm' (or 'Closed today, back Monday 8am') next to the Call button on the Home hero, the Contact telephone card and the top of the drawer, keeping the word 'usual' because bank holidays are not recorded.
- **How:** Extract the day lookup in todaysHoursNotice into a small function that returns a short string from CLINIC.openingHoursSpec in the Europe/London zone and reuse it in the three places.
- **Why:** The most common phone question, 'are they open now?', is answered before anyone dials.

#### CT6-0787 · Locations: real action buttons, an hours list, no mid-word email break

`feature` · impact 4/5 · effort M

- **Where:** src/pages/LocationsPage.tsx lines 84-139 (DIRECTIONS_URL at 20-22)
- **What:** The phone link is a 20px-high underlined number, the email breaks mid-word ('wellbei / ng.co.uk' from break-all), hours are one pipe-separated sentence, and Directions offers only Google Maps. Give phones three 56px buttons (Call, Email, Directions) plus 'Open in Apple Maps' and 'Copy address', show hours as Mon-Fri / Sat / Sun rows, and use overflow-wrap:anywhere at a smaller size for the email.
- **How:** Build the Apple Maps link from the same CLINIC address fields as DIRECTIONS_URL, and use navigator.clipboard for Copy address with a toast.
- **Why:** The page called 'Find the Clinic' should get a patient to the door, whichever map app their phone prefers.

#### CT6-0788 · Patient guides: add subject chips so 38 thumbnails can be found

`feature` · impact 4/5 · effort M

- **Where:** src/pages/GalleryPage.tsx lines 27-73 (GUIDE_TOPICS) and 239-308 (grid)
- **What:** 38 tiles of 144px-wide thumbnails form 19 rows (about 6,500px) with no way to jump to 'Sciatica', 'Headaches', 'Knee' or 'Foot'. GUIDE_TOPICS already names every guide, so derive subject chips and counts from those strings (for example /sciatic/, /headache|neck/, /knee/, /foot|heel|arch/) and show the matching tiles, with 'All' as the default.
- **How:** useMemo to bucket GALLERY_IMAGES by keyword, a sticky chip row below the header, and an sr-only count status like the Treatments page; the chips filter by the topic wording only and add no medical claims.
- **Why:** Patients looking for their problem can find it in one tap instead of scrolling six screens.

### Tablet, large screens, zoom and print

#### CT6-0789 · Add a print stylesheet so every page prints as a clean sheet

`feature` · impact 5/5 · effort M

- **Where:** src/index.css (new unlayered @media print block); src/App.tsx lines 805-830 (shell wrapper); src/pages/DashboardPage.tsx lines 1249-1271
- **What:** Only the visit summary has print rules. Printing any other page prints the 280px menu, header, phone dock and settings cog on every sheet (fixed elements repeat), squeezes the page to about 440px of the sheet because the layout is chosen by JavaScript from the screen width, paints the wallpaper, and with the browser's default 'no backgrounds' the white headlines vanish (Contact loses 'recovery.'). A page printed before it has been scrolled also prints its lower sections invisible.
- **How:** Add one unlayered @media print block to src/index.css (unlayered beats every @layer): @page { size: A4; margin: 14mm }; display:none for #main-sidebar, the header, the dock, the settings cog, ListenButton, the three wallpaper layers, toasts and the idle screen (one shared print-hide class); zero the shell wrapper's inline padding-left through a data-shell attribute with !important; html and body #fff; inside main reset EVERY element to background transparent, colour #000, no box-shadow, text-shadow, filter, backdrop-filter, animation or transition (dark cards such as Contact's 'What happens to your message' and text-transparent bg-clip-text headings must print black on white); force unrevealed sections visible with main [style*="opacity: 0"] { opacity: 1 !important; transform: none !important } (CSS, so no timing problem). Keep #visit-summary-print printing alone: leave its own PRINT_CSS rule in place and test both an ordinary page and a summary.
- **Why:** Patients print contact details, practitioner pages and FAQs, and today the paper copy is mostly furniture.

### Themes and alternative modes

#### CT6-0790 · Build a real High contrast mode and wire the dead highContrastMode setting

`a11y` · impact 5/5 · effort L

- **Where:** src/index.css (new unlayered block after the focus rules); src/context/SettingsContext.tsx lines 173-177; src/components/ThemePicker.tsx 'High contrast' entry
- **What:** Picking High contrast today recolours only the header and sidebar (index.css 175-182); the page keeps soft glass cards, the teal gradient headline and 11px labels (probe contrast-home-cards). The .high-contrast class SettingsContext adds has no CSS anywhere and no control sets highContrastMode. Make them one mode: solid #fff/#000 surfaces, 2px solid borders, 21:1 ink, no gradient-clipped text, underlined links, plain black ground instead of the film.
- **How:** Add unlayered rules (they beat every utility) under :root[data-app-theme='contrast'], :root.high-contrast: backdrop-filter:none on .crystal-glass and [class*='backdrop-blur']; .bg-clip-text.text-transparent {background:none;-webkit-text-fill-color:#fff}; #main-content a {text-decoration:underline}; --wall-tint opaque black. Make the theme and the boolean the same switch.
- **Why:** The people who choose High contrast need the page itself to change, not only the menu bar.

#### CT6-0791 · Turn Home's white cards dark in Midnight, Ocean, Forest and Graphite

`visual` · impact 5/5 · effort L

- **Where:** src/pages/HomePage.tsx lines 204-205, 314, 333, 357, 416, 663-669, 769 (bg-white and bg-white/95 surfaces)
- **What:** In the dark themes Home still shows white 'At a glance', 'Meet the Team', 'Recovery Tools' and review cards on a dark film (shots home-m-2, home-m-4), so a patient reading at night gets slabs of white under a dark menu.
- **How:** After the tokens item, add dark:bg-[var(--card-bg)] dark:text-[var(--card-ink)] dark:border-[var(--card-line)] to those elements and teal-300 for teal-600 labels under dark:; replace the action.color.includes('bg-white') text logic (lines 224, 242) with the same variant. Check with the Midnight pass of audit-contrast.
- **Why:** Midnight is the most visible alternative look and today it only half works.

#### CT6-0792 · Add a one-tap 'Make this easier to read' preset with Undo

`feature` · impact 4/5 · effort M

- **Where:** Top of Settings > Accessibility (SettingsPanel.tsx line 619); the Appearance menu; src/context/SettingsContext.tsx
- **What:** Older patients must find and combine four controls across two tabs. A one-tap 'Make this easier to read' preset sets High contrast, text 125%, Reduce movement, still film and solid panels together, and offers 'Put it back' to restore the earlier values.
- **How:** Add applyPreset('easy') in SettingsContext that snapshots the current values of the keys it changes, calls updateSetting per key, and keeps the snapshot for Undo. Put the 'Put it back' button next to the preset in Settings > Accessibility and in the Appearance menu, or first extend ToastSystem.tsx with an optional {label, onClick} action (it has none today). Build it after #1 and #31 so every key it sets really does something.
- **Why:** The people who most need these settings are the least likely to find them one by one.

#### CT6-0793 · Add a 'Solid panels' setting using the unused blurEffects flag

`feature` · impact 3/5 · effort M

- **Where:** src/context/SettingsContext.tsx lines 20 and 96; src/components/SettingsPanel.tsx Visual Engine tab (after Card glow, about line 597); src/index.css
- **What:** blurEffects exists but nothing reads it or sets it, while 72 backdrop-blur utilities (header, sidebar, footer, dock, cards) are the heaviest paint on older phones and make see-through cards that wash text out.
- **How:** A 'See-through panels' switch toggling a .solid-panels class on html: backdrop-filter:none and opaque --panel-bg and card fills; also honour prefers-reduced-transparency where the browser supports it.
- **Why:** Calmer, faster and easier to read on older devices.

#### CT6-0794 · Add a 'Softer light' setting for people sensitive to brightness

`feature` · impact 3/5 · effort M

- **Where:** src/components/SettingsPanel.tsx Accessibility tab; src/context/SettingsContext.tsx; src/App.tsx (overlay element)
- **What:** A 'Softer light' setting with three levels (Normal, Softer, Softest) that lays a fixed black overlay over the page so bright white cards are less glaring for people who find the page too bright. Help text says only that it dims the whole page; no health claim.
- **How:** Render <div aria-hidden className='fixed inset-0 bg-black pointer-events-none' style={{opacity, zIndex:'calc(var(--z-toast) - 1)'}}>; not a filter on html, which would break the fixed header and sidebar. Because dimming lowers all ratios, add a contrast-gate pass with each level on, first raise the 4.5-5.5:1 greys (slate-500 and similar) to slate-600, and choose the Softer and Softest percentages from that measurement (start at 8% and 16%) rather than assuming a cap. Say in the help text that text becomes slightly less sharp.
- **Why:** Comfort for patients who may already be unwell and light-sensitive.

### Accessibility as experience

#### CT6-0795 · Add a labelled 'Listen to this page' button with pause and highlight

`feature` · impact 5/5 · effort M

- **Where:** Under the breadcrumbs on every page, plus the existing chip: src/components/ListenButton.tsx, src/utils/readAloud.ts, src/App.tsx Layout
- **What:** Add a visible 'Listen to this page' button under the breadcrumbs on every page (and as a header-search command). It reads the main content aloud in order, with Pause/Resume, Stop, Slower and Faster, and shows which paragraph is being read. The hover/touch chip stays.
- **How:** Walk #main-content h1-h3, p, li, dd in DOM order (skip aria-hidden and sr-only text) and queue them through speak() in src/utils/readAloud.ts as one utterance per block. Use each utterance's onstart to mark the current block with a scoped class (reuse reading-touch-active), not onboundary. Add pause()/resume(); where pause is unreliable, fall back to Stop and restart from the current block. Hide the button when !speechSupported() or readAloudEnabled is off. Stop on route change. Keep it keyboard-focusable.
- **Why:** Keyboard, tremor, magnifier and low-vision users cannot reach a hover-only chip, and nobody can hear a whole page today.

#### CT6-0796 · Print stylesheet: clean printouts with every answer opened

`feature` · impact 4/5 · effort M

- **Where:** src/index.css (only DashboardPage has @media print today); accordions in src/pages/FaqPage.tsx, ResourcesPage.tsx, TreatmentDetailPage.tsx
- **What:** Printing a treatment page or the FAQ prints the live screen (print emulation looked identical): header, search box, dock, settings cog and dark wallpaper, with FAQ answers closed. Add a print layout with no chrome, black on white, address, phone and hours at the foot, links shown as text, and all answers open.
- **How:** @media print rules hiding #main-sidebar, header, dock, cog, listen chip, toasts and wallpapers; a usePrintOpen hook that opens accordions on beforeprint and restores on afterprint; break-inside:avoid on cards.
- **Why:** Older patients often print to read slowly or to bring to an appointment.

#### CT6-0797 · Guide lightbox: zoom, swipe, announced position, unique names

`feature` · impact 4/5 · effort M

- **Where:** src/pages/GalleryPage.tsx effect l.211-226, dialog l.353-407, GUIDE_TOPICS l.27-70
- **What:** Guides are 788px-wide posters shrunk to fit the screen so their small print is unreadable, with no zoom or swipe, a counter that is not announced, and tiles that share names (three 'Headaches that start in the neck', three 'Knee pain: easing pressure on the joint').
- **How:** Add +, - and Fit buttons (also the + - 0 keys, pinch and double-tap) scaling the image inside a scrollable pan area up to 300%, touch swipe for previous and next, an aria-live line 'Guide 3 of 38: topic', and '(1 of 3 on this subject)' appended to duplicate names.
- **Why:** Low-vision and phone users can finally read the guides they open.

#### CT6-0798 · A true dark, low-glare reading mode (not just dark menus)

`visual` · impact 4/5 · effort L

- **Where:** src/components/ThemePicker.tsx, theme variables src/index.css l.143-227; cards use bg-white and slate text across pages
- **What:** Make Midnight and the other dark themes darken the cards, forms and page bodies, not just the header and menu, and relabel them honestly until then.
- **How:** Add per-theme --card-bg, --card-text and --card-muted variables beside the existing --panel-* ones (index.css l.143-227). Add unlayered scoped overrides for the dark themes: [data-app-theme='midnight'|'ocean'|'forest'|'graphite'] #main-content .bg-white, .bg-white/95, .bg-slate-50 and the slate-500..900 text classes inside them (unlayered so they beat the utilities layer). Extend audit-contrast beyond Midnight to those themes and re-run audit-focus (the white focus band on dark cards). Until it ships, relabel the notes 'Dark menu and panels'.
- **Why:** People with migraine, light sensitivity or cataracts need dark pages, and the current label over-promises.

### Performance and perceived speed

#### CT6-0799 · Prerender each page's own words into its HTML at build time

`perf` · impact 4/5 · effort L

- **Where:** scripts/generate-seo.mjs (already reads src/data); public/.htaccess rewrite rules; dist/
- **What:** Every URL answers with the same empty shell, so crawlers, link previews and slow phones get content only after JavaScript. After vite build, write a flat file per page (dist/treatments.html, dist/treatments/osteopathy.html and so on) with that page's real <title>, description, canonical, h1 and intro paragraph from src/data. React replaces it on mount via createRoot, not hydrateRoot.
- **How:** Generate from TREATMENTS, PRACTITIONERS, FAQ and the static routes in scripts/generate-seo.mjs, reading the same strings PageMeta uses so there is one copy. In public/.htaccess add the 'REQUEST_FILENAME.html -f' rewrite BEFORE the 'real file or directory' rule, or set DirectorySlash Off, and test /treatments and /treatments/osteopathy for no redirect. Mirror it in server.ts (a .html lookup ahead of the SPA fallback, and an exception to the 'missing file with extension is 404' rule). Keep index.html as the fallback. Extend audit-honesty and the journey gate to read the generated files.
- **Why:** Real content arrives with the HTML on the worst connection, and each URL can be understood without running 575KB of script.

### SEO, local search and social sharing

#### CT6-0800 · Give every page its own title, description and share tags in the raw HTML

`seo` · impact 5/5 · effort M

- **Where:** Build step: scripts/generate-seo.mjs, src/components/PageMeta.tsx, public/.htaccess, server.ts
- **What:** At build time write a copy of the built index.html for each of the 28 sitemap routes plus /dashboard (dist/treatments.html, dist/treatments/osteopathy.html and so on), each with that route's own title, description, canonical, og:*, twitter:* and its own JSON-LD already in the head. Today a reader that does not run JavaScript (WhatsApp and Facebook previews, Bing, AI search bots) sees only the home page's tags, as index.html's own comment admits.
- **How:** 1) Move STATIC_META/resolve() out of PageMeta.tsx into a React-free src/data/seo.ts, bundle it for node with esbuild inside scripts/generate-seo.mjs, loop the route list and string-replace the head tags on a copy of dist/index.html AFTER the LIVE guard decision has been made. 2) In public/.htaccess add, ABOVE the existing '-f/-d' rule: (a) the trailing-slash 301 (^([^/\\].*)/$ to /$1), because once dist/practitioners/ and dist/treatments/ folders exist the -d rule would stop a request for /practitioners/ and answer 403 or a listing instead of 301-ing it; (b) a `RewriteCond %{DOCUMENT_ROOT}/$1.html -f` rewrite to $1.html, otherwise mod_dir 301s /treatments to /treatments/. 3) Mirror in server.ts: express.static with redirect:false falls through on a directory, so add a small handler before the SPA fallback that serves <path>.html when it exists. 4) Keep data-breadcrumb on the prerendered BreadcrumbList script so PageMeta overwrites it instead of adding a second. 5) Add gate checks: GET /practitioners/ gives one 301 to /practitioners; GET /practitioners gives 200 with its own <title>; every file's title is unique.
- **Why:** Facebook, WhatsApp, LinkedIn, Bing and AI crawlers do not run JavaScript, so every treatment, practitioner and FAQ link shared today previews as the home page.

#### CT6-0801 · Answer unknown addresses with a real 404 status and a pre-built 404 page

`seo` · impact 4/5 · effort M

- **Where:** public/.htaccess (final RewriteRule ^ index.html), server.ts (app.get('*')), scripts/generate-seo.mjs, src/App.tsx:1187 not-found route
- **What:** Once every real page and /dashboard has its own file (item 0), the host's last rule answers unknown addresses with status 404 and a generated dist/404.html (the same 'Page not found' card, noindex) instead of 200 plus the app shell. The in-app router keeps its own not-found view for client navigation. Nothing real can 404, because every real route has a file.
- **How:** Generate 404.html from the template, add `ErrorDocument 404 /404.html`, replace the final `RewriteRule ^ index.html [L]` with `RewriteRule ^ - [R=404,L]` placed after the old-address redirects, the trailing-slash rule and the .html rewrite from item 0, and in server.ts send that file with res.status(404). Test on the temporary Hostinger address first (the host sits behind hcdn and has answered missing files oddly before); keep the journey audit's 'a mistyped address does not strand them' check green, since 404.html still renders the app's card.
- **Why:** Today /privacy-statement-uk and any mistyped address return 200 with a 'Page not found' card, which Google files as soft 404s and keeps recrawling.

#### CT6-0802 · Make 28 share cards, one per page, and refresh the home card to name all five services

`graphics` · impact 4/5 · effort M

- **Where:** New public/og/, new scripts/make-share-cards.mjs, public/og-image.png, src/data/seo.ts
- **What:** One 1200x630 card serves every page and lists only 'Osteopathy · Acupuncture · Sports Massage'. Make a card for each static page, each of the 14 treatments and each of the six practitioners: dark brand ground, that page's own name, 'Herne Bay, Kent', phone and hours line, plus the portrait for practitioners; use a text-only design for the five treatments whose photo is an Unsplash stock image. No ratings or review counts in the images, they would go stale.
- **How:** A one-off script renders an HTML template to PNG with the playwright-core the audit scripts already use and commits the output (150KB or less each), so the build needs no browser. The prerender step (item 1) writes each filename into og:image, twitter:image and og:image:alt.
- **Why:** A treatment or practitioner link pasted into WhatsApp or Facebook then shows that page's own name, which is what the person receiving it will recognise.

#### CT6-0803 · Put each page's real text in the HTML for crawlers that do not run JavaScript

`seo` · impact 4/5 · effort L

- **Where:** scripts/generate-seo.mjs, src/data/seo.ts, index.html noscript block (lines 166-176)
- **What:** A non-JavaScript fetch of any page returns an empty root div plus a noscript with only phone and address. In each prerendered file replace the noscript with a generated static version of that page: h1, the first paragraphs from data (treatment content, bio, FAQ Q&A), opening hours, and links to related pages and the booking address.
- **How:** Template functions per route type built from TREATMENTS, PRACTITIONERS, FAQS and CLINIC in the same esbuild-bundled module as item 1; plain HTML inside noscript (not CSS-hidden text, which risks looking like cloaking). Googlebot, which runs the app, is unaffected.
- **Why:** Bing, link-preview scrapers and the AI assistants' crawlers cannot see React-rendered text, so beyond the head tags the clinic is invisible to them.

#### CT6-0804 · Create a /treatments/massage page for the old 'Alternative Massage Therapies' address

`seo` · impact 3/5 · effort M

- **Where:** src/App.tsx routes, src/pages/TreatmentsPage.tsx (inCategory Massage logic, lines 33-37), public/.htaccess and server.ts redirect for services/alternative-massage-therapies
- **What:** The old page 301s to the generic /treatments, which Google may treat as a soft 404. Make a real page listing the ten massage treatments (the same set the Massage tab computes), with one introductory sentence and a card for each, and send the old address there. It also becomes the page for 'massage Herne Bay'.
- **How:** Declare the route before :id; lift inCategory into src/data so both use it; add to sitemap and prerender. Physiotherapy keeps redirecting to /treatments because it is parked.
- **Why:** Redirecting an old page to something that is not its equivalent throws away its search standing, and massage has no landing page of its own.

#### CT6-0805 · Generate the clinic's structured data from clinic.ts at build, not typed in index.html

`seo` · impact 3/5 · effort M

- **Where:** index.html lines 100-156, scripts/generate-seo.mjs, scripts/audit-honesty.mjs MUST_AGREE
- **What:** The MedicalBusiness block in index.html holds a second copy of hours, email, geo and social links that the honesty gate does not check. Build it from CLINIC (openingHoursSpec, facebook, youtube, website, email, legalName) in src/data/seo.ts and inject it into every prerendered page; add identifier (Companies House number from companyNumber). Do not emit foundingDate unless the clinic confirms the year.
- **How:** Write buildClinicJsonLd(CLINIC), keep a minimal static copy in index.html for dev, and extend scripts/audit-honesty.mjs MUST_AGREE (or compare the generated output to clinic.ts) so hours and email are checked too. Plant a wrong hour in a throwaway copy to prove the rule fires.
- **Why:** When the hours change in clinic.ts the page text updates but Google's copy of the hours silently does not.

#### CT6-0806 · Describe each of the 14 treatments to search engines as a Service the clinic provides

`seo` · impact 3/5 · effort M

- **Where:** Prerender step or src/pages/TreatmentDetailPage.tsx, index.html availableService (lines 147-154)
- **What:** The clinic block lists six loose strings under availableService with no addresses. On each treatment page add a Service node: name, description from desc, provider pointing at the clinic's @id, areaServed Herne Bay, url, and a channel pointing at the booking address; in the clinic block replace availableService with an offer catalogue listing all 14 by URL. No price and no outcome claims.
- **How:** Generated from TREATMENTS in the same build step as item 1; serviceType from the title; leave offers out because fees are 'ask when you book'.
- **Why:** Each treatment page gets a machine-readable identity tied to the Herne Bay clinic, which helps 'sports massage Herne Bay' match the right page.

#### CT6-0807 · Mark up each of the six practitioners as a Person who works for the clinic

`seo` · impact 3/5 · effort M

- **Where:** src/pages/PractitionerDetailPage.tsx or the build step, fields in src/data/index.ts
- **What:** A Person node per practitioner: name, jobTitle from role, self-hosted image, url, worksFor pointing at the clinic's @id, knowsAbout from specialisations, alumniOf only where the bio names the school (European School of Osteopathy, London School of Osteopathy, University of Westminster, SMAE Institute), and the qualifications string as credential text.
- **How:** Template strings from existing fields only; no registration numbers and no 'registered' claim beyond what the page already states.
- **Why:** It ties each named person to the clinic for 'osteopath Herne Bay' and name searches such as 'Adrian Hatcher osteopath'.

#### CT6-0808 · Show 'Normally open until 8pm today' from the real hours, on the home hero and the phone dock

`feature` · impact 3/5 · effort M

- **Where:** src/pages/HomePage.tsx hours strip (home screenshot 14), src/pages/ContactPage.tsx, MobileNavDock in src/App.tsx, new src/utils/openStatus.ts
- **What:** One line computed from CLINIC.openingHoursSpec in Europe/London time, shown beside the hours strip on the home page and on Contact, and near the Call button on Locations: 'Usually open until 8pm today', 'Closed now, usually opens 8am tomorrow', and after Saturday noon or on Sunday 'Usually opens Monday 8am'. 'Usually' is deliberate: bank holidays are not recorded. When item 24 exists, a recorded closure overrides it with 'Closed today'.
- **How:** Lift formatClock and the Europe/London day lookup out of App.tsx (todaysHoursNotice) into src/utils/openStatus.ts and have both the bell and the new line call it; 60-second tick; fall back to the static hours text if Intl cannot compute. Do not add it to MobileNavDock (88 lines, five items already tight at 375px); verify contrast over the wallpaper with audit-contrast.
- **Why:** Most 'osteopath near me' phone searches are really 'is it open now?', and answering on the page saves a wasted call.

### Trust and the booking journey

#### CT6-0809 · Make the contact form honest from the first click, not after it fails

`feature` · impact 5/5 · effort M

- **Where:** src/pages/ContactPage.tsx handleSubmit (41-93), rescueMailto (107), failure box (315-353), submit button (356-372); server.ts /api/health (51-62)
- **What:** On a static host /api/contact answers 404, so every filled-in form ends in the amber 'We could not send that message / Nothing has reached us' box plus a red toast. Decide the form's mode before the first click: on mount, probe /api/health (2-second timeout) and treat the form as live ONLY if the reply parses as JSON with status 'ok' and contactReady === true (response.ok alone proves nothing on this host). Until the probe answers, and whenever it fails, show the honest email-mode wording: the button reads 'Open in my email app' and the intro says 'This opens your own email app with your message ready. Nothing is sent until you press Send there.'
- **How:** State 'email' | 'live', starting as 'email'; the probe upgrades to 'live'. In email mode, after the existing validation, set window.location.href = rescueMailto(), then show a calm card: 'Your email app should have opened. If nothing appeared, write to <address as text with a Copy button> or ring 01227 366473' (webmail users get no mail client, so the text and Copy button matter). Keep today's behaviour unchanged when live. If #7 later posts straight to a third-party endpoint, replace the probe with that endpoint's presence in clinic.ts.
- **Why:** A worried patient who types a long message should not be told 'nothing has reached us' as the normal outcome of using the page.

#### CT6-0810 · Show 'Open now' or 'Opens at 8am' beside the phone number

`feature` · impact 4/5 · effort M

- **Where:** src/App.tsx 327-353 (todaysHoursNotice, formatClock) and header 633-661, HomePage hero, ContactPage.tsx 163-169, LocationsPage.tsx 94-99
- **What:** Today's hours are hidden behind a bell icon that raises a toast. Show a live chip beside the phone number (header from xl up, hero, Contact, Locations): 'Open now - until 8pm', or 'Closed - opens Monday 8am', always followed by 'Usual hours - bank holidays may differ, ring to check'. Open/closed must be computed from the visitor's current time in Europe/London, not from the device timezone.
- **How:** useClinicStatus() reads CLINIC.openingHoursSpec, gets weekday and clock time through Intl.DateTimeFormat('en-GB', {timeZone:'Europe/London'}).formatToParts, compares with opens/closes, and walks forward up to 7 days to find the next opening (Saturday after 12 noon and all Sunday resolve to Monday 8am). Refresh each minute. Icon plus text so colour is not the only signal; hide the chip rather than guess if Intl throws. Reuse formatClock; leave the bell as it is.
- **Why:** People ring at 9pm and get no answer, or wait in the car park on a Sunday; a visible status prevents both and tells them to book online instead.

#### CT6-0811 · Create a 'What patients say' page showing every review

`feature` · impact 4/5 · effort M

- **Where:** new src/pages/ReviewsPage.tsx, src/data/reviews.ts (16 reviews, REVIEWS_SOURCE.count 56), nav and footer, TreatmentsPage.tsx 234-289, HomePage.tsx 697-731
- **What:** Six of the 16 genuine reviews (Jen Goodman, Micky Orr, Max (Maximus), Geoff Lane, Peter Coyston, Perry Kemp) appear nowhere on the site, and the same two (Bob Eager, Karen Kendall) repeat on all fourteen treatment pages while pages say '56 reviews'. Add /reviews showing all 16 in full, exactly as written, under 'Showing 16 of 56 - read the rest on Google', with the Leave a review button. Filter chips only where the review itself supports them: by practitioner named in the text (5 reviews, via namesIn) and, optionally, by the treatments the reviewer names (4 practiceWide-tagged); no chip may place an untagged review under a treatment.
- **How:** New ReviewsPage reading REVIEWS and REVIEWS_SOURCE (no new numbers); route, nav/footer link, PageMeta and sitemap entry; 'Read all reviews' link from every review block. Keep the append-only order rule in reviews.ts. Pair with the results-vary line (#33) and review dates (#35).
- **Why:** Seeing many ordinary, unpolished reviews in one place is what persuades a sceptical patient.

### Information architecture and microcopy

#### CT6-0812 · Make the header search cover FAQs, guides, films and pages, not only treatments and people

`feature` · impact 5/5 · effort M

- **Where:** src/App.tsx Header `contentMatches` (~417-443); src/data/faq.ts; GUIDE_TOPICS in src/pages/GalleryPage.tsx; VIDEOS in src/data/resources.ts
- **What:** Header search (App.tsx Header contentMatches ~417-443) finds only treatments and people, so 'referral', 'emergency', 'fees' or 'opening hours' say 'Nothing matches', and 'sciatica' finds only Osteopathy although 12 sciatica guides and an FAQ answer exist. Index the 14 FAQ questions, the guide topics, the 4 films and a few key pages (Contact, Find us, Emergency info on Resources, Fees on Treatments). Add keywords only where the target page really answers them; 'parking' should still end at an 'Ask the clinic' row, not at Find us.
- **How:** One SEARCH_INDEX array of {label, kind, path, keywords} in src/data (move GUIDE_TOPICS there); the header and a new /search?q= page both use it. Give /search a noindex entry in PageMeta so it never reaches Google. FAQ hits deep-link to /faq#id (#21); guide hits open the lightbox through ?open= (shared with #51). Keywords come from the target's own words, not invented synonyms.
- **Why:** Patients search in their own words; right now the search box only knows the clinic's treatment list.

#### CT6-0813 · Treatments: 'Browse by what brings you in' chips built from the clinic's own published lists

`feature` · impact 4/5 · effort M

- **Where:** Top of src/pages/TreatmentsPage.tsx, above the tabs; data: `conditions` and `whoFor` in src/data/index.ts
- **What:** Add chips such as Back pain, Neck pain, Sciatica, Headaches, Sleep, Anxiety, Foot problems and Pregnancy. Each applies the existing search and shows which treatments the clinic's service pages list for that word ('Sleep Issues and Insomnia: Hypnotherapy'), with 'Not on the list? Ring 01227 366473'.
- **How:** Chip array in the page file. Clicking sets searchQuery. Add a caption 'What the clinic lists for this' above the results. Do not add any 'we treat this' wording beyond the data.
- **Why:** Many patients know their problem, not the treatment name. This signposts without diagnosing or advising anything.

### New sections, pages and features

#### CT6-0814 · Add 'Browse by what you want help with' above the treatment filters

`feature` · impact 5/5 · effort M

- **Where:** src/pages/TreatmentsPage.tsx (above the filter bar, around line 123); new src/data/problems.ts; reuse on PractitionersPage.tsx
- **What:** A row of plain tiles (Back, neck and joint pain, Headaches and migraine, Sleep, stress and worry, Feet and nails, Pregnancy, Sport and activity, Relaxing massage) that filters the existing cards, each result saying which clinic list matched, e.g. Osteopathy lists 'Sciatica'. It only indexes the clinic's own word-for-word conditions and whoFor lists, with no quiz, scoring or recommendation.
- **How:** problems.ts maps each tile label to keyword strings matched against t.conditions, t.whoFor and practitioner specialisations (the same fields the search box already reads); the page keeps the tabs and search box, and 'Not on the list? Ring' stays under the results.
- **Why:** Non-technical patients start from a problem, not from the name of a therapy, and 14 cards make a 8,697px page.

#### CT6-0815 · Add an A to Z 'What the clinic lists treatments for' page

`seo` · impact 4/5 · effort M

- **Where:** New src/pages/ConditionsPage.tsx at /conditions; src/data/index.ts (conditions and whoFor lists); TreatmentDetailPage.tsx 'Who is this for?' box needs an id anchor
- **What:** A crawlable A to Z page at /conditions listing every problem the clinic's own treatment pages name (39: Sciatica, Trapped nerves, Migraine prevention, Sleep Issues and Insomnia, Cracked heels, Verrucae and so on), each showing which treatment lists it and linking to that treatment, with a filter box and 'Not on the list? Ring 01227 366473' underneath, captioned 'as listed on each treatment page, not a diagnosis'.
- **How:** Write one function in src/data that turns every treatment's conditions and whoFor into {label, treatmentIds}[] and use it for BOTH the tiles on /treatments (#9) and this page; do not build a second index. Give the 'Who is this for?' box on TreatmentDetailPage an id anchor, and add the route to PageMeta, Breadcrumbs, the sitemap and the audits through the #53 checklist.
- **Why:** People search for a problem ('sciatica Herne Bay'), and only the Osteopathy page currently carries those words in a form they can find.

#### CT6-0816 · Upgrade the contact form: urgent notice, treatment, new-patient and best-way-to-reach fields

`feature` · impact 4/5 · effort M

- **Where:** src/pages/ContactPage.tsx (form lines ~232-385; rescueMailto lines ~107-119; subject select lines ~283-295)
- **What:** Upgrade the contact form: the urgent-help component (#12) above it; an optional 'Which treatment is this about?' select built from TREATMENTS; a New or returning patient choice; a 'Best way to reach you' choice; and one line asking people not to send a detailed medical history here but to tell their practitioner or ring, linking to /privacy (#2). Every choice also appears in the mailto rescue body, the only route that works without the Node server.
- **How:** Do not add new JSON keys. Fold the choices into the existing subject (for example 'Booking request: Acupuncture') and the opening lines of message, which leaves server.ts, the webhook contract and the 12-check contact audit unchanged. Mirror the same text in rescueMailto() (ContactPage.tsx ~107-119). Validation and error handling stay as they are.
- **Why:** A better-sorted message gets a faster, more useful reply and tells patients what not to put in it.

## Wave 5: Needs the clinic or founder

### Home page: first impression

#### CT6-0817 · Add a trust strip under the hero buttons, from existing data

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** Home hero, new row after the CTA row at src/pages/HomePage.tsx line 165; data from CLINIC and REVIEWS_SOURCE
- **What:** Add a trust strip under the hero buttons, from existing data. Four plain chips: 'GOsC-registered osteopaths' (ShieldCheck, links to CLINIC.regulator.url), '5.0 on Google, 56 reviews' (Star, links to CLINIC.reviewsUrl), '180 High Street, Herne Bay' (MapPin, links to /locations), 'Mon-Fri 8am-8pm, Sat 8am-12 noon' (Clock). The hero carries no rating, address or hours today; the regulator claim is buried at the end of a 30px paragraph. The Treatments page hero already uses this chip style (GOSC-REGISTERED OSTEOPATHS), so it matches the site.
- **How:** Build the chips from CLINIC.regulator, REVIEWS_SOURCE.rating/count, CLINIC.addressLine and CLINIC.openingHours so nothing is typed twice. Use a flex-wrap row with gap-2 (2x2 on phones, two rows from tablet to about 1600px, one row only on very wide screens); do not promise one line. Add an asOf field next to rating and count in src/data/reviews.ts and show 'as of <month>' only once the clinic confirms when 5.0 / 56 was read from Google. If #22 keeps its own GOsC sentence, do not say GOsC twice on one screen.
- **Why:** A new patient decides in seconds whether this is a real, regulated, well-reviewed local clinic; the proof exists on the site but sits two screens down.

#### CT6-0818 · Replace the stock hero with real photographs of the clinic

`trust` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** Home hero image, src/pages/HomePage.tsx line 91; new files in public/images/
- **What:** A real picture of 180 High Street and its people is the strongest trust signal a local clinic can show. The clinic's own site has practitioner headshots but no photographs of the building or treatment rooms.
- **How:** Commission or collect: exterior at 180 High Street, reception, a treatment room, and (with signed consent) a practitioner treating a patient. Supply 3:2 landscape at 2400px plus a 4:5 portrait crop; convert to webp at 768/1280/1920 widths and swap into the hero srcset. Until then keep the labelled stand-in.
- **Why:** Replaces a generic image with the real place a patient will walk into.

#### CT6-0819 · Check the 'since 2012' claim in the hero badge

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Home hero badge, src/pages/HomePage.tsx line 121; CLINIC.establishedYear in src/data/clinic.ts line 20
- **What:** 'since 2012' appears in the hero badge, the entrance door (IntroPage.tsx line 436), At a Glance (HomePage line 366), the Practitioners page (lines 334 and 370) and the Treatments page (line 107). 2012 is Companies House incorporation (note in clinic.ts); the clinic's own home page states no founding year, Adrian's bio says he bought the practice in 2008, and Clare's says she has offered foot care there since June 2012. 'Practising since 2012' is therefore unverified and may understate.
- **How:** Interim: hero badge and door read 'Osteopaths in Herne Bay, Kent'; the three other places say 'Company registered 2012' (a checkable fact) or are held until confirmed. The claim is relabelled, not lost. When the clinic confirms the true year and wording, set CLINIC.establishedYear (or add CLINIC.establishedNote) once and restore it everywhere. Ask the clinic whether 'Decades of Combined Experience' (Practitioners line 334) can stand once it no longer rests on 'since 2012'.
- **Why:** A founding year is a trust claim about a real business and must be right.

### Home page: everything below the hero

#### CT6-0820 · Replace Adrian's AI-enhanced portrait with an original photograph

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts line 319; shown in Home team cards and the avatar strip
- **What:** The filename gm-adrian600-topaz-enhance-6x-faceai-2.webp shows a 600px original run through 6x face-AI upscaling; the skin renders waxy and painterly beside the other natural photos (home-p-10).
- **How:** Ask the clinic for the original or a fresh photo at 1200px or wider, export WebP at 800x1000 into public/images/team/, and point `image` at it.
- **Why:** An altered portrait of a real clinician on a healthcare site costs trust the moment a patient meets him.

#### CT6-0821 · Resolve 'Practising since 2012' against Adrian's 2008 bio

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts line 20; src/pages/HomePage.tsx lines 121 and 366
- **What:** Home says 'Practising since 2012' (and the hero 'Herne Bay . since 2012') while Adrian's bio in src/data/index.ts line 322 says he bought the business in 2008; clinic.ts bases 2012 on the company's incorporation date.
- **How:** Ask the clinic for the true founding year, or relabel the tile 'Company registered 2012'; one edit to `establishedYear` or its label flows to every page.
- **Why:** Two dates for the same fact on one site is exactly what a sceptical patient notices.

#### CT6-0822 · Show the clinic's own film on Home with a poster and play badge

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/HomePage.tsx lines 681-736 (Guides right column); data in src/data/resources.ts
- **What:** Home says '4 films' but shows none; the right column is a decorative emblem image with a floating quote. Third-party image: the thumbnail comes from i.ytimg.com, already loaded on Resources and Gallery.
- **How:** Find the film by youtubeId (VIDEOS.find(v => v.youtubeId === 'ijh25NCyYBQ')), not by index. Prefer a self-hosted copy of its thumbnail in public/images/ (the clinic's own film) so Home adds no third-party request; if not, say plainly that it loads from i.ytimg.com like Resources and Gallery. Play badge links to the watch URL in a new tab with the usual new-tab marker; title and blurb from VIDEOS; keep the emblem behind the review card.
- **Why:** A real face and voice from the clinic helps nervous patients more than a logo image.

#### CT6-0823 · Say what a first visit costs and takes, or say plainly that fees vary

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New 'What to expect' strip after the treatments panel, reading from src/data/clinic.ts
- **What:** Home never mentions price, first-appointment length or what to bring; the practitioner cards say 'Book or ask about fees' and the FAQ states it will not invent a price.
- **How:** Three short facts supplied by the clinic (first-appointment length, fee range or 'fees vary by treatment: ask when you book', what to bring), stored in clinic.ts and read into a row of three icon tiles.
- **Why:** Cost and duration are the first things a hesitant patient wants to know.

#### CT6-0824 · Add access and parking facts, with a real photo of the front door

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** Locations block on Home (src/pages/HomePage.tsx lines 739-859) and src/data/clinic.ts
- **What:** Nothing says whether the building is step-free, where to park, or which station or bus is nearest, and there is no picture of the entrance (LocationsPage.tsx notes the clinic's site has none and uses an emblem).
- **How:** A short 'Getting here' list read from new fields in clinic.ts, plus a photo of the street frontage with alt text; do not guess any fact.
- **Why:** Older and less mobile patients decide whether they can visit from these details.

#### CT6-0825 · Commission one consistent portrait set for all six practitioners

`trust` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/index.ts image fields; Home team grid and strip
- **What:** The six portraits differ in crop, light and setting (a rugby shirt with printed text, an outdoor hedge, a plain wall), so the row looks uneven even in colour.
- **How:** One short shoot with the same framing and background, 4:5, supplied as 600px and 1200px WebP; use `srcset` and `sizes` so the Home thumbnails stay small.
- **Why:** A matched set makes the team look established and trustworthy at a glance.

### Treatments overview page

#### CT6-0826 · Copy the clinic's treatment photos into the site before the domain switch

`engineering` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts (every osteopathyandwellbeing.co.uk/wp-content/uploads image), src/pages/TreatmentsPage.tsx hero img, public/images/treatments/ (new)
- **What:** Self-host every picture hotlinked from osteopathyandwellbeing.co.uk/wp-content before the domain switch: the 9 treatment photos, the TreatmentsPage hero img, and the 6 practitioner portraits in src/data/index.ts (16 wp-content URLs in all). Once the new site owns that domain, public/.htaccess answers any missing file with an extension (\.[A-Za-z0-9]{2,5}$) with a plain 404, so every card, portrait and the hero would break on launch day. The 5 Unsplash card photos are also third-party hotlinks that send each visitor's IP address to images.unsplash.com.
- **How:** Download each original into public/images/treatments/ and public/images/team/. Save WebP at the source's own width and at 640px, and never upscale: the osteopathy, Swedish and hot-stone photo is only 980px wide, foot.jpg 1170x250 and needles.jpg 640px wide. Point Treatment.image and Practitioner.image at the local paths, and add width/height plus srcSet/sizes on the card img. One data change fixes the list, detail and home pages. Do it before pointing the domain.
- **Why:** It removes the largest launch-day risk on this page: a wall of broken pictures.

#### CT6-0827 · Replace the Sports Massage photo that carries 123RF watermarks

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts sports-massage image (wp-content/uploads/2019/03/57134432-sports-massage-image.jpg), shown on /treatments, the detail page and home
- **What:** At 2x zoom the Sports Massage card photo has the 123RF stock-agency watermark tiled across it, and the filename is a 123RF image number. It looks unprofessional and suggests a stock photo used without a licence.
- **How:** Swap in a licensed or the clinic's own photo of sports massage and re-export at 1280px. Until then point it at the illustrated tile (see the fallback tile item) rather than show a watermark.
- **Why:** A visible stock-site watermark on a medical clinic's page costs trust and may be a licensing problem.

#### CT6-0828 · Give the duplicated card photos their own pictures

`visual` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts: hot-stone-massage reuses swedish-massage's 4590924.jpg; digestive-massage reuses therapeutic-massage's Unsplash photo
- **What:** Two pairs of neighbouring-looking cards use identical photographs (Hot Stone and Swedish; Digestive and Therapeutic), so the grid looks lazy and a visitor wonders if they are the same treatment. Each needs its own picture of that treatment.
- **How:** Ask for or collect one photo each, then set Treatment.image. Until then use the illustrated tile so no two cards share a picture.
- **Why:** Distinct pictures make the list scannable and honest.

#### CT6-0829 · Reconcile 'Practising since 2012' with the 2008 in Adrian's bio

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/TreatmentsPage.tsx stat 'Practising since' (CLINIC.establishedYear in src/data/clinic.ts)
- **What:** The year is the Companies House incorporation date, but Adrian's bio says he bought the existing practice in 2008, so '2012' understates and contradicts. Ask the clinic for the real starting year, or relabel as 'Limited company since 2012'.
- **How:** Update CLINIC.establishedYear or add a separate incorporatedYear field and rename the stat label.
- **Why:** Two pages on one site should not give two different histories.

#### CT6-0830 · Replace the cluttered hypnotherapy collage on its card

`visual` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts hypnotherapy image (2022/06/combined-hypno.webp)
- **What:** The card shows a busy collage: a weighing scale, an orange heartbeat graphic, a yawning man and a pencil, with white gaps in the crop. It reads as a stock mash-up, not calm. Use a quiet photo or Alexandra's portrait (already on her page).
- **How:** Point image at a chosen photo, or the illustrated tile until then.
- **Why:** The page's one 'mind' treatment should look as calm as the rest.

### Treatment detail pages

#### CT6-0831 · Replace the 123RF-watermarked Sports Massage header photograph

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** /treatments/sports-massage hero; src/data/index.ts line 247 (.../2019/03/57134432-sports-massage-image.jpg)
- **What:** The hero is a stock-library preview: tiled '123RF' watermarks run across the back and shoulder (clear in treat-massage-d-1 and again at 1024px). It signals an unlicensed picture on a healthcare site.
- **How:** Ask the clinic for its own photo, or have it buy the licence and keep the receipt in docs/. Until then set heroKind: 'brand' on this treatment (see the branded-header item) so the watermark is never shown.
- **Why:** Removes an unprofessional, possibly unlicensed image from a page patients use to judge the clinic.

#### CT6-0832 · Commission one real header photograph per treatment, with a shot list

`brand` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** All 14 treatment hero banners; Treatment.image in src/data/index.ts; new folder public/images/treatments/
- **What:** Most treatment headers are not the clinic's own pictures: five are Unsplash stock (Therapeutic, Thai Oil, Digestive, Pregnancy, Natural Face Lift), Sports Massage is a 123RF-watermarked stock preview, Hypnotherapy is a five-picture stock collage, and the rest are small 2018-2023 WordPress banners (640-1170px wide). Only the Osteopathy header appears to show the clinic's own practitioner at work. The pages that sell a hands-on service mostly show no room, hands or people from this clinic.
- **How:** Commission one half-day shoot with signed model releases and a shot list per treatment: practitioner at work with a consenting model in the CT6 treatment room, no product labels, one 3:2 landscape (2400px wide) and one 4:5 portrait, plus the couch, the room and a hands close-up; start with the 8 stock-led pages. Write alt text on the day. Export webp at 800/1200/1600px from those real originals into public/images/treatments/ and point each Treatment.image at them (builds on the hero-resolution and self-hosting items).
- **Why:** Patients see the real clinic and the real team, which is what builds trust before a first visit.

#### CT6-0833 · Stop enlarging small banner photos; frame each one on purpose

`graphics` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Hero img, TreatmentDetailPage.tsx line 123 (object-cover in a 1048x449 box); hero files in src/data/index.ts
- **What:** Measured natural vs shown size (box is 1048x449 at 1440): Osteopathy, Swedish, Hot Stone and Footcare share a 980x306 file shown at 1.47x, which also crops about 27% off the sides; Thai Foot (1170x250) is enlarged 1.8x; Acupuncture (640x427) 1.64x; the five Unsplash headers are requested at w=800 and shown at 1.31x (Therapeutic and Digestive are portrait 800x1200 cropped to a 21:9 slice). They look soft on retina screens and the framing is whatever the centre crop gives.
- **How:** (1) Change w=800 to w=1600 in the five Unsplash URLs in src/data/index.ts (one token each, no clinic input). (2) Add optional heroPosition (e.g. '50% 25%') to Treatment so the crop keeps faces and hands. (3) Give small banners a shorter desktop hero from the file's native ratio (a per-treatment heroRatio, about 3:1 for the 980x306 files brings the enlargement down to about 1.07x). (4) Ask the clinic for the original files at 2000px or wider. Aim for 'as sharp as the file allows', not 1.0x.
- **Why:** Photos look sharp and framed deliberately, with faces and hands inside the frame.

#### CT6-0834 · Make the 'ring to ask who offers this' state a proper callout

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** 'Who provides this treatment', TreatmentDetailPage.tsx lines 339-346; PROVIDED_BY in src/data/index.ts lines 414-421
- **What:** 8 of 14 pages (Therapeutic, Thai Oil, Digestive, Pregnancy, Natural Face Lift, Indian Head, Thai Foot, Hot Stone) show a bare grey sentence where the practitioner cards should be.
- **How:** Ask the clinic who gives each and add the ids to PROVIDED_BY. Until then, style the fallback as a card with a phone icon, 'Ring us to find out who offers {title}' and Ring and Book buttons.
- **Why:** Eight pages stop looking unfinished, and the visitor still has an obvious next step.

#### CT6-0835 · Deep-link each Book button to that treatment's appointment type

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** BOOKING_URL in src/constants.ts; Book buttons in TreatmentDetailPage.tsx lines 450-460
- **What:** All 14 buttons open the same Rushcliff holding page, so a patient who chose Hypnotherapy must choose it again.
- **How:** Ask Rushcliff whether per-service links exist; if so add BOOKING_URLS: Record<string, string> keyed by treatment id with BOOKING_URL as fallback, and track 'Book {title}' per treatment.
- **Why:** One fewer step between deciding and booking.

#### CT6-0836 · Swap mismatched, duplicated stock headers for a calm branded header

`graphics` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** Hero on pregnancy-massage, natural-face-lift, hypnotherapy, acupuncture, therapeutic-massage, digestive-massage, swedish-massage, hot-stone-massage; AnatomyMotif.tsx; src/data/index.ts
- **What:** Several headers mislead or duplicate: Pregnancy Massage shows a hand dropping oil from a bottle with a partly legible third-party label; Natural Face Lift shows a needle at the forehead, which reads as acupuncture on a massage page; Hypnotherapy is a collage of five stock pictures with visible seams; Sports Massage carries 123RF watermarks (see #2); Swedish and Hot Stone share one photograph, as do Therapeutic and Digestive.
- **How:** Add heroKind: 'photo' | 'brand' to Treatment. 'brand' draws a teal-900 to slate-950 gradient with that treatment's TreatmentMotif (already mapped in AnatomyMotif.tsx) at 20-25% opacity under the title. Use it only where the photo misleads or cannot be used: Pregnancy, Natural Face Lift, Hypnotherapy, Sports Massage, and the second page of each shared pair; keep every other photo, Acupuncture's included (fix its resolution via #11). Use 'brand' as the load-failure fallback too (see #21). Revert each page the day a real photo arrives (#3). Founder to approve the list first.
- **Why:** No image contradicts its treatment or looks pasted together, and no two pages share a header.

#### CT6-0837 · Replace the empty Fee and Length rows with honest, real details

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** Booking panel, TreatmentDetailPage.tsx lines 404-419; Treatment interface in src/data/index.ts
- **What:** 'Fee: Ask when you book' is a tel: link whose words never say 'ring', and 'Length: Varies by treatment' appears on a page about one treatment; the same two empty rows repeat on all 14 pages.
- **How:** Now: one line 'Fees and appointment lengths: ring 01227 366473'. Later: add optional fee?: string and duration?: string to Treatment, show each row only when present, and add an audit-honesty rule that any price or length must come from data.
- **Why:** The panel stops repeating non-answers and starts answering the first question patients ask.

#### CT6-0838 · Make the FAQ data-driven per treatment and answer the real questions

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** 'Common questions', TreatmentDetailPage.tsx lines 300-325; src/data/faq.ts
- **What:** Four generic questions are hard-coded on all 14 pages and the first answers nothing ('It depends on the treatment...'); the answers the clinic already wrote on the Questions page (first appointment, how many sessions, when to seek urgent help) are not on the Osteopathy page.
- **How:** Add faqs?: { q: string; a: string }[] to Treatment with the four as defaults; for osteopathy pull those three from FAQS; add 'Do you do home visits?' on Footcare (from Clare's profile) and ask each practitioner for two real questions.
- **Why:** Each page answers what that treatment's patients actually ask.

### Practitioner pages

#### CT6-0839 · Show Clare's days: Wednesdays and alternate Thursdays

`content` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** Clare Rogers' card and profile contact panel; src/data/index.ts (Practitioner interface, clare-rogers entry); PractitionersPage.tsx card; PractitionerDetailPage.tsx left panel
- **What:** The clinic's own page for Clare says foot care is 'available on Wednesdays and alternate Thursdays' with home visits arranged for those who cannot attend. Our card and profile give neither the days nor any hint of them, while the rest of the site advertises Monday to Friday 8am-8pm, so patients will ring expecting any weekday.
- **How:** Add optional days?: string to Practitioner and set Clare's to the clinic's wording; render it with a Calendar icon under her role on the card, above the Call button on her profile and as a line in her FAQ answer; ask whether anyone else has fixed days.
- **Why:** Stops wasted calls and disappointment, and is the kind of practical fact an older patient needs before ringing.

#### CT6-0840 · Give every practitioner their own booking link

`feature` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** Profile 'Book Now' block (PractitionerDetailPage.tsx lines 373-385), card footer (PractitionersPage.tsx 256-265), src/constants.ts BOOKING_URL, src/data/index.ts
- **What:** Every Book button goes to the same holding-page link (ob.rushcliff.com/holding-page/555088) although the team page's own FAQ says the booking system lets you choose a practitioner. Ask the booking provider (Rushcliff) whether each practitioner has a direct link; if so use it, so 'Book with Adrian' lands on Adrian's diary.
- **How:** Add optional bookingUrl?: string to Practitioner; the profile's closing Book button (PractitionerDetailPage.tsx 373-385) uses practitioner.bookingUrl ?? BOOKING_URL so nothing breaks while links are missing. Do NOT add a second link inside the team card: the whole card is one <Link>, and an <a> inside an <a> is invalid. Either add 'Book with {first}' as part of the card rebuild (#15) using the stretched-link pattern (the name is the link, its ::after covers the card, the Book link sits above it with relative z-10), or leave the card as one link to the profile and put the per-person Book button on the profile only.
- **Why:** Booking is the page's main job, and one fewer choice screen means more people finish.

#### CT6-0841 · Host the six portraits on our own site, with a graceful fallback

`engineering` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts image fields (lines 319, 333, 346, 360, 374, 388); new public/team/; img tags in PractitionersPage.tsx, PractitionerDetailPage.tsx, HomePage.tsx, TreatmentDetailPage.tsx
- **What:** All six photos are hotlinked from osteopathyandwellbeing.co.uk/wp-content/uploads/...; once this site replaces the WordPress one on that domain (canonical already points there and public/.htaccess has no wp-content rule) every face breaks, and a failed load shows a broken-image icon inside the card.
- **How:** Copy the files to public/team/<id>-480.webp and -960.webp, point image at them, add srcSet and sizes on card and profile images, and an onError that swaps in a teal circle with the person's initials (never a stock photo). Treatment images use the same host and need the same move.
- **Why:** The team page keeps working after the domain switch, and images get sized for phones.

#### CT6-0842 · Replace or reshoot three weak portraits so all six match

`graphics` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Adrian, Clare and Magdalena images in src/data/index.ts; every card and profile
- **What:** Adrian's file is named '...topaz-enhance-6x-faceai' (an AI-upscaled 800x800 square with a painted blue background and plastic skin, plainly visible in colour on hover, on his profile and on phones). Clare (480x640) and Magdalena (428x640) display at 307-343 CSS px, needing about 700px on a phone, so they look soft.
- **How:** Ask for the original files, or hold one 30-minute headshot session for all six: same plain background, 4:5 crop with eyes at about 40% height, 1200px on the long edge, then drop them in via the self-hosting item.
- **Why:** A consistent, honest set of photographs is the single biggest trust signal on a practitioner page.

#### CT6-0843 · Check every specialism and service chip against the clinic's own pages

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts specialisations, services and philosophy for Adrian, Leon, Magdalena, Alexandra; card chips and profile 'Clinical Services'
- **What:** Check specialism and service chips against the clinic's own pages (read 25 Oct 2026). Not stated on the clinic's page for that person: Adrian 'Dry Needling' and 'Posture Advice' (his page gives osteopathy, sports massage, acupuncture, chronic spinal patients and maintenance plans; dry needling is Leon's); Leon 'Pitchside First Aid' (his page says pitchside support) and 'Exercise Prescription'; Magdalena 'Chinese Herbal Medicine Consultation' (her page lists conditions people come with, not a herbal consultation service) and 'Migraine Management' (migraines appear only as a condition she sees; 'management' is a stronger health claim under ASA/CAP rules).
- **How:** Ask the clinic to confirm each in writing. Until confirmed, relabel to the clinic's own wording where one exists (Leon 'Pitchside Support'; Magdalena 'Migraines' under conditions she sees); a chip the clinic cannot confirm is an unbackable claim and should be flagged plainly to the founder rather than silently left or cut. Put the source page URL in a comment above each practitioner in src/data/index.ts. Leave Alexandra's list alone. No network check inside the audit (see #54 for the source-URL rule).
- **Why:** Claims about named, regulated people (herbal medicine, first aid) must trace to the clinic or they become a regulatory risk.

#### CT6-0844 · Add Alexandra's 'what to expect' from her own page

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Alexandra Gibson's profile; src/data/index.ts alexandra-gibson; PractitionerDetailPage.tsx new card
- **What:** Her clinic page has practical content ours lacks: the first meeting is an initial consultation where you also get a recording and a relaxation technique; later sessions mix talking therapy and hypnosis; 'most people need between 8-12 sessions; for specific fears and phobias, fewer'; sleep therapy for waking at night or difficulty getting to sleep.
- **How:** Add whatToExpect?: string[] and render a 'Your first meeting' card using the clinic's sentences verbatim; ask the clinic for two or three similar lines for Magdalena, Keri and Clare.
- **Why:** Nervous first-time patients decide to book when they know what happens at the first visit.

#### CT6-0845 · Use a real group photo of the team as the page's hero

`brand` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Team hero, PractitionersPage.tsx lines 137-145 (/video/emblem-field.jpg); second emblem image at line 305
- **What:** The hero is the same logo tiled about forty times and the lower picture is another logo tile. A photograph of the team outside 180 High Street is the strongest trust graphic the page could have.
- **How:** Add public/team/team-group.webp (2400x1200) with a focal point set; keep the emblem tile as a faint overlay; if only some can attend, use two or three people alongside the faces row.
- **Why:** A real team picture turns a catalogue into 'these are the people who will look after me'.

#### CT6-0846 · Add a 'what they treat' line to each card instead of cutting the bio

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** Card body, PractitionersPage.tsx line 246 (line-clamp-3); src/data/index.ts
- **What:** The card shows the first three lines of the bio, cut mid-word ('...before a wat...'), and for Adrian and Keri that is football and singing, not what they treat. Add a one-sentence summary per person in the clinic's own words, e.g. Clare: 'Corns and hard skin, toenail cutting, diabetic and elderly foot care. Home visits available.'
- **How:** Add summary?: string to Practitioner and show it (keep line-clamp-3 as a safety net), falling back to the bio's first sentence if missing; every summary cites a clinic page in a comment.
- **Why:** Visitors learn who does what from the card without opening six profiles.

### Guides, films and resources

#### CT6-0847 · Give every guide a plain-text version beside the picture

`a11y` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** Gallery guide viewer: new src/data/guideText.ts, shown under the picture in src/pages/GalleryPage.tsx
- **What:** The guides are images only, so a blind patient, a screen-reader user or anyone using read-aloud gets a topic title and nothing else; the comment at GalleryPage.tsx:24 already says a text version needs the clinic's approval. Write a plain-text version of each guide's patient-facing wording, starting with the sciatica guides (about 13), shown in a 'Read this guide as text' disclosure under the picture with a Listen button. Leave out the print-production labels that sit on many shown guides ('Headline:', 'Goal: ...', 'Hero Illustration', 'The Script'), and flag to the clinic any sentence it would not want repeated in words (see #16), because the text and the picture must say the same thing.
- **How:** New src/data/guideText.ts keyed by the stable guide id from #21. Transcribe what the artwork prints for the reader, add nothing, and have the clinic sign off each entry; a guide with no entry simply shows no disclosure. Once #0 portals the viewer it sits outside #main-content, so ListenButton's hard-coded TEXT_SELECTOR will not reach it: give the disclosure its own Listen button calling speak() from src/utils/readAloud.ts, honouring settings.readAloudEnabled and readAloudRate.
- **Why:** The medical content becomes accessible to everyone, and searchable on the clinic's terms.

#### CT6-0848 · Say plainly that the guide pictures are illustrations

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Gallery page intro: src/pages/GalleryPage.tsx (~236)
- **What:** Several guides show a smiling therapist, a patient on a couch and a moss-wall room with the CT6 logo, which a visitor can take for the clinic's real rooms and staff. Add one honest line under the intro: 'These are illustrations. The rooms and people drawn in them are artwork, not photographs of our clinic or patients.' The clinic must confirm the wording matches how the artwork was made.
- **How:** One text-sm text-slate-300 <p>; derive the count: 'N illustrated guides' from GALLERY_IMAGES.length.
- **Why:** Nothing on the site can be mistaken for a real room or real person.

#### CT6-0849 · Stop sending patients to an empty Disclaimer page

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Resources page, Governance & Rights: src/pages/ResourcesPage.tsx (~340-363), src/data/clinic.ts policies
- **What:** The Resources 'Governance & Rights' list, and the footer, which reads the same GOVERNANCE_DOCS list, send patients to the clinic's old website. Its Disclaimer page literally reads 'Region ALL not activated for disclaimer.' and its Privacy Statement shows only a heading (the README and the Contact page comment both record this from a real browser). Only the Cookie Policy has real text. Until the clinic supplies the wording, route Privacy Statement and Disclaimer to the existing 'Request a copy' route and keep Cookie Policy as a link; better, host the clinic's approved text on this site.
- **How:** In src/data/clinic.ts set policies.privacy and policies.disclaimer to '' so GOVERNANCE_DOCS falls into the already-coded Link-to-/contact branch in both ResourcesPage.tsx and the App.tsx footer. Restore the URL the day the clinic's page has real text, or add on-site /privacy and /disclaimer pages with the clinic's approved wording; the Contact page's 'What happens to your message' note can then link the privacy page.
- **Why:** A link must lead to something real; the clinic must supply the text.

#### CT6-0850 · Have the clinic review health claims printed inside the guides

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Guide artwork in public/images/gallery-*.webp (shown set of 38)
- **What:** The art carries outcome and quality wording: gallery-02 says its approach will 'guide patients back to a pain-free, confident life'; 'The CT6 Fix' heads sections across several guides; knee guides sign off 'Safe, Regulated, Referral-Aware'. UK ASA/CAP and GOsC advertising rules treat outcome promises on osteopath materials as a risk, so someone accountable should approve each phrase or mark it for regeneration.
- **How:** Produce a one-page list of every outcome phrase per guide (read from the images), have the clinic mark keep/change, and move any 'change' guide into WITHHELD in src/data/images.ts until redrawn.
- **Why:** Reduces regulatory risk without deleting anything that is already approved.

#### CT6-0851 · Ask the clinic to caption its four YouTube films

`a11y` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** The four films in src/data/resources.ts VIDEOS (YouTube channel)
- **What:** Patients who are deaf or hard of hearing, or watching with sound off on a phone, get no words. The site can switch captions on (see the autoplay item) but only if the videos carry proper captions. The clinic should add reviewed captions in YouTube Studio, and optionally a transcript.
- **How:** In YouTube Studio > Subtitles, upload or correct captions per film; the site then needs no change beyond cc_load_policy=1.
- **Why:** The films become usable without sound.

#### CT6-0852 · Regenerate the 20 withheld guides with true details

`graphics` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/images.ts WITHHELD list; public/images/gallery-*.webp
- **What:** Eighteen of the twenty withheld guides need new artwork: ten with the wrong '70 Canterbury Road' address, 01 with a fake phone and practice name, 10, 20 and 25 with unfilled placeholders, 11 an invented patient story, 43 and 37 garbled text, and 55 a production note printed as its subtitle. #32 and #58 are only the logo, not guides, and stay withheld. Have the clinic approve a brief and the exact wording for each, redraw, then add each guide's topic (and group) and delete its WITHHELD line as it returns.
- **How:** Keep the approved wording as text in src/data (it can double as the guide's text version, #5) so the address, phone and web address printed in the finished picture can be compared with src/data/clinic.ts before the WITHHELD line is removed. Garbled lettering is the failure to look for in new AI-made art (43 and 37 had it); check every word at full size.
- **Why:** The library grows from 38 to up to 58 genuine guides.

### Locations, Contact and FAQ

#### CT6-0853 · Locations: replace the grey logo crop with a photo of the front door

`content` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** /locations, card header image; src/pages/LocationsPage.tsx line 40 (`/video/emblem-close.jpg`) and line 72
- **What:** The card's picture is a mid-grey crop of the logo with five tag chips piled on it, so the one place a newcomer needs to recognise the building shows nothing of it. Show a real daylight photo of the frontage with signage visible, a caption saying what to look for, and an alt text that describes it.
- **How:** Add `public/images/clinic-front.webp` (about 1600x900, under 150KB), point `image` at it, keep the emblem as a fallback while it is missing, and move the chips below the image (see the chips item).
- **Why:** Finding the right door on a busy High Street is the single hardest moment of a first visit.

#### CT6-0854 · Locations: a click-to-load OpenStreetMap, no third party until asked

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** /locations, right panel of the new wide card; src/pages/LocationsPage.tsx; coordinates already in index.html JSON-LD (51.371269, 1.129892)
- **What:** There is no map on the page (0 iframes), so visitors must leave the site to see where 180 High Street is. Add a facade with a 'Show map' button that mounts an openstreetmap.org embed iframe, with the (c) OpenStreetMap contributors credit; label the pin 'approximate' because those coordinates are the postcode centroid, and keep Get Directions on the address query.
- **How:** Mirror the site's nocookie video pattern: nothing loads until the click; `title="Map of the clinic's area in Herne Bay"`, `loading="lazy"`, fixed aspect ratio so nothing shifts. No CSP exists to block it.
- **Why:** A first-time patient (many older, arriving on foot or by bus) can see the location without leaving the page.

#### CT6-0855 · Show 'Open now / Closed now' from the clinic's own hours

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** /locations hours block and /contact telephone card; new src/utils/openStatus.ts extracted from todaysHoursNotice() in src/App.tsx (~line 340)
- **What:** Show the clinic's usual-hours status from its own published hours: a small pill such as 'Usual hours: open until 8pm today' or 'Usual hours: closed now, opens 8am Monday'. Add a one-line note 'Bank holidays and closures: please ring' so it never claims certainty. Show on the Locations hours block and the Contact telephone card.
- **How:** Extract todaysHoursNotice() in src/App.tsx into src/utils/openStatus.ts using Intl 'Europe/London' over CLINIC.openingHoursSpec; the next-opening logic must skip to Monday after Saturday noon and on Sunday. Icon plus words, never colour alone; `role="status"` only changes text at open and close boundaries (re-evaluate each minute, clean up the interval). Ask the clinic whether to show it, and for bank-holiday closure dates if they want them honoured; without them keep the 'usual hours' wording.
- **Why:** It answers 'can I ring now?' instantly, and it is arithmetic on published hours, not a claim about availability.

#### CT6-0856 · FAQ privacy answer: stop claiming what the clinic does without a notice

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/faq.ts lines 65-69 ('Is my health information kept private?'), and the pregnancy answer line 63
- **What:** The answer says records are 'handled in line with UK data protection law' and not shared without consent: the same unevidenced claim the Contact page removed because the clinic's own privacy page is empty. Reword to what the law gives the patient ('You have the right to ask...') and end 'ask the clinic how your records are kept', or get the clinic to sign off the sentences; check 'Techniques are adapted' likewise.
- **How:** Text change only; the honesty audit and JSON-LD follow automatically.
- **Why:** One page cannot make a promise another page deliberately declined to make.

#### CT6-0857 · FAQ: add the practical questions only the clinic can answer

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/faq.ts (new 'Practicalities' category); src/pages/FaqPage.tsx CATEGORY_ORDER (lines 9-14)
- **What:** FAQ: add a 'Practicalities' category with the questions patients ask on the phone first that only the clinic can answer: what a session costs, how to pay (card, cash), cancelling or changing a booking, and bringing a child. Parking, transport and step-free access live in the 'Getting here' panel (#18); the FAQ may link to it. Fill only with answers the clinic signs off.
- **How:** Extend the `category` union in src/data/faq.ts and CATEGORY_ORDER in src/pages/FaqPage.tsx; the FAQPage JSON-LD follows FAQS. Ship no placeholder entries (faq.ts's header forbids invented prices and times) and do not add the category until at least one real answer exists, so no empty heading appears.
- **Why:** The questions a patient cannot find answered are the ones that stop them booking.

#### CT6-0858 · Locations: a 'Getting here' panel (station, bus, parking, access)

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** /locations, under the hours; new optional `gettingHere` field in src/data/clinic.ts, rendered by src/pages/LocationsPage.tsx
- **What:** The page says where the clinic is but not how to arrive: nearest station and bus stops, where to park, and whether the entrance is step-free. Add an optional list of labelled lines, rendered only for entries the clinic has filled in.
- **How:** `CLINIC.gettingHere?: { label: string; text: string }[]`; iterate and render with icons; no entry means no panel, so nothing is invented.
- **Why:** Parking and access are among the first things older patients check before booking.

#### CT6-0859 · FAQ: questions for massage, acupuncture, hypnotherapy and foot care

`content` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/faq.ts (new 'Other treatments' category); src/pages/FaqPage.tsx
- **What:** Patients of four of the five treatments find nothing for them; even the 'Treatments' group is generic. Add one or two questions per treatment (for example 'What happens at a first acupuncture appointment?'), each linking to its /treatments/:id page, using only what the clinic's own service pages say.
- **How:** Source: osteopathyandwellbeing.co.uk/services/<slug>/; copy no claim beyond those pages (the project's rule), and have the clinic approve the wording.
- **Why:** A site for six practitioners should not answer questions for one profession only.

### Recovery Tools page

#### CT6-0860 · Optional on-device readings log with a chart of the visitor's own entries

`feature` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** New block under the sliders; src/pages/DashboardPage.tsx plus a small src/utils/readingsLog.ts
- **What:** A 'Save today's readings on this device' button that stores date, the three slider values and a short note in localStorage, lists past entries with a delete button, and draws a real chart of the visitor's own entries next to (clearly separate from) the sample chart; an 'Erase everything' button clears it.
- **How:** try/catch localStorage wrapper (same defensive pattern as the device check), entries capped at about 60, chart reuses the new SVG or Recharts component; nothing is sent anywhere, and the 'nothing is saved' wording changes only where it becomes untrue.
- **Why:** The page's three 'sample' numbers are the only chart it has; letting a visitor see their own real trend, with no grading and no advice, turns a demo into a tool people would return to.

#### CT6-0861 · Movement score: one threshold set, pain kept out of it, formula explained

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Movement score block; src/pages/DashboardPage.tsx lines 229-240 and 797-818
- **What:** The movement score uses ONE pair of thresholds for both the number's colour and the wording, is worked out from the two angle sliders only, and Pain is shown separately. The 'Moving comfortably' wording stops claiming anything about pain, and a short 'How this number is worked out' note gives the plain formula.
- **How:** Replace the 45/70 colour cut-offs and the 55 message cut-off with one constant; drop `- painLevel*5` from the figure; rewrite the three advice descriptions (lines 232-239) so none mentions pain except the existing 7-or-more case, and show the pain reading on its own line. Add a <details> with the formula. Thresholds and wording need the practitioners' sign-off.
- **Why:** In the 55-70 band the number is amber while the message beside it says 'Moving comfortably' in teal, and pain is silently subtracted from a figure labelled 'movement', so the page's own invented formula is both inconsistent and unexplained; the clinic should decide if a self-score belongs at all.

#### CT6-0862 · Slider wording: 'your rough guess' and no 'Full (80°)' target cues

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Slider labels, summary and print sheet; src/pages/DashboardPage.tsx lines 722-759, 899-930
- **What:** Label each readout 'Your rough guess', change the end labels from 'Stiff (20°)' and 'Full (80°)' to 'Smaller' and 'Bigger', drop the '/ 80°' target next to the value, and print the sheet heading as 'My rough guesses, not measurements'.
- **How:** Edit the label strings and the 'My readings' heading in the print copy; keep degree numbers as the scale ends.
- **Why:** Visitors cannot know their neck angle in degrees, and '65° / 80°' plus 'Full' reads as a target to reach while the stage pop-up tells them 'There is no number to reach here'.

#### CT6-0863 · Pain slider: standard end labels and a neutral-to-red graded track

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** 'How much it hurts' slider; src/pages/DashboardPage.tsx lines 761-781
- **What:** Label the ends 'No pain (0)' and 'Worst pain you can imagine (10)', remove the middle 'Tolerable (5)', number the 0 to 10 ticks, and colour the track from neutral grey-teal through amber to red instead of solid red from the left edge.
- **How:** Replace accent-red-500 with the new .range-calm track using a linear-gradient, render 11 small tick marks, and relabel with a practitioner-approved wording.
- **Why:** At pain 0 to 3 the filled bar is already bright red, which reads as alarm, and 'Tolerable' and 'Severe' are the page's own judgements rather than the usual 0 to 10 anchors.

#### CT6-0864 · Keep typed notes if the visitor navigates away, for this tab only

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** All page state; src/pages/DashboardPage.tsx lines 63-104 and 162-182
- **What:** Hold notes, slider values and ticks in sessionStorage so tapping the bottom dock, a 'Where to go next' link or Back does not wipe a long note, and change the three 'saved' sentences to say it is kept only in this tab until it is closed.
- **How:** try/catch sessionStorage read on mount and write on change; restore unset (null) slider state if #1 is adopted. Edit the 'nothing is saved' phrases at lines 224, 377 and 624; the 'nothing is sent to the clinic' lines stay true. Reset uses the 'Start again' from #5/#40. Re-run npm run honesty. If #9 is adopted, rewrite the wording once for both.
- **Why:** Verified: a note typed in the box was gone after navigating to another page and coming back, which is a real risk for someone who typed several sentences on a phone.

#### CT6-0865 · Plain-English sample exercises, with seconds spelled out instead of '10S'

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Sample checklist rows and print sheet; src/pages/DashboardPage.tsx lines 64-69, 184-189, 657-658
- **What:** Write the sets line with the unit spelled out ('3 sets of 10 seconds', not '3 SETS OF 10S') and stop forcing it to uppercase; rename the four example exercises in plain words only once a practitioner at the clinic confirms them. The 'Example list' tag belongs to #3.
- **How:** Make one SAMPLE_EXERCISES constant used by the initial state (line 64) and handleRestoreDefaultExercises (line 185); change the `sets` strings; remove `uppercase` from the sets line (line 658).
- **Why:** 'Cervical Retraction (Isometric)' and 'Decompression Breathwork Cycle' mean nothing to most patients, and the 11px uppercase rule turns '10s' into '10S'; any exercise wording on a health site should be approved by a practitioner.

#### CT6-0866 · Guided prompts for the notes box: where, since when, better or worse

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** Notes helper; src/pages/DashboardPage.tsx lines 967-998
- **What:** Offer four short labelled fields (Where is it? When did it start? What seems to help or make it worse? What do I want to ask?) that assemble into the note, instead of one blank box, with the free-text box kept as 'Anything else'. The print sheet from #4 uses the same four headings: typed answers where given, empty ruled boxes where not.
- **How:** Four small inputs bound to state, joined into the note text and the print sheet; one shared constant for the labels used by both screen and print. Wording is patient history prompting, not diagnosis, but a practitioner should approve the four prompts.
- **Why:** Patients do not know what a practitioner needs to hear, and a blank box with one example is where most people stall.

### Header, search, toasts, breadcrumbs

#### CT6-0867 · Show the emblem and clinic name in the phone top bar

`brand` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Top bar below 1024px; src/App.tsx Header() left cluster (L476-500); src/components/Logo.tsx
- **What:** On a phone the first screen shows five unlabelled icons and the clinic's name appears nowhere until the menu is opened. Show the still emblem and the name 'Osteopathy & Wellbeing' (two short lines) in the bar. From 640 to 1023px it fits as is. On phones it fits only if search becomes an icon (#0) and 'Hide menus' and 'Full screen' move into a labelled 'Screen' block at the foot of the menu drawer, still one tap away and now with words. At 320px show the emblem alone.
- **How:** <Logo still size={32} /> plus a min-w-0 two-line wordmark using the sidebar's title classes (App.tsx L216-221), shown below lg only (the sidebar carries it at lg). The drawer block reuses the existing handlers (onEnterImmersive, toggleFullscreen, canGoFullscreen). Founder to approve moving those two controls off the phone bar before building.
- **Why:** Someone arriving from a Google result should see whose site it is before scrolling.

#### CT6-0868 · Say who runs the booking: name the provider on Book Online

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/constants.ts BOOKING_PROVIDER ('Rushcliff', used nowhere); top bar Book Online src/App.tsx L649-661; MobileNavDock Book button
- **What:** Patients are sent to a third-party page (ob.rushcliff.com) with no hint who runs it. Name the booking provider once, in plain words, where a person is about to click: 'Opens the Rushcliff booking page in a new tab', as a short caption next to the main Book buttons (the Home page already carries 'Opens our secure booking system in a new tab' at HomePage L159) and in the new Opening hours popover (#5). No caption in the top bar itself.
- **How:** Build one sentence from BOOKING_PROVIDER in src/constants.ts and reuse it for those captions. Keep every aria-label starting with the visible words (WCAG 2.5.3). Clinic to confirm it is happy to name its booking supplier on the page.
- **Why:** Nobody should land on an unfamiliar site without warning.

### Side menu, mobile dock, footer

#### CT6-0869 · Privacy, cookie and disclaimer links point to empty pages, and will 404 at launch

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** Footer policy links; src/constants.ts GOVERNANCE_DOCS, src/data/clinic.ts policies, public/.htaccess, server.ts redirects
- **What:** Add real in-site /privacy, /cookies and /disclaimer pages, link the footer to them, and 301 the old WordPress addresses to them. Today two of the three targets are empty and none will exist once this site takes over the domain.
- **How:** Checked live: privacy-statement-uk shows only a heading plus the address, disclaimer says 'Region ALL not activated for disclaimer.', and cookie-policy-uk has text written for the old WordPress site. .htaccess redirects services/contact addresses but nothing for these three, so after launch they hit the SPA 'Page not found'. Add one lazy PolicyPage in the App.tsx routes, update CLINIC.policies to internal paths, add the 301s in .htaccess and server.ts, and list them in generate-seo. Draft a factual 'what this site stores' section from the code (ct6-intro-film-seen and ct6-entrance-seen session cookies, ct6-settings in localStorage, what the contact form sends); the clinic supplies the legal wording.
- **Why:** A clinic that collects health enquiries cannot have its privacy link lead to a blank or missing page on launch day.

#### CT6-0870 · Show the company's registered details the way UK law expects

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Footer legal row; src/App.tsx footer, src/data/clinic.ts
- **What:** Add 'Registered in England and Wales' and the registered office address next to the company name and number, if they differ from the clinic address.
- **How:** The footer shows only name and company number 07936142. The clinic confirms the jurisdiction and registered office from its Companies House record; add them to CLINIC (registeredOffice, registeredIn) and render them in the legal row. Nothing is typed from memory.
- **Why:** A UK company website is expected to show its registered name, number, office address and place of registration; it is a small trust and compliance gap.

### Entrance, opening film, screensaver

#### CT6-0871 · Fix the 'Osteopahy' typo baked into the end of the opening film

`content` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** Opening film end card: public/video/intro.mp4 from about 5.7s to 8s; src/components/IntroVideo.tsx
- **What:** The last 2.5 seconds of the opening film (public/video/intro.mp4) spell the clinic's own name 'Osteopahy and Wellbeing' (the 't' is missing), full width on every first visit. The baked-in text first shows faintly at about 5.5s (none at 5.4s). Cut the film just before it and show the lockup as live, correctly spelt text.
- **How:** In IntroVideo.tsx trigger from onTimeUpdate at currentTime >= 5.2 (the event only fires about every 250ms): pause the video, fade the audio out, fade in a heading in Outfit (white, centred under the spine, over the existing scrim) reading the clinic-approved wording, hold about 1.5s, then call finish(). Ask the clinic or its designer for the film's source project so the text is corrected at source and the film re-exported. Confirm whether the lockup should read 'Osteopathy and Wellbeing' (as in the film and the domain) or CLINIC.name ('Osteopathy & Wellbeing @CT6').
- **Why:** A misspelt business name in the first eight seconds undermines a clinic's professionalism, and live text is also readable by screen readers and sharp on any screen.

#### CT6-0872 · Slim welcome instead of film plus door on inner pages

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/App.tsx AppContent (lines 1082-1103); src/components/IntroPage.tsx
- **What:** A patient arriving from Google on /treatments/osteopathy still gets the 8-second film and then the full door before the page they asked for (the AppContent initialisers in App.tsx ignore the path). Keep the film and door for everyone, but make the deep-link experience destination-aware: the door's main button reads 'Continue to Osteopathy' instead of 'Enter to begin', with the Call and Book links under it.
- **How:** Pass the arrival page's name (from the route or the PageMeta title) into IntroPage and label the button 'Continue to <page>' when location.pathname is not '/'. Keep it a real button so scripts/audit-journey.mjs GATES (which already lists 'CONTINUE' and 'ENTER TO BEGIN') still finds it. Pair it with the Escape and focus fixes to the film so a deep-link visitor gets through in one keypress. Skipping the film outright for deep links is the founder's decision and should only be done if he asks, since the film would then sit behind the emblem only.
- **Why:** A full-screen gate before search-result content is the biggest drop-off risk for new patients and is the kind of interstitial Google's guidance warns against.

#### CT6-0873 · Replace illustrated door artwork with real clinic photographs

`trust` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/components/IntroPage.tsx cascade (GALLERY_IMAGES); src/data/images.ts
- **What:** The door backdrop is the AI-drawn patient guides, including illustrated seated practitioner-and-patient scenes that could be taken for the clinic's own staff. Mix in real, permitted photographs of the frontage, reception and treatment rooms and keep the guides for the rest.
- **How:** Supply 8-12 consented photos, export 320px webp thumbnails, and interleave them into the tiles array.
- **Why:** Real faces and rooms build trust that illustrations cannot.

#### CT6-0874 · Get the real logo as a vector and use a teal emblem

`brand` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** public/video/logo-mark.mp4/.webm/.jpg; src/components/Logo.tsx; favicons
- **What:** The site's emblem is a grey metal 3D disc, while the opening film's own logo is white on teal, and no vector file exists. Obtain the logo as SVG and use a crisp vector at small sizes (header, footer, favicons), while the existing silver film stays for the door and idle screen and still plays on hover or focus at small sizes.
- **How:** The clinic supplies the logo SVG or its designer's files; Logo renders the inline SVG at sizes under 64px and the existing film on hover, focus or at 84px and above, so no animation is lost. Update the favicons from the same vector.
- **Why:** A consistent, sharp mark at every size is the core of a professional identity.

#### CT6-0875 · Add a 'Never' stop and a gentler default for the idle screen

`feature` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/components/SettingsPanel.tsx lines 497-511 (min 15, max 900); src/components/Screensaver.tsx line 97; src/context/SettingsContext.tsx line 111
- **What:** The idle screen cannot be turned off and appears after 60 seconds on a patient's own phone over a page they may be reading slowly, including screen-reader users whose speech the page cannot detect. Add a 'Never' stop at the end of the slider, and default to a longer wait on touch devices.
- **How:** Store 0 for never and change the || 60 fallback to a null check; show 'Never' as the label; default to 300s when matchMedia('(pointer: coarse)') matches. The founder should choose the numbers.
- **Why:** A visitor reading slowly should not have the page covered, while a clinic display can keep its short delay.

### Components, cards, forms, spacing

#### CT6-0876 · Give hot-linked card photos a placeholder and a fallback tile

`perf` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/TreatmentsPage.tsx l.190-195, src/pages/PractitionersPage.tsx l.225-230, HomePage.tsx l.466-467 and l.546; src/data/index.ts (16 images on osteopathyandwellbeing.co.uk, 7 on Unsplash)
- **What:** All 14 treatment photos and six portraits load from the old clinic site (16 images on osteopathyandwellbeing.co.uk) or Unsplash (5 in src/data/index.ts) with no background colour and no onError, so a slow load shows white holes and a moved or removed file shows a broken-image icon (TreatmentsPage l.190-195, PractitionersPage l.225-230, HomePage l.466-467 and l.546). If the old WordPress site is ever retired, every portrait and most treatment photos disappear.
- **How:** Put a bg-slate-200 behind images on light cards (TreatmentsPage, PractitionersPage) and bg-slate-800 behind the dark Home cards; add a small SafeImage that swaps to a tile showing the TreatmentMotif and the title (initials for a portrait) on error. The real cure is copying the images into /public/images: the clinic must confirm it holds the rights to reuse each picture (several have stock-library style numeric names such as 4590924.jpg), supply the originals, and keep the old site up until the copy is done.
- **Why:** Cards never look broken if an outside host is slow or changes a file.

### Photography, illustration and graphics

#### CT6-0877 · Sports Massage hero carries a visible '123RF' stock watermark; replace it

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** /treatments/sports-massage hero (21:9) and its card on /treatments; src/data/index.ts line 247 (wp-content/uploads/2019/03/57134432-sports-massage-image.jpg)
- **What:** The 1300x867 hero shows diagonal '123RF' logos across the back and shoulder, i.e. an unlicensed comp image. Swap it for a licensed or own photograph, and do not mask the watermark.
- **How:** Interim: use a free-licence photo and label it illustrative (see the stock-labelling item). Final: a shot from the real treatment room. Change the URL in the Sports Massage entry only. Then rerun the contrast audit, because the hero scrim changes.
- **Why:** A watermarked agency image on a healthcare site looks unprofessional and risks a licensing claim against the clinic.

#### CT6-0878 · Adrian Hatcher's portrait is an AI-upscaled face that looks painted

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts line 319 (gm-adrian600-topaz-enhance-6x-faceai-2.webp, 800x800); most visible on /practitioners/adrian-hatcher, especially at phone width
- **What:** The file name shows a 600px photo pushed through a 6x 'faceai' upscaler. On the detail page the skin is posterised, the hair is smeared and the background is a blotchy blue. It is the first portrait on the team page and the owner's face.
- **How:** Ask for the original unenhanced file or a fresh photo. Interim: use the original at its true size and stop the detail page from cropping it to full phone width. Final: the portrait session.
- **Why:** An uncanny, altered face of the principal undermines the honesty the rest of the site works for. The next visitor will notice.

#### CT6-0879 · Self-host every treatment, portrait and hero photo instead of hotlinking

`engineering` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts (lines 44, 59, 86, 103, 114, 142, 161, 183, 211, 225, 247, 269, 284, 300, 319-388); HomePage.tsx lines 91 and 855; TreatmentsPage.tsx line 70; index.html line 74 (preconnect to Unsplash)
- **What:** 20 pictures are loaded live from osteopathyandwellbeing.co.uk (14) and images.unsplash.com (6). I blocked both hosts: treatment cards became empty white boxes with a broken-image icon, practitioner cards a grey gradient, and the home hero a flat navy slab. Copy them into public/images/{treatments,team,hero}/ as WebP at 640 and 1280 wide with srcset.
- **How:** Download once, re-encode with ffmpeg (already on the machine), point the data file at /images/... paths, add width and height attributes, and drop the Unsplash preconnect. Keep the clinic's original filenames in a comment for provenance.
- **Why:** The site stops depending on two other servers, stops sending every visitor's IP address and referrer to them, and cannot lose its photos if the clinic's WordPress media is tidied or moved.

#### CT6-0880 · Home hero: replace the Unsplash stranger with a real photo of the clinic

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** HomePage.tsx lines 85-98 (hero image, Unsplash photo-1706353399656, 2400x1600)
- **What:** The first thing every visitor sees is a stock photo of a man the clinic does not employ, hotlinked at 2400px. The code comment itself says it is a stock photograph. Use a photograph of a real practitioner treating a (consenting) patient, or the real treatment room.
- **How:** Commission one hero shot (landscape 3:2, subject on the right third, plain area on the left for the headline). Export 800, 1600 and 2400px WebP, set fetchPriority high, write alt text that describes only what is visible, and remove the Unsplash URL.
- **Why:** The home hero sets trust in the first second. A real face from the real clinic does more than any copy on the page.

#### CT6-0881 · Photograph the premises: front door, reception and a treatment room

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** LocationsPage.tsx line 40 (emblem-close.jpg stands in for the building); Locations card header; Contact page; HomePage.tsx 'Where to find us'; index.html JSON-LD image (line 109)
- **What:** The Locations card shows a grey logo with five treatment chips on top, because the code notes the clinic's website has no photo of the premises. Add real images of 180 High Street's frontage, the waiting area and one treatment room (the clinic's own films show a dark room with pink peony wallpaper).
- **How:** Take 4 to 6 landscape photos in daylight. Use the frontage photo in the Locations card with the chips moved below it. Put a second photo on Contact. Use the frontage in the JSON-LD image array.
- **Why:** Patients find a clinic by recognising the door. Older, nervous first-time visitors need to see the place before they go.

#### CT6-0882 · Add a real map to Home 'Where to find us' and the Locations card

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** HomePage.tsx lines 752-762 (a 2-column grid with one clinic, so the right half is empty); LocationsPage.tsx lines 71-82; DIRECTIONS_URL line 20
- **What:** Home 'Where to find us' (HomePage.tsx 752-762) leaves the right half of its 2-column grid empty, and /locations (LocationsPage.tsx 62-82, lg:grid-cols-3 with one card) leaves two thirds of the row empty (see home-d-11 and locations-d-1). Fill both with one static map picture of 180 High Street.
- **How:** Build one 1200x800 WebP once, offline, from OpenStreetMap tiles at about zoom 17, with '© OpenStreetMap contributors' baked into the corner. Self-host it in public/images (no map script or tile request at runtime), alt 'Map: 180 High Street, Herne Bay', wrapped in the existing DIRECTIONS_URL link. index.html's geo (lines 129-130) is only the CT6 5AJ postcode centroid, so show the map centred with no pin until the clinic confirms the exact doorway from its Google Business Profile.
- **Why:** This fills a visibly empty layout hole and answers 'where exactly?' without loading a third-party map script or cookies.

#### CT6-0883 · One portrait session for all six practitioners, to one recipe

`visual` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/index.ts lines 319-388; used on /practitioners, /practitioners/:id, home 'Meet the team', treatment detail 'Who provides this treatment'
- **What:** The six portraits are six different photographs: blue smudge, grey roughcast wall with a sports-brand logo on the shirt (Leon), a phone-style selfie (Keri), a hedge (Magdalena), a domestic interior (Alexandra). Source sizes run from 428x640 to 1267x2048. Re-shoot them as a set.
- **How:** Brief: same plain background, head and shoulders, eyes about 38% from the top, soft window light, natural colour, no visible brands. Deliver 1600x2000 masters (4:5). Export 400, 800 and 1200px WebP and self-host them.
- **Why:** A matching set makes the team feel like one established practice, and the crops stop being a lottery on every page.

#### CT6-0884 · A 14-treatment photo shot list in the real room, with models

`visual` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/index.ts: every TREATMENTS image; /treatments cards, /treatments/:id heroes
- **What:** Treatment photos that do not show their treatment: Hot Stone uses the same file as Swedish (4590924.jpg, no stones), Digestive repeats Therapeutic's Unsplash picture, Thai Oil is a towel, bottle and tulips, Pregnancy shows oil being poured with no pregnancy, Face Lift is a tight crop through the nose, Acupuncture is a 640px picture with a swimming pool behind. Commission one photo per treatment actually offered.
- **How:** First ask the clinic which of the 14 treatments are currently given and by whom: practitionersFor() in src/data/index.ts names no provider for Thai oil, digestive, pregnancy, face lift, Indian head, Thai foot or hot stone, and the shoot must not imply otherwise. Then write the shot list (osteopathy neck assessment; Swedish and therapeutic on the back; Thai oil; abdominal massage with towel draping; side-lying pregnancy support; face; Indian head; foot; hot stones; sports; acupuncture needles with no patient face; hypnotherapy consulting chairs; footcare). Use staff models or written patient consent. Landscape 3:2 at 2400px, self-hosted per item #1.
- **Why:** Every treatment card shows something different and true. The grid stops looking like a template with recycled pictures.

#### CT6-0885 · Label stock photos as illustrative and add an image-credits line

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** HomePage.tsx hero and 'Talk to us first' images; src/data/index.ts (Unsplash and 123RF entries, collage); footer in App.tsx near line 1042 (Privacy, Cookie, Disclaimer)
- **What:** Six Unsplash photos, one agency comp and a stock collage are shown as the clinic's treatments with no indication. Add a `photo: {kind:'clinic'|'stock'}` field and a small 'Illustrative photo' chip on every stock image. Add an 'Image credits' line in the footer.
- **How:** Chip: bottom-left, bg-slate-950/80, 11px text, aria-hidden false. Footer line: 'Photographs of our practitioners are our own. Other pictures are illustrative stock photographs.' The clinic must say which WordPress files are its own.
- **Why:** Showing a stranger's hands as 'our Hot Stone Massage' misleads. Honest labelling costs nothing and builds trust.

#### CT6-0886 · Say plainly that the patient-guide artwork is illustration, not our clinic

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** GalleryPage.tsx lines 231-237 (header) and the lightbox caption; Resources 'Patient guides' block
- **What:** Many guides depict consulting rooms with the @6t logo on the wall, a moss-wall reception and named-looking people. These read as photographs of this clinic, but they appear to be AI-generated illustrations. Add a one-line note under the header and in the lightbox.
- **How:** Header sub-line: 'Illustrations to explain each problem. The people and rooms shown are not our patients or our clinic.' The founder confirms the wording and how the guides were made.
- **Why:** Stops a patient expecting a room that does not exist and keeps the honesty rule that no illustration is passed off as the clinic.

#### CT6-0887 · Second pass on shown guides that still print production notes

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/images.ts WITHHELD list; GUIDE_TOPICS in GalleryPage.tsx lines 27-70
- **What:** Shown guides that still print production labels: gallery-24 (saved sideways, prints 'Headline:', 'The Fix:', 'Safety Sidebar') and gallery-47 (prints 'HEADLINE:', 'THE SCIENCE:', 'THE FIX:'); the captions 'Knee pain: easing pressure on the joint' (24, 26), 'Jaw pain (TMJ)' (31) and 'Neck strain from screens and desk work' (44, 46) need checking for the same.
- **How:** Read all 38 shown guides at full size with the contact-sheet method from the memory notes and list every one that prints a brief label. Ask the clinic to have each regenerated with the labels removed. Keep them visible meanwhile; move one to WITHHELD only if its text is wrong, garbled or misleading. Re-save a sideways one the right way up when the new artwork arrives.
- **Why:** Printed 'Headline:' and 'Safety Sidebar' labels tell a patient these were machine-made drafts.

#### CT6-0888 · Zoom and pan in the guide lightbox, with a 2x source image

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** GalleryPage.tsx lines 384-406 (lightbox image, 788x1400 files)
- **What:** The lightbox shows a 788x1400 guide at roughly 488x868 on a 1440x900 screen (about 62%), so body text is under 8px. Add click or tap to zoom to 100% and 200%, drag to pan, pinch on phones, and load a gallery-XX@2x.webp (1576x2800) only when zoomed.
- **How:** Use a transformed container with pointer events (touch-action: none inside, pinch-zoom). Generate the 2x set from the originals, which the images.ts comment says total 113.9MB of PNG held by the founder.
- **Why:** Guides are pictures of text. Without zoom they are decoration for anyone with ordinary eyesight on a laptop.

#### CT6-0889 · A real team photograph for the Team page hero and 'One team' bar

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** PractitionersPage.tsx line 143 (hero uses emblem-field.jpg, a wall of logos); HomePage.tsx lines 583-598; public/og-image.png
- **What:** The Team page hero is a grid of 6t logos behind the title. Replace it with one photograph of the six together (or of whoever is available), used on the Team hero, the Home 'One team' bar and the share card.
- **How:** A 3:2 group shot outside the clinic or in reception. Self-host at 800, 1600 and 2400px, with a left-side scrim for the headline. Alt text: names left to right, written by the clinic.
- **Why:** A team page with no team photo is the clearest missing picture on the site.

#### CT6-0890 · Real registration marks instead of the emblem filler in 'Professional Standards'

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** PractitionersPage.tsx lines 296-320 (emblem-rows.jpg panel beside 'Beyond the Clinic: Professional Standards')
- **What:** A tiled logo wall stands where proof should be. Show the marks the clinic is entitled to display, with a link to each register: General Osteopathic Council for the osteopaths, CNHC for Alexandra (named in her qualifications), and any association logos the clinic holds.
- **How:** Place a row of supplied SVG/PNG marks (grayscale to colour on hover is not needed) with alt text naming the body and a 'Check the register' link. Use only bodies already in src/data/index.ts and clinic.ts.
- **Why:** Regulator marks are what patients check, and they replace decoration with evidence.

#### CT6-0891 · Get the master logo as SVG and use it in header, footer and watermarks

`brand` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/components/Logo.tsx; App.tsx lines 207 and 877; public/video/logo-mark.{jpg,mp4,webm} (512px)
- **What:** The brand mark exists only as a 512px raster frame and a video. In the header at about 40px the chrome medallion is muddy, and the opening film uses a different (flat white) rendition. Obtain the vector master (or trace the flat mark) and add a LogoMark SVG for static use. Keep the film for the door and idle screen.
- **How:** Create LogoMark.tsx with colour, mono-dark and mono-light variants. Render it in the sidebar, footer and mobile header, with an accessible name. Document the two sanctioned renditions in a comment.
- **Why:** A crisp logo at every size is the cheapest professional upgrade available, and it unlocks the favicon and watermark items.

#### CT6-0892 · 'What your first visit looks like': a four-photo strip

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** TreatmentDetailPage.tsx sticky 'Your first appointment' card (lines 397-464); Contact page; Locations page
- **What:** A 'Finding us' photo strip for Contact and Locations: the front door, reception and a treatment room, each with a short plain caption. Not placed on every treatment page.
- **How:** Build FirstVisitStrip.tsx with three or four self-hosted 4:3 photos from the premises shoot (#5), captions that describe the place only ('The front door on High Street') and are approved by the clinic, and a Book button beneath. Use it on /contact and /locations only. No photo of a practitioner explaining a plan unless the clinic supplies one with consent.
- **Why:** Showing what happens removes the biggest anxiety for first-time patients: not knowing what to expect.

#### CT6-0893 · A 'Read this guide as text' panel under each guide in the lightbox

`a11y` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** GalleryPage.tsx lines 384-406 and the GUIDE_TOPICS comment (line 24 says a text version needs clinic approval)
- **What:** Blind and low-vision patients today hear only the topic ('Sciatica: three common causes'), not the guide's actual advice (GUIDE_TOPICS in GalleryPage.tsx 27-70 is subject names only).
- **How:** Add a GUIDE_TEXT map keyed by file, starting with three sciatica guides the clinic picks (for example gallery-02, 07 and 54). Render it in a <details> under the picture in the lightbox and tie it to the dialog with aria-describedby. Wording comes from the clinic's own pages or a practitioner's approved text, never transcribed from the AI lettering.
- **Why:** Gives the picture-of-text guides an accessible, searchable equivalent without waiting for the full rebuild.

#### CT6-0894 · Rebuild the patient guides as live text and vector layouts

`feature` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** public/images/gallery-*.webp (38 shown); GalleryPage.tsx; a new src/data/guides.ts
- **What:** Each guide is a flat 788x1400 picture with its words baked in, so the text cannot be enlarged, searched, read aloud or printed crisply, and garbled lettering cannot be corrected. Offer a live-text, vector version alongside the picture.
- **How:** Build on the approved text from #28: one record per guide (title, sections, illustration path) rendered by a single GuideCard, starting with the sciatica set. The clinic approves every medical sentence before it goes in. The picture guides stay in the gallery until a rebuilt version replaces its own tile; ListenButton then reads the live text.
- **Why:** One investment fixes accuracy, accessibility, print and zoom for the largest block of artwork on the site.

### Motion and micro-interactions

#### CT6-0895 · Success state on Contact: move focus and draw the tick

`motion` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/ContactPage.tsx:388-417 (success card), 223-232 (AnimatePresence mode="wait" exit x -20)
- **What:** When a message sends, the focused button is removed with the form and focus falls to the page; only a toast says it worked, and the success card shows a static check icon (ContactPage.tsx:388-417, exit at 223-232). Note: until the clinic sets up message delivery, no message can succeed on the live site, so build and prove this against the stand-in receiver in scripts/audit-contact.mjs; visitors will see it once delivery is configured.
- **How:** Give the 'Message sent.' heading tabIndex -1 and focus it (the callback-ref pattern used at DashboardPage.tsx:166), role="status"; draw the tick as an SVG path with pathLength 0 to 1 over 450ms plus a single soft ring; keep the card static under reduced motion.
- **Why:** Keyboard and screen-reader users are told, in place, that the message went; everyone else gets a clear, calm confirmation.

### Themes and alternative modes

#### CT6-0896 · Give Sand, Blush and Ice a genuinely light page

`visual` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/context/SettingsContext.tsx line 194; VideoBackground.tsx; src/components/Breadcrumbs.tsx lines 74, 88, 102; ContactPage.tsx 149-153; FaqPage heading; src/index.css
- **What:** These three are described as 'warm paper' and 'cool daylight' but only the menu is light; the page is the same dark film. Make the ground pale (sand #f4efe7, blush #f8eeee, ice #eaf3f8), fade the film to a 10% watermark, and let text that sits on the ground read from --ground-ink.
- **How:** Add --ground-bg and --ground-ink tokens; breadcrumbs, page h1s, intros and section eyebrows on the ground use them; hero cards stay dark; each of the three themes gets its own contrast pass.
- **Why:** A real day look for patients who find dark pages tiring, and it makes the theme names true.

### Accessibility as experience

#### CT6-0897 · Add 'Getting here and getting in' access details to Find the Clinic

`content` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx clinic card (about l.60-140); facts held in src/data/clinic.ts
- **What:** The page promises 'how to find us' but gives only an address and a Directions link. Add a block covering step-free entrance or steps, parking and nearest drop-off, buses and train, an accessible toilet, and a standing 'Not sure? Ring before you come' line.
- **How:** Add an optional access list to the CLINIC record, render it as a <ul> with icons, show nothing for any line the clinic has not confirmed, and always show the phone prompt.
- **Why:** Many osteopathy patients have limited mobility and decide whether they can attend from exactly this information.

#### CT6-0898 · Make each patient guide readable as text, not only a picture

`content` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** Patient guides lightbox: src/pages/GalleryPage.tsx (GUIDE_TOPICS l.27-70, dialog l.353-407); new src/data/guideText.ts
- **What:** The guides are pictures of text, so a screen reader hears only a topic line ('Sciatica: three common causes') and a low-vision or translating reader cannot enlarge or convert the words. Add a 'Read this guide as text' panel under each opened guide with its headings and sentences.
- **How:** Key a text version to each image path, render it as real headings and lists below the image (and in the print layout), starting with the sciatica guides also linked from Resources.
- **Why:** The medical content is currently closed to blind, low-vision and page-translation users; the code comment already says it waits on approved wording.

#### CT6-0899 · Optional box: 'Anything that would make your visit easier?'

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Contact form after Message: src/pages/ContactPage.tsx
- **What:** Add an optional box after Message: 'Anything we should know before your visit?' with examples limited to what the site already says (for example a chaperone, which the FAQ says you may ask for) and neutral prompts such as mobility or hearing. Do not mention stairs, step-free access or longer appointments.
- **How:** New textarea 'access' appended in handleSubmit as 'Anything to know before the visit: ...' inside formData.message (no server change). The clinic must confirm it wants the question, who reads it and what it can offer before it ships.
- **Why:** Lets patients ask for adjustments before arriving instead of at the door.

#### CT6-0900 · Films: captions on, transcripts below, full-width player on phones

`a11y` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/ResourcesPage.tsx dialog l.386-452 and embed l.419-427; src/pages/GalleryPage.tsx l.85 and l.433; src/data/resources.ts
- **What:** The four clinic films play from YouTube with no transcript and no caption request, and on a phone the film window is only 231x130px (p-8 outer plus p-10 inner padding, measured). Request captions, add a 'Read what is said' transcript under each film, and use the full width on phones.
- **How:** Append ?cc_load_policy=1&hl=en-GB to the embed URLs, add a transcript field per film in resources.ts shown in a details block below the player, cut the dialog padding to p-3 sm:p-10, and add an 'Always show captions' setting.
- **Why:** Deaf and hard-of-hearing patients get the same information, and everyone can read at their own pace.

#### CT6-0901 · Add an 'In short' plain-words summary to every treatment page

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** All 14 treatment pages: src/pages/TreatmentDetailPage.tsx above About; data in src/data/index.ts
- **What:** Add an 'In short' box at the top of each treatment page, with a Listen button. Phase 1: show the existing `desc` (already everyday wording) plus the first few clinic-listed 'who is this for' items. Phase 2: any new plain-words lines about what a first visit involves come only from the clinic's own service page.
- **How:** Render t.desc in a bordered box above 'About the Treatment' in TreatmentDetailPage.tsx. Add an optional `inShort` field to the Treatment type only for text the clinic has approved.
- **Why:** Gives older and anxious patients the point in ten seconds before the detail.

#### CT6-0902 · A printable 'Your first visit' step-by-step page

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New /first-visit route in the pages map of src/App.tsx; text seeded from 'What happens at a first appointment?' in src/data/faq.ts
- **What:** A printable '/first-visit' page called 'What happens at a first osteopathy appointment', built only from what the FAQ already states (case history, examination, explanation and proposed plan before any treatment, treatment adapted and consent withdrawable) plus the phone number and a Print button. Extra steps and other treatments' first visits only once the clinic supplies the wording.
- **How:** A FirstVisitPage rendering an ordered list from the existing FAQ text, linked from Contact, treatment sidebars and the footer. Add the route to the pages map, PageMeta and generate-seo's sitemap.
- **Why:** Worry about the first appointment is a main reason patients hesitate, and a printable sequence lowers it.

### Performance and perceived speed

#### CT6-0903 · Self-host the six practitioner portraits before the domain switches

`perf` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts lines 319, 333, 346, 360, 374, 388 (wp-content URLs on osteopathyandwellbeing.co.uk); Home team cards, Practitioners page, detail pages, header search
- **What:** All six faces are hotlinked from the clinic's current WordPress uploads. On launch day that domain starts serving this site, those paths stop existing (public/.htaccess answers any missing *.ext with 404) and every portrait breaks together. Copy them into public/images/team/ as 480w and 960w WebP with srcset and width/height.
- **How:** One-off script downloads the originals (HEAD sizes today: Adrian 49KB, Leon 110KB, Keri 181KB 'scaled', Clare 26KB, Magdalena 46KB, Alexandra 78KB), resizes, names by content hash and rewrites the image: fields. Keri's file drops to about 25KB.
- **Why:** Prevents a launch-day failure (blank faces) and trims the heaviest portraits by about 80%.

#### CT6-0904 · Self-host the 13 treatment photos (8 WordPress, 5 Unsplash)

`perf` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts lines 44-300; src/pages/TreatmentsPage.tsx line 70 (hero 4590922.jpg, fetchPriority high) and 191; TreatmentDetailPage.tsx line 123; HomePage.tsx line 546; vite.config.ts lines 125-137 (Unsplash runtime cache); index.html preconnect
- **What:** The 8 distinct WordPress treatment photos in src/data/index.ts will 404 when the clinic's domain starts serving this site, because public/.htaccess answers any missing file with an extension with 404. The 4 distinct Unsplash treatment photos (plus the one on HomePage.tsx line 855) are 800px files shown up to about 1100px, and they ride a service-worker rule that stores opaque cross-origin responses.
- **How:** Download once, then store 480/800/1280w WebP per photo in public/images/treatments/. Add srcSet and sizes to the data (card about 33vw, detail hero 100vw). Point TreatmentsPage line 70 and 191, TreatmentDetailPage line 123 and HomePage lines 546 and 855 at the local files. Delete the images.unsplash.com preconnect in index.html and the unsplash-images runtimeCaching entry in vite.config.ts only after #3 has also gone. Confirm with the clinic that the WordPress photos may be copied.
- **Why:** No broken photos at cutover, one origin, sharper detail-page heroes.

#### CT6-0905 · Add a real 'Lighter pages' switch and wire the dead blur setting

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/context/SettingsContext.tsx (blurEffects, holographicEffects, parallaxEnabled are declared and read by nothing); src/components/SettingsPanel.tsx Visual Engine tab; src/index.css
- **What:** There is no way to make the site cheaper on an old phone. Add 'Lighter pages': still wallpaper, no backdrop blur, no looping glows, stored in the existing blurEffects key and labelled honestly. Switch it on automatically only when the browser reports Save-Data or 2GB or less memory (navigator.deviceMemory).
- **How:** CSS under html[data-lite='true'] sets backdrop-filter:none and animation:none; VideoBackground shows the poster when lite; one toast on auto-enable tells the patient where to turn it off.
- **Why:** Gives older phones a quick site without taking the rich look from anyone else, and turns a dead setting into a working one.

#### CT6-0906 · Self-host the five YouTube thumbnails

`perf` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/ResourcesPage.tsx lines 266-272; src/pages/GalleryPage.tsx line 342; src/data/resources.ts
- **What:** Resources and Gallery fetch i.ytimg.com/vi/<id>/hqdefault.jpg (480x360 with black bars) as soon as the page opens, before any click, although the player itself uses youtube-nocookie. Self-host four 16:9 WebP thumbnails (about 12KB each); the iframe still loads only on click.
- **How:** Download the four thumbnails once (use a 16:9 frame or maxresdefault, not the letterboxed hqdefault), save them in public/images/films/ as 640w WebP, add a thumb field to each entry in src/data/resources.ts, and use it in ResourcesPage line 267 and GalleryPage line 342. Keep the faded-poster treatment and the accessible button.
- **Why:** Faster Resources page and Google no longer sees the visit until a film is chosen.

### SEO, local search and social sharing

#### CT6-0907 · Copy the 14 photos hotlinked from the old WordPress site onto this site before launch

`engineering` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts (14 wp-content image URLs, lines 44-388), src/pages/TreatmentsPage.tsx:70, new public/images/team/ and public/images/treatments/
- **What:** The six practitioner portraits and eight treatment photos load from osteopathyandwellbeing.co.uk/wp-content/uploads/...; the day that domain points at this host those addresses 404 (public/.htaccess sends any missing *.ext request to 404). Save each as WebP under a descriptive name and point TREATMENTS and PRACTITIONERS (src/data/index.ts) and TreatmentsPage.tsx:70 at the local files. Also self-host the Unsplash photos (five treatment cards, HomePage.tsx hero line 91 and line 855) and drop the preconnect to images.unsplash.com in index.html. Ask the clinic to confirm they hold the rights to the numbered files (4590922.jpg, 4590924.jpg, 4591974.jpg, 57134432-sports-massage-image.jpg look like stock-library numbers); the portraits and the osteopathy photo of a practitioner at work are plainly the clinic's own.
- **How:** Download while the old site is still live, convert to WebP at about 1000px (portraits 4:5, hero images 16:9), set width and height on the img tags, and keep public/images/SOURCES.txt listing each original URL and who supplied it. Do it before DNS moves; the same local files then feed the share cards (item 9) and the image sitemap (item 43).
- **Why:** Without it, launch day breaks every practitioner face and treatment picture at once, and those are the images Google Images and share cards would use.

#### CT6-0908 · Let visitors from Google and shared links skip the film and the door

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/App.tsx lines 1082-1103 (showIntroVideo and showIntro initial state), src/components/IntroVideo.tsx, scripts/audit-journey.mjs
- **What:** Every new visit, to any address, plays the 3.5MB opening film and then 'Enter to begin' before the page appears (the film already yields to reduced motion and data saver). Treat the visit as already seen when it lands on an inner page (pathname is not '/'), so a patient arriving from Google or a shared link on /treatments/osteopathy or /faq sees that page at once; a plain home visit and the logo replay still play both. Optionally also treat a search-engine or social referrer on '/' as seen.
- **How:** Add a small arrivedOnInnerPage() (plus an optional referrer-hostname test; Google usually sends only the origin, WhatsApp sends nothing, so the pathname test does most of the work) in front of the two useState initialisers in AppContent (App.tsx about lines 1084 and 1099) and call markSeenThisVisit for both keys. Extend scripts/audit-journey.mjs with a fresh-session deep link that must show the page, not the film or the door.
- **Why:** A patient who searched 'osteopath Herne Bay' on a phone currently waits for a film and taps a door before seeing the clinic, which costs calls and sends search engines a bounce.

#### CT6-0909 · Force one address: https, no www, on the real domain only

`seo` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** public/.htaccess (top of the mod_rewrite block), server.ts
- **What:** The canonical says https://osteopathyandwellbeing.co.uk but .htaccess has no https or www rules, so http, https, www and bare variants can each serve the same page. First check Hostinger's own 'Force HTTPS' switch in hPanel; add 301s to the one canonical host only for the real domain, never the temporary hostingersite.com address.
- **How:** Two separate rules, each preceded by `RewriteCond %{HTTP_HOST} ^(www\.)?osteopathyandwellbeing\.co\.uk$ [NC]`: one for www, one for http using `RewriteCond %{HTTP:X-Forwarded-Proto} =http` (not %{HTTPS}, which reads 'off' behind a proxy and loops), both to `https://osteopathyandwellbeing.co.uk%{REQUEST_URI} [R=301,L]`. Mirror in server.ts with trust proxy and the x-forwarded-proto header. Ask the founder to add a www CNAME at the domain registrar if www should work at all. Add all four variants to the post-launch check.
- **Why:** Splitting the same page across four addresses dilutes links and reviews-driven referrals and leaves Search Console reporting duplicates.

#### CT6-0910 · Record the Google Business Profile once in clinic.ts and read it everywhere

`seo` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts (new googleProfile block), index.html JSON-LD, src/pages/LocationsPage.tsx:20 (DIRECTIONS_URL), footer in src/App.tsx
- **What:** Hold the profile's Maps URL, place ID, 'see all reviews' URL and exact latitude/longitude. Today only a write-a-review short link and a postcode-centroid pin exist, and Get Directions is an address search.
- **How:** Ask the clinic for Profile > Share > the copied maps link, the place ID, and the pin. Directions then use maps/search/?api=1&query=...&query_place_id=ID so the button opens the real profile; hasMap, sameAs and geo read the same block (the README already lists the exact pin as an optional step).
- **Why:** Directions that land on the profile with its photos, reviews and live 'open now' convert better than an address search, and the markup then matches the listing Google already trusts.

#### CT6-0911 · Verify the domain in Google Search Console and Bing, and submit the sitemap on launch day

`seo` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** README.md (Launch day steps), public/ (verification file slot), index.html
- **What:** Add a launch step to set up a Domain property in Search Console (DNS verification, no code), import it into Bing Webmaster Tools, submit /sitemap.xml, remove the old sitemap_index.xml, and request indexing of the eight key pages.
- **How:** Ask the founder to add their Google account as Owner and one other person as Full user; if a file or meta token is required, drop it in public/ and let the honesty gate allow it. Neither tool sets cookies or tracks visitors.
- **Why:** Without it nobody can see which searches show the clinic, whether Google accepted the 28 pages, or whether the old-site redirects are working.

#### CT6-0912 · Record parking, step-free access and payment methods once and show them on Locations

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts, src/pages/LocationsPage.tsx, index.html JSON-LD
- **What:** Add access and paymentAccepted fields filled only with what the clinic confirms, render them as a 'Getting here' list on /locations (and under the footer address), and emit amenityFeature and paymentAccepted in the structured data. A field the clinic leaves unanswered is hidden, never guessed.
- **How:** Ask four questions: is the entrance step-free, where do patients park, which station and how far, which cards or cash are taken. Store as short strings; generate the list from them.
- **Why:** Older patients decide on step-free entrance and parking before booking, and 'wheelchair accessible' is a filter in Google Maps.

#### CT6-0913 · Put a photograph of the front door on Locations and use it as that page's share image

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx:40 (image: '/video/emblem-close.jpg'), public/images/, README 'Still open' list
- **What:** The Locations card shows the emblem, not the building, and the README already lists a door photo as open. Add a daylight photo of the entrance from the High Street with alt text 'The entrance to Osteopathy & Wellbeing @CT6 at 180 High Street, Herne Bay', and make it the og:image for /locations and /contact.
- **How:** Photo at 1600px wide, saved as 180-high-street-herne-bay-entrance.webp; swap the card image, keep the emblem as the fallback; upload the same photo to the Business Profile.
- **Why:** 'Which door is it?' is the commonest first-visit worry, and a real exterior photo is one of the strongest local-listing signals.

#### CT6-0914 · Build real /privacy, /cookies and /disclaimer pages so footer links do not die at launch

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/constants.ts (GOVERNANCE_DOCS), src/data/clinic.ts lines 69-73, src/App.tsx routes, new src/pages/PolicyPage.tsx, public/.htaccess and server.ts
- **What:** The three footer links point at osteopathyandwellbeing.co.uk/privacy-statement-uk/ and its siblings; once the domain is this site they land on 'Page not found' (the README admits it). Add three pages that render text supplied by the clinic, 301 the old WordPress addresses to them, and list them in the sitemap.
- **How:** A PolicyPage rendering a markdown string per policy from src/data/policies.ts (react-markdown is already installed). Until text exists set policies.* to '' so the footer's existing 'request a copy' route to /contact is used instead of a dead link; the privacy page must name the service behind CONTACT_WEBHOOK_URL.
- **Why:** A form that collects health details beside a footer link to a missing privacy notice is a trust and compliance gap that also shows up as 404s in Search Console.

#### CT6-0915 · Write a Business Profile checklist that mirrors the website exactly

`seo` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New docs/GOOGLE-BUSINESS-PROFILE.md and scripts/make-profile-sheet.mjs, source data in src/data/clinic.ts, src/data/index.ts, src/data/faq.ts
- **What:** A copy-paste sheet for the clinic: primary category Osteopath plus the extra categories they choose, a services list with each treatment's page address as its link, Website = home page, Appointment link = /book (item 23), regular and holiday hours, a description of 750 characters or fewer from the home copy, a photo shot list (front door, reception, treatment room, team), and the FAQ answers ready to paste where the profile still offers Q&A or posts. The opening date is left blank for the clinic to supply.
- **How:** Generate the sheet from CLINIC, TREATMENTS and FAQS by a small script (docs/GOOGLE-BUSINESS-PROFILE.md) so it cannot drift from the site; the clinic pastes it into their profile and ticks it off. Do not print 2012 as an opening date; state it as 'ask the clinic'. Check whether Q&A is still offered before spending time on it.
- **Why:** The profile is what appears in the map results for 'osteopath near me', and its details must say exactly what the site says.

#### CT6-0916 · Give each of the 38 patient guides its own shareable address and card

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/GalleryPage.tsx (selectedIndex state, lightbox near line 360), src/App.tsx routes, GUIDE_TOPICS, share-card script
- **What:** Opening a guide changes nothing in the address, so a patient cannot send 'the sciatica guide' to a relative. Add /gallery/<slug> that opens the lightbox on that guide. Slugs must be unique and built only from the SHOWN guides (GALLERY_IMAGES), as topic plus guide number (e.g. sciatica-three-common-causes-02), because GUIDE_TOPICS repeats titles ('Headaches that start in the neck' x3, 'Neck strain from screens and desk work' x2, 'Long-lasting pain...' x2) and also holds entries for WITHHELD guides (#11 the invented patient story, #25, #37, #55). An unknown or withheld slug shows the Page not found card, never the image.
- **How:** A slug table derived from GALLERY_IMAGES.map with the number from the filename; route reads :slug and sets selectedIndex; arrows use navigate(replace) so Back closes it; the prerendered page is noindex,follow with a share card made by the item 9 script showing the topic text, clinic name and town (not the artwork itself: the shown guides still print production labels such as 'Headline:' and 'Safety Sidebar', and the artwork is 788x1400 portrait). Stay noindex until the clinic has read the guides' wording.
- **Why:** The guides are the most shareable material on the site and the only part that cannot be linked to.

#### CT6-0917 · Add 'Back pain' and 'Neck pain and headaches' pages on the same template

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/conditions.ts, osteopathy conditions list in src/data/index.ts, neck/headache/desk guides in GalleryPage.tsx GUIDE_TOPICS
- **What:** Two more condition pages built from the clinic's own list entries (Lower back pain, Neck pain), the matching guides (neck-related headaches, screens and desk neck strain, sitting well, head posture) and Adrian's stated interest in long-standing back and neck problems and maintenance plans, quoted from his bio.
- **How:** Reuse ConditionPage; copy bio sentences verbatim; every line passes audit-honesty; clinic approves the intros.
- **Why:** Back and neck pain are the commonest reasons anyone books an osteopath, and the pages answer them in the patient's own words.

#### CT6-0918 · Build a 'Sciatica help in Herne Bay' page from material the site already has

`feature` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** New src/pages/ConditionPage.tsx, src/data/conditions.ts, route /conditions/sciatica, GUIDE_TOPICS in src/pages/GalleryPage.tsx
- **What:** A dozen of the shown guides are about sciatica and the clinic lists Sciatica under Osteopathy, yet nothing answers that search. Page: h1, the clinic's own 'Sciatica' entry, the sciatica guides linked to their permalinks (item 16), who provides osteopathy (practitionersFor), the urgent-symptoms box copied from the FAQ, phone and booking buttons, hours. A 80-120 word intro approved by the clinic; no diagnosis and no promised outcomes.
- **How:** ConditionPage takes {slug, title, intro, treatmentId, guideFilter, faqIds}; prerender and the sitemap pick it up automatically; this one template serves items 18, 40 and 41.
- **Why:** 'Sciatica Herne Bay' is a high-intent local search, and this is the one topic where the clinic already owns a dozen illustrated assets.

#### CT6-0919 · Separate 'read our reviews' from 'write a review', and date the 5.0 rating

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/reviews.ts REVIEWS_SOURCE, src/data/clinic.ts lines 65-67, HomePage.tsx:721, LocationsPage.tsx:208, TreatmentsPage.tsx rating tile
- **What:** reviewsUrl and writeReviewUrl are the same g.page/.../review link, so the '5.0 · 56 Google reviews' badges open a write-a-review form. Add the listing URL (item 7) for the badges and keep the write link for 'Leave a review'; add checkedOn to REVIEWS_SOURCE and show 'as at 12 October 2026' in small text beside 5.0 and 56.
- **How:** Badge anchors read REVIEWS_SOURCE.listUrl; the date is set by whoever last looked at the live listing, with the count.
- **Why:** A visitor who taps '56 reviews' expects to read them, and an undated rating looks stale or invented.

#### CT6-0920 · Replace the vague 'Kent, United Kingdom' service area with places the clinic confirms

`seo` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** index.html line 132 (areaServed), src/data/clinic.ts
- **What:** areaServed claims the whole county of Kent, but neither the clinic's old site nor this one names any town except Herne Bay. List Herne Bay as a City plus only the nearby towns the clinic says its patients come from, held as catchment in clinic.ts; the same list can feed one plain sentence on Locations.
- **How:** areaServed: [{'@type':'City', name:'Herne Bay'}, ...confirmed towns], built in the generator from item 21.
- **Why:** A specific, honest service area is what 'near me' and 'osteopath Whitstable' style queries are matched against, and the present wording over-claims a whole county.

#### CT6-0921 · Fix sameAs: drop the site's own address, add Google Maps and Companies House

`seo` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** index.html lines 112-116
- **What:** sameAs lists the clinic's own website first, which says nothing, then Facebook and YouTube. Replace with Facebook, YouTube, the Google Maps/Business Profile URL (item 7) and the Companies House page for company 07936142, whose number is already in clinic.ts.
- **How:** Built from CLINIC in the generator; the Companies House address is https://find-and-update.company-information.service.gov.uk/company/ plus companyNumber; add Bing Places or Apple listings only once claimed.
- **Why:** sameAs links are how Google ties the website, the map listing and the company record into one business, which is what a correct knowledge panel is built from.

#### CT6-0922 · Say who checked the health information and when, in words and in markup

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/FaqPage.tsx, src/pages/GalleryPage.tsx, src/data/faq.ts
- **What:** A visible line 'Checked by <named osteopath>, <month year>' on the Questions page and Patient Guides, matched by MedicalWebPage JSON-LD (lastReviewed, reviewedBy as a Person, audience Patient). The line renders only if both the name and the date are set.
- **How:** Store reviewedBy and lastReviewed in faq.ts; a named GOsC osteopath at the clinic reads the 14 answers and the 38 guides and gives the date.
- **Why:** Health content is judged on who stands behind it, and a named, dated check is the strongest signal a clinic site can give, but only if it really happens.

### Trust and the booking journey

#### CT6-0923 · Publish real fees and appointment lengths for each treatment

`content` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts Treatment interface (1-23), TreatmentDetailPage.tsx 400-419 ('Fee: Ask when you book', 'Length: Varies by treatment'), TreatmentsPage.tsx 414-447 ('What it costs'), PractitionersPage.tsx 258-260
- **What:** Cost and time are the two things a first-time patient most wants, and every treatment page answers 'Ask when you book' and 'Varies by treatment'. Add optional fees (label and price pairs) and length to each Treatment, show them in the sidebar card and as a 'Fees at a glance' table on /treatments, and keep today's wording only for treatments the clinic has not priced.
- **How:** Treatment.fees?: {label: string; price: string}[]; Treatment.length?: string. The clinic copies its current price list (or the figures shown on its Rushcliff booking page). Show a small 'Prices checked <month year>' stamp; add a comment-source requirement so no figure is typed without a named source.
- **Why:** Hiding the price makes a cautious patient assume it is high, and costs the clinic phone calls that a table would answer.

#### CT6-0924 · Link each osteopath to the GOsC register and show their number

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** PractitionerDetailPage.tsx 297-315 ('Regulated by'), App.tsx footer 984-1007, TreatmentDetailPage.tsx 278-282, src/data/index.ts Practitioner, src/data/clinic.ts 50-54
- **What:** Each osteopath's profile says 'You can check the register yourself', but that sentence is not a link and the only link goes to the GOsC home page, not the register search. Add a visible 'Check Adrian on the GOsC register' button (new tab, 'opens in a new tab' hint) and show 'GOsC registration no. ...' so a patient can verify in half a minute. Do the same for Leon and point the footer's 'GOsC regulated' link at the register.
- **How:** CLINIC.regulator.registerUrl (confirm the exact register-search address on osteopathy.org.uk); optional Practitioner.registration {body, number, verifyUrl}, rendered only when present, with no placeholder text. Extend audit-honesty to fail on obvious placeholder numbers.
- **Why:** A checkable registration number is the strongest trust signal an osteopath can give, and the site currently asks patients to take it on faith.

#### CT6-0925 · Copy every hot-linked photo onto the site before the domain switch

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts lines 44-388 (6 practitioner faces, 9 treatment images), src/pages/TreatmentsPage.tsx:70, src/pages/HomePage.tsx:91 and 855 (Unsplash), ResourcesPage.tsx:267 and GalleryPage.tsx:342 (i.ytimg.com thumbnails), public/.htaccess
- **What:** All six practitioner faces and nine treatment photos (plus the parked Physiotherapy image) are hot-linked from osteopathyandwellbeing.co.uk/wp-content/uploads/ (src/data/index.ts lines 44-388 and 442, TreatmentsPage.tsx:70). Once the clinic's domain points at this host those files no longer exist and the RewriteRule at public/.htaccess line 69 answers every one with a 404, so launch day shows broken pictures for the whole team and every treatment. Other outside image requests happen on page views today: Unsplash photos (index.ts 86/103/114/142/161, HomePage.tsx 91 and 855), i.ytimg.com film thumbnails (ResourcesPage.tsx 267, GalleryPage.tsx 342) and the images.unsplash.com preconnect in index.html line 74. Self-host all of them.
- **How:** Ask the clinic for the ORIGINAL files first. Several have numeric stock-library names (4590922.jpg, 57134432-sports-massage-image.jpg), so the clinic must confirm it holds the licence to reuse them, and Adrian's is a Topaz-upscaled copy (see #18). Save as webp in public/images/team (4:5, 800x1000) and public/images/treatments (16:9, 1200x675), rewrite the strings in index.ts and the page-level URLs, add width/height to the img tags, delete the preconnect line from index.html, and add an audit-honesty rule failing on 'wp-content', 'images.unsplash.com' and 'i.ytimg.com' inside src and index.html (comments exempt; plant-test it). Do this BEFORE the domain switch.
- **Why:** A launch where every practitioner photo is a broken image kills trust exactly when Google starts sending new patients, and it removes third-party requests the privacy notice cannot honestly promise are absent.

#### CT6-0926 · Connect the contact form to a real delivery service and test it

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** server.ts 67-115, .env.example line 15, README 80-85, ContactPage.tsx fetch at line 68, scripts/audit-contact.mjs
- **What:** No enquiry has ever reached the clinic from the form: CONTACT_WEBHOOK_URL is unset (.env.example) and on static hosting there is no Node process to read it. Choose a delivery route that works without a server (a form-to-email service, or a serverless function that emails the clinic address), keep its endpoint in clinic.ts, post to it directly from ContactPage.tsx line 68 with a hidden honeypot field, and prove it with ONE clearly labelled test message at launch.
- **How:** Give the founder a one-page choice of three options (monthly cost, where messages are stored, whether the processor is UK/EU, what happens when the service is down). The chosen service must be named on the new privacy page (#6), because patients type health details into this form. Extend audit-contact.mjs to post only to its local stand-in, so no automated run can reach the real inbox; replace 'a test on every deploy' with a manual test at launch and a quarterly reminder. Check the audit-honesty secret-in-bundle rule does not flag a public form-endpoint id. Keep /api/contact for the Node route and fall back to #1's email mode if the endpoint is absent.
- **Why:** A contact form that cannot deliver is a promise the site keeps breaking; mailto is a rescue, not a service.

#### CT6-0927 · Add a 'Getting here' block: parking, access, nearest stop, the door

`content` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/clinic.ts (new access field), LocationsPage.tsx 62-142, HomePage.tsx 752-818, ContactPage.tsx 185-194
- **What:** The site gives an address and a Directions button, but nothing an older or less mobile patient needs: parking nearby, steps or step-free entry, which floor, nearest bus stop or station with walking time, how to recognise the entrance, 'ring us if you cannot find it'. Add CLINIC.access as optional lines and render only the lines that are filled in.
- **How:** CLINIC.access = { parking?, stepFree?, floor?, publicTransport?, doorDescription? }; one <GettingHere> component used on Locations, Contact and the home clinic card. No line appears until the clinic supplies it, so nothing is invented.
- **Why:** Not knowing whether there are steps or where to park stops some of the clinic's likeliest patients from booking at all.

#### CT6-0928 · Replace stock and emblem pictures with real photos of the clinic

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** HomePage.tsx 87-98 (hero, Unsplash) and 855, LocationsPage.tsx 40 (emblem used as the location photo), data/index.ts 86/103/114/142/161 (massage stock), TreatmentsPage massage cards
- **What:** The hero is a stock photograph of an unnamed therapist under the line 'Herne Bay · since 2012'; five massage cards use generic stock (towels and tulips, hands on a back); Find the Clinic shows the logo where the front door should be. Commission 8 to 10 photographs: the front of 180 High Street, reception, a treatment room, the team together, and a hands-at-work shot per treatment.
- **How:** A one-page shoot list for the clinic (angles, light, no patients' faces without consent). Export 2400px and 1200px webp, give each honest alt text, and swap them in for the hero, Locations and treatment cards.
- **Why:** Patients choose a clinic by whether the place looks real and kind; stock photos tell them nothing and the logo tells them even less.

#### CT6-0929 · Build real Privacy, Cookies and Disclaimer pages on this site

`trust` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** src/data/clinic.ts 69-73 (policies), src/constants.ts GOVERNANCE_DOCS, App.tsx footer 1015-1036, ResourcesPage.tsx 340-363, new src/pages/LegalPage.tsx plus routes in App.tsx and PageMeta, public/.htaccess
- **What:** The footer and Resources links go to osteopathyandwellbeing.co.uk/privacy-statement-uk/, /cookie-policy-uk/ and /disclaimer/, which are empty on the old site and, after the domain switch, will 404 on this very site (README lines 65-67). Create /privacy, /cookies and /disclaimer stating what is true: the contact form fields and where they go, the two session cookies ct6-intro-film-seen and ct6-entrance-seen (App.tsx 1236), settings saved in localStorage, no analytics (AnalyticsContext keeps clicks in memory only), and the third parties contacted only on a click (YouTube privacy mode, Google Maps, Rushcliff).
- **How:** One LegalPage component rendering sections from src/data/legal.ts; footer and Resources links become router links; add the pages to the sitemap and breadcrumbs; show 'Last reviewed <date>'. The clinic supplies the data-controller wording, retention period and any ICO details, and signs the text off.
- **Why:** The form collects names and often health details; links that open a blank page (or a 404) are worse than no links.

#### CT6-0930 · Add a 'Your first visit' page that answers the nervous patient's list

`feature` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** new src/pages/FirstVisitPage.tsx, route and links in App.tsx (nav, footer), HomePage hero, TreatmentDetailPage sidebar, FaqPage, ContactPage; content from src/data/faq.ts
- **What:** First-visit information is scattered over the FAQ, the Treatments page blurb (322), the treatment sidebar bullets, the Team page FAQ and the door panels. Gather it on one page with five headed sections - Before you come, What happens, What to wear, How long and what it costs, Who you will see - ending in Call and Book buttons. Add a 'First time here?' link directly under the hero Book button.
- **How:** Reuse the existing FAQ answers by id (first appointment, what to wear, hurt, sessions). Items the site cannot know (what to bring, how early to arrive, how long) show as clinic-supplied fields and are left out until filled. Add the route to the sitemap and PageMeta.
- **Why:** Fear of the unknown is the commonest reason a first-time patient puts off booking; one calm page tackles it.

#### CT6-0931 · Retake or restore Adrian's portrait: it looks painted

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts line 319 (gm-adrian600-topaz-enhance-6x-faceai-2.webp); shown at PractitionerDetailPage.tsx 94, PractitionersPage.tsx 226, HomePage.tsx 467, TreatmentDetailPage.tsx 352
- **What:** The file name says Topaz face-AI upscale, and on his profile page his hair is smeared, the skin posterised and the background a blotchy blue; the principal osteopath's picture is the most important image on the site and looks artificial beside Clare's natural one. Ask for the original photograph, or run a 20-minute shoot of all six practitioners in the same light, background and 4:5 crop, and use that set.
- **How:** Replace the six images with files in public/images/team (see the self-hosting item), same aspect ratio, alt text 'Adrian Hatcher, Principal Osteopath'.
- **Why:** Patients are asked to let someone treat their body; an over-processed face makes that someone harder to trust.

#### CT6-0932 · Reconcile 'Practising since 2012' with Adrian's 2008 and Clare's June 2012

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts 15-20 (establishedYear), HomePage.tsx 121 and 366, IntroPage.tsx 436, TreatmentsPage.tsx 107, PractitionersPage.tsx 334 and 370; data/index.ts 322 ('bought the business in 2008')
- **What:** 2012 is the company's Companies House date, but Adrian's bio says he bought the business in 2008 and Clare has offered foot care since June 2012; a careful reader sees three start dates. Ask the clinic what year the practice began and how it wants to say it ('Established 2008' or 'Limited company since 2012'), then relabel all six places; until then show 'Company registered 2012', which is true today.
- **How:** Split CLINIC.establishedYear into practiceStarted and companyRegistered with a comment naming the source of each; the six labels read the right one.
- **Why:** A trust page that contradicts itself on a basic fact makes visitors doubt the rest.

#### CT6-0933 · Add an 'Insurance and payment' panel with only what the clinic confirms

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** HomePage.tsx 411-413 (Insurance card 'Check your policy'), data/faq.ts 'Can I claim treatment on private health insurance?', PractitionersPage.tsx 58-66, src/data/clinic.ts (new payment field)
- **What:** Today's answer is generic ('Many insurers cover osteopathy'). Patients want to know which payment methods are taken, whether receipts for claims are given, and whether the clinic is recognised by their insurer. Add CLINIC.payment { methods, receipts, insurersRecognised } and render one panel read by the home card, the FAQ and the Team FAQ.
- **How:** No insurer is named until the clinic confirms recognition, and the 'named-insurers' rule in scripts/audit-honesty.mjs (45-49) is given an allowlist in the same change. Fields left empty render nothing.
- **Why:** 'Will my insurer cover it?' is a booking question; a vague answer sends the patient back to Google.

#### CT6-0934 · Make 'Book now with Adrian' tell the truth or deep-link to Adrian

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/PractitionerDetailPage.tsx 364-388 (aria-label 'Book Now with ...', heading 'Start Your Recovery with ...'), src/constants.ts line 12
- **What:** On a practitioner's page the button reads 'Book Now', but its aria-label says 'Book Now with Adrian Hatcher' and the heading above says 'Start Your Recovery with Adrian', although BOOKING_URL (constants.ts line 12) opens the clinic's general Rushcliff page, where the patient must find Adrian again. Ask the clinic or Rushcliff whether per-practitioner booking links exist; if so add Practitioner.bookingUrl. If not, say so honestly: the label reads 'Book online' with the hint 'You can choose Adrian on the next page' (only if the clinic confirms the booking system lets patients pick a practitioner), and the aria-label drops 'with Adrian'.
- **How:** Practitioner.bookingUrl?: string falling back to BOOKING_URL, with the honest caption whenever the fallback is used. Replace the heading and the line 'Book a direct session or initial assessment to begin your tailored health journey today' with 'Book with Adrian' and plain wording; keep the (WCAG 2.5.3) rule that the aria-label starts with the visible words.
- **Why:** A button that promises one thing and delivers another breaks trust at the final step.

#### CT6-0935 · Skip the film and door for visitors who arrive on an inner page

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/App.tsx 1076-1128 (showIntroVideo and showIntro initial state), IntroVideo.tsx, IntroPage.tsx
- **What:** A patient arriving from Google on /treatments/osteopathy gets the 4.5MB opening film and the door before the page they searched for (once per visit). Treat any first load where the path is not '/' as already seen, keep the emblem's replay, and add a Settings switch 'Always show the opening film'.
- **How:** Initial state becomes !seenThisVisit(key) && location.pathname === '/'. This is a design choice for the founder; the memory notes list it as undecided.
- **Why:** People who searched for a specific treatment want that page, not a cinematic entrance.

#### CT6-0936 · Turn 'Credentials' into verifiable credentials with plain meanings

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/PractitionerDetailPage.tsx 279-317, PractitionersPage.tsx 239-243 (letter chips), src/data/index.ts Practitioner.qualifications
- **What:** The Credentials box repeats Role (a third time) and Qualifications (a second), and chips show raw letters such as 'HPD DSFH MNCH(Reg) AFSH CNHC' and 'M.Ost & Pg Dip Sports & Ex Med'. Replace it with 'Registered with' (body, number, verify link), 'Qualifications' with each group spelled out, and 'Member of' rows; show one plain line under each team-card chip.
- **How:** Practitioner.credentials: {code, meaning, body?, verifyUrl?}[]; render <abbr title> with the meaning visible. Use only what the clinic's own bios already say (Alexandra's HPD and DSFH are named in her bio); the clinic confirms Keri's, Magdalena's and Clare's memberships, which no page states.
- **Why:** Letters nobody can read prove nothing; a short explanation with a link to check it does.

#### CT6-0937 · Rebuild 'Find Us': two columns, a map, the door photo, honest label

`layout` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx 62-142 (one card in lg:grid-cols-3), line 40 (emblem as photo), nav label 'Locations' in App.tsx 100 and footer 930, HomePage.tsx 739-818 ('Clinical Reach')
- **What:** One card sits in the left third of a three-column grid leaving two thirds empty (locations-d-1, home-d-11); its 'photo' is the logo with five treatment tags on top; there is no map. Make two columns: details, Directions and 'Copy address' on the left; a map of the area on the right, with the door photo (needs #10) and Getting here lines (#9) below it. Rename the nav and footer link 'Locations' to 'Find Us', since there is one clinic, and apply the same two-column layout to the home 'Where to find us' section.
- **How:** Render the map once from OpenStreetMap data (one-off fetch, following the tile policy) and save as public/images/map-herne-bay.webp credited '(c) OpenStreetMap contributors', so no third-party request happens at view time. Put the pin at coordinates the clinic confirms from its Google Business Profile, not the postcode centroid, and label the image with a text address for screen readers. Update every place the label appears: NAV_ITEMS, footer array, Breadcrumbs, PageMeta, PageContextContext.
- **Why:** People checking the location want to see where it is, not read an address.

#### CT6-0938 · Give each treatment its own first-visit facts

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/TreatmentDetailPage.tsx 300-324 (the same four FAQItems on all 14 pages), src/data/index.ts Treatment
- **What:** The same four FAQItems appear on all 14 treatment pages (TreatmentDetailPage 300-324): the 'What should I wear?' answer talks about removing outer clothing even on Hypnotherapy, and 'Does the treatment hurt?' is identical for hypnotherapy and foot care. Add Treatment.firstVisit { wear, bring, feels } supplied by the clinic for each treatment and show it as a 'What to expect' list headed with the treatment's name, falling back to the generic answers where a field is empty. Session length comes from Treatment.length in #4, not a second field.
- **How:** Render only the fields that are filled; the generic copy stays in faq.ts as the fallback. Nothing is written for the clinic: each treatment's answers come from the clinic, with the source named in a code comment.
- **Why:** A hypnotherapy patient reading about undressing for osteopathy is told, without words, that the page was not written for them.

### Information architecture and microcopy

#### CT6-0939 · 'Since 2012' sits against Adrian buying the business in 2008, and the clinic's own site names no year

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** CLINIC.establishedYear in src/data/clinic.ts; shown in HomePage hero chip and 'Practising since', TreatmentsPage stat, PractitionersPage stat, IntroPage chip; Adrian's bio in src/data/index.ts
- **What:** CLINIC.establishedYear (2012, Companies House incorporation) drives 'Herne Bay · since 2012' (Home hero chip, entrance door chip), 'Practising since 2012' (Home At a glance, Treatments stat, Practitioners stat) and 'Practising in Herne Bay since 2012' in the Practitioners page copy, while Adrian's bio says he bought the business in 2008. Ask the clinic which year to quote. Until they answer, relabel, never drop, the figure to what is true: 'Company registered 2012'.
- **How:** Add CLINIC.establishedLabel beside establishedYear and read both in the six places so one edit changes them together. The honesty audit has no rule for this, so grep establishedYear after the change.
- **Why:** Dates are the kind of fact patients check; one wrong or unsourced year weakens the trust the other pages work to build.

#### CT6-0940 · Per-treatment 'Common questions' instead of the same four on every page

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/TreatmentDetailPage.tsx FAQItem block (~300-324); screenshot treat-hypno-d-3
- **What:** Hypnotherapy, acupuncture and foot care all show 'What should I wear for treatment?' and 'Does the treatment hurt?' (written for hands-on osteopathy). Add an optional `faqs` list to each treatment and fall back to the generic four only where none is given.
- **How:** Add `faqs?: {q,a}[]` to the Treatment type; render those first and link 'More questions' to /faq. The clinic must supply real questions and answers for hypnotherapy, acupuncture, foot care and the massages.
- **Why:** A hypnotherapy patient asking 'what should I wear?' is told about chaperones and vest tops, which makes the site look careless.

#### CT6-0941 · FAQ: add the questions patients ask that are missing (book, cost, where, home visits, children, cancelling)

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/faq.ts (14 items, none on booking, fees, parking, children or cancelling)
- **What:** Add: How do I book? (online or ring 01227 366473), Do you offer home visits? (Clare's bio says home visits are available for foot care), Where are you and can I park?, How much does it cost? ('ask', as elsewhere), Can I bring a child?, What if I need to cancel?
- **How:** Add entries to FAQS. The booking and home-visit answers are already supported by site data. Parking, children and cancellation answers must come from the clinic. Also reuse the booking answer on the team page (see the team FAQ item).
- **Why:** These are the practical questions that stop a booking; the FAQ answers osteopathy theory but not the logistics.

#### CT6-0942 · Find us page: fix the lone card layout and add a 'Getting here' panel

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx (`lg:grid-cols-3` with one card, ~62); screenshot locations-d-1
- **What:** Find us (LocationsPage.tsx ~62): one card sits at the left of a three-column grid with two thirds empty, with no map and no parking, bus, train or step-free information (the clinic's own site gives none). Ship now: the card plus a right-hand panel with the hours table (the #28 component), the existing Get Directions button moved there, and 'Parking or access questions? Ring {phone}'. Add parking, nearest bus stop or station and step-free entrance text only when the clinic supplies it, and show no empty or 'coming soon' headings meanwhile. No embedded map (third-party cookies); the Maps link stays.
- **How:** Change the grid to md:grid-cols-2 with the panel as the second child; read hours from CLINIC via #28; phone from CLINIC.telephone.
- **Why:** Patients drive or walk to a specific door; arrival information is the page's whole purpose.

#### CT6-0943 · New 'Your first visit' page that answers the questions in the order a new patient asks them

`feature` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** New src/pages/FirstVisitPage.tsx; link from the 'Your first appointment' sidebar card in TreatmentDetailPage (~400), HomePage 'How treatment works', the menu and footer
- **What:** New first-visit page. Title and scope it as 'Your first osteopathy appointment' unless the clinic supplies equivalents for massage, acupuncture, foot care and hypnotherapy. Order the answers as a new patient asks them (what happens, what to wear, will it hurt, how many sessions, GP referral, insurance), then address, hours and how to book, then a 'what to bring' list. Link it from the treatment sidebar card, Home 'How treatment works', the menu and the footer.
- **How:** Pull the answers from FAQS by question, as ResourcesPage does, so there is one source and no second copy. Add route, PageMeta entry, sitemap entry and a PAGE_LABELS name. The clinic must supply 'what to bring' and any non-osteopathy wording; ship without them rather than inventing them.
- **Why:** The first visit is the biggest unknown for an anxious patient, and no page walks them through it today.

### Brand system and collateral

#### CT6-0944 · Trace the @6t emblem into one transparent SVG master plus variants

`graphics` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** New public/brand/emblem.svg, emblem-black.svg, emblem-white.svg; consumed by src/components/Logo.tsx, src/components/AnatomyMotif.tsx, every item below
- **What:** Trace the @6t emblem into one transparent SVG master (disc and mark as separate paths) with a one-colour black and a one-colour white variant, and redraw the silver medallion as an SVG gradient version. Today the only emblem files are a grey-backed 512px JPEG (public/video/logo-mark.jpg), a 16-second loop film, and PNGs with a baked black vignette (pwa-512x512.png, apple-touch-icon.png, og-image.png). None can sit on white paper, navy or a tab strip.
- **How:** Start by asking kc web design (credited in the footer of the clinic's current site, kc-webdesign.co.uk) or whoever made the logo film for the original vector. If none exists, step through the first 24 frames of intro.mp4 with ffmpeg: the flat white @6t on grey appears only in the opening second, before the glow and the turn into the teal spine animation. Pick the least glowing frame at 1920px, trace it (Inkscape or potrace), tidy the curves by hand, export viewBox 0 0 512 512. The silver bevel is a hand redraw in gradients using logo-mark.jpg as reference, so get the founder's written approval of both the trace and the redraw. Keep downloads in public/brand/ and name any page route /brand-guide (see item 15).
- **Why:** Favicon, print, email, QR, watermark and share images all need a mark that is clean on any background, and none exists.

#### CT6-0945 · Add registered-company details to the footer and letterhead

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/App.tsx footer lines ~992-1011; src/data/clinic.ts; scripts/audit-honesty.mjs
- **What:** The footer shows the legal name and 'Company no. 07936142' only. Standard UK company-website disclosure also covers place of registration and the registered office address. Add CLINIC.registeredIn and CLINIC.registeredOffice and print 'Registered in England and Wales, company number 07936142. Registered office: ...' in the footer, letterhead and leaflet.
- **How:** Read the registered office from the Companies House record (it may differ from 180 High Street, for example an accountant's address). Add one honesty-audit rule that the footer and letterhead read these from clinic.ts, never typed.
- **Why:** Closes a visible legal-trust gap with one line, and the same line then serves every printed piece.

#### CT6-0946 · Add /book and /review short links so printed stock never goes stale

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** public/.htaccess (near line 36 redirects); server.ts OLD_SITE_REDIRECTS pattern (lines ~20-43); src/constants.ts BOOKING_URL; CLINIC.writeReviewUrl
- **What:** There is no short, owned address for booking. BOOKING_URL is an ob.rushcliff.com 'holding-page' link its own comment calls the provider's fallback page. Add https://osteopathyandwellbeing.co.uk/book (302 to BOOKING_URL) and /review (302 to CLINIC.writeReviewUrl) so QR codes, cards and posters point at the clinic's own domain.
- **How:** Add RewriteRule ^book/?$ BOOKING_URL [R=302,L] before the file/directory check in .htaccess and the same app.get in server.ts. Use 302 so browsers never cache it. Extend audit-honesty to fail if the two redirect maps disagree, as the README already warns.
- **Why:** If the booking provider or link ever changes, nothing already printed or shared breaks.

#### CT6-0947 · Draw a flat favicon that reads at 16px, as SVG plus ICO

`graphics` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New public/favicon.svg; public/favicon.ico, public/favicon-32.png; index.html lines 40-42
- **What:** I rendered the current icons magnified: at 16px the metallic disc is a grey blob, and at 32px the rings are muddy. Draw a simplified tab mark (flat white @6t on a solid teal or navy tile, no gradient or shadow), ship it as favicon.svg with a prefers-color-scheme variant, and rebuild favicon.ico with hand-checked 16, 32 and 48 frames.
- **How:** Add <link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any"> before the ICO link. Build the ICO frames from the SVG at exact pixel sizes (stroke weight tuned per size, not downsampled). Check in a real Edge tab strip at 100% and 200% zoom.
- **Why:** The tab icon is the most-seen brand surface, and right now it is unrecognisable.

#### CT6-0948 · Printable appointment card, 85x55mm, ten per A4 sheet

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New template in the Print Studio; data from src/data/clinic.ts
- **What:** Front: emblem, name, 'Your appointment' with blank handwriting lines (Day, Date, Time, With). Back: address, opening hours from CLINIC.openingHours, 'To change an appointment, please phone 01227 366473', a QR to /book, and the web address in words. Ten-up layout with crop marks.
- **How:** Fields are blank underlines, so nothing invented ever prints. Pull phone and hours from CLINIC. Do not add a notice period or cancellation fee unless the clinic supplies its own wording.
- **Why:** The single most useful piece of paper a clinic hands out, and it carries the brand into every patient's pocket.

#### CT6-0949 · Email signature builder with a Copy button for each practitioner

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New Print Studio template; data from PRACTITIONERS in src/data/index.ts and CLINIC; new public/brand/email-emblem-120.png
- **What:** One table-based, inline-styled HTML signature per practitioner: name and role exactly as in the data, practice name, phone, address line, web address, emblem as a transparent 2x PNG at an absolute URL (email clients block SVG). A 'Copy signature' button writes text/html and text/plain to the clipboard.
- **How:** Use Arial/Helvetica, because Outfit is not email-safe, and keep the emblem on its own navy tile so dark-mode inversion cannot make it vanish. Leave GOsC registration number as an optional blank field for each osteopath to type; never pre-fill it.
- **Why:** Every email a practitioner sends becomes a consistent brand touchpoint with a tap-to-call number.

#### CT6-0950 · Settle the 'since 2012' stamp, which the site itself contradicts

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts establishedYear; src/components/IntroPage.tsx line ~436; src/pages/HomePage.tsx lines ~121 and ~366 ('Practising since')
- **What:** Settle the 'since 2012' stamp, which the site contradicts. CLINIC.establishedYear (2012) is the Companies House incorporation year, yet Adrian Hatcher's biography says he bought the business in 2008, and the clinic's own homepage makes no practice-wide 'since' claim at all. It is printed in SIX places: IntroPage.tsx:436 (door chip), HomePage.tsx:121 (hero chip) and :366 ('Practising since' tile), PractitionersPage.tsx:334 ('Decades of Combined Experience ... since 2012') and :370 (large 2012), TreatmentsPage.tsx:107 ('Practising since'). Use the true practice year, or relabel precisely ('Company registered 2012').
- **How:** Ask the clinic which year and wording they want. Change the field in clinic.ts and add a label field beside it (for example establishedLabel), then fix the wording in all six places in one pass and grep establishedYear afterwards. Add whitespace-nowrap to the chips so they stop wrapping as 'HERNE BAY · SINCE / 2012' (visible in home-p-1.jpg and door-p.jpg). Re-read 'Decades of Combined Experience' against the new year so it still says only what the data supports.
- **Why:** Brand claims must agree everywhere or they erode the honesty the rest of the site works to earn.

#### CT6-0951 · End the intro film on the clinic's name

`motion` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/components/IntroVideo.tsx lines ~140-185 (progress is already tracked)
- **What:** Correct the name burned into the end of the intro film. public/video/intro.mp4 (8s) ends on a spine with the caption 'Osteopahy and Wellbeing', misspelt and not the registered name, so a first-time visitor's first sight of the clinic's name is a typo. Replace it with 'Osteopathy & Wellbeing @CT6' spelt correctly.
- **How:** Proper fix: ask whoever made the film for the master and re-export the last 3 seconds with the correct caption (the founder supplies the file). Code-only stop-gap, a founder decision because it shortens the film: IntroVideo.tsx already tracks progress, so end the film at about 5.4 s (before the caption fades in at about 5.5 s) and cross-fade to the door, which carries the name via item 2. Do not cover the caption with an HTML patch: the backdrop is a moving gradient and a mismatch would look worse. Skip, sound and Escape stay untouched, and reduced motion still goes straight to the door. Any re-export should get a new filename (see item 47).
- **Why:** The film currently introduces a symbol but never says whose it is.

#### CT6-0952 · Name the app consistently on home screens: manifest copy, short name, iOS title

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** vite.config.ts lines 38-44 (manifest); index.html head
- **What:** The manifest description ('Osteopathy, acupuncture, sports massage and rehabilitation') is a second services list that omits foot care and hypnotherapy and disagrees with index.html's meta description. short_name 'Osteo @CT6' sits under the home-screen icon and leaves out the non-osteopathy services. No apple-mobile-web-app-title or application-name exists, so iOS names the icon from the long page title.
- **How:** Make the manifest description identical to index.html's. Choose a short name with the clinic (12 characters or fewer, for example 'Wellbeing @CT6' trimmed), and add the two meta tags. Let audit-honesty compare manifest and meta descriptions.
- **Why:** The label under the icon is the brand name patients see daily; it should be deliberate and match the site.

#### CT6-0953 · Define one descriptor line for the practice and reuse it everywhere

`content` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts (new CLINIC.descriptor); og-image, signatures, cards, leaflet, JSON-LD description
- **What:** Three different one-liners exist: the share image says 'Osteopathy · Acupuncture · Sports Massage', the hero says 'Osteopathy, acupuncture, massage, foot care and hypnotherapy', and the sidebar says '@CT6 · Herne Bay'. Type one dot-separated line once, matching the JSON-LD availableService list, and render it in every piece of collateral.
- **How:** Add the field and a honesty-audit rule that index.html's description agrees with it. Order and wording are the clinic's choice.
- **Why:** A single, true strapline makes every card, email and share image describe the clinic the same way.

#### CT6-0954 · Branded A4 letterhead template, colour and black-and-white

`feature` · impact 3/5 · effort M · **needs the clinic or founder**

- **Where:** New Print Studio template; src/data/clinic.ts
- **What:** Emblem top left at about 14mm, name in Outfit, contact block aligned right, a hairline rule, a registered-company footer line (from the legal-footer item), body area with light fold marks. Provide a one-colour version for the office photocopier, and PNG/SVG header and footer strips so the clinic can use them in Word.
- **How:** Set Outfit through the existing @font-face so PDFs embed it. Draw the emblem as the mono SVG so it prints without background graphics.
- **Why:** Letters to patients, GPs and insurers should look like the same practice as the website.

#### CT6-0955 · Printable A5 or DL leaflet built from the site's own data

`feature` · impact 3/5 · effort M · **needs the clinic or founder**

- **Where:** New Print Studio template; src/data/index.ts (TREATMENTS, PRACTITIONERS), src/data/clinic.ts
- **What:** Front: emblem, name, descriptor line. Inside: the services as named on the Treatments page, the practitioners' names and roles from the data, 'Our osteopaths are registered with the General Osteopathic Council', opening hours, address, phone. Back: QR to /book and the address in words. No photographs and no benefit claims beyond the data.
- **How:** Compose as A4 landscape tri-fold or A5 portrait with bleed guides. Take service names straight from TREATMENTS titles and use only the clinic's own wording for anything else.
- **Why:** Gives the clinic something to leave at the GP surgery, gym or chemist that matches the site exactly.

#### CT6-0956 · Counter and window posters: scan to book, scan to review, opening hours

`feature` · impact 3/5 · effort M · **needs the clinic or founder**

- **Where:** New Print Studio templates; src/data/clinic.ts (openingHours, writeReviewUrl)
- **What:** A4 'Book online, scan here' counter card with the QR and the /book address in large type; a 'Tell us how we did' card with the /review QR; and a door/window sign listing hours from CLINIC.openingHours with the phone number.
- **How:** Use black-on-white QR and 28pt URLs beneath. The review card only asks; it must not offer any incentive or gate reviews, which Google's rules forbid.
- **Why:** Turns the waiting room and shopfront into booking and review prompts with zero maintenance.

#### CT6-0957 · One-page printable treatment sheets from the clinic's own wording

`feature` · impact 3/5 · effort M · **needs the clinic or founder**

- **Where:** New Print Studio template; src/data/index.ts TREATMENTS (title, desc, conditions, whoFor)
- **What:** One-page printable treatment sheets from the clinic's own wording. For each of the 14 treatments: letterhead header, title, the clinic's own description, the clinic's own list where one exists (the same conditions-or-whoFor choice TreatmentDetailPage line 110 makes), 'Fee: Ask when you book' as the page states, the address of the treatment page in words and the phone number. Treatments with no list say 'Not sure whether this suits you? Ring the clinic', as the page does.
- **How:** Reuse the data fields verbatim, never rewrite. For the treatment-page QR either generate one SVG per treatment id in scripts/generate-qr.mjs (14 small files) or print the address in words with the single /book QR; do not add a runtime QR library for this. A4 portrait, drawing its own header and footer (the Print Studio opt-out from item 9 switches the global letterhead off).
- **Why:** A patient or GP can take a page about exactly one treatment away without printing the whole site.

### New sections, pages and features

#### CT6-0958 · Confirm the treatment address before any map or directions are built

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts (address, addressLine); index.html (ld+json, geo, noscript); src/pages/LocationsPage.tsx (DIRECTIONS_URL); HomePage.tsx 'Where to find us'
- **What:** The clinic's own sources disagree on the address. Its contact page (osteopathyandwellbeing.co.uk/contact-us/, read 25 Oct 2026) prints '70 Canterbury Rd, Herne Bay CT6 5SB' under the trading name, but its home-page footer, its Clare Rogers page and the Rushcliff booking page (which also shows a map pin on High Street) all print '180 High Street, Herne Bay, Kent, CT6 5AJ', and the contact page itself puts 180 High Street under the company number. This site says 180 High Street everywhere, and 10 withheld guides print Canterbury Road. Get one written answer before any map, directions or 'Getting here' work is built.
- **How:** Ask the clinic which door patients attend and whether the other is the registered office. If 180 High Street is right, change nothing except a README line closing the question. If Canterbury Road is right, change all of these in one pass: CLINIC.address and addressLine in src/data/clinic.ts; index.html (meta description ~line 58, ld+json streetAddress ~121, the noscript address ~173, and the geo coordinates re-looked-up for CT6 5SB); the literal 'High Street' sentences in App.tsx footer (~883), TreatmentsPage.tsx (~78), HomePage.tsx (~748 and ~896) and LocationsPage.tsx (~58); the README and images.ts comments; and re-read the 10 'wrong address' withheld guides, which would then be correct. audit-honesty.mjs only checks line1, postcode and phone against index.html, so also grep for 'High Street' by hand.
- **Why:** A wrong address on every page, the map pin and the structured data would send patients to the wrong door.

#### CT6-0959 · Confirm which online booking system is live: Rushcliff or Jane

`trust` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** src/constants.ts (BOOKING_URL, BOOKING_PROVIDER); every Book button: App.tsx header, MobileNavDock.tsx, HomePage.tsx, TreatmentsPage.tsx, TreatmentDetailPage.tsx, ContactPage.tsx, FaqPage.tsx, LocationsPage.tsx
- **What:** Two booking systems are in use. This site books through ob.rushcliff.com/holding-page/555088, which in a real browser lands on 'Osteopathy & Wellbeing @CT6 | Online Booking | 1. Your Details' (first name, surname, date of birth, email and mobile number, no login). The 'Book online' buttons on the clinic's own live website point to osteopathywellbeingct6ltd.janeapp.co.uk, which opens a Jane 'Sign in / Create Account' page with its own cookie banner. Patients get a different first step in each, and two systems may hold two diaries.
- **How:** Ask the clinic which system the front desk reads today, then change BOOKING_URL in src/constants.ts. BOOKING_PROVIDER is used nowhere (grep finds only its definition), so either use it in the new-tab hints or ignore it; no audit reads it. scripts/audit-journey.mjs hard-codes the booking selector 'a[href*="rushcliff"], a[href*="ob."]' (lines ~106 and ~135) and a Jane address matches neither, so update both lines in the same change or the journey gates fail. If both systems stay in use, name the second as a fallback in the booking-help panel (#5).
- **Why:** A Book button pointing at a diary nobody checks silently loses every online booking.

#### CT6-0960 · Build the clinic's own Privacy Notice page at /privacy

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** New src/pages/PrivacyPage.tsx; src/App.tsx route; src/data/clinic.ts policies.privacy; src/constants.ts GOVERNANCE_DOCS; public/.htaccess and server.ts OLD_SITE_REDIRECTS; ContactPage.tsx 'What happens to your message' card
- **What:** The footer, Resources 'Governance & Rights' and the Contact form card all point to or defer to a Privacy Statement that is empty on the old site and, once the clinic's domain moves here, will land on this site's 'Page not found' (README open item). Write a real page: what the contact form collects, who receives it, the booking provider, how long records are kept, how to see or correct your data, and who to ask.
- **How:** The clinic supplies or approves the notice text (a UK GDPR template completed with their facts, naming whatever service CONTACT_WEBHOOK_URL points at); add 301 /privacy-statement-uk to /privacy in both redirect maps, make policies.privacy an internal Link, and change the Contact card to link to it instead of 'please ask'.
- **Why:** The form collects names, emails and often health details with no notice beside it, and the footer link would dead-end on launch day.

#### CT6-0961 · Add a Getting here block: train, bus, car, on foot, step-free access

`feature` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx (one card fills a third of the 1440px grid, two thirds empty); src/data/clinic.ts (new gettingHere block); HomePage.tsx 'Where to find us'
- **What:** Beside the address card on LocationsPage add a Getting here section that shows a card only for each fact the clinic has confirmed: By train, By bus, By car and parking, On foot, Step-free access, toilet and hearing loop. Everything unconfirmed is covered by one line 'For parking, access or bus routes, ring 01227 366473', not by empty cards.
- **How:** Add gettingHere fields to src/data/clinicFacts.ts (#8) with a confirmedOn date and render each card only when its value exists. Station name, walking time, bus stops, parking and access details all come from the clinic; do not compute or type them. Build after the address decision (#0) and reuse the same block on HomePage 'Where to find us'.
- **Why:** Patients, many older, ask where to park and whether the entrance is flat, and the site answers neither.

#### CT6-0962 · Publish fees, payment, insurance and cancellation once the clinic supplies them

`content` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** New src/pages/FeesPage.tsx at /fees; src/data/clinicFacts.ts; TreatmentDetailPage.tsx sidebar ('Fee: Ask when you book', 'Length: Varies by treatment'); TreatmentsPage.tsx 'What it costs' card; HomePage.tsx 'Insurance: Check your policy'
- **What:** Replace three separate 'ring to ask' answers with one table: first appointment and follow-up price and length per treatment or practitioner, how to pay, what paperwork the clinic can give for insurers, and the cancellation policy, each marked 'as at <date>'. A row without a confirmed figure keeps saying 'Ring 01227 366473', exactly as today.
- **How:** A FEES array in clinicFacts.ts that the sidebar and the 'What it costs' card read from and link to the page; keep the honesty-audit ban on named insurers unless the clinic names them in the data file.
- **Why:** Price and cancellation terms are the first things patients look for and the site currently answers neither.

#### CT6-0963 · Add a Your First Visit page for new patients at /new-patients

`feature` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** New src/pages/NewPatientsPage.tsx; src/App.tsx (route); HomePage.tsx 'How treatment works' card and its 'Guides, films and answers' button; LocationsPage.tsx 'Questions before your first visit?' panel
- **What:** One Your First Visit page at /new-patients in three visible parts (Before you book, On the day, Afterwards) built only from what the site already says: case history, examination, then explanation and plan before treatment; what to wear and the chaperone option; no GP referral needed (insurers may ask); fees confirmed when booking; the urgent-symptoms box; and the clinic's 'Watch what osteopaths do' film as a click-to-play card. Each discipline gets a short section reusing only sentences already on its treatment page; where the site says nothing (for example what happens at a first hypnotherapy session) it says 'Ring 01227 366473 to ask'.
- **How:** Pull FAQ answers from FAQS by question text, as ResourcesPage.tsx does, so they cannot drift. Put the optional arrival-time, what-to-bring and appointment-length fields in src/data/clinicFacts.ts (#8), rendering only once the clinic has confirmed them. Use a locally hosted film thumbnail (#46) so nothing loads from YouTube until Play is pressed. Link it from HomePage 'How treatment works', LocationsPage 'Questions before your first visit?' and the new Home card (#21).
- **Why:** First-visit nerves are the commonest reason not to book, and today the answer is scattered across the FAQ, treatment sidebars and Resources.

#### CT6-0964 · Add real photos of the street, front door, waiting room and treatment room

`trust` · impact 5/5 · effort L · **needs the clinic or founder**

- **Where:** src/pages/LocationsPage.tsx card image (currently /video/emblem-close.jpg); new 'Finding us' strip under its hero; HomePage.tsx 'Where to find us'; public/images/
- **What:** A four to six photo walk in the order a patient meets them: the building from the street, the door and sign, reception, waiting area, a treatment room, and any steps or ramp, each with a visible plain-English caption and alt text. It replaces the emblem the README says is standing in for a door photo.
- **How:** The clinic supplies photos (no one identifiable without consent); export WebP under about 150KB like gallery-*.webp; a PHOTOS array in clinic.ts feeds a strip with previous/next buttons and captions that are always visible, not hover-only.
- **Why:** Patients who can see the door before they arrive are less anxious and less likely to be late or lost.

#### CT6-0965 · Add a 'Booking not loading?' help panel beside every Book button

`feature` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** New BookingHelp component; src/constants.ts (comment documents the failure); ContactPage.tsx, /new-patients, TreatmentsPage.tsx fees card, HomePage.tsx 'Ready when you are'
- **What:** A short, always-visible 'Booking page not loading?' card beside the main Book buttons (Contact page, /new-patients, Treatments fees card, Home 'Ready when you are') saying what the booking page will ask for, that if it says it cannot start the patient can try another browser, and offering Call and Email buttons. src/constants.ts documents the 'Unable to start Online Booking: you may need to enable third party cookies' failure of the embedded flow.
- **How:** Write the 'what you will be asked' line only after #1 settles the provider. Rushcliff asks first name, surname, date of birth, email and mobile number (all marked mandatory) with no login; Jane opens a sign-in or create-account page. Read phone and email from CLINIC, render it as a plain card rather than a collapsed disclosure, and have the clinic confirm the wording and update it if the provider changes.
- **Why:** The most important action on the site depends on a third-party page that blocks some browsers and strands older users with no next step.

#### CT6-0966 · Add a Feedback and complaints page with the route to the regulator

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** New src/pages/FeedbackPage.tsx at /feedback; ContactPage.tsx subject 'Feedback'; CLINIC.regulator; REVIEWS_SOURCE.writeUrl
- **What:** One page that says how to raise a concern with the clinic (who reads it, how fast they aim to reply), that concerns about an osteopath can also go to the GOsC (linking its site), and a 'leave a review' link. The clinic's own site mentions no complaints route at all.
- **How:** The clinic supplies its procedure and response time; the page reads phone, email and regulator from CLINIC and adds a 'Feedback and complaints' subject pre-selection on /contact via a query string.
- **Why:** A visible, honest way to complain is a trust signal and a regulatory expectation for a healthcare clinic.

#### CT6-0967 · Turn 'Home Visits' from a bullet into a clear Can't get to the clinic? block

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/index.ts (Clare Rogers bio and services); TreatmentDetailPage.tsx (footcare); FaqPage.tsx; ContactPage.tsx subject list
- **What:** Turn 'Home Visits' from a bullet into a clear Can't get to the clinic? block on the Footcare page and Clare's profile, using the clinic's own sentence 'Home visits can be arranged for those who are unable to attend the clinic', plus a FAQ entry and a 'Home visit enquiry' subject on Contact. Also correct Clare's bio sentence in src/data/index.ts to the clinic's wording.
- **How:** Add homeVisits?: {who, area?, howToAsk} to src/data/clinicFacts.ts. The clinic's page states no area covered and no fee, so area, fee and who is eligible come from the clinic; until then the block says 'Ring 01227 366473 to arrange one'.
- **Why:** The people who need home visits are the ones least likely to dig through a practitioner's service list.

#### CT6-0968 · Publish an Accessibility statement that matches what the site really does

`a11y` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New src/pages/AccessibilityPage.tsx at /accessibility; src/components/SettingsPanel.tsx (Accessibility tab); footer in App.tsx
- **What:** State the real features (text size 80% to 150%, reduce movement, read aloud using the device's own voice, reading-aura colours, themes, skip link, keyboard focus ring and contrast audits) and the honest limits: the 38 guides are pictures of text with only a topic name, film captions are unchecked, booking is a third-party page, Recovery Tools is a preview. Give a way to ask for another format and a review date.
- **How:** Write it from SettingsPanel.tsx and the audit scripts' actual scope, claim no WCAG level the audits do not prove, name the phone and email route, and have the clinic approve it; link it from the footer, /new-patients and the Settings panel.
- **Why:** Many patients are older or have sight, hearing or movement difficulties, and the site has accessibility features that no visitor is told about.

#### CT6-0969 · Add a plain 'What this website stores on your device' page

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New src/pages/CookiesPage.tsx at /cookies; src/App.tsx markSeenThisVisit (cookies ct6-intro-film-seen, ct6-entrance-seen); SettingsContext.tsx; ResourcesPage.tsx; public/.htaccess and server.ts redirect for /cookie-policy-uk
- **What:** A plain 'What this website stores on your device' page at /cookies. Table of what is really stored: session cookies ct6-intro-film-seen and ct6-entrance-seen, localStorage ct6-settings, ct6-listen-hint-seen and ct6-intro-backdrop, sessionStorage ct6:chunk-reloads; no analytics (AnalyticsContext keeps at most 20 events in memory). Who the browser contacts: i.ytimg.com thumbnails on /resources AND on /gallery (GalleryPage.tsx line 342), youtube-nocookie on Play and in the screensaver's Films mode, images still hot-linked from osteopathyandwellbeing.co.uk and images.unsplash.com (treatments, practitioners, Home hero), and the booking provider on click (Rushcliff; Jane shows its own 'Allow all / Essential only' cookie banner). Add a 'Clear what this site saved on my device' button.
- **How:** Build the table from the code (App.tsx already says the cookie policy should name those cookies). Do not state 'no third parties' until the hot-linked images and thumbnails are served locally (#46). The Settings 'Reset all settings' button only clears ct6-settings, so the new button must also clear the two cookies and the sessionStorage key. Link it from the footer, redirect /cookie-policy-uk in .htaccess and server.ts, and have the clinic sign off the wording.
- **Why:** The clinic's cookie page is empty, and an honest list is the cheapest way to avoid a cookie banner nobody needs.

#### CT6-0970 · Add a click-to-load map, and fill the empty half of Home's 'Where to find us'

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/HomePage.tsx line ~752 (md:grid-cols-2 with one card, right half blank at 1440px); LocationsPage.tsx; public/images/
- **What:** Pair the address card with a map: a pre-rendered static map image with 'Map data OpenStreetMap contributors' and buttons for Google Maps, Apple Maps and OpenStreetMap, and an optional interactive map that loads only after 'Show the interactive map' is pressed, so no third party is contacted on page load.
- **How:** Generate the static WebP once from the confirmed postcode centroid, embed openstreetmap.org/export/embed.html only on click, and list it on the cookies page; the clinic chooses OpenStreetMap or Google and confirms the pin (a postcode centroid is not the doorway).
- **Why:** A map is the first thing a person looking for a clinic expects, and the home page currently leaves half its row empty.

#### CT6-0971 · Add a notice bar for closures, bank holidays and changes, edited without a rebuild

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New public/notices.json; new Notice component above the Header in src/App.tsx; todaysHoursNotice() (App.tsx ~342-353) and the bell toast; Contact and Locations pages
- **What:** A slim notice for closures, bank holidays and changes, edited without a rebuild. Entries have from, to, text and an optional link; it shows inside the page on every route while active, is repeated on Contact and Locations, and feeds the bell's 'Today' message (todaysHoursNotice, App.tsx ~342-353, whose comment admits bank holidays and closures are recorded nowhere).
- **How:** Render <Notice/> as the first child of <main id='main-content'> above <Breadcrumbs/> in Layout (App.tsx ~840-860), not above the fixed Header. Use fetch('/notices.json', {cache:'no-cache'}) in try/catch with no third party and no cookie, session-only dismissal in sessionStorage, and render nothing when the file is absent or invalid (a missing .json answers 404 under .htaccess, which is handled). Public/*.json is outside the service worker's precache globs. If the host rebuilds from GitHub on every push, a hand-edited file in Hostinger's file manager is wiped by the next deploy, so agree the edit route first (edit public/notices.json in the repo, or keep the file outside the deployed folder).
- **Why:** Patients arrive on a bank holiday or during a practitioner's absence with no way to know, and a static site otherwise cannot say so.

#### CT6-0972 · Create a Reviews page with all 16 genuine reviews and the Google link

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New src/pages/ReviewsPage.tsx at /reviews; src/data/reviews.ts (REVIEWS, reviewsForPractitioner, REVIEWS_SOURCE); TreatmentsPage.tsx 'Patient Voices' link
- **What:** A /reviews page listing every review the site holds, verbatim, in two groups (names a practitioner, about the clinic), with 'See all 56 on Google' and 'Leave a review', and the note the code already carries that truncated reviews are not quoted. Before building, ask the clinic to approve showing the full set: some read 'sorted the bulge on my Disc in no time', 'back issue is so much better after 2 visits' or 'back at work' within weeks.
- **How:** Render from REVIEWS in src/data/reviews.ts; namesIn is a private const there, so export it or add a small helper. Add no Review structured data (self-served reviews can breach search guidelines), date the rating through #41, and link the page from Home, /treatments and each practitioner page.
- **Why:** Social proof is one click away for patients deciding, and the data is already sitting unused.

#### CT6-0973 · Grow the Questions page by a dozen real questions, with search and jump links

`content` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/faq.ts (14 questions, 4 categories); src/pages/FaqPage.tsx; ResourcesPage.tsx RESOURCE_QUESTIONS
- **What:** Grow the Questions page (14 questions, 4 categories) with a filter box, category chips and jump links, and clinic-written answers for what the site cannot yet answer: booking for someone else, children, choosing a male or female practitioner, cancelling, paying, parking and step-free access. Blood thinners and foot-care GP advice stay with #10/#13, home visits with #31, and qualification letters with #50. 'Booking and payment' and 'Getting here' categories appear only once each holds at least one confirmed answer.
- **How:** New answers enter src/data/faq.ts with a confirmedOn taken from the facts register (#8). FaqPage.tsx keeps generating FAQPage JSON-LD from the same array, so the visible text and the markup cannot drift. Add the category chips beside the existing CATEGORY_ORDER.
- **Why:** The FAQ is the second most-read page for undecided patients and currently has no answer on price, parking or cancelling.

#### CT6-0974 · Give each treatment its own questions instead of the same four

`content` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/pages/TreatmentDetailPage.tsx lines ~300-324 (hard-coded FAQItems); src/data/index.ts (new faqs field on Treatment)
- **What:** Every treatment page (TreatmentDetailPage.tsx ~300-324) shows the same four hard-coded questions, so Hypnotherapy and Footcare tell patients about removing outer clothing. Add faqs?: {q,a}[] per treatment holding only questions that treatment's own page already answers (hypnotherapy is a forward-looking talking therapy; pregnancy massage is not deep tissue and can include the bump; what foot care covers). Where the clinic has not said what to wear for a treatment, that answer says 'ring 01227 366473 to ask what to wear for <treatment>' instead of repeating the osteopathy wording.
- **How:** Add faqs to Treatment in src/data/index.ts and fall back to the generic four only where none exist. The safety answers (acupuncture: bleeding disorder or blood thinners, talk to your GP; foot care: possible infection, see your GP; pregnancy massage: sudden swelling, midwife or GP) must import the exact strings of the #13 beforeYouBook field, never retype them. Emit a per-page FAQPage JSON-LD from the same array as FaqPage.tsx does, and have the clinic approve each answer plus session length, price and who gives it.
- **Why:** Questions that match the treatment on screen answer the real worry and stop a hypnotherapy patient reading about undressing.

#### CT6-0975 · Write text versions of the patient guides for screen readers and print

`a11y` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** src/pages/GalleryPage.tsx lightbox (comment at lines ~24-26 says it needs the clinic's approved wording); src/data/images.ts; new GUIDE_TEXT map
- **What:** The 38 guides are pictures of text, so a blind patient hears only a topic name. Add a 'Read this guide as text' section under each image, starting with sciatica (the one guide on Resources) and the red-flag side panels, with headings and lists.
- **How:** The clinic writes or approves each text; store it in a GUIDE_TEXT map keyed by image path, show it in the lightbox and as a collapsed-by-default-free section on the page, and add the words to the site search index.
- **Why:** The guides are the site's richest content and are invisible to anyone who cannot see the pictures.

### Engineering that protects design quality

#### CT6-0976 · Run the gates in CI on every pull request and nightly

`engineering` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** .github/workflows/gates.yml, .github/dependabot.yml and .nvmrc (new); README
- **What:** A GitHub Actions workflow that runs npm ci, tsc, the honesty audit, the build and the browser gates (contrast, journey desktop and phone, contact) on every pull request and on pushes to the deploy branch, uploads failure output as artefacts, and runs npm run focus and the link checker nightly; a grouped weekly Dependabot config keeps packages current. The pixel-diff visual suite stays local.
- **How:** Pin Node in .nvmrc, install the browser with npx playwright-core install chromium and use the portable browser helper from #4, document branch-then-merge in the README so the deploy branch is only touched when the checks are green, and keep Dependabot to one grouped weekly pull request so a non-technical owner is not flooded.
- **Why:** gates says 'do not push' but nothing stops a push, and the live site can be reached from main.

#### CT6-0977 · Record where every non-gallery photo came from and fail on mislabelled stock

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/imageSources.ts (new), scripts/audit-images.mjs; HomePage.tsx:91 and :855, src/data/index.ts lines 86, 103, 114, 142, 161 (Unsplash), the wp-content portraits
- **What:** Create a register mapping each image to an origin (clinic-website, clinic-supplied, stock, generated-art), credit and licence; fail if an image is missing from it, if a stock image is used as a practitioner portrait or is described as the clinic or its premises, or if a stock image's alt text implies it is the clinic.
- **How:** Today the home hero and five treatment cards are Unsplash URLs with nothing in the code saying so; the audit reads the register and the rendered DOM (img src, alt, containing page) and prints the unregistered ones.
- **Why:** Nothing can currently check that a stock photo never stands in for the clinic, and the README already records that the clinic has no photograph of its premises.

#### CT6-0978 · Write a plain-English owner handbook and a who-owns-what page

`engineering` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** docs/OWNER-GUIDE.md and docs/WHO-OWNS-WHAT.md (new); README
- **What:** A handbook for Darren and the clinic with a dozen recipes (change opening hours in clinic.ts and the matching index.html lines, add a review, show a held-back guide, change the booking link, check which build is live) each ending 'then run npm run gates and look for all green', plus a table of who owns the domain, host, GitHub, booking system, Google listing, YouTube, Facebook and the contact webhook.
- **How:** Recipes name the exact file and the word to search for, with no jargon; the table holds owner, account email, renewal date and whether two-step login is on, never passwords.
- **Why:** The README is written for a developer, while the people who will actually change a phone number or lose a domain renewal are not.

### Cross-cutting gaps (completeness critic)

#### CT6-0979 · Write the domain switch-over plan: DNS records, email and a way back

`engineering` · impact 5/5 · effort S · **needs the clinic or founder**

- **Where:** README.md 'Launch day' step 1; new docs/DOMAIN-SWITCH.md; the DNS panel for osteopathyandwellbeing.co.uk
- **What:** Before anything moves, copy down every DNS record on the live domain (A, www, MX, SPF/DKIM/DMARC TXT, Google and Facebook verification), note who hosts info@ mail, lower the TTL to 5 minutes two days earlier, add only the new host's records, then send and receive a test email. Keep the old hosting paid for 30 days.
- **How:** Table of record, purpose, keep or change, who changed it and when; screenshot the DNS panel before and after; rollback is putting the old A/CNAME values back. Add one line to the launch-check list: 'info@ tested after switch'.
- **Why:** The README's launch steps stop at 'point the domain', but moving DNS without copying the mail records silently kills info@, which is also where the contact form delivers.

#### CT6-0980 · Watch six real patients use the site, three of them over 65

`trust` · impact 5/5 · effort M · **needs the clinic or founder**

- **Where:** New docs/USER-TEST.md; run at the clinic on a phone and a laptop using the live or preview address
- **What:** Run six 15-minute sessions with a fixed task list (find today's opening hours, ring the clinic, book a sports massage, find who does foot care, say what a first visit involves, open a patient guide) and write down wrong turns, hesitations and the patients' exact words. Also show the dark film look and a light look and ask which feels more like a clinic.
- **How:** One-page score sheet (task, done or not, seconds, quote); recruit existing patients through the clinic; no face recording needed. Fix the five worst findings first and use the results to re-rank the other blueprint items.
- **Why:** Every existing item comes from experts and automated audits; nobody has yet watched an older patient try to book.

#### CT6-0981 · Make sure an enquiry reaches a person, lands in the inbox and is answered

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** README.md (CONTACT_WEBHOOK_URL), src/pages/ContactPage.tsx lines 79 and 398 (the 'we will come back to you' wording), new docs/INBOX.md
- **What:** First settle how the form can deliver on the real host: either run the Node app (server.ts, with CONTACT_WEBHOOK_URL set) or change ContactPage.tsx to post straight to a form/email service; today a static host gives a 404 and only the 'Send this by email instead' fallback works. Then name who watches info@ and who covers holidays, give two people access to the mailbox, make sure the service sets Reply-To to the patient's own address (the payload already carries name, email, phone, subject and message), publish the SPF/DKIM/DMARC records the service asks for, and test delivery to Gmail, Outlook and iCloud (inbox, not spam). Only promise a reply time once the clinic commits to one.
- **How:** Send five test enquiries from different providers and record where each landed (docs/INBOX.md); add a monthly 'send a test enquiry' reminder; change the success text to match the agreed standard (for example 'next working day'). Name the chosen service in the privacy notice. Test enquiries must be clearly marked so they are not mistaken for patients.
- **Why:** A form that delivers to spam or an unwatched inbox is worse than no form, because the patient believes they have been heard.

#### CT6-0982 · List everything the old site does that the new one does not, and decide each

`content` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** New docs/PARITY.md comparing the clinic's old sitemap with src/pages/* and the redirect map in public/.htaccess
- **What:** For each old page, form, downloadable file, embedded widget, map, video and image, record kept, moved to page X, deliberately dropped, or needs the clinic, then have the principal osteopath sign it off before launch.
- **How:** Crawl the old sitemap (the 24 addresses already mapped), add a row per element, and link rows to the archive snapshot from the 'Archive the current website' item.
- **Why:** The redirect map protects addresses but nobody has checked whether something patients used (a form, a leaflet, a price list) quietly vanished.

#### CT6-0983 · Record how the old site performs in Google before the switch

`seo` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** Google Search Console for the existing property; new docs/BASELINE.md
- **What:** Export 16 months of queries and pages, list the top ten landing pages and any external sites linking to old addresses, and note the clinic's position for about eight searches ('osteopath Herne Bay', 'sports massage Herne Bay' and so on) from a private window. Re-check weekly for six weeks after launch.
- **How:** Any top landing page with no matching new page gets a redirect or a title and heading that carry the same wording; compare with the baseline in the 30-day watch list.
- **Why:** Without a baseline nobody can tell whether the new site lost the clinic's search standing or just feels quieter.

#### CT6-0984 · Get a text or email within minutes if the site or booking page goes down

`engineering` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** An external monitor (for example UptimeRobot or Better Stack free tier); new docs/MONITORING.md
- **What:** Monitor the home page for the words 'Osteopathy & Wellbeing @CT6' (not just a 200 reply), BOOKING_URL in src/constants.ts, and sitemap.xml, alerting the founder and one clinic person. Add domain and certificate expiry alerts at 60, 30 and 7 days.
- **How:** Third-party service: set it up once, share the account with two people, no patient data is involved; list the monitor in the third-party register.
- **Why:** This project has already had a host answer 200 with the wrong content and a page crash that nobody reported for days.

#### CT6-0985 · Put an expiry date on every fact that goes stale and fail the audit when it lapses

`trust` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/clinic.ts, src/data/reviews.ts (REVIEWS_SOURCE rating and count), src/data/index.ts (practitioner days, registrations), scripts/audit-honesty.mjs
- **What:** Add a VERIFIED map in src/data holding the date a person last checked each fact that can go stale: opening hours (clinic.ts), the Google rating and review count (REVIEWS_SOURCE in reviews.ts), social links, film availability (resources.ts), and one 'GOsC/CNHC register looked up' date per practitioner (registration numbers and working days are not stored on the site, so this records a lookup date, not a new fact). Initial dates are the day someone really checks. scripts/audit-honesty.mjs warns at 150 days; only a separate `npm run freshness` fails at 200 days with a plain sentence such as 'Opening hours were last confirmed 214 days ago: ask the clinic'. It is not part of `npm run gates`.
- **How:** Print a quarterly checklist from the map: look up the six names on the GOsC and CNHC registers, re-read the Google rating, open each film, click each social link; the clinic confirms hours.
- **Why:** Opening hours, the 5.0 rating and 'registered' claims quietly rot; this makes staleness visible instead of waiting for a patient to notice.

#### CT6-0986 · Move every account into the clinic's name, with two people on each

`engineering` · impact 4/5 · effort S · **needs the clinic or founder**

- **Where:** New docs/ACCOUNTS.md; the GitHub repository, Hostinger, domain registrar, Google Business Profile, YouTube, Facebook, booking system admin, contact-form service
- **What:** For each account record owner, billing email, two-step sign-in method and recovery route; make a clinic-owned shared mailbox the owner and the founder an administrator; store recovery codes with a second person; put renewal dates for domain, hosting and certificate in a shared calendar.
- **How:** The repository currently sits under a personal account; transfer it or add the clinic as owner; one page, reviewed each January.
- **Why:** Today one person holds the keys; if he is away or an account lapses, the clinic cannot fix its own website.

#### CT6-0987 · Archive the clinic's current website before the domain switch, and check against it

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** New docs/old-site-snapshot/ (dated); comments in src/data/index.ts, src/data/clinic.ts, src/data/faq.ts; new scripts/audit-truth.mjs; README.md
- **What:** Before the domain switch, save a dated copy of the old WordPress site: all 24 addresses in its three Rank Math sitemaps (page-, practitioners-, services-sitemap.xml) as HTML and plain text, plus PDFs and video IDs, and submit each to the Internet Archive's Save Page Now. Also download the 14 images this site hot-links from /wp-content/uploads/ (portraits of the six practitioners and the treatment pictures), store them in public/images and repoint src/data/index.ts, so no page depends on the old domain. Add `npm run truth`, which checks phone, address, hours, practitioner names and treatment titles in src/data against the snapshot text and prints any difference.
- **How:** wget --mirror or a Playwright loop over the 24 sitemap addresses into docs/old-site-snapshot/<date>/; add a 'source: docs/old-site-snapshot/<file>' comment to each bio and treatment block; scripts/audit-truth.mjs greps snapshot text for each CLINIC value. Run the image copies through the photo command (#35) so they become WebP with metadata stripped (#49). Ask the clinic who holds the rights: several filenames are bare numbers (4590922.jpg, 57134432-sports-massage-image.jpg), which can mean purchased stock with a licence tied to the old account.
- **Why:** Every bio and health claim here is justified as 'on the clinic's website', but on launch day that address starts serving THIS site and the evidence disappears.

#### CT6-0988 · Have the clinic's health claims checked against advertising rules

`trust` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/data/index.ts: digestive-massage (benefits 'Eases constipation', 'Improves blood flow to digestive organs'), natural-face-lift ('Softens the look of wrinkles', 'Improves muscle tone'), hypnotherapy whoFor (IBS, Depression, Alcohol Issues, Weight Management); HomePage.tsx line 129 'Transformative'
- **What:** Send those lists and the headline to CAP's free Copy Advice service, compare them with the General Osteopathic Council's advertising guidance, and record the advice per claim (keep with evidence, reword, or ask the clinic to decide). Nothing is dropped silently; the clinic chooses.
- **How:** One table: claim, where it appears, clinic's source page, advice received, decision, date. The honesty audit then reads the table so an unreviewed claim cannot be added later.
- **Why:** These are the claims the clinic itself makes that earlier passes deliberately left for the clinic; a complaint to the advertising regulator is a real risk for health claims on a company website.

#### CT6-0989 · Keep a permanent preview copy and a one-step way back

`engineering` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** README.md 'Launch day'; the temporary hostingersite address; src/App.tsx shell; hosting panel
- **What:** Keep the temporary hostingersite address as a permanent PREVIEW site (still noindex, built with plain `npm run build`) with a visible 'Preview, not the live site' ribbon. Changes go there first, the clinic approves, then one tagged release is built with `npm run build:live` for the live domain. Keep the last three dist builds so rollback is redeploying the previous tag. Check the hosting plan allows two sites.
- **How:** Show the ribbon only when location.hostname is neither the live host (read from CLINIC.website) nor localhost/127.0.0.1, so the gates are unaffected; keep the ribbon out of the focus and contrast audits' way (it must itself pass 4.5:1 and not cover the header on a 375px screen). Write the three-line promote and rollback steps in the README 'Launch day' section. Do not write the staging hostname into src (the honesty audit's staging-domain rule bans it).
- **Why:** A non-technical owner needs a safe place to approve changes and a way back when a change goes wrong on a Monday morning.

#### CT6-0990 · Add an 'Already a patient, or booking for someone else?' route

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** src/pages/HomePage.tsx under the hero, src/pages/ContactPage.tsx, src/data/faq.ts
- **What:** A short row of options for existing patients and families: book your next visit, change or cancel an appointment, ask for a receipt for your insurer, ask for your exercises (opens Contact with the subject filled in), leave a review, and 'booking for a parent or carer?' with what the clinic needs. Show only the options the clinic confirms.
- **How:** Data-driven list in src/data; each item is a link or a pre-filled Contact subject; answers come from the clinic, never guessed.
- **Why:** Most visits to a clinic site are repeat patients and families, but every section currently speaks to a newcomer.

#### CT6-0991 · Decide how the clinic will count visits without cookies

`feature` · impact 4/5 · effort M · **needs the clinic or founder**

- **Where:** index.html or src/main.tsx (one script), the 'what this website stores' page, README.md
- **What:** Choose a cookie-free counter (for example Plausible, Fathom or Cloudflare Web Analytics; some are paid) and set up five counts: Book online presses, phone taps, contact messages sent, treatment pages viewed, and searches that found nothing. Route them through the existing trackClick() in AnalyticsContext.tsx using a fixed whitelist of labels, so no free-text label (FAQ question text, error text) ever leaves the browser.
- **How:** Third-party service, so record it in the privacy notice and the outside-services register (#40) first; no cookies, no personal identifiers; show the founder a one-page monthly summary. Check the service's UK/PECR position before switching on.
- **Why:** Without any counts the clinic cannot tell whether the new site brings bookings or which of the upgrades mattered.

#### CT6-0992 · Let the clinic change hours, closures, reviews and practitioner days without a developer

`feature` · impact 4/5 · effort L · **needs the clinic or founder**

- **Where:** New /admin (git-based editor such as Decap CMS or Pages CMS) and content/*.json read by src/data/clinic.ts, reviews.ts, faq.ts and index.ts
- **What:** Give the clinic four plain forms (opening hours and closures, reviews, practitioner days if the clinic wants them shown, FAQ answers) behind a git-based editor such as Decap CMS or Pages CMS, writing content/*.json that src/data/clinic.ts, reviews.ts, faq.ts and index.ts read. Saving creates a change on the preview copy (#9), never straight on the live site. The same JSON must also feed index.html's structured data (hours, phone) through scripts/generate-seo.mjs, otherwise the honesty audit's agreement check fails. The reviews form takes the quote exactly as pasted from Google plus the date and no editing.
- **How:** Needs a third-party GitHub sign-in (Decap needs an OAuth proxy off Netlify) and the repository under the clinic's ownership first (#15). Move values out of TypeScript with a schema, keep the honesty audit running on the JSON. Treat as large; do after #9 and #15.
- **Why:** The owner currently needs a developer to change a phone number or add a bank holiday closure.

#### CT6-0993 · Show reviewers as first name and initial, with Google as the proof

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/reviews.ts (author holds full names such as 'Julie Sculfor'); printed in HomePage.tsx:719, TreatmentsPage.tsx:266, TreatmentDetailPage.tsx:380, PractitionerDetailPage.tsx:340
- **What:** Add a reviewerLabel() used everywhere (first name and initial) with the line 'Names shortened; full reviews on Google', and keep the quote text exactly as written. Where the clinic prefers full names, get each reviewer's agreement.
- **How:** One helper plus an honesty-audit rule that no component prints .author directly.
- **Why:** Full names sit beside injuries and health details republished on a second site, and one review also names the writer's husband and parents.

#### CT6-0994 · Decide the home headline with the founder, shown in place

`content` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/HomePage.tsx lines 129-130 ('Precise. Clinical. Transformative.'); index.html title and og tags
- **What:** Mock up three versions in the real hero: the current line; 'Osteopathy and wellbeing on Herne Bay High Street'; and a plain line built from the clinic's own service wording. Add a note that 'Transformative' is an outcome promise and 'Clinical' reads cold to some patients. The founder picks; nothing else changes.
- **How:** Screenshots at 375 and 1440 for each; whichever wins is typed once and reused in the share cards.
- **Why:** Every lens fixed the headline's size and spacing; nobody asked whether its words suit nervous older patients or advertising rules.

#### CT6-0995 · Say how the rooms and equipment are kept clean

`content` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/data/faq.ts (new item under 'Your appointment'), the 'Before you come' area of src/pages/TreatmentDetailPage.tsx
- **What:** Add three or four sentences, in the clinic's own words, on what happens between patients, hand cleaning, and what to do if you are unwell on the day, as a new FAQ item under the 'Your appointment' category in src/data/faq.ts and as one line in the 'Your first appointment' card (TreatmentDetailPage.tsx:400).
- **How:** Ask the principal osteopath for the wording and an agreed date; keep it out of the pages until supplied.
- **Why:** Patients now expect to be told this, and the site is silent on it.

#### CT6-0996 · Offer ways to reach the clinic that do not need a phone call

`a11y` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/pages/ContactPage.tsx, the Call areas in App.tsx, the accessibility statement
- **What:** Add 'Deaf, hard of hearing, or find phone calls difficult? Book online, send a message, or call through Relay UK (free app, relayuk.bt.com)' to src/pages/ContactPage.tsx and next to the Call buttons in App.tsx, and make Book online and the form equal first choices on Contact. If an accessibility statement is later created, repeat the line there.
- **How:** Check with the clinic that staff will stay on the line for relay calls and who answers the email before publishing the wording.
- **Why:** Almost every journey ends in 'ring us', which excludes some patients.

#### CT6-0997 · Prepare photo and film consent forms before any shoot

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** New docs/PHOTO-CONSENT.md; relates to the portrait, treatment-room and film items
- **What:** One-page release for patients or staff in a photo or film (who, where it may be used, how long, how to withdraw), a separate staff version, a rule that no patient is identifiable in treatment shots, and a place where signed copies are kept.
- **How:** Keep a list of every photo with the signed form beside it, matching the image register.
- **Why:** Pictures of people receiving treatment are sensitive, and the plan to reshoot the site depends on having consent first.

#### CT6-0998 · Tag every Book button so the booking system shows where bookings came from

`feature` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** src/constants.ts BOOKING_URL and every place it is used; print QR codes
- **What:** A helper adds ?utm_source=website&utm_medium=<button>&utm_campaign=<page> to the booking address (and utm_source=poster for printed codes), only if the provider keeps and reports unknown parameters.
- **How:** First test that ob.rushcliff.com still loads with the extra parameters and ask the provider whether sources appear in its reports; no tracking identifiers.
- **Why:** Without it the clinic cannot tell which page, card or poster actually produced a booking.

#### CT6-0999 · Plan the 30 days after launch

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** New docs/LAUNCH-WATCH.md
- **What:** Checks for days 0, 1, 3, 7, 14 and 30: Search Console coverage and its 'not found' list (add redirects), the host's most-requested missing addresses, Business Profile website clicks and calls, one real test enquiry, a Book click, and a comparison with the pre-launch baseline.
- **How:** A tick-box page with who does each check; schedule reminders in the shared calendar.
- **Why:** The first weeks decide whether redirects, search standing and the contact route really work.

#### CT6-1000 · Give reception a one-page sheet on how the website works

`trust` · impact 3/5 · effort S · **needs the clinic or founder**

- **Where:** New printable docs/FRONT-DESK.md
- **What:** Where each button goes (Book online opens the provider in a new tab; the form emails info@), what to say if a patient says booking would not load, how to find a person's page to read to a caller, and who to tell when hours, staff or prices change.
- **How:** One A4 page with the five most likely calls and answers; reviewed with whoever answers the phone.
- **Why:** Staff are the first people patients ask when the website does not work.
