import React from 'react';
import { CLINIC } from '../data/clinic';

/*
 * THE VISIT SHEET: one page of a patient's own notes to bring to an appointment.
 *
 * One component, used on screen AND as the printed copy, and one plain-text
 * version made from the same content for "Copy my note". They used to be three
 * separate pieces of writing, and one sheet could say "Pain 8 out of 10" at the
 * top and "Pain 4 out of 10" lower down.
 *
 * A reading is null until the patient moves that slider. A line nobody has
 * answered is left blank to fill in by hand: a printout must never put words
 * in a patient's mouth.
 */
export interface VisitSheetData {
  date: string;
  down: number | null;
  turn: number | null;
  pain: number | null;
  ticked: { id: string; title: string; sets: string }[];
  exercises: number;
  /** The patient's words, exactly as typed. */
  words: string;
  /** "Tidy up my notes" was pressed: set the same words out as a list. */
  tidy: boolean;
}

const TITLE = 'Notes for my appointment';
const QUESTION_LINES = 4;

/** Their own words, one point to a line. Only the layout changes: no word is added, dropped or swapped. */
function points(words: string): string[] {
  return words
    .replace(/([a-z]{3,}[.!?])\s+/gi, '$1\n')
    .split(/\n+/)
    .map((line) => line.replace(/^[-•*]\s*/, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .map((line) => line.charAt(0).toUpperCase() + line.slice(1));
}

const readings = (d: VisitSheetData): [string, string | null][] => [
  ['Looking down', d.down === null ? null : `${d.down}°`],
  ['Turning my head', d.turn === null ? null : `${d.turn}°`],
  ['Pain', d.pain === null ? null : `${d.pain} out of 10`],
];

const madeOn = (d: VisitSheetData) =>
  `Made on ${d.date} with the Recovery Tools page on the clinic's website. These are my own notes, not a clinical record.`;
const footer = `${CLINIC.name} · ${CLINIC.addressLine} · ${CLINIC.telephone} · ${CLINIC.website.replace(/^https?:\/\//, '')}`;

export function visitSheetText(d: VisitSheetData): string {
  const words = d.words.trim();
  return [
    CLINIC.name,
    TITLE,
    madeOn(d),
    '',
    'What I have noticed:',
    words ? (d.tidy ? points(words).map((p) => `- ${p}`).join('\n') : words) : '______',
    '',
    'My readings:',
    ...readings(d).map(([name, value]) => `- ${name}: ${value ?? '______'}`),
    '',
    `Practice exercises I ticked (${d.ticked.length} of ${d.exercises}):`,
    ...(d.ticked.length ? d.ticked.map((x) => `- ${x.title} (${x.sets})`) : ['None ticked.']),
    '',
    'Questions I want to ask:',
    '- ',
    '- ',
    '',
    footer,
  ].join('\n');
}

const Rule: React.FC = () => <span aria-hidden="true" className="vs-rule block h-9 border-b border-slate-400" />;
const Head: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h5 className="vs-head mt-6 font-display text-lg font-semibold tracking-tight text-teal-900">{children}</h5>
);

const VisitSheet: React.FC<{ data: VisitSheetData; titleRef?: React.Ref<HTMLHeadingElement> }> = ({ data: d, titleRef }) => {
  const words = d.words.trim();
  return (
    <div className="vs-sheet text-base leading-relaxed text-slate-800">
      <div className="vs-header flex items-start justify-between gap-4 border-b-2 border-teal-800 pb-4">
        <div className="min-w-0">
          <div className="vs-brand-name text-sm font-semibold text-teal-800">{CLINIC.name}</div>
          <h4 ref={titleRef} tabIndex={-1} className="vs-title mt-1 font-display text-2xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-3xl">{TITLE}</h4>
        </div>
        {/* Drawn in one ink, so it prints with or without "background graphics". */}
        <svg className="vs-emblem h-12 w-12 shrink-0 text-teal-800" viewBox="0 0 92 92" aria-hidden="true" focusable="false">
          <rect x="2" y="2" width="88" height="88" rx="26" fill="none" stroke="currentColor" strokeWidth="3" />
          <text x="46" y="58" fontFamily="Georgia, 'Times New Roman', serif" fontSize="34" fontWeight="700" fill="currentColor" textAnchor="middle" letterSpacing="-1">CT6</text>
        </svg>
      </div>

      <p className="vs-made mt-3 text-sm text-slate-600">{madeOn(d)}</p>
      <p className="vs-name mt-4 flex items-end gap-2">
        <span>Name:</span> <span aria-hidden="true" className="vs-line flex-1 border-b border-slate-400" />
      </p>

      <Head>What I have noticed</Head>
      {!words ? (
        <div className="vs-blank-lines"><span className="sr-only">Nothing written yet. Left blank to fill in by hand.</span><Rule /><Rule /></div>
      ) : d.tidy ? (
        <ul className="mt-1 list-disc space-y-1 pl-5">{points(words).map((p, i) => <li key={i} className="break-words">{p}</li>)}</ul>
      ) : (
        <p className="vs-words mt-1 whitespace-pre-wrap break-words">{words}</p>
      )}

      <Head>My readings</Head>
      <dl className="vs-readings mt-1">
        {readings(d).map(([name, value]) => (
          <div key={name} className="vs-reading flex items-end justify-between gap-4 border-b border-dotted border-slate-300 py-1.5">
            <dt>{name}:</dt>
            <dd className="font-semibold tabular-nums text-slate-950">
              {value ?? <><span className="sr-only">left blank</span><span aria-hidden="true" className="vs-blank inline-block h-6 w-28 border-b border-slate-500" /></>}
            </dd>
          </div>
        ))}
      </dl>

      <Head>Practice exercises I ticked ({d.ticked.length} of {d.exercises})</Head>
      {d.ticked.length ? (
        <ul className="mt-1 list-disc space-y-1 pl-5">{d.ticked.map((x) => <li key={x.id}>{x.title} ({x.sets})</li>)}</ul>
      ) : (
        <p className="mt-1">None ticked.</p>
      )}

      <Head>Questions I want to ask</Head>
      <div className="vs-questions">
        <span className="sr-only">{QUESTION_LINES} empty lines to write on.</span>
        {Array.from({ length: QUESTION_LINES }, (_, i) => <Rule key={i} />)}
      </div>

      <p className="vs-footer mt-6 border-t border-slate-300 pt-3 text-sm text-slate-600">{footer}</p>
    </div>
  );
};

/**
 * Print rules for the copy portalled into <body> (#visit-summary-print).
 * Unlayered, so they beat every Tailwind layer. Points, not rem: the site's
 * text-size setting scales the root font, and paper should not depend on it.
 */
export const VISIT_PRINT_CSS = `
#visit-summary-print { display: none; }
@media print {
  @page { margin: 15mm; }
  html, body { background: #fff !important; height: auto !important; min-height: 0 !important; overflow: visible !important; }
  body > :not(#visit-summary-print) { display: none !important; }
  #visit-summary-print { display: block !important; padding-bottom: 30pt; }
  #visit-summary-print * { color: #000 !important; background: transparent !important; box-shadow: none !important; text-shadow: none !important; }
  #visit-summary-print .vs-sheet { font: 12pt/1.45 Arial, Helvetica, sans-serif; }
  #visit-summary-print .vs-header { border-bottom: 2pt solid #000; padding-bottom: 8pt; }
  #visit-summary-print .vs-brand-name { font-size: 12pt; font-weight: 700; }
  #visit-summary-print .vs-title { font-size: 21pt; font-weight: 700; margin: 2pt 0 0; }
  #visit-summary-print .vs-emblem { width: 50pt; height: 50pt; }
  #visit-summary-print .vs-made { font-size: 10pt; margin-top: 8pt; }
  #visit-summary-print .vs-name { margin-top: 12pt; }
  #visit-summary-print .vs-line { flex: none; width: 95mm; border-bottom: 1px solid #000; }
  #visit-summary-print .vs-head { font-size: 13pt; font-weight: 700; margin: 15pt 0 3pt; break-after: avoid; }
  #visit-summary-print .vs-rule { height: 24pt; border-bottom: 1px solid #000; }
  #visit-summary-print .vs-reading { max-width: 110mm; padding: 3pt 0; border-bottom: 1px dotted #000; }
  #visit-summary-print .vs-blank { width: 32mm; height: 14pt; border-bottom: 1px solid #000; }
  #visit-summary-print .vs-questions { break-inside: avoid; }
  #visit-summary-print ul { padding-left: 16pt; }
  #visit-summary-print .vs-footer { position: fixed; left: 0; right: 0; bottom: 0; margin: 0; border-top: 1pt solid #000; padding-top: 4pt; font-size: 9pt; line-height: 1.3; text-align: center; }
}
`;

export default VisitSheet;
