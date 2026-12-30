import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronsDown, Phone } from 'lucide-react';
import BodyStage from '../BodyStage';
import { cn } from '../../lib/utils';
import { BODY_CREDIT, BOOKING_URL, CLINIC } from '../../constants';
import { BODY_PLACES, PAIN_MAP } from '../../data/painMap';
import type { BodyView } from '../../lib/bodyEngine';

/*
 * FROM HEAD TO FOOT. Scrolling carries you down the clinic's own figure: at
 * each place the bones light, and a card gives the treatments listed for it.
 *
 * The cards are ordinary page content that scrolls in the ordinary way, over a
 * figure that stays put behind them. So the keyboard, a screen reader and find
 * on page all get every word, with or without the picture. The words are
 * the clinic's own, from painMap: nothing is written here about what is treated.
 *
 * With less movement asked for, the figure changes from place to place at once
 * instead of travelling.
 */
const WHOLE: BodyView = { at: [0, -10.5, 0], tall: 54, yaw: -0.5, pitch: 0.03 };
const smooth = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const wide = () => window.innerWidth >= 1024;
/** On a wide screen the figure stands to the right of the cards. */
const centre = () => (wide() ? 0.62 : 0.5);
/** Some places need a step back here, where the cards and the names stand either side. */
const ROOM: Partial<Record<(typeof BODY_PLACES)[number], number>> = { shoulders: 1.35, arms: 1.12, hands: 1.15, feet: 1.12 };
const LAST = PAIN_MAP.length + 1; // 0 the welcome, 1 to 12 the places, then the goodbye

const card = 'visit-words pointer-events-auto w-full max-w-[26rem] rounded-[1.75rem] border border-teal-200/20 bg-[#04232b] p-5 sm:p-7 text-white shadow-2xl';

const BodyJourney: React.FC<{ still: boolean }> = ({ still }) => {
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  // One object, changed in place: the figure reads it afresh every time it is drawn.
  const view = useRef<BodyView>({ ...WHOLE, at: [...WHOLE.at] });
  const stops = useRef<BodyView[] | null>(null);
  const lit = useMemo(() => (at === 0 ? [] : at === LAST ? BODY_PLACES : [PAIN_MAP[at - 1].id]), [at]);

  /** Where on the screen a card stands when the figure has arrived at its place. */
  const line = () => window.innerHeight * (wide() ? 0.54 : 0.67);
  const cards = () => Array.from(list.current?.querySelectorAll<HTMLElement>('[data-stop]') ?? []);

  const follow = useCallback(() => {
    const mid = cards().map((c) => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; });
    if (!mid.length) return;
    const y = line();
    let i = 0;
    while (i < mid.length - 2 && mid[i + 1] < y) i++;
    const f = i + Math.min(1, Math.max(0, (y - mid[i]) / (mid[i + 1] - mid[i])));
    const near = Math.round(f);
    if (bar.current) bar.current.style.transform = `scaleY(${(f / LAST).toFixed(4)})`;
    if (stops.current) {
      // It rests at each place, then swings out and away to the next.
      const t = still ? near - i : smooth((f - i - 0.24) / 0.52);
      const a = stops.current[i], b = stops.current[i + 1], arc = Math.sin(Math.PI * t);
      const v = view.current;
      for (let k = 0; k < 3; k++) v.at[k] = mix(a.at[k], b.at[k], t);
      v.tall = mix(a.tall, b.tall, t) * (1 + 0.3 * arc);
      v.yaw = mix(a.yaw, b.yaw, t) + (i % 2 ? 0.45 : -0.45) * arc;
      v.pitch = mix(a.pitch ?? 0.03, b.pitch ?? 0.03, t) + 0.1 * arc;
    }
    setAt(near);
  }, [still]);

  useEffect(() => {
    let raf = 0, gone = false;
    const soon = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; follow(); }); };
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      // The same file the figure itself is drawn by, so nothing extra is fetched.
      import('../../lib/bodyEngine').then(({ placeView }) => {
        if (gone) return;
        stops.current = [WHOLE, ...PAIN_MAP.map((p) => { const v = placeView(p.id); return { ...v, tall: v.tall * (ROOM[p.id] ?? 1) }; }), WHOLE];
        soon();
      }).catch(() => { /* BodyStage shows its still picture instead */ });
    }, { rootMargin: '300px' });
    if (list.current) near.observe(list.current);
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    soon();
    return () => { gone = true; near.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', soon); window.removeEventListener('resize', soon); };
  }, [follow]);

  const goTo = (i: number) => {
    const c = cards()[i];
    if (!c) return;
    const r = c.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - line(), behavior: still ? 'auto' : 'smooth' });
  };
  const skip = () => {
    const end = list.current?.closest('section')?.getBoundingClientRect().bottom ?? 0;
    window.scrollTo({ top: window.scrollY + end - 90, behavior: 'auto' });
  };

  return (
    <section id="head-to-foot" aria-labelledby="head-to-foot-title" className="relative print:hidden scroll-mt-[var(--layout-header-height)] overflow-clip rounded-[2rem] md:rounded-[3rem] bg-[#031c23] text-white shadow-2xl">
      <div className="body-journey-stage sticky top-[var(--layout-header-height)] h-[calc(100lvh-var(--layout-header-height))] pointer-events-none bg-[radial-gradient(75%_65%_at_50%_30%,#0b5260_0%,#063440_50%,#031c23_100%)] lg:bg-[radial-gradient(60%_70%_at_62%_48%,#0b5260_0%,#063440_50%,#031c23_100%)]">
        <div className="absolute inset-x-0 top-0 h-[52%] lg:h-full">
          <BodyStage lit={lit} home={view.current} still={still} ribbon={false} centre={centre} />
        </div>
        <nav aria-label="Jump to a part of the body" className="pointer-events-auto absolute right-5 top-1/2 hidden -translate-y-1/2 rounded-[1.75rem] border border-teal-200/20 bg-[#04232b] p-2 xl:[@media(min-height:760px)]:block">
          <div aria-hidden="true" className="absolute inset-y-5 right-2 w-0.5 rounded-full bg-white/15"><div ref={bar} className="h-full w-full origin-top rounded-full bg-teal-300" style={{ transform: 'scaleY(0)' }} /></div>
          <ul role="list" className="pr-3">
            {PAIN_MAP.map((p, i) => (
              <li key={p.id}>
                <button type="button" onClick={() => goTo(i + 1)} aria-current={at === i + 1 ? 'true' : undefined} className={cn('block w-full min-h-11 rounded-full px-4 text-right text-sm font-semibold transition-colors', at === i + 1 ? 'bg-[#ffd9cb] text-slate-950' : 'text-white hover:bg-white/10')}>{p.label}</button>
              </li>
            ))}
          </ul>
        </nav>
        <p className="pointer-events-auto absolute right-5 bottom-3 max-lg:hidden text-xs text-teal-50">
          Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D, CC BY 4.0</a>
        </p>
      </div>

      <ol ref={list} role="list" className="pointer-events-none relative z-10 -mt-[calc(100lvh-var(--layout-header-height))] [&_:is(a,button)]:scroll-mt-28 px-3 sm:px-8 lg:px-12">
        <Stop>
          <div data-stop className={card}>
            <h2 id="head-to-foot-title" className="font-display text-4xl sm:text-5xl font-medium leading-[1.02] tracking-tight">From head to&nbsp;foot</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-200">Travel down the body, and see which treatments the clinic lists for each place.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => goTo(1)} className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-teal-300 px-5 font-semibold text-slate-950 hover:bg-white transition-colors">Start at the head <ChevronsDown size={18} aria-hidden="true" /></button>
              <button type="button" onClick={skip} className="min-h-12 rounded-2xl border border-white/30 px-5 font-semibold text-white hover:bg-white/10 transition-colors">Skip</button>
            </div>
          </div>
        </Stop>
        {PAIN_MAP.map((p, i) => (
          <Stop key={p.id}>
            <div data-stop className={cn(card, at === i + 1 && 'border-[#ffb59c]/70')}>
              <p className="text-sm font-semibold text-[#ffd9cb]">{i + 1} of {PAIN_MAP.length}</p>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-medium tracking-tight">{p.label}</h3>
              <ul role="list" className="mt-4 space-y-2">
                {p.options.map(({ treatment, words }) => (
                  <li key={treatment.id}>
                    <Link to={`/treatments/${treatment.id}`} state={{ place: p.id }} className="group flex items-center justify-between gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 hover:bg-white/15 transition-colors">
                      <span><span className="block font-semibold text-white">{treatment.title}</span><span className="mt-0.5 block text-sm leading-snug text-slate-200">{words.join(', ')}</span></span>
                      <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-teal-200 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Stop>
        ))}
        <Stop>
          <div data-stop className={card}>
            <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">Hurts somewhere else, or all over?</h3>
            <p className="mt-4 text-lg leading-relaxed text-slate-200">Ring the clinic and say where. They will tell you who to see.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" aria-label="Book online — opens our booking system in a new tab" className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-teal-300 px-5 font-semibold text-slate-950 hover:bg-white transition-colors"><Calendar size={18} aria-hidden="true" /> Book online</a>
              <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-2xl border border-white/30 px-5 font-semibold text-white hover:bg-white/10 transition-colors"><Phone size={18} aria-hidden="true" /> {CLINIC.telephone}</a>
            </div>
          </div>
        </Stop>
      </ol>
    </section>
  );
};

/** Each card has most of a screen to itself, so the figure is clear between one and the next. */
const Stop: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="visit-step flex min-h-[84svh] items-end pb-28 lg:min-h-[66vh] lg:items-center lg:pb-0">{children}</li>
);

export default BodyJourney;
