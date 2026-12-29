/**
 * Swallows the second half of a double tap.
 *
 * "Enter" on a phone sits exactly over the front page's Book button. The door
 * goes at the first tap, so the second landed on Book and opened the booking
 * site in a new tab. Only a tap in the same spot, while the door is fading, is
 * ignored; a tap anywhere else works at once.
 */
export function ignoreSecondTap(first: { clientX: number; clientY: number; detail?: number }, forMs = 1200) {
  // A key press reports no place on the screen, and has no second tap.
  if (!first.detail) return;
  const until = performance.now() + forMs;
  const guard = (e: MouseEvent) => {
    if (performance.now() > until) return stop();
    if (!e.detail || Math.hypot(e.clientX - first.clientX, e.clientY - first.clientY) > 32) return;
    e.preventDefault();
    e.stopPropagation();
  };
  const stop = () => document.removeEventListener('click', guard, true);
  // After this press has finished, or it would swallow itself.
  setTimeout(() => document.addEventListener('click', guard, true), 0);
  setTimeout(stop, forMs + 50);
}
