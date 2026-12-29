import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useLocation, useNavigationType, type Location } from 'react-router-dom';
import { PRACTITIONERS, TREATMENTS } from '../data';

/*
 * HOW ONE PAGE BECOMES THE NEXT.
 *
 * The pages used to sit in <AnimatePresence mode="wait">, which mounts the new
 * page only once every animation in the old one reports it has finished. On the
 * front page that report never came, so for anybody who started there the menu
 * changed the address and nothing else (found 2026-12-23, live as well).
 *
 * LAW: a change of page never waits for an animation. Here the browser takes a
 * picture of the old page, the new one is put in place, and the browser washes
 * from one to the other (the View Transitions API). If the browser cannot do
 * that, or the visitor asked for less movement, the new page simply appears.
 */

type Preloader = () => Promise<unknown>;

/** How long the old page may stay while the next one's code arrives. After that "Opening the page…" shows. */
const CODE_WAIT_MS = 350;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/** The device, "Reduce movement", or "Page movement and film" off (SettingsContext sets the class). */
const wantsStillness = () =>
  document.documentElement.classList.contains('still-pages') ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The photo a treatment's or a person's page opens with: the same file its card shows. */
function pictureFor(path: string): string | undefined {
  const [, kind, id] = path.split('/');
  if (kind === 'treatments') return TREATMENTS.find((t) => t.id === id)?.image;
  if (kind === 'practitioners') return PRACTITIONERS.find((p) => p.id === id)?.image;
  return undefined;
}

/** The biggest copy of that photo on screen now, so the picture travels from what the visitor is looking at. */
function onScreen(src: string | undefined): HTMLElement | null {
  if (!src) return null;
  let best: HTMLElement | null = null;
  let bestArea = 0;
  document.querySelectorAll<HTMLImageElement>('#main-content img').forEach((img) => {
    if (img.getAttribute('src') !== src) return;
    const r = img.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= window.innerHeight || r.right <= 0 || r.left >= window.innerWidth) return;
    if (r.width * r.height > bestArea) {
      best = img;
      bestArea = r.width * r.height;
    }
  });
  return best;
}

export function usePageChange(preloaderFor: (path: string) => Preloader | undefined): Location {
  const location = useLocation();
  const how = useNavigationType();
  const [shown, setShown] = useState(location);
  const latest = useRef(location);
  const places = useRef(new Map<string, number>());

  // We put the visitor back where they were ourselves; on a refresh the browser still does.
  useEffect(() => {
    const ours = () => { window.history.scrollRestoration = 'manual'; };
    const theirs = () => { window.history.scrollRestoration = 'auto'; };
    ours();
    window.addEventListener('pageshow', ours);
    window.addEventListener('pagehide', theirs);
    return () => {
      theirs();
      window.removeEventListener('pageshow', ours);
      window.removeEventListener('pagehide', theirs);
    };
  }, []);

  // Pointing at, touching or tabbing to a link fetches that page's code early.
  useEffect(() => {
    const early = (e: Event) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="/"]');
      if (link) preloaderFor(new URL(link.href).pathname)?.().catch(() => {});
    };
    const events = ['pointerover', 'touchstart', 'focusin'] as const;
    events.forEach((name) => document.addEventListener(name, early, { passive: true }));
    return () => events.forEach((name) => document.removeEventListener(name, early));
  }, [preloaderFor]);

  useLayoutEffect(() => {
    latest.current = location;
    if (location === shown) return;
    if (location.pathname === shown.pathname) {
      setShown(location);
      return;
    }
    places.current.set(shown.key, window.scrollY);

    const backTo = how === 'POP' ? places.current.get(location.key) ?? 0 : 0;
    // Going back, the photo being left shrinks home to the place it was pressed.
    const leaving = pictureFor(shown.pathname);
    const picture = how === 'POP' && onScreen(leaving) ? leaving : pictureFor(location.pathname) ?? leaving;
    const isLatest = () => latest.current === location;

    const swap = async () => {
      if (!isLatest()) return;
      flushSync(() => setShown(location));
      // A page whose code is already here still takes a moment to appear.
      for (let i = 0; i < 12 && !document.querySelector('#main-content h1'); i++) await wait(16);
      if (!isLatest()) return;
      // An address that names a place on the page (/faq#will-treatment-hurt) goes to it, not to the top.
      const target = !backTo && location.hash ? document.getElementById(location.hash.slice(1)) : null;
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: backTo, left: 0, behavior: 'instant' });
    };

    void (async () => {
      const code = preloaderFor(location.pathname)?.().catch(() => {});
      if (code) await Promise.race([code, wait(CODE_WAIT_MS)]);
      if (!isLatest()) return;

      if (wantsStillness() || document.hidden || typeof document.startViewTransition !== 'function') {
        await swap();
        return;
      }

      const root = document.documentElement;
      let travelling = onScreen(picture);
      const name = (value: string) => travelling?.style.setProperty('view-transition-name', value);
      root.classList.add('page-changing');
      name('travelling-picture');
      const change = document.startViewTransition(async () => {
        const hadOne = !!travelling;
        name('');
        await swap();
        travelling = hadOne ? onScreen(picture) : null;
        name('travelling-picture');
      });
      // "ready" is refused whenever the browser skips the wash. That is allowed; the page has still changed.
      change.ready.catch(() => {});
      change.finished.catch(() => {}).finally(() => {
        name('');
        if (isLatest()) root.classList.remove('page-changing');
      });
    })();
    // Only a new address starts a change of page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return shown;
}
