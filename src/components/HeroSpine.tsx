import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { PAIN_MAP, type SpineRegion } from '../data/painMap';
import type { SpineHandle } from '../lib/spineEngine';

interface HeroSpineProps {
  region: SpineRegion | null;
  onRegion: (region: SpineRegion | null) => void;
  /** Less movement asked for, by any of the site's three routes. */
  still: boolean;
  /** id of the card that shows the answer. */
  answerId: string;
  className?: string;
}

/* Where each point sits before (or without) the live picture: percent down the
   spine. The picture's own measurements take over as soon as it is drawn. */
const FALLBACK: Record<SpineRegion, number> = { head: 7, neck: 16, shoulders: 32, back: 66, hips: 80, feet: 93 };

/**
 * The spine of light, with six places on it you can press.
 *
 * The places are ordinary buttons laid over the picture, so they work with a
 * keyboard, a screen reader, and on a device that cannot draw the picture at
 * all - which gets a still photograph of it instead.
 */
const HeroSpine: React.FC<HeroSpineProps> = ({ region, onRegion, still, answerId, className }) => {
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const points = useRef<(HTMLButtonElement | null)[]>([]);
  const engine = useRef<SpineHandle | null>(null);
  const [state, setState] = useState<'waiting' | 'live' | 'picture'>('waiting');
  const latest = useRef({ still, region });
  latest.current = { still, region };

  useEffect(() => {
    let gone = false;
    const box = holder.current;
    if (!box) return;
    // A fresh canvas each time: once a drawing surface is let go it cannot be reused.
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 w-full h-full';
    canvas.setAttribute('aria-hidden', 'true');
    box.appendChild(canvas);
    const usePicture = () => { if (!gone) setState('picture'); };
    canvas.addEventListener('spine-lost', usePicture);

    const begin = async () => {
      try {
        const { startSpine } = await import('../lib/spineEngine');
        if (gone) return;
        const handle = await startSpine(canvas, {
          still: latest.current.still,
          centre: () => (canvas.clientWidth < 520 ? 0.34 : 0.4),
          headroom: () => 62,
          onAnchors: (xy) => {
            points.current.forEach((el, i) => {
              if (el) el.style.transform = `translate(${xy[i * 2].toFixed(1)}px, ${xy[i * 2 + 1].toFixed(1)}px) translateY(-50%)`;
            });
          },
        });
        if (gone) { handle.destroy(); return; }
        engine.current = handle;
        handle.setRegion(latest.current.region);
        setState('live');
      } catch {
        usePicture();
      }
    };
    // The words and the Book button first; the picture once the page has settled.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(begin, { timeout: 1200 })
      : window.setTimeout(begin, 250);

    return () => {
      gone = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
      canvas.removeEventListener('spine-lost', usePicture);
      engine.current?.destroy();
      engine.current = null;
      canvas.remove();
    };
  }, []);

  useEffect(() => { engine.current?.setRegion(region); }, [region]);
  useEffect(() => { engine.current?.setStill(still); }, [still]);

  /* Turns a little towards the pointer. A finger only scrolls, so touch is left alone. */
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !stage.current) return;
      const r = stage.current.getBoundingClientRect();
      engine.current?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  return (
    <div ref={stage} className={cn('relative', className)}>
      <div ref={holder} className={cn('spine-stage absolute inset-0 transition-opacity duration-700', state === 'live' ? 'opacity-100' : 'opacity-0')} />
      {state === 'picture' && (
        <img src="/images/spine-still.webp" alt="" className="absolute inset-0 w-full h-full object-contain object-[30%_50%]" />
      )}
      <div role="group" aria-label="Where does it hurt? Choose a place" className={cn('transition-opacity duration-700 delay-300', state === 'waiting' ? 'opacity-0' : 'opacity-100')}>
        {PAIN_MAP.map((place, i) => {
          const chosen = region === place.id;
          return (
            <button
              key={place.id}
              ref={(el) => { points.current[i] = el; }}
              type="button"
              aria-expanded={chosen}
              aria-controls={answerId}
              onClick={() => onRegion(chosen ? null : place.id)}
              className="group/point absolute left-0 top-0 -ml-3 pl-3 flex items-center min-h-11 pr-1 text-left rounded-full"
              style={{ transform: `translate(40cqw, ${FALLBACK[place.id]}cqh) translateY(-50%)` }}
            >
              {/* the point on the bone */}
              <span aria-hidden="true" className={cn('relative -ml-2 w-4 h-4 shrink-0 rounded-full border-2 transition-colors duration-300', chosen ? 'bg-[#ff9a78] border-white' : 'bg-white/90 border-teal-300 group-hover/point:bg-[#ff9a78] group-hover/point:border-white')} />
              {/* the line out to its name */}
              <span aria-hidden="true" className={cn('h-px w-10 sm:w-16 transition-colors duration-300', chosen ? 'bg-[#ffb59c]' : 'bg-white/45 group-hover/point:bg-[#ffb59c]')} />
              <span className={cn('px-3.5 py-2 rounded-full text-sm sm:text-[0.9375rem] font-semibold whitespace-nowrap border transition-colors duration-300', chosen ? 'bg-[#ffd9cb] border-[#ffd9cb] text-slate-950' : 'bg-slate-950/70 border-white/25 text-white group-hover/point:bg-slate-950 group-hover/point:border-[#ffb59c]')}>
                {place.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroSpine;
