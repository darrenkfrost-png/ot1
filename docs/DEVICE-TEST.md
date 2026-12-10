# Real-device test plan

Every automated gate runs in one modern desktop browser (Edge's engine). That is
exactly where an older patient's visit does NOT break. Forced-dark modes, old
Safari, 125% Windows scaling and slow phones are where it does. This is a plan
for one afternoon on the oldest real devices patients actually own — repeat it
after any big change. Record pass or fail per cell, with a photo of each failure.

## Devices to borrow

| Device | Why it matters |
|---|---|
| iPad Air 2 or mini 4 (iPadOS 15, Safari) | Many patients' main device; old Safari for viewport-height, backdrop-blur, autoplay and CSS-layer faults. |
| iPhone SE (1st gen) or iPhone 7 (old Safari) | Small screen, old WebKit, slow CPU. |
| A five-year-old Android phone, Samsung Internet, "dark mode for web pages" ON | Forced-dark re-colours the page under us; the single most common cause of unreadable text on a real phone. |
| Windows 10 laptop at 125% scaling, Edge and Firefox ESR | 125% scaling plus a second engine; the fonts and focus sizes a lot of patients see. |

## The six journeys (run each on every device)

1. **Enter the site** — the intro film plays or is skippable, the "Enter" door
   works, and nothing is left covering the page.
2. **Find a treatment** — Home → a treatment → its detail page reads clearly.
3. **Find a practitioner** — Home → the team → one practitioner's page.
4. **Reach the clinic** — the phone number is tappable and the address is
   correct and legible.
5. **Book online** — the "Book Online" button opens the booking system in a new
   tab.
6. **Use the contact form** — fill it in; on a device with no server it must
   fail honestly and offer "Send this by email instead", never a false "sent".

## What to look for on each

- Horizontal scroll or a heading that does not fit (try the text-size setting at
  150% too).
- Text that a forced-dark mode has turned unreadable.
- Autoplay blocked: does the film degrade to its still poster, or hang?
- A fixed control (bottom dock, settings cog, listen chip) covering the first
  heading or the main button.
- A tap target smaller than a fingertip (about 44×44 px for a primary action).
- Any crash card ("System Glitch Detected"): note the device, the step and a
  photo.

## The matrix

Fill one row per device, one tick or cross per journey. Anything that fails
feeds either the older-browser notice shown to visitors, or a fix. Keep the
photos with the row.

| Device | Enter | Treatment | Practitioner | Reach clinic | Book | Contact |
|---|---|---|---|---|---|---|
| iPad (iPadOS 15) |  |  |  |  |  |  |
| iPhone SE / 7 |  |  |  |  |  |  |
| Android + forced dark |  |  |  |  |  |  |
| Windows 10 @125%, Edge |  |  |  |  |  |  |
| Windows 10 @125%, Firefox ESR |  |  |  |  |  |  |

> Note: the automated `gates:cross` run (when added) approximates Safari with
> WebKit on Windows. That is a useful check but it is NOT a real-device pass —
> only a borrowed iPad or iPhone proves the Safari-only faults above.
