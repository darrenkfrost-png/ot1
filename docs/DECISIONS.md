# Decisions — Osteopathy & Wellbeing @CT6

The choices the founder has already made for this site, written down so nobody
re-opens them by accident. Each says what was decided and why. A decision is not
a bug; do not "fix" one without asking. For the engineering laws behind these,
see `CLAUDE.md`; for how to run and ship, see `README.md`.

## Content and voice

- **The hero line "Precise. Clinical. Transformative." stays.** It is the
  founder's own voice (`src/pages/HomePage.tsx`). It reads as a promise of care,
  not a health-outcome claim, so it sits inside the honesty law rather than
  against it. Do not soften or replace it without asking.
- **Every claim traces to the clinic's own website or `src/data`.** Copy that
  the site had *added* beyond the clinic (immunity, detox, collagen, hormones,
  "fewer sessions", a university research partnership, a telehealth service) was
  removed. Claims the clinic itself makes on its own pages — for example the
  digestive-massage conditions, or hypnotherapy for diabetes — are LEFT IN and
  flagged for the clinic to confirm, never silently cut. Practitioner bios and
  treatment copy trace to `osteopathyandwellbeing.co.uk`; never add an adjective
  or an outcome that page does not state.

## What is shown and what is held back

- **14 treatments are shown; Physiotherapy is parked** in `PARKED_TREATMENTS`
  (`src/data/index.ts`) until a named physiotherapist works at the clinic. The
  clinic's own site lists a physiotherapy page but names no practitioner, so the
  page is held rather than shown with nobody behind it.
- **38 of 58 patient guides are shown; 20 are withheld**, each with its reason in
  `src/data/images.ts` and the README table — wrong address, another practice's
  name and phone, unfilled template placeholders, gibberish body text, a
  fabricated testimonial, or the bare logo. They are images with no source
  files, so showing a corrected one means regenerating the artwork first. Do not
  un-withhold a guide until its image is actually fixed.
- **Find the Clinic shows the clinic's emblem, not a photograph, and the guides
  page embeds the clinic's own YouTube film, not a tour.** The clinic's website
  has no premises photograph and there has never been a walk-through film, so
  inventing either would break the honesty law. A real photo and a real tour are
  on the "for the clinic" list.

## Booking and contact

- **Booking goes to Rushcliff** (`BOOKING_URL` in `src/constants.ts`), the
  clinic's online booking provider. Every "Book Online" action opens it in a new
  tab. It is the single source for that link.
- **The contact form delivers through `CONTACT_WEBHOOK_URL`, set in the host, not
  in the repo.** Until it is set and the Node server runs, the form fails
  honestly — it never claims to have sent anything and offers the patient "Send
  this by email instead", a pre-addressed email with everything they typed. A
  false "sent" is never acceptable.

## The entrance

- **The intro film and "Enter" door are remembered per browser session, not
  across sessions.** A session cookie would remember across tabs, but that has
  cookie-policy implications the clinic has not yet decided, so cross-tab memory
  is deliberately left off. This is a founder design choice, not a bug: a new tab
  replaying the film is expected until that decision is made.

## Still the clinic's to supply (not ours to invent)

- **Real policy text.** The clinic's current Privacy, Cookie and Disclaimer pages
  are effectively empty (the Privacy page shows only its heading, checked in a
  real browser). The contact form collects names, emails and often health
  details, so a real privacy notice — naming the service `CONTACT_WEBHOOK_URL`
  points at — must sit beside it before launch. We do not write policy text for
  the clinic.
- **A doorway-exact map pin.** The pin in `index.html` is the centre of the
  CT6 5AJ postcode; the clinic can copy exact coordinates from its Google
  Business Profile.
