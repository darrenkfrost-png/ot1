import type { CSSProperties } from 'react';
import { CLINIC } from '../data/clinic';

/*
 * A first visit, drawn as you scroll. A line of light runs down the panel, and
 * the bones it passes settle into a spine; a nerve reaches out to each step.
 *
 * The words shorten the site's own answer to "What happens at a first
 * appointment?" (data/faq.ts). Change them together, and add nothing here the
 * clinic has not said: no times, prices or forms.
 *
 * All the movement is in index.css (`.visit-…`), driven by the scrollbar. As
 * written here the drawing is finished and every word is in place, which is
 * what an older browser, or anyone who asked for less movement, sees.
 */
const STEPS = [
  { title: 'You arrive', text: `The clinic is at ${CLINIC.address.line1}, ${CLINIC.address.town}.` },
  { title: 'You tell us about it', text: 'What the problem is, how it started, what makes it better or worse, and your general health.' },
  { title: 'We look at how you move', text: 'A physical examination: watching you move, testing how far you can, and checking the area that hurts.' },
  { title: 'You hear the plan', text: 'What has been found and what is proposed, explained to you before any treatment begins.' },
];

const BONES = 17;
/** How far the spine sways at a fraction of the way down, in viewBox units of 0 to 80. */
const sway = (f: number) => 40 + Math.sin(f * Math.PI * 2) * 15;
const lean = (f: number) => -Math.cos(f * Math.PI * 2) * 13;
const LINE = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${sway(i / 40).toFixed(2)} ${(i * 10).toFixed(0)}`).join('');

export default function FirstVisit() {
  return (
    <div className="visit relative overflow-clip rounded-[2rem] sm:rounded-[2.5rem] border border-white/10 bg-slate-950 py-8 pr-5 sm:py-10 sm:pr-8">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_45%_at_12%_30%,rgba(20,184,166,0.22),transparent),radial-gradient(70%_50%_at_20%_85%,rgba(14,116,144,0.28),transparent)]" />
      <h3 className="relative pl-20 sm:pl-32 text-xl sm:text-2xl font-display font-semibold text-white tracking-tight">What usually happens</h3>
      <div className="visit-run relative mt-6">
        <div aria-hidden="true" className="absolute inset-y-0 -left-1 sm:left-5 w-20 text-teal-300">
          <svg className="visit-line absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 80 400" preserveAspectRatio="none" fill="none" stroke="currentColor">
            <path d={LINE} strokeWidth="12" opacity="0.14" vectorEffect="non-scaling-stroke" />
            <path d={LINE} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {Array.from({ length: BONES }, (_, i) => {
            const f = (i + 0.5) / BONES;
            const size = 0.74 + f * 0.36;
            return (
              <span
                key={i}
                className="absolute -ml-7 -mt-3 block h-6 w-14"
                style={{ top: `${f * 100}%`, left: `${(sway(f) / 80) * 100}%`, transform: `rotate(${lean(f).toFixed(1)}deg) scale(${size.toFixed(2)})` }}
              >
                <svg viewBox="0 0 56 24" className="visit-bone h-full w-full overflow-visible" style={{ '--f': f } as CSSProperties} fill="#0b3b44" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 7C12 8 7 4 3 6c-2 2 1 5 4 6 4 1 7 2 10 3M39 7c5 1 10-3 14-1 2 2-1 5-4 6-4 1-7 2-10 3" />
                  <path d="M17 2c7 3 15 3 22 0 3 6 3 14 0 20-7-3-15-3-22 0-3-6-3-14 0-20Z" />
                  <path d="M28 8v8M23 12h10" opacity="0.7" />
                </svg>
              </span>
            );
          })}
        </div>
        <ol role="list" className="relative space-y-9 pl-20 sm:pl-32">
          {STEPS.map((s, i) => (
            <li key={s.title} className="visit-step relative">
              <span aria-hidden="true" className="visit-nerve absolute right-full top-4 mr-1.5 sm:mr-2 h-0.5 w-3 sm:w-8 rounded-full bg-gradient-to-r from-teal-300/20 to-teal-300" />
              <div className="visit-words">
                <h4 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal-300 text-base font-bold text-slate-950">{i + 1}</span>
                  {s.title}
                </h4>
                <p className="mt-2 text-base leading-relaxed text-slate-200">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
