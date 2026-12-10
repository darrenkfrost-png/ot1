# CLAUDE.md — Osteopathy & Wellbeing @CT6 website

Instructions and hard-won laws for anyone — person or AI — working in this repo.
Read `README.md` for how to run and ship it, and `docs/DECISIONS.md` for the
choices the founder has already made and why. Every number in the docs was read
from the code when it was written; if a number here disagrees with the code, the
code is right.

## What this is

The website for an osteopathy practice in Herne Bay: treatments, the team,
patient guides and films, and a route to the clinic's online booking system. A
React 19 + Vite 6 + TypeScript single-page app with one small Express server
(`server.ts`, built to `dist/server.cjs`) whose only job is to deliver the
contact form. All real code is under `src/`. Clinic facts live in one place:
`src/data/clinic.ts`.

## Two laws that override everything

- **FOUNDER LAW — never take anything away.** Improve, add, relabel, restyle or
  fix, but do not remove a feature, page or guide to make a problem go away.
  (A guide withheld for a factual defect is the one exception, and each is listed
  with its reason in `src/data/images.ts` and the README.)
- **HONESTY LAW — every claim traces to the clinic.** No new claim about the
  clinic, its people, treatments or numbers unless the clinic's own website or
  `src/data` already says it. Numbers come from `src/data/clinic.ts` and
  `src/data/reviews.ts`. This is not only taste: UK ASA/CAP rules act on health
  claims on an osteopath's site, so hype is a regulatory risk. `npm run honesty`
  is the greppable half of this; a new fabrication still needs a human reader.

## Build and verify

- `npm run dev` — local development server.
- `npm run gates` — **the pre-push gate.** Typecheck, build, the honesty audit
  and the performance budget, then the freshly built site served on its own port
  and checked for contact delivery, contrast (whole-page and pixel-level) and the
  patient journey on desktop and phone. Exit 1 means do not push. (The design-drift
  ratchet, `node scripts/audit-drift.mjs`, is not wired in yet — its baseline must
  settle first; see `README.md` → Other audits.)
- `npm run focus` — the keyboard-focus audit. Kept out of `gates` because it
  takes a few minutes; run it after changing any control.
- `npx tsc --noEmit` — keep it at 0 errors. **The build does NOT typecheck**, so
  an undefined identifier (a lucide icon left out of the import block, a symbol
  removed in one file but still used in another) compiles and crashes at runtime.
  Run `tsc` first after any multi-file edit, then grep for removed symbols.
- Going live is a command, not an edit: `npm run build` keeps the `noindex`
  guard; `npm run build:live` removes it and says so loudly. See README → Launch.

## The laws this project learned the hard way

Each cost real time; each now has a guard. Do not undo one because the comment
or the reason is not in front of you.

- **A 200 is not a deploy.** The host answers a missing `/assets/*.js` with
  `200` and an HTML page, not a `404`. A tab open across a deploy then asks for a
  purged chunk, gets HTML, and the app crashes. The guard is `chunkGuard.ts` +
  `lazyWithRetry.ts` + a bounded reload budget (2 per 5 min, never cleared on
  success — clearing it is what makes an unbounded reload loop). **Never gate the
  recovery on a browser's error wording** — the message was reworded from
  "JavaScript module script" to "JavaScript-or-Wasm module script" and a matcher
  on the prose missed it; treat any failed chunk load as recoverable.
- **Never cache `index.html` in the service worker.** It names the current
  version of every other file, so caching it pins a returning visitor to an old
  build that cannot repair itself. Keep `public/sw.js` network-first for HTML,
  cache-first only for hashed `/assets/*`; precache
  `**/*.{js,css,woff2,ico,svg}` only (an `mp4` exceeds Workbox's 2 MiB ceiling
  and a broad pattern sweeps the whole gallery in).
- **The CSS layers law.** A custom class in `@layer utilities` that sets a
  background, padding, margin or radius beats Tailwind's own `bg-*`/`p-*`/
  `rounded-*` on the same element, because it comes later in the same layer.
  `.crystal-glass { bg-white/10 }` there was the single root of every
  translucent-card contrast failure (five rounds of them); `.holographic-border`
  with `p-[1px]` gave 23 panels 1px of padding whatever they declared. The fix is
  to move such a class into `@layer components` — **never delete it** (founder
  law): the tint must still apply where nothing else is declared.
- **Rendered pixels are the only truth over the wallpaper.** Colours composited
  in JavaScript cannot see the wallpaper film behind the glass; they reported
  3.4:1 where the real pixels were 1.5–1.9:1. Text on the wallpaper must be
  white / slate-100 / teal-300, or sit on a deliberate solid panel — never
  teal-600/700 or slate-300..500 on the wallpaper. Text on a light card must be
  slate-600+ / teal-700+. The guard is `audit-contrast-pixels.mjs`, which
  measures the ground behind each line.
- **The focus indicator is unlayered and two-band.** `:focus-visible { outline:
  3px solid #042f2e; outline-offset: 2px; box-shadow: 0 0 0 7px #fff }` in
  `src/index.css`, outside every `@layer` (64 `outline-*` utilities and 19
  `outline-none` would otherwise beat it). Two bands 14:1 apart mean one always
  clears 3:1 on any backdrop. A control clipped by an `overflow-hidden` card
  takes `.focus-inset`.
- **Seed the entrance before measuring.** The intro film, the "Enter" door and
  the idle screensaver cover the page. An audit that does not seed
  sessionStorage `ct6-intro-film-seen` and `ct6-entrance-seen` and a long
  `ct6-settings` `screensaverDelaySeconds` will measure the overlay, not the
  page — a flat, identical colour in every contrast band means something is
  covering the page, not a missing ring.
- **A check that has never failed is untested.** A new audit rule is not trusted
  until it has FAILED on a planted defect. Plant it in a throwaway file
  (`src/__probe.tsx`), watch the rule fail, then delete the probe — do not edit
  real code to test a rule.

## Editing traps on this machine

- **Files mix CRLF and LF.** A multi-line search-and-replace matches in one
  region and silently no-ops in another. Edit with exact, unique strings, or
  line by line; then confirm the change really landed.
- **Never pass a regex through a bash heredoc.** The shell ate `\b` (it became a
  literal backspace, 0x08) and `\s` (it became `s`), and the rule then matched
  nothing while the audit reported "clean". Write regex-bearing code with a file
  tool, not a heredoc; use `String.raw` when building a pattern as a string.
- **Read per-page numbers, never the grand total.** A fix and an equal-sized new
  break cancel in the sum; the total once fell by one while a page went
  white-on-white.
- **Every fabrication recurs.** An invented name appeared three times before it
  was gone. After removing one instance, grep the whole repo for it.

## Do not touch without a reason in the item

- `src/data/clinic.ts` is the single home for address, phone, email, hours,
  regulator and policies. Nothing else should repeat them; the honesty audit
  fails on a copy. `index.html` is the one honest exception (static meta a search
  engine reads cannot import a TS constant) and is checked for *agreement*.
- The DEFROST integration (`src/utils/defrost.ts`, `public/defrost/*`,
  `public/brand/*`, `public/404.html`, the knowledge prebuild) — leave it unless
  an item names it.
- Do not weaken a gate to make it pass. Improve the code, or the gate.
