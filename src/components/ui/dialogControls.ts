import { useEffect } from 'react';

/*
 * Shared plumbing for the site's hand-built pop-ups (the Gallery guide and film
 * viewers, the Resources video). The one Modal component portals and traps on
 * its own; these two hooks give the same two behaviours to the bespoke
 * full-screen viewers that cannot adopt Modal's centred white card.
 */

/*
 * Lock the page behind an open pop-up so a mouse wheel or a trackpad swipe does
 * not scroll it away underneath (measured: a guide open, the page ran from
 * scrollY 19 to 619). Ref-counted on the module, so two overlapping dialogs
 * never unlock each other, and the lost scrollbar is paid back as padding so
 * the page does not jump sideways as it locks.
 */
let lockCount = 0;
let savedPaddingRight = '';

function applyLock() {
  const el = document.documentElement;
  const scrollbar = window.innerWidth - el.clientWidth;
  savedPaddingRight = document.body.style.paddingRight;
  if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
  el.style.overflow = 'hidden';
}

function releaseLock() {
  document.documentElement.style.overflow = '';
  document.body.style.paddingRight = savedPaddingRight;
}

export function useScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return;
    if (lockCount === 0) applyLock();
    lockCount += 1;
    return () => {
      lockCount -= 1;
      if (lockCount === 0) releaseLock();
    };
  }, [open]);
}

/*
 * Make the phone Back gesture close the pop-up instead of leaving the site.
 * Opening pushes one history entry (same URL, so the address bar does not
 * change); Back pops it and closes. Closing from the UI consumes the entry we
 * pushed, so a later Back still goes to the previous page and never needs two
 * presses.
 */
export function useBackToClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    // The router's own notes on this entry are carried over, so a page chosen
    // from inside a pop-up can take this entry's place.
    window.history.pushState({ ...window.history.state, ct6Dialog: true }, '');
    const onPop = () => onClose();
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      // Closed from the UI (not by Back): our entry is still on top, so remove
      // it. If Back closed us, history already moved and this guard is false.
      if (window.history.state && (window.history.state as { ct6Dialog?: boolean }).ct6Dialog) {
        window.history.back();
      }
    };
  }, [open, onClose]);
}
