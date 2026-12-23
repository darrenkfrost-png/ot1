import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink, Phone, X } from 'lucide-react';
import HeroSpine from './HeroSpine';
import { PAIN_MAP, type SpineRegion } from '../data/painMap';
import { BOOKING_URL, CLINIC } from '../constants';

const ANSWER_ID = 'where-does-it-hurt';

/** One main button, the same everywhere on this screen. */
const BookButton = () => (
  <a
    href={BOOKING_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Book Assessment — opens our booking system in a new tab"
    className="calm-cta inline-flex items-center justify-center gap-3 min-h-14 px-8 rounded-2xl bg-teal-300 hover:bg-white text-slate-950 text-lg font-bold transition-colors w-full sm:w-auto"
  >
    <Calendar size={20} aria-hidden="true" />
    Book Assessment
    <ExternalLink size={15} aria-hidden="true" />
  </a>
);

/**
 * The front page's opening: the clinic's line on the left, the spine of light
 * on the right, and one question. Pressing a place on the spine swaps the
 * words for what the clinic treats there; the Book button is in both.
 */
const HomeHero: React.FC<{ still: boolean }> = ({ still }) => {
  const [region, setRegion] = useState<SpineRegion | null>(null);
  const answer = PAIN_MAP.find((p) => p.id === region) ?? null;
  const heading = useRef<HTMLHeadingElement>(null);
  const cameFrom = useRef<HTMLElement | null>(null);

  const choose = useCallback((next: SpineRegion | null) => {
    if (next) cameFrom.current = document.activeElement as HTMLElement | null;
    setRegion(next);
    if (!next) cameFrom.current?.focus({ preventScroll: true });
  }, []);

  // Take the reader (and a screen reader) to the answer; on a phone it opens below the spine.
  useEffect(() => {
    if (!region) return;
    const t = window.setTimeout(() => {
      heading.current?.focus({ preventScroll: true });
      // Beside the spine there is nothing to scroll to; only a phone opens it below.
      if (window.matchMedia('(min-width: 1024px)').matches) return;
      heading.current?.closest('[data-answer]')?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [region, still]);

  useEffect(() => {
    if (!region) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') choose(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [region, choose]);

  return (
    <section className="hero-sea @container relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] text-white lg:h-[calc(100svh-var(--layout-header-height)-4rem)] lg:min-h-[600px] lg:max-h-[900px]">
      <div className="relative z-10 h-full grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]">
        <div className="lg:col-start-1 lg:row-start-1 self-center px-6 pt-10 sm:px-12 sm:pt-14 lg:py-10 xl:pl-16 lg:pr-0">
          {/* The clinic's line. Steps aside (but stays in the page) while an answer is open on a wide screen. */}
          <div
            className={`max-w-2xl transition-opacity duration-300 ${answer ? 'lg:opacity-0 lg:invisible' : ''}`}
          >
            <p className="text-base font-semibold text-teal-200">Herne Bay, since {CLINIC.establishedYear}</p>
            <h1 className="mt-4 font-display font-medium tracking-tight leading-[0.98] text-[clamp(2.6rem,11cqw,5rem)] lg:text-[clamp(3rem,7.3cqw,6.25rem)]">
              Precise. Clinical. <br />
              <span className="text-teal-300">Transformative.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl text-slate-100 leading-relaxed">
              Osteopathy, acupuncture, massage, foot care and hypnotherapy in Herne Bay, from qualified practitioners. Our osteopaths are registered with the General Osteopathic Council.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-start gap-x-7 gap-y-3">
              <div>
                <BookButton />
                <p className="mt-2 text-sm text-slate-200 text-center">Opens our booking system in a new tab</p>
              </div>
              <Link to="/treatments" className="group inline-flex items-center justify-center gap-2 min-h-14 px-2 rounded-lg text-lg font-semibold text-white underline decoration-teal-300/60 decoration-2 underline-offset-8 hover:decoration-teal-300">
                Our Treatments <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative @container-[size] h-[33rem] sm:h-[40rem] lg:h-full lg:col-start-2 lg:row-start-1">
          <p className="absolute z-10 top-4 lg:top-6 left-[28%] lg:left-[33%] font-display font-medium text-2xl sm:text-3xl tracking-tight text-white pointer-events-none">
            Where does it hurt?
          </p>
          <HeroSpine region={region} onRegion={choose} still={still} answerId={ANSWER_ID} className="absolute inset-x-0 top-0 bottom-5" />
        </div>

        {/* On a wide screen the answer takes the words' place, beside the spine;
            on a phone it opens straight underneath it. */}
        <div id={ANSWER_ID} data-answer="" className="empty:hidden lg:col-start-1 lg:row-start-1 self-center min-w-0 px-3 pb-3 sm:px-8 sm:pb-8 lg:py-6 xl:pl-12 lg:pr-0 lg:pointer-events-none [&>*]:pointer-events-auto scroll-mb-32 lg:scroll-mb-0">
          <Answer answer={answer} heading={heading} onClose={() => choose(null)} still={still} />
        </div>
      </div>
    </section>
  );
};
export default HomeHero;

interface AnswerProps {
  answer: (typeof PAIN_MAP)[number] | null;
  heading: React.RefObject<HTMLHeadingElement | null>;
  onClose: () => void;
  still: boolean;
}

const Answer: React.FC<AnswerProps> = ({ answer, heading, onClose, still }) => (
  <AnimatePresence mode="wait" initial={false}>
    {answer && (
      <motion.div
        key={answer.id}
        initial={still ? false : { opacity: 0, x: 26 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, transition: { duration: still ? 0 : 0.12 } }}
        transition={{ duration: still ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-xl max-h-full rounded-[1.75rem] bg-[#fbfdfc] text-slate-800 p-6 sm:p-8 shadow-[0_30px_70px_-25px_rgba(3,25,31,0.75)]"
      >
        <button type="button" onClick={onClose} aria-label="Close this answer" className="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-950">
          <X size={20} aria-hidden="true" />
        </button>
        <h2 ref={heading} tabIndex={-1} className="w-fit max-w-[calc(100%-3.5rem)] pr-2 font-display text-3xl font-medium tracking-tight text-slate-950 focus:outline-none">{answer.label}</h2>
        <p className="mt-1 text-base text-slate-600">What the clinic can help with here.</p>
        <ul role="list" className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {answer.options.map(({ treatment, words }) => (
            <li key={treatment.id}>
              <Link to={`/treatments/${treatment.id}`} className="group focus-inset flex items-center gap-4 py-3 rounded-lg">
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold text-teal-800 group-hover:underline underline-offset-4">{treatment.title}</span>
                  <span className="block text-base leading-snug text-slate-700">{words.join(' · ')}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-teal-700 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book Assessment — opens our booking system in a new tab"
            className="inline-flex items-center justify-center gap-3 min-h-12 px-6 whitespace-nowrap rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-base font-bold transition-colors"
          >
            <Calendar size={18} aria-hidden="true" /> Book Assessment <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex items-center justify-center gap-2 min-h-12 whitespace-nowrap rounded-lg text-base font-semibold text-teal-800 hover:underline underline-offset-4">
            <Phone size={16} aria-hidden="true" /> Not sure? Ring {CLINIC.telephone}
          </a>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
