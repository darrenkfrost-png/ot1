import React, { useEffect, useRef, useState } from 'react';
import { Play, Square } from 'lucide-react';
import BodyStage from './BodyStage';
import { useCalm } from '../hooks/useCalm';
import { BODY_CREDIT } from '../constants';
import { cn } from '../lib/utils';
import type { BodyView } from '../lib/bodyEngine';

const RIBS: BodyView = { at: [0, 0.4, 0], tall: 17.5, yaw: -0.3 };
/** Seconds breathing in, then out. A pace to follow, not a treatment: say nothing here about what it cures. */
const IN = 4;
const OUT = 6;
const MINUTES = [1, 3, 5] as const;

/**
 * A slow breath to follow. The ribs of the clinic's own figure open as you
 * breathe in and settle as you breathe out. Nothing is measured, saved or sent. With less
 * movement asked for, the words and the count do the work and the bones stay still.
 */
const SlowBreath: React.FC<{ className?: string }> = ({ className }) => {
  const calm = useCalm();
  const [minutes, setMinutes] = useState<(typeof MINUTES)[number]>(1);
  /** Whole seconds since Start; null when it is not running. */
  const [at, setAt] = useState<number | null>(null);
  const [says, setSays] = useState('');
  const began = useRef(0);
  const running = at !== null;
  const total = minutes * 60;

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      const s = Math.floor((performance.now() - began.current) / 1000);
      // Always ends on a full breath out.
      if (s >= total) { setAt(null); setSays('Finished. Well done.'); } else setAt(s);
    }, 200);
    return () => window.clearInterval(t);
  }, [running, total]);

  const start = () => { began.current = performance.now(); setAt(0); setSays(`Started. Breathe in for ${IN} seconds, and out for ${OUT}.`); };
  const stop = () => { setAt(null); setSays('Stopped.'); };

  const beat = (at ?? 0) % (IN + OUT);
  const inward = running && beat < IN;
  const count = inward ? beat + 1 : beat - IN + 1;
  const left = total - (at ?? 0);
  /** Where the breath is, 0 out to 1 in, for the figure to follow. */
  const live = useRef(false);
  live.current = running;
  const [breathing] = useState(() => () => {
    if (!live.current) return null;
    const t = ((performance.now() - began.current) / 1000) % (IN + OUT);
    return t < IN ? 0.5 - 0.5 * Math.cos((Math.PI * t) / IN) : 0.5 + 0.5 * Math.cos((Math.PI * (t - IN)) / OUT);
  });
  const swell = { transitionDuration: `${running ? (inward ? IN : OUT) : 1}s` };

  return (
    <section aria-labelledby="slow-breath" data-breath={running ? (inward ? 'in' : 'out') : 'still'} className={cn('sea-quiet relative flex min-h-[27rem] flex-col overflow-hidden rounded-[1.5rem] text-white', className)}>
      <div aria-hidden="true" style={swell} className={cn('absolute left-1/2 top-[38%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,176,140,0.5),rgba(255,140,100,0.16)_45%,transparent_70%)] transition-[opacity,scale] ease-in-out', running ? 'opacity-100' : 'opacity-0', !calm && (inward ? 'scale-125' : 'scale-75'))} />
      <div aria-hidden="true" className="absolute inset-x-0 top-9 bottom-28">
        <div className="body-stage absolute inset-0 [--stage-top:3.5rem]">
          <BodyStage home={RIBS} still={calm} ribbon={false} breathing={breathing} />
        </div>
      </div>
      <div className="relative bg-gradient-to-b from-[#052c35] via-[#052c35]/80 to-transparent p-5 pb-9">
        <h4 id="slow-breath" className="text-lg font-semibold">Breathe with the picture</h4>
      </div>
      <div className="relative mt-auto bg-gradient-to-t from-[#052c35] via-[#052c35]/90 to-transparent px-5 pb-4 pt-16">
        {/* A div, not a paragraph: the read-aloud button looks for paragraphs and sat on top of the count. */}
        <div aria-hidden="true" className="min-h-9 text-2xl font-display font-medium">
          {running ? <>{inward ? 'Breathe in' : 'Breathe out'} <span className="tabular-nums text-[#ffd9cb]">{count}</span></> : `In for ${IN}, out for ${OUT}`}
        </div>
        <p role="status" className="sr-only">{says}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={running ? stop : start} className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#ffffff] px-5 text-base font-bold text-[#0a3f4b] transition-colors hover:bg-[#d9f2ee]">
            {running ? <><Square size={16} className="fill-current" aria-hidden="true" /> Stop</> : <><Play size={16} className="fill-current" aria-hidden="true" /> Start</>}
          </button>
          {running ? (
            <span className="px-2 text-base tabular-nums text-slate-100">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} left</span>
          ) : (
            <div role="group" aria-label="How many minutes" className="flex gap-1.5">
              {MINUTES.map((m) => (
                <button key={m} type="button" aria-pressed={minutes === m} onClick={() => setMinutes(m)} className={cn('min-h-12 min-w-12 rounded-2xl border px-3 text-[0.9375rem] font-semibold transition-colors', minutes === m ? 'border-[#ffd9cb] bg-[#ffd9cb] text-slate-950' : 'border-white/30 bg-slate-950/60 text-white hover:bg-slate-950')}>
                  {m} min
                </button>
              ))}
            </div>
          )}
        </div>
        <p className="mt-3 text-sm text-slate-100">Go at your own pace if this one does not suit you, and stop if you feel light-headed.</p>
        <p className="mt-1 text-xs text-teal-50">
          Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D, CC BY 4.0</a>
        </p>
      </div>
    </section>
  );
};

export default SlowBreath;
