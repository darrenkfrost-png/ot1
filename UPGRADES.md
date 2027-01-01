# UPGRADES

The "wow" upgrade, December 2026. One idea runs through all of it, taken from the
clinic's own film: **the line of the logo unwinds into a ribbon of light, and
becomes a spine.** Sea and chalk, instead of grey and black.

Version `fe03e06` went live on the test site on 27 December, with Darren's yes. Everything
marked **new** below is on the `wow` branch only, and waits for his next yes.
A safe copy of the site before any of this: tag `safe-copy-2026-12-23`.

## Done
**The site can be seen again (23 December).** On the live test site a first-time
visitor who pressed "Skip intro" stayed looking at the film for good, with the real
site hidden behind it. Fixed and live. Checked on computer, tablet and phone.
**The menu works from the front page.** Pressing a menu link there changed the address
but left the front page on screen too. Fixed and live.
**Pages arrive like a tide,** and a treatment's or a person's photo travels from its
card to its place on the new page. Back returns you to the same place in a list.
Anyone who asks for less movement gets a plain, instant change.
1. **The name in the opening film.** The film said "Osteopahy and Wellbeing". The
   lettering is gone from the film and the correct name is now real text that fits
   every screen.
2. **Sea and chalk instead of grey and black.** Every page, the menus and the
   backgrounds. All the old backgrounds and the eight other looks are still in Settings.
11. **Readable labels.** Over 200 tiny capital-letter labels are now ordinary words
   at a readable size.

**Thirteen patient guides put right.** Wrong or repeated bone numbers (headaches,
   sciatica), misspellings (heel pain, long-lasting pain, neck strain) and the
   designer's own notes ("Headline:", "Goal:", "Hero Illustration") are gone. Two
   guides that were lying on their side are the right way up. The originals are kept.

## New since the live version (29 December)

- **Patient Guides in chapters:** the wall of 38 is now grouped by part of the body, and each group is a row to swipe on a phone.
- **Who can help with what?** on Our Team: press a treatment and threads of light run to the people who give it, from the clinic's own pages. It takes in the old flat panel of three numbers, which are still there.
- **Breathe with the picture** on Recovery Tools: the real ribs swell and settle at a slow pace for 1, 3 or 5 minutes. It fills what was an empty stretch under the daily checklist.
- **Find the Clinic**: the door number in 3D sea glass standing in moving water, Get Directions and Copy the address beside it, and the week's hours drawn as shafts of light. Parking and step-free access say to ring until the clinic answers.
- **Find your question**: the Questions page has a box to type in, four topic buttons and the 3D figure alongside, which lights only the places an answer names. Urgent words put the 999 advice first. Answers open smoothly.
- **Dark looks start dark**: on a slow device the page used to show bright for a couple of seconds first.
- **A 3D shelf of guides** on Patient Resources: drag or swipe through all 38, or jump to a part of the body. The one in front opens, and Back returns to it. One small card and a gap stood there before.
- **Treatment pages open with a sharp picture**: the words, Book online and Call sit beside it instead of a small photo stretched across the page. Hot Stone and Digestive Massage have their own 3D pictures, marked "Illustration", so no two treatments share a photo (`scripts/pictures`). Still from the clinic: larger originals, and a Sports Massage photo without watermarks.
- **Sand, Blush and Ice are one colour family each**: driftwood, rose and cool blue. They had navy buttons and a near-black ground behind warm panels.
- **Contact on a phone**: the form comes straight after the phone card (795px down, it was 1,117px), with email and address beneath. "Rather talk?" under the form rings the clinic.
- **Three opening films, 3, 7 and 10 seconds**, made from the clinic's own emblem, the real skeleton and its own pictures (`scripts/films`). A different one each visit, with the original film still in the turn. Each has a version framed for phones. A slow line gets the 3-second one.
- **Screensaver after one minute**: scenes of light and bone melting into one another. Guides, Geometry and Films are still there to choose.
- **Six moving wallpapers** in Settings, under Background: Sea of Light, Spine of Light, Glass Body, Warm Hand, Light Tunnel, Emblem of Light. One press puts one on. The four emblem ones are kept.
- **Entrance page**: a sea of light rolls behind the words. Cascade, Wall and Drift can still be chosen.
**Fly through the clinic.** Scroll down the front page and you fly along a bending tunnel of
sea light, past nine treatments, all six people and seven guides, to a Book button at the end.
Press any picture to open it. Buttons jump to Treatments, People or Guides, or skip it.
Anyone who asked for less movement gets the same pictures laid out flat.
**Scrolling has depth.** Panels and picture cards on the front page, Treatments, Our Team and
Patient Guides tilt up out of the distance as they arrive.
**Double-tapping Enter is safe.** On a phone, a double tap on the front door used to land on the
Book button beneath it and open the booking site by accident. The live version still does this.
**Your first visit, drawn as you scroll** (Find the Clinic). The empty box is now a spine of light that
grows bone by bone, with a nerve to each of four steps, in the clinic's own words from its Questions page.
**Body drawings on treatment pages** are redrawn (foot, leg, neck), full size, and draw themselves in.
**Keyboard outlines appear at once** instead of fading in.
**The way out is always in reach.** Films fill a phone's width (359px, was 231) and fit whole when it is
held sideways. Settings keeps its X, Reset and Apply & Close in view while you scroll. The phone menu has an X.
**From head to foot** (Treatments page, and a "Travel down the body" button on the front page). Scrolling carries
you down the real skeleton through all twelve places; each one lights and lists the clinic's treatments for it.
**The dark looks are dark all the way through** (Midnight, Ocean, Forest, Graphite). Cards, forms, search, Settings,
the sample chart and the footer used to stay white. The rules live in one place: THE DARK LOOKS, end of `src/index.css`.
Also: a Get directions button on Contact, and the clinic's email address no longer breaks mid-word there.
**Search that lights up the body.** Pressing the search (or the / key) opens a full screen: type "knee" and the knees glow on the 3D figure, with treatments, answers, people and guides beneath and the matching words marked. Twelve body places to press. Urgent words show urgent advice first and light nothing. The old list still answers if it cannot load.
**Small faults put right:** the read-aloud button no longer covers questions on a phone or drifts when you scroll; the ten
massage pages have an "At a glance" list in the page's own words; all three "not found" pages offer other places and
the phone; Settings names its tabs correctly and shows the colour looks under Look; no smudge under the blue panels.

**To replace:** the Sports Massage photograph has "123RF" watermarks across it, so it is an unpaid
preview. It is not in the tunnel, but it is still on the treatment's own page and card.
**Patient Guides, opened:** Next and Previous stay with the part of the body you chose. A
"Larger" button, or a tap on the guide, enlarges it. No button lies over the words. On a phone
you can swipe to the next one. Saved copies carry a round clinic emblem, no longer squashed.

## Went live on 29 December
**A real body in place of the spine alone.** The front page shows a whole figure made
from real scanned bones, with a proper head, jaw and teeth at the top. Twelve places can
be pressed: head, jaw and teeth, neck, shoulders, upper back, arms and elbows, tummy,
lower back, wrists and hands, hips and pelvis, knees, feet and ankles. The picture
travels in close, the bones warm, and the treatments the clinic lists for it appear.
**The same body across the site:**
- **Treatments:** press a place and the treatments for it come to the front. None are hidden.
- **Each treatment with places on its own list:** those places are lit. Somebody who pressed "Knees" on the way
  arrives with the knees showing.
- **Patient Guides:** the figure shows the part each group of guides is about.
- **Recovery Tools:** the head turns and bends with the neck sliders.
**The site no longer flashes up before the opening film.**
**Emergencies come first in the search.** Words like "face drooping", "can't pee" or "chest
pain" lead with the clinic's own A&E and 999 answer, with no treatment beside it. 76 such
phrases are now checked before every release.
**Larger text fits.** With text at 150% the front page and the figure's names stay on the screen.
**Our Team:** the name sits under each photo, so no face is hidden. No bio stops mid-sentence.
**Each person's page:** a Book button beside their photo, pictures of the treatments they give,
and the rest of the team along the bottom. Press a face and it grows into that person's portrait;
Back shrinks it home.
**The phone's bottom bar fits** when text is made larger, in the phone's settings or in ours.
**Search answers in a patient's own words** ("bad back", "numbness", "parking").
**Back keeps the tab you chose** on Treatments and Our Team.
**Recovery Tools:** the visit sheet on screen and on paper now match, the recovery-stage
pop-up is no longer cut off, and pain has its own scale on the chart.
The bones are BodyParts3D, © The Database Center for Life Science (CC BY 4.0). The credit
is in the footer and beside every figure.

## Doing (live, and still being improved)
3. **A living spine of light** on the front page, with Book in view.
4. **"Where does it hurt?"** Touch the spine and see what helps.
5. **Phone top and bottom bars that fit**, with Settings and search inside the menu.
6. **Panels never blank** while you scroll.
7. **A shorter, calmer entrance.** The Enter button is visible without scrolling.
8. **The team in colour.**
9. **Treatment pages:** the booking card follows you down the page.
10. **Practitioner pages:** the same.
12. **A shorter front page on phones.**
13. **Find a guide by body part.** Eight buttons, each backed by real guides.
14. **Contact page:** the form comes sooner on a phone.
15. **Treatments list:** treatments first, figures after; clear filter buttons.
16. **Matching page tops** everywhere.
17. **Find the Clinic:** the address in large letters instead of a logo picture.
18. **Recovery Tools tidied:** purple buttons gone, nothing spills on a phone.

## Still to do
19. Faster opening
20. Better loading, empty and error moments (the "nothing found" panel is done)

## Needed from the clinic (nothing has been invented to fill these)
- A real photograph of the front of the clinic and a treatment room
- Fees, parking and step-free access details
- The privacy, complaints and other policy documents
- Where contact-form messages should be delivered
- A yes or no on two sentences in the heel pain guide that made no sense and were
  mended by reading for the meaning: "Soft tissue work on the calf muscle
  (gastrocnemius)." and "A tight calf muscle strains the fascia."
