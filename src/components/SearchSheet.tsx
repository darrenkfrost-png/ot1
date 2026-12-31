import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ArrowRight, BookOpen, Clock, Command as CommandIcon, HeartPulse, HelpCircle, Search, Users, X } from 'lucide-react';
import BodyStage from './BodyStage';
import { useBackToClose, useScrollLock } from './ui/dialogControls';
import { useCalm } from '../hooks/useCalm';
import { cn } from '../lib/utils';
import { BODY_CREDIT, CLINIC } from '../constants';
import { PAIN_MAP } from '../data/painMap';
import { PLACE_ASK, placesFor } from '../data/searchPlaces';
import { askFrom, startsFor, wordsIn } from '../utils/careSearch';
import type { BodyView } from '../lib/bodyEngine';
import type { SearchAnswer, SearchRow } from '../data/searchIndex';

/*
 * ASK THE CLINIC: the search, given the whole screen. The words, the ranking
 * and the honest labels are the same ones the header list uses (searchIndex);
 * this only lays them out, marks what matched and lights the figure.
 *
 * If this file cannot be fetched, the list under the header box still answers.
 */
interface Props {
  query: string;
  onQuery: (words: string) => void;
  answer: SearchAnswer;
  /** 'waiting' until the index has arrived. */
  index: 'waiting' | 'ready' | 'failed';
  commands: { id: string; label: string; description: string; category: string }[];
  onCommand: (id: string) => void;
  /** Go to a page of this site. */
  onGo: (path: string) => void;
  /** Must keep the same identity between renders: the Back button hangs on it. */
  onClose: () => void;
}

const WHOLE: BodyView = { at: [0, -10.5, 0], tall: 54, yaw: -0.5, pitch: 0.03 };
const BUST: BodyView = { at: [0, 3.5, 0], tall: 24, yaw: -0.5 };

const GROUPS: { title: string; kinds: SearchRow['kind'][]; icon: typeof Clock }[] = [
  { title: 'Treatments', kinds: ['treatment'], icon: HeartPulse },
  { title: 'Answers', kinds: ['answer', 'question'], icon: HelpCircle },
  { title: 'People', kinds: ['person'], icon: Users },
  { title: 'Guides', kinds: ['guide'], icon: BookOpen },
  { title: 'Pages', kinds: ['page'], icon: ArrowRight },
];
const OFTEN: [string, string][] = [
  ['Opening hours', 'opening hours'], ['Where you are', 'address'], ['Massage', 'massage'], ['Pregnancy', 'pregnant'], ['Sleep', 'sleep'],
];

/** The words that matched, marked. */
const Marked: React.FC<{ text: string; starts: string[] }> = ({ text, starts }) => (
  <>
    {text.split(/([A-Za-zÀ-ÿ0-9'’]+)/).map((bit, i) => {
      const word = i % 2 ? wordsIn(bit)[0] : undefined;
      return word && starts.some((s) => word.startsWith(s))
        ? <mark key={i} className="rounded bg-[#ffd98a] px-0.5 text-[#2b1a00]">{bit}</mark>
        : bit;
    })}
  </>
);

const chip = 'min-h-12 rounded-full border border-teal-200/30 bg-[#04232b] px-5 text-base font-semibold text-white transition-colors hover:border-teal-200 hover:bg-[#0b4753]';
const rowBox = 'focus-inset flex w-full gap-4 rounded-2xl border border-teal-200/15 bg-[#04232b] p-4 text-left transition-colors hover:border-teal-200/60 hover:bg-[#0a3f4a]';

const SearchSheet: React.FC<Props> = ({ query, onQuery, answer, index, commands, onCommand, onGo, onClose }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const calm = useCalm();
  const [wide, setWide] = useState(() => window.innerWidth >= 1024);
  useScrollLock(true);
  useBackToClose(true, onClose);

  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.showModal();
    const input = box.current;
    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
  }, []);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)');
    const change = () => setWide(m.matches);
    change();
    m.addEventListener('change', change);
    return () => m.removeEventListener('change', change);
  }, []);

  /* A phone's keyboard covers the page without telling it. Keep the sheet to the
     part that can still be seen, so the answers are never underneath the keys. */
  const [seen, setSeen] = useState<{ height: number; top: number } | null>(null);
  useEffect(() => {
    const v = window.visualViewport;
    if (!v) return;
    const fit = () => setSeen(v.scale > 1.01 || window.innerHeight - v.height < 80 ? null : { height: v.height, top: v.offsetTop });
    fit();
    v.addEventListener('resize', fit);
    v.addEventListener('scroll', fit);
    return () => { v.removeEventListener('resize', fit); v.removeEventListener('scroll', fit); };
  }, []);

  const asked = query.trim();
  const { rows, say } = answer;
  useEffect(() => { list.current?.scrollTo({ top: 0 }); }, [asked]);

  const starts = useMemo(() => {
    const a = askFrom(answer.used ?? asked);
    return [...a.must, ...a.soft].flatMap(startsFor);
  }, [answer, asked]);
  const lit = useMemo(() => placesFor(answer.used ?? asked, rows), [answer, asked, rows]);
  const names = PAIN_MAP.filter((p) => lit.includes(p.id)).map((p) => p.label);
  const look = lit.length === 1 || (!wide && lit.length) ? lit[0] : null;

  /* The best answer keeps its place at the top: groups stand in the order their first row was ranked. */
  const urgent = rows.filter((r) => r.kind === 'urgent');
  const groups = GROUPS.map((g) => ({ ...g, rows: rows.filter((r) => g.kinds.includes(r.kind)) }))
    .filter((g) => g.rows.length)
    .sort((a, b) => rows.indexOf(a.rows[0]) - rows.indexOf(b.rows[0]));
  const total = rows.length + commands.length;

  const escape = useCallback(() => {
    if (query) { onQuery(''); box.current?.focus(); } else onClose();
  }, [query, onQuery, onClose]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault(); // or the browser would shut the sheet before the words are cleared
      e.stopPropagation();
      escape();
      return;
    }
    const results = Array.from(list.current?.querySelectorAll<HTMLElement>('[data-result]') ?? []);
    const at = results.indexOf(document.activeElement as HTMLElement);
    const inBox = document.activeElement === box.current;
    if (e.key === 'Enter' && inBox && !e.nativeEvent.isComposing) {
      e.preventDefault();
      results[0]?.click();
    } else if (e.key === 'ArrowDown' && (inBox || at >= 0) && results.length) {
      e.preventDefault();
      (results[at + 1] ?? results[0]).focus();
    } else if (e.key === 'ArrowUp' && at >= 0) {
      e.preventDefault();
      (results[at - 1] ?? box.current)?.focus();
    }
  };

  const link = (m: SearchRow, Icon: typeof Clock) => {
    const alarm = m.kind === 'urgent';
    return (
      <a
        key={m.label + m.href}
        data-result=""
        href={m.href}
        {...(m.outside === 'tab' && { target: '_blank', rel: 'noopener noreferrer' })}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          if (m.outside) { onClose(); return; } // booking and the telephone are the browser's to open
          e.preventDefault();
          onGo(m.href);
        }}
        className={alarm ? 'focus-inset flex w-full gap-4 rounded-2xl bg-[#ffe3a3] p-5 text-[#2b1a00] hover:bg-[#ffd98a]' : rowBox}
      >
        <Icon size={22} aria-hidden="true" className={cn('mt-0.5 shrink-0', alarm ? 'text-[#7a3b00]' : 'text-teal-300')} />
        <span className="min-w-0 flex-1 space-y-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-lg font-bold leading-snug">{alarm ? m.label : <Marked text={m.label} starts={starts} />}</span>
            <span className={cn('text-sm font-semibold', alarm ? 'text-[#5c2c00]' : 'text-teal-200')}>{m.hint}</span>
          </span>
          {m.note && (
            <span className={cn('block text-base leading-relaxed', alarm ? 'text-[#2b1a00]' : 'text-slate-100')}>
              {alarm ? m.note : <Marked text={m.note} starts={starts} />}
            </span>
          )}
        </span>
      </a>
    );
  };

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby="ask-title"
      style={{ ...(calm && { transition: 'none' }), ...(seen && { height: seen.height, top: seen.top }) }}
      onKeyDown={onKeyDown}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClose={onClose}
      className="search-sheet sea-quiet no-print m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 p-0 text-white"
    >
      <div className="grid h-full grid-rows-[auto_auto_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(22rem,38vw)] lg:grid-rows-[auto_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-3xl px-4 pb-3 pt-4 sm:px-8 sm:pt-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="ask-title" className="font-display text-2xl font-medium tracking-tight sm:text-4xl">What do you need?</h2>
            <button type="button" onClick={onClose} aria-label="Close search" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#04232b] text-white transition-colors hover:bg-[#0b4753]">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="relative mt-3 sm:mt-5">
            <Search size={24} aria-hidden="true" className="absolute left-5 top-1/2 -translate-y-1/2 text-[#0f5c57]" />
            <input
              ref={box}
              type="text"
              data-bright=""
              aria-label="Search the site or type a command"
              placeholder="Try knee, or parking"
              autoComplete="off"
              enterKeyHint="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              className="min-h-16 w-full rounded-2xl border-2 border-teal-200 bg-[#ffffff] pl-14 pr-4 text-xl text-[#06303a] placeholder:text-[#45616a] sm:text-2xl"
            />
          </div>
          <span role="status" className="sr-only">
            {index === 'ready' && asked.length > 1
              ? `${total || 'No'} ${total === 1 ? 'result' : 'results'}. ${say ?? ''} ${names.length ? `Lit on the figure: ${names.join(', ')}.` : ''}`
              : ''}
          </span>
        </div>

        {/* One figure: a strip under the box on a phone, the whole right side on a computer. */}
        <div className={cn('relative overflow-hidden border-y border-teal-200/15 max-lg:short:hidden', seen ? 'h-24' : 'h-[clamp(7.5rem,22dvh,14rem)]', (urgent.length > 0 || (seen && seen.height < 340)) && 'max-lg:hidden', 'lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-full lg:border-y-0 lg:border-l')}>
          <BodyStage lit={lit} look={look} home={wide ? WHOLE : BUST} still={calm} centre={() => (window.innerWidth >= 1024 ? 0.5 : 0.72)} className="lg:bottom-32" />
          <div className="pointer-events-none absolute inset-y-0 left-0 flex w-[55%] flex-col justify-center gap-1 px-4 sm:px-8 lg:inset-y-auto lg:bottom-0 lg:w-full lg:min-h-32 lg:bg-[#04232b] lg:py-5">
            {names.length > 0 ? (
              <>
                <p data-lit={lit.join(' ')} className="font-display text-lg font-medium leading-tight sm:text-2xl">{names.length > 4 ? `${names.length} places` : names.join(', ')}</p>
                <p className="text-sm text-teal-100 sm:text-base">The clinic lists treatments for {names.length === 1 ? 'this place' : 'these places'}.</p>
              </>
            ) : (
              <p className="text-base text-teal-100">Name a part of the body and it lights up here.</p>
            )}
            <p className={cn('pointer-events-auto text-[0.8125rem] text-teal-100', seen && 'max-lg:hidden')}>
              Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D</a>
            </p>
          </div>
        </div>

        <div ref={list} className="min-h-0 overflow-y-auto overscroll-contain lg:col-start-1 lg:row-start-2">
          <div className="mx-auto w-full max-w-3xl space-y-7 px-4 pb-10 pt-4 sm:px-8">
            {asked.length < 2 ? (
              <>
                <div>
                  <h3 className="text-lg font-bold text-teal-100">Press a part of the body</h3>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {PAIN_MAP.map((p) => (
                      <button key={p.id} type="button" className={chip} onClick={() => { onQuery(PLACE_ASK[p.id]); box.current?.focus({ preventScroll: true }); }}>{p.label}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-teal-100">Or look something up</h3>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {OFTEN.map(([label, words]) => (
                      <button key={words} type="button" className={chip} onClick={() => { onQuery(words); box.current?.focus({ preventScroll: true }); }}>{label}</button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {say && rows.length > 0 && <p className="text-base text-teal-100">{say}</p>}
                {urgent.map((m) => link(m, AlertTriangle))}
                {groups.map((g) => (
                  <section key={g.title} aria-label={g.title}>
                    <h3 className="text-lg font-bold text-teal-100">{g.title}</h3>
                    <div className="mt-3 space-y-2.5">{g.rows.map((m) => link(m, g.icon))}</div>
                  </section>
                ))}
                {commands.length > 0 && (
                  <section aria-label="Things this site can do">
                    <h3 className="text-lg font-bold text-teal-100">Things this site can do</h3>
                    <div className="mt-3 space-y-2.5">
                      {commands.map((c) => (
                        <button key={c.id} type="button" data-result="" onClick={() => onCommand(c.id)} className={rowBox}>
                          <CommandIcon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-300" />
                          <span className="min-w-0 flex-1 space-y-1">
                            <span className="block text-lg font-bold leading-snug">{c.label}</span>
                            <span className="block text-base text-slate-100">{c.description}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
                {total === 0 && (
                  <p className="rounded-2xl border border-teal-200/20 bg-[#04232b] p-6 text-lg leading-relaxed">
                    {index === 'waiting' ? 'Looking…' : (
                      <>
                        {index === 'failed' ? 'The search did not open. ' : `The search did not find “${asked}”. `}
                        Ring{' '}
                        <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-11 items-center whitespace-nowrap font-bold text-teal-200 underline underline-offset-4">{CLINIC.telephone}</a>{' '}
                        and ask us.
                      </>
                    )}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};

export default SearchSheet;
