import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import type { BodyPlace } from '../data/painMap';
import type { BodyHandle, BodyView } from '../lib/bodyEngine';

export interface BodyStageProps {
  /** Places filled in and warmed. */
  lit?: readonly BodyPlace[];
  /** The place the view travels to; null is the whole figure. */
  look?: BodyPlace | null;
  /** The view when no one place is being looked at. */
  home: BodyView;
  /** Less movement asked for, by any of the site's routes. */
  still: boolean;
  ribbon?: boolean;
  headroom?: number;
  /** How far across the picture the figure stands: 0 the left edge, 1 the right. */
  centre?: () => number;
  /** A breath to follow, 0 out to 1 in, read each frame; null when none is. */
  breathing?: () => number | null;
  /** Degrees the head is turned, to the figure's left (+) or right (-). */
  headTurn?: number;
  /** Degrees the head is bent, looking down (+). */
  headNod?: number;
  onAnchors?: (xy: Float32Array) => void;
  /** Told once whether the live figure is showing, or its still picture instead. */
  onState?: (state: 'live' | 'picture') => void;
  className?: string;
}

const NONE: readonly BodyPlace[] = [];

/**
 * The clinic's 3D figure, by itself: a picture with nothing to press. Pages put
 * their own words and buttons around it. It loads after the page has settled,
 * and a device that cannot draw it gets a still photograph of it instead.
 */
const BodyStage: React.FC<BodyStageProps> = ({ lit = NONE, look = null, home, still, ribbon = true, headroom = 0, centre, breathing, headTurn = 0, headNod = 0, onAnchors, onState, className }) => {
  const holder = useRef<HTMLDivElement>(null);
  const engine = useRef<BodyHandle | null>(null);
  const [state, setState] = useState<'waiting' | 'live' | 'picture'>('waiting');
  const latest = useRef({ lit, look, home, still, headroom, centre, breathing, headTurn, headNod, onAnchors, onState });
  latest.current = { lit, look, home, still, headroom, centre, breathing, headTurn, headNod, onAnchors, onState };

  useEffect(() => {
    let gone = false;
    let idle = 0;
    const box = holder.current;
    if (!box) return;
    // A fresh canvas each time: once a drawing surface is let go it cannot be reused.
    const canvas = document.createElement('canvas');
    canvas.className = 'absolute inset-0 w-full h-full';
    canvas.setAttribute('aria-hidden', 'true');
    box.appendChild(canvas);
    const now = (s: 'live' | 'picture') => { if (!gone) { setState(s); latest.current.onState?.(s); } };
    const usePicture = () => now('picture');
    // A download that stalls must not leave a hole: the picture stands in until the figure arrives.
    let waiting = 0;
    canvas.addEventListener('body-lost', usePicture);

    const begin = async () => {
      waiting = window.setTimeout(usePicture, 6000);
      try {
        const { startBody } = await import('../lib/bodyEngine');
        if (gone) return;
        const handle = await startBody(canvas, {
          still: latest.current.still,
          ribbon,
          home: () => latest.current.home,
          headroom: () => latest.current.headroom,
          centre: () => latest.current.centre?.() ?? 0.5,
          breathing: () => latest.current.breathing?.() ?? null,
          onAnchors: (xy) => latest.current.onAnchors?.(xy),
        });
        if (gone) { handle.destroy(); return; }
        engine.current = handle;
        handle.show(latest.current.lit, latest.current.look);
        handle.setHead(latest.current.headTurn, latest.current.headNod);
        window.clearTimeout(waiting);
        now('live');
      } catch {
        window.clearTimeout(waiting);
        usePicture();
      }
    };
    // Nothing is fetched until the figure is nearly on screen, and the page has settled.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      idle = window.requestIdleCallback ? window.requestIdleCallback(begin, { timeout: 1200 }) : window.setTimeout(begin, 250);
    }, { rootMargin: '300px' });
    near.observe(box);

    return () => {
      gone = true;
      window.clearTimeout(waiting);
      near.disconnect();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      canvas.removeEventListener('body-lost', usePicture);
      engine.current?.destroy();
      engine.current = null;
      canvas.remove();
    };
  }, [ribbon]);

  const litKey = lit.join();
  useEffect(() => { engine.current?.show(latest.current.lit, look); }, [litKey, look]);
  useEffect(() => { engine.current?.setStill(still); }, [still]);
  useEffect(() => { engine.current?.setHead(headTurn, headNod); }, [headTurn, headNod]);

  /* Turns a little towards the pointer. A finger only scrolls, so touch is left alone. */
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !holder.current) return;
      const r = holder.current.getBoundingClientRect();
      engine.current?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  return (
    <div className={cn('absolute inset-0', className)} aria-hidden="true">
      <div ref={holder} className={cn('absolute inset-0 transition-opacity duration-700', state === 'live' ? 'opacity-100' : 'opacity-0')} />
      {state === 'picture' && <img src="/images/body-still.webp" alt="" className="absolute inset-0 w-full h-full object-contain object-bottom" />}
    </div>
  );
};

export default BodyStage;
