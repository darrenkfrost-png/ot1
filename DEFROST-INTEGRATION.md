# DEFROST.WORLD integration

How this site behaves when DEFROST.WORLD pulls this repository, builds it, and
serves the built files inside its own frame. Everything here is additive: the
site works exactly the same on its own domain.

## 1. The app

| | |
|---|---|
| **App name** | Osteopathy & Wellbeing @CT6 |
| **What it is** | Website for an osteopathy, massage, acupuncture, foot-care and hypnotherapy clinic on Herne Bay High Street, Kent. |
| **Owner / creator** | Darren Frost (for the clinic) |
| **Own website** | https://osteopathyandwellbeing.co.uk |
| **Brand accent colour** | `#0f766e` (teal) |

## 2. Build

| | |
|---|---|
| **Build command** | `npm run build` (no environment variables required) |
| **Static output folder** | `dist/` |
| **Routing** | Path-based (React Router `BrowserRouter`). |

`npm run build` also writes `dist/server.cjs`, the Express server for the
clinic's **own** Node host. DEFROST does not use it — only the static files in
`dist/` (the clinic's own host uses it to serve routes and deliver the contact
form). Deep links on a plain static host are covered by `public/404.html`, which
bounces an unknown path through `index.html`; `src/main.tsx` then restores the
real address before the app mounts. Client-side navigation (how DEFROST and its
Oracle move between pages) always works. Vite `base` is `/`, so DEFROST's
root-relative rewriting at `/sites/<slug>/` needs no change here.

## 3. Pages

| Path | Page |
|---|---|
| `/` | Home |
| `/treatments` | Treatments |
| `/treatments/:id` | A treatment (e.g. `/treatments/osteopathy`) |
| `/practitioners` | Practitioners (Our Team) |
| `/practitioners/:id` | A practitioner (e.g. `/practitioners/adrian-hatcher`) |
| `/gallery` | Patient guides & clinic film |
| `/resources` | Patient resources |
| `/locations` | Find the clinic |
| `/contact` | Contact |
| `/faq` | Questions |
| `/dashboard` | Recovery Tools (self-help, no account) |
| `*` | Page-not-found (shows the site and a way onward) |

Every page puts its content in one `<main id="main-content">`, uses real
`<h1>`/`<h2>`/`<h3>` headings, navigates with real `<a href>` links (clear text
such as "Treatments", "Book Online"), and sets its own `<title>` (see
`src/components/PageMeta.tsx`). The menu, header and footer sit outside `<main>`.

## 4. AI routes

**None.** This site has no AI features and no AI endpoints — every earlier
AI/voice endpoint was removed. The only server route is the contact form (below).
Recovery Tools (`/dashboard`) does its small work in the browser with no AI and
sends nothing anywhere. DEFROST's own read-aloud, highlight-explain and Oracle
layer work over the page text with no cooperation needed here.

If an AI feature is ever added, it must use a **task-based** server route
(`POST /api/ai/*`, a task name plus capped fields, prompts in one server file,
JSON `{ok,...}` out, graceful on 401/503/`not_configured`) — never an open
prompt proxy, never a key in the browser.

## 5. Server-only features

| Feature | What it does | Inside DEFROST |
|---|---|---|
| **Contact form** (`POST /api/contact`) | On the clinic's own host, delivers each enquiry by a private webhook (`CONTACT_WEBHOOK_URL`). | There is no server, so the site never pretends to send. A calm notice above the form offers the phone and the clinic's own website; submitting opens the visitor's **own email app** with everything they typed already in it, addressed to the clinic (`src/pages/ContactPage.tsx`, `src/utils/defrost.ts`). |

No sign-in, no accounts, no file uploads, no saved progress. Nothing else needs a
server. The contact form also degrades to the same email route on the clinic's
own host whenever the webhook is not configured — it never claims a false success.

## 6. Payments and checkout

There is **no on-app checkout** — DEFROST never needs to intercept one. The
"Book Online" / "Book an appointment" buttons are already plain `<a href>` links
to the clinic's own external booking system
(`BOOKING_URL` in `src/constants.ts`), opened in a new tab. Inside DEFROST they
keep working as link-outs.

The DEFROST payment rule is honoured: `src/utils/defrost.ts` exposes
`insideDefrost()` and `defrostWebsite()` (reading `window.__defrostWebsite`), so
any future on-app purchase can be turned into a link to the owner's own website.
Today there is nothing to convert.

## 7. Logo and icon

| File | What |
|---|---|
| `/brand/logo.svg` | Full wordmark lockup, transparent background, 560×140. |
| `/brand/icon.png` | Square mark, 512×512. |
| `/brand/icon-maskable.png` | Square mark with safe padding, 512×512. |

Accent colour: `#0f766e`.

## 8. DEFROST knowledge pack

So DEFROST's Oracle can answer about this clinic (not just read page titles), the
build publishes one plain-text pack of everything the site says in public.

- **Path:** `public/defrost/knowledge.json` (served at `/defrost/knowledge.json`).
  One file, well under 5 MB; if it ever grew past that it would split into
  `public/defrost/knowledge/part-N.json` listed under `"parts"`.
- **Consent:** written in full only when `content/social-accounts.json` has
  `consent.defrostKnowledge === true`. If it is `false`, the pack is still
  written but with `consent.defrostKnowledge: false` and an empty `documents`
  list, so nothing is shared. Only the clinic/owner changes that flag.
- **What is included:** the clinic overview, each practitioner's public profile,
  every treatment, every FAQ, every public Google review (reviewer name kept as
  shown), the clinic's own films, the patient-guides page, and the public
  contact details and opening hours. All of it is the site's own words, pulled
  from `src/data/*` — it can never drift from the pages.
- **Never included:** anything behind a login (there is none), any patient's
  personal data, drafts, secrets, or any email/phone/address other than the
  clinic's own already-public contact details.
- **Built from source, checked before every push:** `scripts/defrost/build-knowledge.mjs`
  runs as the `prebuild` step (so `npm run build` and `npm run build:live`, and
  the daily 12:00 pull, refresh it). It validates its own output — shape,
  `version: 1`, every `pagePath` a real route, no empty document, no HTML, no
  stray personal data, no secrets — and **fails the build** if anything is wrong.
- **Run it by hand:** `npm run knowledge`.

## 9. Things DEFROST must NOT do

- **Do not treat `POST /api/contact` as deliverable** inside the frame — there is
  no server there. The site already routes visitors to email / phone / the
  clinic's website instead.
- **Do not index the embedded copy as a competing site.** Every page's canonical
  URL points at the clinic's own domain (`src/components/PageMeta.tsx`); keep it
  that way so search results send people to the clinic, not to the DEFROST mount.
- **Do not auto-start the opening film or the idle screen as a blocker.** They are
  optional and must never trap a visitor; the DEFROST voice layer should be able
  to read the page underneath.
- **Do not inject secrets.** Nothing in the build holds a key; keep it that way.
