/**
 * Swallows the second half of a double tap.
 *
 * "Enter" on a phone sits exactly over the front page's Book button. The door
 * goes at the first tap, so the second landed on Book and opened the booking
 * site in a new tab. Only a tap in the same spot, while the door is fading, is
 * ignored; a tap anywhere else works at once.
 *
 * It holds until the door has really left the page, and half a second more. A
 * fixed 1.2 seconds was not enough: on a slow phone the fade itself outlasted
 * it, and an impatient second tap went through to Book.
 *
 * A tap is judged by when the finger MADE it (timeStamp), not by when the page
 * got round to it: measured on a struggling phone, a tap made a third of a
 * second after the first was only handled four seconds later, by which time
 * any protection that watched the clock had long since stood down.
 */
const AFTER_IT_HAS_GONE_MS = 500;
/** How long to listen for taps the page is late in handling. */
const LISTEN_MS = 15000;

export function ignoreSecondTap(
  first: { clientX: number; clientY: number; detail?: number; currentTarget?: EventTarget | null },
  atLeastMs = 1200
) {
  // A key press reports no place on the screen, and has no second tap.
  if (!first.detail) return;
  const { clientX, clientY } = first;
  const cover = first.currentTarget instanceof Element ? first.currentTarget.closest('[role="dialog"]') : null;
  const started = performance.now();
  let until = started + atLeastMs;
  const watch = setInterval(() => {
    if (cover?.isConnected) until = Math.max(until, performance.now() + AFTER_IT_HAS_GONE_MS);
    else clearInterval(watch);
  }, 100);
  const guard = (e: MouseEvent) => {
    if (!e.detail || e.timeStamp > until || Math.hypot(e.clientX - clientX, e.clientY - clientY) > 32) return;
    e.preventDefault();
    e.stopPropagation();
  };
  // After this press has finished, or it would swallow itself.
  setTimeout(() => document.addEventListener('click', guard, true), 0);
  setTimeout(() => {
    clearInterval(watch);
    document.removeEventListener('click', guard, true);
  }, LISTEN_MS);
}
