import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import BodyStage from './BodyStage';
import { BODY_CREDIT } from '../constants';
import { BODY_PLACES, PAIN_MAP, type BodyPlace } from '../data/painMap';
import type { BodyView } from '../lib/bodyEngine';

interface HeroBodyProps {
  place: BodyPlace | null;
  onPlace: (place: BodyPlace | null) => void;
  /** Less movement asked for, by any of the site's three routes. */
  still: boolean;
  /** id of the card that shows the answer. */
  answerId: string;
  className?: string;
}

/** Names stand in two columns, each on the side of the body its marker is on. */
const LEFT: BodyPlace[] = ['jaw', 'shoulders', 'tummy', 'hips', 'hands', 'feet'];
const HOME: BodyView = { at: [0, -0.1, 0], tall: 30.5, yaw: -0.62 };

/**
 * The clinic's figure with twelve places on it you can press.
 *
 * The places are ordinary buttons beside the picture, so they work with a
 * keyboard, a screen reader, and on a device that cannot draw the figure at
 * all. With a mouse or finger the bones themselves can be pressed too.
 */
const HeroBody: React.FC<HeroBodyProps> = ({ place, onPlace, still, answerId, className }) => {
  const stage = useRef<HTMLDivElement>(null);
  const names = useRef<(HTMLButtonElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const spots = useRef<Float32Array | null>(null);
  const edges = useRef<number[]>([]);
  const [live, setLive] = useState(false);

  /* Where each line leaves its name. Measured only when the size changes, never while moving. */
  const measure = useCallback(() => {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return;
    edges.current = BODY_PLACES.flatMap((id, i) => {
      const r = names.current[i]?.getBoundingClientRect();
      return r ? [LEFT.includes(id) ? r.right - box.left : r.left - box.left, r.top + r.height / 2 - box.top] : [0, 0];
    });
  }, []);
  useEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    if (stage.current) watch.observe(stage.current);
    names.current.forEach((el) => el && watch.observe(el));
    return () => watch.disconnect();
  }, [measure]);

  const follow = useCallback((xy: Float32Array) => {
    spots.current = xy;
    const h = stage.current?.clientHeight ?? 0;
    const e = edges.current;
    BODY_PLACES.forEach((_, i) => {
      const x = xy[i * 2].toFixed(1);
      // legs run on below the picture: their lines point down the way to them
      const y = Math.min(xy[i * 2 + 1], h - 40).toFixed(1);
      const line = lines.current[i];
      const dot = dots.current[i];
      if (line) { line.setAttribute('x1', String(e[i * 2])); line.setAttribute('y1', String(e[i * 2 + 1])); line.setAttribute('x2', x); line.setAttribute('y2', y); }
      if (dot) { dot.setAttribute('cx', x); dot.setAttribute('cy', y); }
    });
  }, []);

  /** A press on the bones chooses the nearest place. */
  const press = (e: React.MouseEvent<HTMLDivElement>) => {
    const xy = spots.current;
    if (!xy || place) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    let best = -1;
    let near = Math.max(46, r.width * 0.12);
    BODY_PLACES.forEach((_, i) => { const d = Math.hypot(xy[i * 2] - x, Math.min(xy[i * 2 + 1], r.height - 40) - y); if (d < near) { near = d; best = i; } });
    if (best >= 0) onPlace(BODY_PLACES[best]);
  };

  return (
    <div ref={stage} className={cn('relative', className)}>
      <div className="body-stage absolute inset-0" onClick={press}>
        <BodyStage lit={place ? [place] : undefined} look={place} home={HOME} still={still} headroom={place ? 24 : 58} onAnchors={follow} onState={(s) => { measure(); setLive(s === 'live'); }} />
      </div>
      <svg aria-hidden="true" className={cn('absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500', live && !place ? 'opacity-100' : 'opacity-0')}>
        {BODY_PLACES.map((id, i) => (
          <React.Fragment key={id}>
            <line ref={(el) => { lines.current[i] = el; }} stroke="white" strokeOpacity="0.5" strokeWidth="1" />
            <circle ref={(el) => { dots.current[i] = el; }} r="5" fill="white" stroke="#5eead4" strokeWidth="2.5" />
          </React.Fragment>
        ))}
      </svg>
      <div role="group" aria-label="Where does it hurt? Choose a place" className="contents">
        {PAIN_MAP.map(({ id, label }, i) => {
          const chosen = place === id;
          const left = LEFT.includes(id);
          const row = left ? LEFT.indexOf(id) : BODY_PLACES.filter((p) => !LEFT.includes(p)).indexOf(id);
          return (
            <button
              key={id}
              ref={(el) => { names.current[i] = el; }}
              type="button"
              aria-expanded={chosen}
              aria-controls={answerId}
              onClick={() => onPlace(chosen ? null : id)}
              className={cn(
                'absolute min-h-11 px-3 sm:px-4 rounded-full border text-sm sm:text-[0.9375rem] font-semibold whitespace-nowrap transition-colors duration-300',
                left ? 'left-2 sm:left-4 xl:left-6' : 'right-2 sm:right-4',
                place && 'max-xl:hidden',
                chosen ? 'bg-[#ffd9cb] border-[#ffd9cb] text-slate-950' : 'bg-slate-950/70 border-white/25 text-white hover:bg-slate-950 hover:border-[#ffb59c]',
              )}
              style={{ top: `calc(4.75rem + (100% - 9.25rem) * ${(row + (left ? 0.5 : 0)) / 5.5})` }}
            >
              {label}
            </button>
          );
        })}
      </div>
      {place && (
        <button type="button" onClick={() => onPlace(null)} className="xl:hidden absolute left-3 top-3 min-h-11 pl-3 pr-4 rounded-full border border-white/25 bg-slate-950/70 text-white text-sm font-semibold inline-flex items-center gap-2">
          <ArrowLeft size={18} aria-hidden="true" /> Whole body
        </button>
      )}
      <p className="absolute inset-x-0 -bottom-2 text-center text-xs text-teal-50">
        Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D, CC BY 4.0</a>
      </p>
    </div>
  );
};

export default HeroBody;
