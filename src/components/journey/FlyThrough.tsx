import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronsDown, ExternalLink } from 'lucide-react';
import { Photo } from '../Photo';
import { BOOKING_URL } from '../../constants';
import { JOURNEY, type Chapter, type Stop } from '../../data/journey';
import { cn } from '../../lib/utils';
import { bend } from '../../lib/tunnelBend';
import type { TunnelHandle } from '../../lib/tunnelEngine';

/*
 * THE FLY-THROUGH. Scrolling is the throttle: the page's own scrollbar carries
 * you down a tunnel of sea light, past the treatments, the team and the guides.
 *
 * - Every picture is a real link in the page, in order. Tab to one and the
 *   tunnel takes you to it; a screen reader simply reads three lists.
 * - Nothing traps the scroll. The section is tall and its picture is pinned,
 *   so the wheel, a thumb, the space bar and the scrollbar all just work, and
 *   "Skip ahead" is always on show.
 * - Less movement asked for: the same three lists laid out flat (FlatJourney).
 */

type Piece =
  | { kind: 'title'; key: string; at: number; chapter: Chapter; n: number }
  | { kind: 'stop'; key: string; at: number; stop: Stop; n: number; side: number; lift: number }
  | { kind: 'end'; key: string; at: number };

/** Gaps between pieces, in lens lengths (one lens length away is life size). */
const GAP = { wide: 0.84, tall: 0.76, page: 0.58 } as const;
/** Page scrolled for each pixel travelled. */
const GEAR = 0.31;

function layOut(): { pieces: Piece[]; starts: number[]; length: number } {
  const pieces: Piece[] = [];
  const starts: number[] = [];
  let at = 0, count = 0;
  JOURNEY.forEach((chapter, n) => {
    starts.push(at);
    pieces.push({ kind: 'title', key: chapter.id, at, chapter, n });
    at += 1.15;
    chapter.stops.forEach((stop) => {
      const side = count % 2 ? 1 : -1;
      pieces.push({ kind: 'stop', key: stop.id, at, stop, n, side, lift: [-0.55, 0.35, 0.6, -0.4][count % 4] });
      count++;
      at += GAP[stop.shape];
    });
    at += 0.45;
  });
  pieces.push({ kind: 'end', key: 'end', at });
  return { pieces, starts, length: at };
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const BookLink = () => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Book Assessment — opens our booking system in a new tab"
    className="inline-flex items-center justify-center gap-3 min-h-14 px-8 rounded-2xl bg-teal-300 hover:bg-white text-slate-950 text-lg font-bold transition-colors"
  >
    <Calendar size={20} aria-hidden="true" /> Book Assessment <ExternalLink size={15} aria-hidden="true" />
  </a>
);

const SHAPE = { wide: 'aspect-[4/3]', tall: 'aspect-[4/5]', page: 'aspect-[9/16]' } as const;

const Card: React.FC<{ stop: Stop; load: boolean; flat?: boolean }> = ({ stop, load, flat }) => (
  <Link to={stop.to} aria-label={stop.note ? `${stop.title}, ${stop.note}` : stop.title} className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-[#06303a] shadow-[0_40px_80px_-30px_rgba(0,10,14,0.9)] ring-1 ring-white/25" draggable={false}>
    <span className={cn('block w-full', SHAPE[stop.shape])}>
      {load && <Photo src={stop.image} alt="" label={stop.title} loading={flat ? 'lazy' : 'eager'} objectPosition={stop.shape === 'page' ? '50% 0%' : '50% 25%'} />}
    </span>
    <span data-words="" className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4 text-white">
      <span className="min-w-0">
        <span className="block font-display text-lg sm:text-xl font-medium leading-tight">{stop.title}</span>
        {stop.note && <span className="mt-0.5 block text-sm text-teal-100">{stop.note}</span>}
      </span>
      <ArrowRight size={20} aria-hidden="true" className="shrink-0 text-teal-200 transition-transform group-hover:translate-x-1" />
    </span>
  </Link>
);

/** The same journey, laid out flat for anyone who asked for less movement. */
const FlatJourney: React.FC = () => (
  <section aria-label="Treatments, people and guides" className="sea-quiet rounded-[2rem] sm:rounded-[2.75rem] p-5 sm:p-10 xl:p-14 text-white space-y-14">
    {JOURNEY.map((c) => (
      <div key={c.id}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight">{c.heading}</h2>
          <Link to={c.all.to} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-base font-semibold underline decoration-teal-300/60 underline-offset-8">
            {c.all.label} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul role="list" className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 items-start">
          {c.stops.map((s) => <li key={s.id}><Card stop={s} load flat /></li>)}
        </ul>
      </div>
    ))}
  </section>
);

const FlyThrough: React.FC<{ still: boolean }> = ({ still }) => (still ? <FlatJourney /> : <Tunnel />);
export default FlyThrough;

const Tunnel: React.FC = () => {
  const { pieces, starts, length } = useMemo(layOut, []);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const after = useRef<HTMLSpanElement>(null);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  /** Everything the drawing loop reads. Kept out of React: it changes sixty times a second. */
  const view = useRef({ lens: 800, w: 1000, h: 800, cy: 400, travel: 1, place: 0, jump: true, held: -1 });
  const [chapter, setChapter] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const [size, setSize] = useState({ lens: 800, w: 1000 });

  // Reach from the menu to the far edge of the screen, whatever width the menu is.
  useLayoutEffect(() => {
    const el = section.current, box = stage.current;
    const page = el?.closest('main')?.parentElement;
    if (!el || !box || !page) return;
    const fit = () => {
      const pad = parseFloat(getComputedStyle(page).paddingLeft) || 0;
      const outer = page.getBoundingClientRect(), own = el.parentElement!.getBoundingClientRect();
      const w = document.documentElement.clientWidth - outer.left - pad;
      el.style.width = `${w}px`;
      el.style.marginLeft = `${outer.left + pad - own.left}px`;
      const h = box.offsetHeight, seen = window.innerHeight;
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--layout-header-height')) || 80;
      const lens = clamp(Math.min(seen, w * 1.5), 560, 1000);
      view.current = { ...view.current, lens, w, h, cy: (head + seen) / 2, travel: lens * length, jump: true };
      el.style.height = `${Math.round(lens * length * GEAR + h)}px`;
      setSize((s) => (s.lens === lens && s.w === w ? s : { lens, w }));
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(page);
    watch.observe(box);
    return () => watch.disconnect();
  }, [length]);

  /** Scroll the page so that a place along the tunnel is where you are. */
  const goTo = useCallback((at: number, behavior: ScrollBehavior) => {
    const el = section.current;
    if (!el) return;
    if (behavior === 'instant') view.current.jump = true;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + clamp(at, 0, length) * view.current.lens * GEAR, behavior });
  }, [length]);

  useEffect(() => {
    const el = section.current, box = stage.current, room = world.current;
    if (!el || !box || !room) return;
    let raf = 0, last = 0, gone = false, seen = false, speed = 0, roll = 0, shown = -1, ahead = 0;
    const eyeAt = { x: 0, y: 0, tx: 0, ty: 0 };
    let sea: TunnelHandle | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let drawnW = 0, drawnH = 0, litYet = false;

    const openSea = async () => {
      if (canvas) return;
      canvas = document.createElement('canvas');
      canvas.className = 'absolute inset-0 h-full w-full transition-opacity duration-700 opacity-0';
      canvas.setAttribute('aria-hidden', 'true');
      box.prepend(canvas);
      try {
        const { startTunnel } = await import('../../lib/tunnelEngine');
        if (gone || !canvas) return;
        sea = startTunnel(canvas, () => { sea = null; canvas?.classList.add('opacity-0'); });
      } catch { /* the painted sea behind it stays */ }
    };

    const frame = (now: number) => {
      raf = 0;
      if (gone) return;
      const v = view.current, dt = Math.min((now - last) / 1000, 0.3);
      last = now;
      const top = el.getBoundingClientRect().top;
      const want = clamp(-top / GEAR, 0, v.travel);
      const was = v.place;
      if (v.jump) { v.place = want; v.jump = false; } else v.place += (want - v.place) * (1 - Math.exp(-dt * 8.5));
      const rate = dt > 0 ? (v.place - was) / dt / v.lens : 0;
      speed += (clamp(Math.abs(rate) / 6, 0, 1) - speed) * 0.12;
      eyeAt.x += (eyeAt.tx - eyeAt.x) * 0.06;
      eyeAt.y += (eyeAt.ty - eyeAt.y) * 0.06;

      const P = v.lens, place = v.place, eye = place - P;
      const ax = Math.min(v.w * (v.w < 700 ? 0.3 : 0.34), 460), ay = Math.min(v.h * 0.26, 210);
      // Level out for the last panel: it is there to be read and pressed.
      const level = smooth(P * 0.4, P * 2, v.travel - place);
      roll += (Math.sin(eye * 0.00071) * 0.045 * (v.w < 700 ? 0.6 : 1) * level - roll) * 0.1;
      if (level === 0) roll *= 0.9;
      // A picture reached by keyboard is held square and still, with its outline clear all round.
      if (v.held >= 0) roll = 0;
      room.style.transform = `rotateZ(${(roll * 57.3).toFixed(3)}deg)`;

      pieces.forEach((piece, i) => {
        const node = nodes.current[i];
        if (!node) return;
        const d = P + piece.at * P - place;
        const near = piece.kind === 'title' ? 0.5 : piece.kind === 'end' ? 0.2 : 0.42;
        let show = d < P * 5.2 && d > P * near;
        let see = show ? (1 - smooth(P * 3.4, P * 5.2, d)) * smooth(P * near, P * (near + (piece.kind === 'title' ? 0.4 : 0.24)), d) : 0;
        if (piece.kind === 'end') see *= 1 - smooth(P * 1.7, P * 2.8, d);
        if (piece.kind === 'title') see *= 1 - smooth(P * 2, P * 3.2, d);
        // Pictures come out of the dark as their heading flies past, never behind its words.
        if (piece.kind === 'stop') see *= smooth((starts[piece.n] + 0.38) * P, (starts[piece.n] + 0.7) * P, place);
        show = see > 0.01;
        if (!show) {
          // Parked, but still in the page, so Tab and a screen reader can reach it.
          if (node.dataset.off !== '1') { node.dataset.off = '1'; node.style.opacity = '0'; node.style.pointerEvents = 'none'; node.style.transform = `translate(-50%,-50%) translateZ(${-P * 4}px)`; }
          return;
        }
        node.dataset.off = '0';
        const [bx, by] = bend(eye, d, ax, ay);
        let x = bx - eyeAt.x, y = by - eyeAt.y, z = P - d, ry = 0, rx = 0;
        if (piece.kind === 'end') { const off = clamp((d / P - 1) * 1.2, 0, 1); x *= off; y *= off; }
        if (piece.kind === 'stop') {
          const narrow = v.w < 700;
          const reach = piece.stop.shape === 'page' ? 0.25 : 0.235;
          // A phone has no room beside the next picture, so there they swing well clear.
          const aside = 1 + (narrow ? 5 : 1.5) * (1 - smooth(P * (narrow ? 0.52 : 0.45), P * 0.95, d));
          x += piece.side * v.w * (narrow ? 0.12 : reach) * aside;
          // A guide is tall: it keeps to the middle, clear of the buttons and the menu bar.
          y += piece.lift * v.h * (piece.stop.shape === 'page' ? 0.025 : narrow ? 0.13 : 0.1);
          // Hung on the wall in the distance, turning to face you as you arrive, and swinging wide as you pass.
          ry = -piece.side * (clamp((d / P - 1) * 26, -34, 38) + (narrow ? 2 : 7));
          rx = piece.lift * clamp((d / P - 1) * 5, -6, 7);
          if (v.held === i) {
            // Square, life size, wholly on screen and on whole pixels, so its outline is crisp.
            ry = 0; rx = 0;
            const wide = node.offsetWidth, high = node.offsetHeight, room = Math.max((v.w - wide) / 2 - 16, 0);
            x = Math.round(clamp(x, -room, room) + (v.w - wide) / 2) - (v.w - wide) / 2;
            y = Math.round(v.cy + y - high / 2) - v.cy + high / 2;
            if (Math.abs(d - P) < 8) z = 0;
          }
          // Words are there to be read or not there at all; never a faint smudge.
          const words = node.querySelector<HTMLElement>('[data-words]');
          if (words) words.style.visibility = see > 0.9 && d < P * 2.5 ? 'visible' : 'hidden';
        }
        node.style.opacity = see.toFixed(3);
        node.style.pointerEvents = see > 0.6 ? 'auto' : 'none';
        node.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
      });

      // The view opens out from a rounded window to the whole screen, and closes the same way.
      const open = Math.min(smooth(v.h * 0.75, 0, top), smooth(0, v.h * 0.75, el.getBoundingClientRect().bottom - v.h * 0.25));
      box.style.clipPath = open > 0.999 ? 'none' : `inset(0 ${((1 - open) * Math.min(v.w * 0.06, 90)).toFixed(1)}px round ${((1 - open) * 56).toFixed(1)}px)`;

      if (bar.current) bar.current.style.transform = `scaleX(${(place / v.travel).toFixed(4)})`;
      let here = 0;
      starts.forEach((s, n) => { if (place >= (s - 1.2) * P) here = n; });
      if (here !== shown) { shown = here; setChapter(here); }
      const reach = pieces.filter((x) => x.at * P < place + P * 5.5).length;
      if (reach > ahead) { ahead = reach; setLoaded(reach); }

      if (sea) {
        if (drawnW !== v.w || drawnH !== v.h) { sea.resize(v.w, v.h); drawnW = v.w; drawnH = v.h; }
        const between = smooth((starts[1] - 0.9) * P, starts[1] * P, place) + smooth((starts[2] - 0.9) * P, starts[2] * P, place);
        const lit = sea.draw({ eye, lens: P, cx: v.w / 2, cy: v.cy, nudgeX: eyeAt.x, nudgeY: eyeAt.y, roll, speed, mood: between, bendX: ax, bendY: ay, radius: Math.max(v.w * 0.56, v.h * 0.5) }, now / 1000 % 1000);
        if (lit && !litYet) { litYet = true; canvas?.classList.remove('opacity-0'); }
      }
      if (seen) raf = requestAnimationFrame(frame);
    };

    const run = () => { if (!raf && seen && !gone) { last = performance.now(); sea?.wake(); raf = requestAnimationFrame(frame); } };
    // Nothing is drawn or fetched until the tunnel is close, and it all stops when it has gone by.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); void openSea(); setLoaded((n) => Math.max(n, 5)); } }, { rootMargin: '700px 0px' });
    const onScreen = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) { view.current.jump = true; run(); }
    });
    near.observe(el);
    onScreen.observe(el);
    const hidden = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else run(); };
    document.addEventListener('visibilitychange', hidden);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = box.getBoundingClientRect();
      eyeAt.tx = ((e.clientX - r.left) / r.width - 0.5) * 70;
      eyeAt.ty = ((e.clientY - r.top) / r.height - 0.5) * 44;
    };
    box.addEventListener('pointermove', move);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      onScreen.disconnect();
      document.removeEventListener('visibilitychange', hidden);
      box.removeEventListener('pointermove', move);
      sea?.destroy();
      canvas?.remove();
    };
  }, [pieces, starts]);

  const narrow = size.w < 700;
  const widths = {
    wide: narrow ? size.w * 0.74 : Math.min(size.w * 0.36, size.lens * 0.56),
    tall: narrow ? size.w * 0.62 : Math.min(size.w * 0.29, size.lens * 0.41),
    page: narrow ? Math.min(size.w * 0.5, size.lens * 0.26) : Math.min(size.w * 0.23, size.lens * 0.28),
  };
  /** Tabbing to a picture flies you to it, there and then. */
  const arrive = (at: number, i: number) => (e: React.FocusEvent) => {
    if (!(e.target as HTMLElement).matches(':focus-visible')) return;
    view.current.held = i;
    goTo(at, 'instant');
  };

  return (
    <section ref={section} aria-label="Fly through the treatments, the team and the guides" className="relative print:hidden" style={{ height: '640vh' }}>
      <div ref={stage} className="sticky top-0 h-lvh overflow-clip bg-[radial-gradient(60%_60%_at_50%_50%,#0c5966_0%,#07333d_55%,#031c23_100%)] text-white">
        <div className="pointer-events-none absolute inset-0" style={{ perspective: `${size.lens}px`, perspectiveOrigin: `50% ${view.current.cy}px` }}>
          <div ref={world} className="absolute inset-0 [transform-style:preserve-3d]" style={{ transformOrigin: `50% ${view.current.cy}px` }}>
            {pieces.map((piece, i) => (
              <div
                key={piece.key}
                ref={(n) => { nodes.current[i] = n; }}
                onFocus={arrive(piece.at, i)}
                onBlur={() => { view.current.held = -1; }}
                className="absolute left-1/2 opacity-0 will-change-transform"
                style={{ top: view.current.cy, width: piece.kind === 'stop' ? widths[piece.stop.shape] : Math.min(size.w * 0.9, 900), transform: 'translate(-50%,-50%)' }}
              >
                {piece.kind === 'stop' && <Card stop={piece.stop} load={i < loaded} />}
                {piece.kind === 'title' && (
                  <div className="text-center [text-shadow:0_2px_24px_rgba(2,24,30,0.85)]">
                    <h2 className="font-display font-medium tracking-tight leading-[0.98] text-[clamp(2.5rem,9vw,6.5rem)]">{piece.chapter.heading}</h2>
                    {piece.n === 0 && (
                      <p className="mt-6 inline-flex items-center gap-3 text-lg sm:text-2xl font-medium"><ChevronsDown aria-hidden="true" className="text-teal-200" /> Keep scrolling to fly through</p>
                    )}
                  </div>
                )}
                {piece.kind === 'end' && (
                  <div className="rounded-[2rem] bg-[#06303a] p-7 sm:p-12 text-center ring-1 ring-white/20 shadow-[0_50px_120px_-30px_rgba(0,10,14,0.95)]">
                    <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-tight">Ready when you are.</h2>
                    <div className="mt-8 flex justify-center"><BookLink /></div>
                    <p className="mt-2 text-sm text-slate-200">Opens our booking system in a new tab</p>
                    <ul role="list" className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-1">
                      {JOURNEY.map((c) => (
                        <li key={c.id}><Link to={c.all.to} className="inline-flex min-h-11 items-center rounded-lg px-1 text-base font-semibold underline decoration-teal-300/60 underline-offset-8">{c.all.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Where you are, and the way out. Under the header on a phone (the menu bar has the bottom), at the foot on a computer. */}
        <nav aria-label="Fly-through" className="absolute inset-x-0 z-10 flex justify-center px-3 top-[calc(var(--layout-header-height)+0.75rem)] lg:top-auto lg:bottom-[calc(100lvh-100svh+1.5rem)]">
          <div className="relative flex max-w-full items-center gap-1 overflow-hidden rounded-2xl bg-[#042a33] p-1.5 ring-1 ring-white/20 shadow-xl">
            {JOURNEY.map((c, n) => (
              <button
                key={c.id}
                type="button"
                aria-current={n === chapter ? 'step' : undefined}
                onClick={() => goTo(starts[n], 'smooth')}
                className={cn('focus-inset min-h-11 rounded-xl px-3 sm:px-5 text-sm sm:text-base font-semibold transition-colors', n === chapter ? 'bg-teal-300 text-slate-950' : 'text-white hover:bg-white/10')}
              >
                {c.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => { after.current?.focus({ preventScroll: true }); after.current?.scrollIntoView({ block: 'start', behavior: 'instant' }); }}
              className="focus-inset min-h-11 rounded-xl px-3 sm:px-5 text-sm sm:text-base font-semibold text-teal-100 hover:bg-white/10"
            >
              Skip
              <span className="sr-only"> the fly-through</span>
            </button>
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10"><span ref={bar} className="block h-full origin-left scale-x-0 bg-teal-300" /></span>
          </div>
        </nav>
      </div>
      <span ref={after} tabIndex={-1} className="absolute bottom-0 left-0 h-px w-px scroll-mt-24 outline-none" />
    </section>
  );
};
