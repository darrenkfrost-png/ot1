import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES, isWideGuide, smallImage } from '../data/images';
import { GUIDE_PLACES, GUIDE_TOPICS } from '../data/guideTopics';
import { useCalm } from '../hooks/useCalm';
import { cn } from '../lib/utils';

/*
 * THE GUIDE SHELF. The clinic's own illustrated guides, standing in a curve you
 * can spin: drag or swipe it, press one at the side, use the arrows, or jump to
 * a part of the body. The one in front opens in the guide viewer.
 *
 * - It is a ring, so there is always one either side.
 * - Only the front guide and the buttons can be reached with Tab. The ones at
 *   the side do nothing the arrows do not, so they are not 37 extra stops.
 * - Only guides near the front are in the page, so 38 pictures never load at once.
 * - Up and down still scrolls the page under a thumb (touch-action: pan-y).
 * - Less movement asked for: it changes from one guide to the next at once.
 */

const GUIDES = GALLERY_IMAGES.map((src) => ({ src, title: GUIDE_TOPICS[src] })).filter((g): g is { src: string; title: string } => Boolean(g.title));
const PLACES = GUIDE_PLACES.map(({ label, words }) => ({ label, first: GUIDES.findIndex((g) => words.test(g.title)) })).filter((p) => p.first >= 0);
const COUNT = GUIDES.length;
/** How many stand either side of the front one. */
const EACH_SIDE = 4;

/** The shelf is a ring: after the last guide comes the first. */
const round = (v: number) => ((v % COUNT) + COUNT) % COUNT;
/** The short way round from the front to guide `i`. */
const away = (i: number, now: number) => round(i - now + COUNT / 2) - COUNT / 2;
/** Where the shelf was left, so Back from a guide returns to it. */
let leftAt = 0;
/** The address that opens one guide in the viewer. */
const opens = (src: string) => `/gallery?guide=${src.replace(/^.*gallery-|\.webp$/g, '')}`;

/** Where a guide stands when it is `off` places from the front. */
function stand(off: number): React.CSSProperties {
  const side = Math.sign(off), far = Math.abs(off), near = Math.min(far, 1);
  return {
    transform: `translate(-50%, -50%) translateX(${side * (near * 80 + Math.max(0, far - 1) * 47)}%) translateZ(${-near * 170 - Math.max(0, far - 1) * 60}px) rotateY(${-side * near * 48}deg)`,
    zIndex: 50 - Math.round(far * 2),
    opacity: far > EACH_SIDE - 0.5 ? 0 : 1,
  };
}

const GuideShelf: React.FC = () => {
  const calm = useCalm();
  const [at, setAt] = useState(leftAt);
  /** Set while a finger or the mouse is holding the shelf: how far it has been pulled, in guides. */
  const [pull, setPull] = useState<number | null>(null);
  const hand = useRef<{ x: number; y: number; from: number; id: number; moved: boolean; last: number; when: number; speed: number } | null>(null);
  const dragged = useRef(false);
  const stage = useRef<HTMLDivElement>(null);
  const front = GUIDES[at];
  const now = pull ?? at;

  const go = useCallback((to: number) => setAt(round(to)), []);
  useEffect(() => { leftAt = at; }, [at]);
  // On a phone the choices sit below the shelf, so choosing one brings the shelf back into view.
  const jump = (to: number) => {
    go(to);
    const r = stage.current?.getBoundingClientRect();
    if (r && (r.top < 70 || r.bottom > window.innerHeight)) stage.current?.scrollIntoView({ block: 'center', behavior: calm ? 'instant' : 'smooth' });
  };

  // The next few are fetched as the shelf turns, so a guide does not arrive blank.
  useEffect(() => {
    for (const n of [at + EACH_SIDE + 1, at + EACH_SIDE + 2]) new Image().src = smallImage(GUIDES[round(n)].src);
  }, [at]);

  const width = () => (stage.current?.querySelector<HTMLElement>('[data-guide]')?.offsetWidth ?? 220) * 0.8;
  const grab = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    dragged.current = false;
    hand.current = { x: e.clientX, y: e.clientY, from: at, id: e.pointerId, moved: false, last: e.clientX, when: e.timeStamp, speed: 0 };
  };
  const move = (e: React.PointerEvent) => {
    const h = hand.current;
    if (!h || h.id !== e.pointerId) return;
    if (!h.moved && Math.abs(e.clientX - h.x) < 8) return;
    if (!h.moved) { h.moved = true; dragged.current = true; stage.current?.setPointerCapture(h.id); }
    const dt = e.timeStamp - h.when;
    if (dt > 0) { h.speed = 0.6 * h.speed + 0.4 * ((e.clientX - h.last) / dt); h.last = e.clientX; h.when = e.timeStamp; }
    setPull(h.from - (e.clientX - h.x) / width());
  };
  const letGo = (e: React.PointerEvent) => {
    const h = hand.current;
    hand.current = null;
    if (!h?.moved) return;
    // A flick carries on for a few guides; a slow pull stops where it was left.
    const throwOn = e.type === 'pointerup' && e.timeStamp - h.when < 80 ? -h.speed * 2.2 : 0;
    go(Math.round(h.from - (e.clientX - h.x) / width() + throwOn));
    setPull(null);
  };
  const keys = (e: React.KeyboardEvent) => {
    const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: COUNT - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to);
  };

  const arrow = 'grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/30 bg-slate-950/45 text-white transition-colors hover:bg-slate-950/70';

  return (
    <div className="guide-shelf hero-sea sea-top relative isolate overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] text-white py-6 sm:py-8" onKeyDown={keys}>
      <div
        ref={stage}
        data-pulling={pull !== null || undefined}
        className="relative h-[21rem] sm:h-[25rem] touch-pan-y select-none cursor-grab data-pulling:cursor-grabbing [perspective:1100px]"
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}
      >
        <div aria-hidden="true" className="absolute inset-x-[12%] bottom-0 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgba(165,240,238,0.38),transparent)]" />
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {GUIDES.map(({ src, title }, i) => {
            const off = away(i, now);
            if (Math.abs(off) > EACH_SIDE + 0.5) return null;
            const wide = isWideGuide(src);
            const isFront = i === at && pull === null;
            const shape = cn(
              'absolute left-1/2 top-1/2 block overflow-hidden rounded-xl bg-white shadow-[0_30px_50px_-20px_rgba(1,18,23,0.9)] ring-1 ring-white/40',
              wide ? 'w-[17rem] sm:w-[22rem] aspect-[16/9]' : 'w-[10.6rem] sm:w-[12.8rem] aspect-[9/16]',
              pull === null && !calm && 'transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            );
            const picture = (
              <>
                <img src={smallImage(src)} alt="" draggable={false} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span aria-hidden="true" className="absolute inset-0 bg-[#042f39] transition-opacity duration-500" style={{ opacity: Math.min(0.62, Math.abs(off) * 0.24) }} />
              </>
            );
            return isFront ? (
              <Link key={src} data-guide data-front to={opens(src)} aria-label={`Open the guide: ${title}`} className={shape} style={stand(off)}>{picture}</Link>
            ) : (
              <div key={src} data-guide aria-hidden="true" onClick={() => go(i)} className={cn(shape, 'cursor-pointer')} style={stand(off)}>{picture}</div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 px-4 sm:px-8">
        <button type="button" aria-label="Previous guide" onClick={() => go(at - 1)} className={arrow}><ChevronLeft size={22} aria-hidden="true" /></button>
        <div className="min-w-0 text-center" role="status">
          <p className="min-h-[3.4rem] text-lg sm:text-xl font-display font-medium leading-snug text-balance grid place-items-center">{front.title}</p>
          <p className="mt-1 text-sm text-slate-100">Guide {at + 1} of {COUNT}</p>
        </div>
        <button type="button" aria-label="Next guide" onClick={() => go(at + 1)} className={arrow}><ChevronRight size={22} aria-hidden="true" /></button>
      </div>

      <div className="mt-5 flex justify-center px-4">
        <Link to={opens(front.src)} className="inline-flex min-h-13 items-center gap-2 rounded-2xl bg-[#ffffff] px-6 text-base font-bold text-[#06343f] shadow-lg">
          Read this guide <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <div role="group" aria-label="Jump to guides about" className="mt-6 flex flex-wrap justify-center gap-2 px-4 sm:px-8">
        {PLACES.map(({ label, first }) => (
          <button key={label} type="button" onClick={() => jump(first)} className="min-h-11 rounded-full border border-white/25 bg-slate-950/45 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-950/70">{label}</button>
        ))}
      </div>
    </div>
  );
};

export default GuideShelf;
