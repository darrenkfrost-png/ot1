import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import { useCalm } from '../hooks/useCalm';
import { cn } from '../lib/utils';

/**
 * 180, standing in the sea: made by scripts/pictures/door-number.py. The water
 * moves only while it is on screen, and never for someone who asked for less
 * movement; the still is always underneath, so there is never a gap.
 */
export const DoorNumber: React.FC = () => {
  const calm = useCalm();
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (calm || !box.current) return;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); void film.current?.play().catch(() => {}); }
      else film.current?.pause();
    }, { threshold: 0.05 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [calm]);
  return (
    <div ref={box} className="relative aspect-square w-full overflow-hidden sm:aspect-[4/3] xl:aspect-[9/10] [mask-image:linear-gradient(#000_72%,transparent)]">
      <img src="/images/door-number.webp" width={1200} height={1200} alt="The number 180 in glowing sea glass, standing in the sea at dusk" className="absolute inset-0 h-full w-full object-cover object-[50%_12%]" />
      {near && !calm && (
        <video ref={film} src="/video/door-number.mp4" muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} onPlaying={() => setMoving(true)} className={cn('absolute inset-0 h-full w-full object-cover object-[50%_12%] transition-opacity duration-1000', moving ? 'opacity-100' : 'opacity-0')} />
      )}
    </div>
  );
};

/** One press puts the address on the clipboard, for a sat-nav or a message. */
export const CopyAddress: React.FC = () => {
  const [done, setDone] = useState<'' | 'copied' | 'failed'>('');
  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setDone(''), 4000);
    return () => window.clearTimeout(t);
  }, [done]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CLINIC.addressLine); setDone('copied'); } catch { setDone('failed'); }
  };
  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button type="button" onClick={copy} className="inline-flex min-h-12 items-center gap-2 rounded-2xl border border-white/40 bg-slate-950/60 px-5 text-base font-semibold text-white transition-colors hover:bg-slate-950">
        {done === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />} Copy the address
      </button>
      <span role="status" className="text-base text-teal-100">{done === 'copied' ? 'Copied' : done === 'failed' ? 'Your browser did not allow that' : ''}</span>
    </div>
  );
};

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hour = (t: string) => Number(t.slice(0, 2)) + Number(t.slice(3)) / 60;
const WEEK = DAYS.map((day) => {
  const spec = CLINIC.openingHoursSpec.find((s) => (s.days as readonly string[]).includes(day));
  return { day, from: spec ? hour(spec.opens) : null, to: spec ? hour(spec.closes) : null };
});
const FIRST = Math.min(...WEEK.flatMap((d) => d.from ?? []));
const LAST = Math.max(...WEEK.flatMap((d) => d.to ?? []));
const place = (h: number) => `${((h - FIRST) / (LAST - FIRST)) * 100}%`;
const clock = (h: number) => (h === 12 ? 'noon' : h < 12 ? `${h}am` : `${h - 12}pm`);

/** The clinic's own wall clock, wherever the visitor is. */
const inKent = () => {
  const part = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => part.find((p) => p.type === t)?.value ?? '';
  return { day: get('weekday'), at: Number(get('hour')) + Number(get('minute')) / 60 };
};

/**
 * The week as seven shafts of light: lit while the clinic is usually open, with
 * a line at the present moment. A picture of the times written out beneath it,
 * so it is hidden from screen readers. It never says "open now": closures and
 * bank holidays are not known here.
 */
export const WeekOfLight: React.FC = () => {
  const [now, setNow] = useState(inKent);
  useEffect(() => {
    const t = window.setInterval(() => setNow(inKent()), 60000);
    return () => window.clearInterval(t);
  }, []);
  const marks = [FIRST, 12, 16, LAST].filter((h, i, all) => h >= FIRST && h <= LAST && all.indexOf(h) === i);
  return (
    <div aria-hidden="true" data-week className="sea-quiet flex gap-3 rounded-[1.5rem] p-4 text-white sm:p-6">
      <div className="relative mt-7 h-40 w-10 shrink-0 text-[0.8125rem] text-teal-50">
        {marks.map((h) => <span key={h} className="absolute right-0 -translate-y-1/2" style={{ top: place(h) }}>{clock(h)}</span>)}
      </div>
      <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-3">
        {WEEK.map(({ day, from, to }) => {
          const today = day === now.day;
          return (
            <div key={day} className="text-center">
              <span className={cn('block h-7 text-[0.8125rem] sm:text-[0.9375rem]', today ? 'font-bold text-white' : 'text-teal-50')}>{day[0]}<span className="hidden sm:inline">{day.slice(1, 3)}</span></span>
              <div className={cn('relative h-40 rounded-xl bg-slate-950/50', today && 'outline-2 outline-offset-2 outline-white')}>
                {from !== null && to !== null && (
                  <div className={cn('absolute inset-x-0 rounded-xl', today ? 'bg-gradient-to-b from-[#ffd9cb] to-[#ff9d76]' : 'bg-gradient-to-b from-teal-200/80 to-teal-500/70')} style={{ top: place(from), bottom: `calc(100% - ${place(to)})` }} />
                )}
                {today && now.at >= FIRST && now.at <= LAST && (
                  <span className="absolute -inset-x-1.5 h-1 -translate-y-1/2 rounded-full bg-[#ffffff] shadow-[0_0_0_2px_#02141a]" style={{ top: place(now.at) }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
