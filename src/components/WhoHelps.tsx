import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { PRACTITIONERS, TREATMENTS, practitionersFor } from '../data';
import { CLINIC } from '../data/clinic';
import { useCalm } from '../hooks/useCalm';
import { cn } from '../lib/utils';
import { Photo } from './Photo';

/**
 * Which person gives which treatment, as threads of light between the two.
 * Every thread comes from practitionersFor, which reads the clinic's own pages;
 * a treatment whose page names nobody is never guessed at, it says to ring.
 */
const spot = (id: string) => PRACTITIONERS.findIndex((p) => p.id === id);
const GIVEN = TREATMENTS.map((t) => ({ t, by: practitionersFor(t.id).map((p) => p.id) }))
  .filter((g) => g.by.length)
  // nearest the people who give it, so the threads cross as little as they can
  .sort((a, b) => mean(a.by) - mean(b.by));
const UNNAMED = TREATMENTS.filter((t) => !practitionersFor(t.id).length);
const PAIRS = GIVEN.flatMap((g) => g.by.map((who) => ({ key: `${g.t.id}>${who}`, t: g.t.id, who })));

function mean(ids: string[]) { return ids.reduce((n, id) => n + spot(id), 0) / ids.length; }
const list = (words: string[]) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`);
/** Both columns bow outwards, like the two sides of a lens. 0 at the ends, 1 in the middle. */
const bow = (i: number, n: number) => Math.sin((Math.PI * (i + 0.5)) / n);

type Pick = { t?: string; who?: string } | null;

const WhoHelps: React.FC = () => {
  const calm = useCalm();
  const [pressed, setPressed] = useState<string | null>(null);
  const [over, setOver] = useState<Pick>(null);
  const [lines, setLines] = useState<Record<string, string>>({});
  const [seen, setSeen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const field = useRef<HTMLDivElement>(null);

  const pick: Pick = over ?? (pressed ? { t: pressed } : null);
  const litPair = (p: { t: string; who: string }) => !!pick && (pick.t === p.t || pick.who === p.who);
  const litT = (id: string) => PAIRS.some((p) => p.t === id && litPair(p));
  const litWho = (id: string) => PAIRS.some((p) => p.who === id && litPair(p));

  // (No perspective, transform or position on the lists: that would make them the thing offsets are measured from.)
  // offsetLeft and offsetTop ignore the panel's tilt, so the threads always meet their ends.
  useLayoutEffect(() => {
    const el = field.current;
    if (!el) return;
    const measure = () => {
      const next: Record<string, string> = {};
      for (const p of PAIRS) {
        const a = el.querySelector<HTMLElement>(`[data-treatment="${p.t}"]`), b = el.querySelector<HTMLElement>(`[data-person="${p.who}"]`);
        if (!a || !b) continue;
        const x1 = a.offsetLeft + a.offsetWidth, y1 = a.offsetTop + a.offsetHeight / 2, x2 = b.offsetLeft, y2 = b.offsetTop + b.offsetHeight / 2, mid = (x2 - x1) * 0.55;
        next[p.key] = `M${x1} ${y1}C${x1 + mid} ${y1} ${x2 - mid} ${y2} ${x2} ${y2}`;
      }
      setLines(next);
    };
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);
    return () => sizes.disconnect();
  }, []);

  useEffect(() => {
    const el = field.current;
    if (!el) return;
    const watch = new IntersectionObserver(([e]) => { setOnScreen(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { rootMargin: '0px 0px -15% 0px' });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const mouse = (p: Pick) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') setOver(p); },
    onPointerLeave: () => setOver(null),
  });
  const chosen = GIVEN.find((g) => g.t.id === pressed);

  return (
    <div data-who-helps={pressed ?? ''}>
      <div className="max-w-2xl">
        <h2 id="who-helps" className="text-4xl md:text-5xl font-display font-medium tracking-tight">Who can help with what?</h2>
        <p className="mt-3 text-lg text-slate-100">Press a treatment and follow the light to the people who give it.</p>
      </div>

      <div ref={field} className="relative isolate mt-8 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-9 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-x-28 lg:grid-cols-[16rem_minmax(0,22rem)] lg:justify-between">
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-visible" fill="none">
          {PAIRS.map((p, i) => {
            const on = litPair(p);
            return (
              <g key={p.key}>
                <path d={lines[p.key]} pathLength={1} strokeDasharray="1" strokeDashoffset={seen || calm ? 0 : 1} stroke={on ? '#ffb59c' : '#6fe3dc'} strokeOpacity={on ? 1 : pick ? 0.14 : 0.42} strokeWidth={on ? 3 : 1.5} strokeLinecap="round" style={{ transition: calm ? 'none' : `stroke-dashoffset 1.4s ${i * 0.07}s ease-out, stroke 0.3s, stroke-opacity 0.3s, stroke-width 0.3s`, filter: on ? 'drop-shadow(0 0 7px #ff9a78)' : undefined }} />
                {on && !calm && onScreen && <path d={lines[p.key]} pathLength={1} strokeDasharray="0.07 0.93" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" className="who-thread" />}
              </g>
            );
          })}
        </svg>

        <ul aria-labelledby="who-helps" className="flex flex-col justify-around gap-3">
          {GIVEN.map(({ t }, i) => (
            <li key={t.id} data-treatment={t.id} style={{ marginLeft: `calc(${(1 - bow(i, GIVEN.length)).toFixed(3)} * var(--who-bow))` }} className="[--who-bow:0rem] sm:[--who-bow:1.5rem] lg:[--who-bow:3.5rem]">
              <button type="button" aria-pressed={pressed === t.id} onClick={() => setPressed(pressed === t.id ? null : t.id)} {...mouse({ t: t.id })} className={cn('flex min-h-14 w-full items-center rounded-2xl border px-2 text-left text-[0.875rem] font-semibold leading-tight transition-colors sm:px-5 sm:text-lg', litT(t.id) ? 'border-[#ffd9cb] bg-[#ffd9cb] text-[#3a1206]' : 'border-[#3d8c94] bg-[#0a3f4b] text-[#ffffff] hover:bg-[#0e5260]')}>
                {t.title}
              </button>
            </li>
          ))}
        </ul>

        <ul aria-label="The people" className="flex flex-col justify-around gap-3">
          {PRACTITIONERS.map((p, i) => {
            const on = litWho(p.id);
            return (
              <li key={p.id} data-person={p.id} style={{ marginRight: `calc(${(1 - bow(i, PRACTITIONERS.length)).toFixed(3)} * var(--who-bow))`, marginLeft: `calc(${bow(i, PRACTITIONERS.length).toFixed(3)} * var(--who-bow))` }} className="[--who-bow:0rem] lg:[--who-bow:3.5rem]">
                <Link to={`/practitioners/${p.id}`} {...mouse({ who: p.id })} className="group flex min-h-16 items-center gap-2 rounded-full sm:gap-5 sm:pr-2">
                  <span className={cn('h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 transition-[transform,filter,box-shadow,border-color] duration-500 sm:h-20 sm:w-20', on ? 'border-[#ffb59c] shadow-[0_0_34px_rgba(255,160,125,0.75)]' : 'border-[#3d8c94] shadow-lg', pick && !on && 'brightness-50 saturate-50', on && !calm && '[transform:perspective(900px)_translateZ(110px)]')}>
                    <Photo src={p.image} alt="" label={p.name.split(' ')[0]} className="h-full w-full object-cover object-top" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.875rem] font-semibold leading-tight text-white group-hover:underline group-hover:underline-offset-4 sm:text-xl">{p.name}</span>
                    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-teal-100 sm:text-base">{p.role}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 flex min-h-28 flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#04262e] p-5">
        <p role="status" className="max-w-2xl text-lg text-slate-100">
          {chosen ? <><strong className="font-semibold text-white">{chosen.t.title}</strong> is with {list(chosen.by.map((id) => PRACTITIONERS[spot(id)].name))}.</> : 'Press a face to read about that person.'}
        </p>
        {chosen && (
          <Link to={`/treatments/${chosen.t.id}`} className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-[#ffffff] px-5 text-base font-bold text-[#0a3f4b] hover:bg-[#d9f2ee]">
            Read about {chosen.t.title} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-100">
        For {list(UNNAMED.map((t) => t.title))}, please ring and ask who gives it:{' '}
        <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-white underline underline-offset-4"><Phone size={16} aria-hidden="true" />{CLINIC.telephone}</a>
      </p>
    </div>
  );
};

export default WhoHelps;
