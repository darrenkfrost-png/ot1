import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import BodyStage from './BodyStage';
import { useCalm } from '../hooks/useCalm';
import { BODY_CREDIT } from '../constants';
import { PAIN_MAP, type BodyPlace } from '../data/painMap';
import type { BodyView } from '../lib/bodyEngine';

const WHOLE: BodyView = { at: [0, -1.6, 0], tall: 34, yaw: -0.62 };
const WIDE = '(min-width: 1280px)';

interface QuestionFinderProps {
  value: string;
  onChange: (typed: string) => void;
  /** Fetches the site's search before the first letter is typed. */
  onReach: () => void;
  /** What the typing found, said aloud and shown under the box. */
  says: string;
  topics: { id: string; label: string; count: number }[];
  onTopic: (id: string) => void;
  /** Places the open answer names. Nothing is lit for an answer that names none. */
  lit: readonly BodyPlace[];
}

/**
 * Beside the questions: a box to type yours, the four topics and, where there
 * is room, the clinic's 3D figure. It stays put while the questions scroll.
 */
const QuestionFinder: React.FC<QuestionFinderProps> = ({ value, onChange, onReach, says, topics, onTopic, lit }) => {
  const calm = useCalm();
  // The figure is only fetched on a screen with room for it.
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const m = window.matchMedia(WIDE);
    const change = () => setWide(m.matches);
    m.addEventListener('change', change);
    return () => m.removeEventListener('change', change);
  }, []);
  const names = PAIN_MAP.filter((p) => lit.includes(p.id)).map((p) => p.label.toLowerCase());

  return (
    <div className="no-print sea-quiet relative overflow-hidden rounded-[2rem] text-white xl:sticky xl:top-[calc(var(--layout-header-height)+1.5rem)] xl:flex xl:h-[min(46rem,calc(100dvh-var(--layout-header-height)-3rem))] xl:flex-col">
      <div className="p-5 sm:p-7">
        <label htmlFor="question-box" className="block font-display text-2xl font-medium tracking-tight">Find your question</label>
        <div className="relative mt-4">
          <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-700" />
          <input
            id="question-box"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            value={value}
            onFocus={onReach}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape' && value) { e.stopPropagation(); onChange(''); } }}
            placeholder="Try “insurance”"
            className="h-14 w-full rounded-2xl bg-white pl-12 pr-14 text-base font-medium text-slate-900 placeholder:text-slate-600"
          />
          {value && (
            <button type="button" aria-label="Clear the question box" onClick={() => { onChange(''); document.getElementById('question-box')?.focus(); }} className="focus-inset absolute right-1 top-1 grid h-12 w-12 place-items-center rounded-xl text-slate-700">
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        <p role="status" className="mt-3 min-h-6 text-[0.9375rem] text-slate-100">{says}</p>
        <div role="group" aria-label="Topics" className="mt-3 flex flex-wrap gap-2">
          {topics.map(({ id, label, count }) => (
            <button key={id} type="button" onClick={() => onTopic(id)} className="min-h-11 rounded-full border border-white/30 bg-slate-950/60 px-4 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-slate-950">
              {label} <span className="ml-1 font-medium text-teal-200"><span className="sr-only">, </span>{count}<span className="sr-only"> questions</span></span>
            </button>
          ))}
        </div>
      </div>
      {wide && (
        <div className="relative min-h-0 flex-1">
          <div className="body-stage absolute inset-0 [--stage-top:0.5rem]">
            <BodyStage lit={lit} look={null} home={WHOLE} still={calm} />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#052c35] via-[#052c35]/85 to-transparent px-7 pb-3 pt-14">
            <p data-lit={lit.join(' ')} className="min-h-6 text-base font-semibold text-[#ffd9cb]">
              {names.length > 0 && <>This answer mentions: {names.join(', ')}</>}
            </p>
            <p className="pointer-events-auto mt-1 text-xs text-teal-50">
              Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D, CC BY 4.0</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionFinder;
