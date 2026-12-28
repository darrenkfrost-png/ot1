import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useBackToClose, useScrollLock } from './ui/dialogControls';

/** The four example stages: the card titles and the dialog titles. */
export const STAGE_TITLES = ['Settling down', 'Moving more easily', 'Getting stronger', 'Finishing treatment'];

interface StageDialogProps {
  /** Which stage is open, or null for none. */
  stage: number | null;
  /** Must keep the same identity between renders: the Back button hangs on it. */
  onClose: () => void;
  /** The visitor's own slider readings; null means the slider has not been touched. */
  readings: { down: number | null; turn: number | null; pain: number | null };
  ticked: number;
  exercises: number;
}

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
    <span>{label}</span>
    <span className="shrink-0 font-bold tabular-nums text-slate-900">{children}</span>
  </div>
);
const Box: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">{children}</div>
);

/**
 * What one stage of recovery means.
 *
 * It is drawn straight into <body>. Inside its card the card's own blur made
 * "fixed" measure from the card, so the window opened with its title cut off
 * behind the header and scrolled away with the page. It has no closing
 * animation: nothing may wait on one to uncover the page.
 *
 * Every verdict that once stood here is gone ("discharge approved" and the
 * like). The visitor's readings are shown as they are, never graded.
 */
const StageDialog: React.FC<StageDialogProps> = ({ stage, onClose, readings, ticked, exercises }) => {
  const open = stage !== null;
  const panel = useRef<HTMLDivElement>(null);
  useScrollLock(open);
  useBackToClose(open, onClose);

  // Focus goes in when it opens, stays in, and goes back to the card that opened it.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    panel.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab') {
        const buttons = Array.from(panel.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
        if (!buttons.length) return;
        e.preventDefault();
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const to = e.shiftKey ? (at <= 0 ? buttons.length - 1 : at - 1) : (at + 1) % buttons.length;
        buttons[to].focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (stage === null || typeof document === 'undefined') return null;
  const degrees = (n: number | null) => (n === null ? 'not set yet' : `${n}°`);

  return createPortal(
    <div
      className="popup-shade no-print fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-slate-950/75 p-4"
      onClick={onClose}
    >
      {/* The movement is on this wrapper, never on the panel: the focus style
          switches animation off, so on a focused panel the arrival replayed
          when focus moved, and slid the X out from under the pointer. */}
      <div className="popup-rise w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stage-title"
        tabIndex={-1}
        className="max-h-[calc(100dvh-2rem)] w-full overflow-y-auto overscroll-contain rounded-[2rem] bg-[#fbfdfc] shadow-2xl focus:outline-none"
      >
        <div className="sea-quiet relative p-6 pr-20 text-white sm:p-8 sm:pr-24">
          <p className="text-base font-semibold text-teal-200">Example stage {stage + 1} of {STAGE_TITLES.length}</p>
          <h3 id="stage-title" className="mt-1 font-display text-3xl font-medium leading-tight tracking-tight">{STAGE_TITLES[stage]}</h3>
          <div aria-hidden="true" className="mt-5 flex gap-2">
            {STAGE_TITLES.map((title, i) => (
              <span key={title} className={`h-1.5 flex-1 rounded-full ${i <= stage ? 'bg-teal-300' : 'bg-white/20'}`} />
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-inset absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-slate-950/60 text-white transition-colors hover:bg-slate-950 sm:right-6 sm:top-6"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-6 text-base leading-relaxed text-slate-700 sm:p-8">
          {stage === 0 && (
            <>
              <p>Sample: the first sore, tender stage has settled. Your practitioner decides when you are ready to move on.</p>
              {/* This line once named a clinician who does not work here. */}
              <Box><p><span className="font-bold">Sample milestone:</span> your practitioner sets real targets with you in clinic.</p></Box>
            </>
          )}
          {stage === 1 && (
            <>
              <p>Being able to look down and turn your head both ways without your shoulders joining in.</p>
              <Box>
                <Row label="Looking down (your slider)">{degrees(readings.down)}</Row>
                <Row label="Turning your head (your slider)">{degrees(readings.turn)}</Row>
              </Box>
              <p>Your practitioner decides when you have reached this stage.</p>
              <p>There is no number to reach here. Do not push your neck further to change these readings. Your practitioner will set targets that suit you.</p>
            </>
          )}
          {stage === 2 && (
            <>
              <p>Gentle strengthening, when your practitioner says you are ready.</p>
              <Box>
                <Row label="Ticked on the practice list">{ticked} of {exercises}</Row>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                  <div className="h-full bg-teal-700" style={{ width: `${Math.round((ticked / exercises) * 100)}%` }} />
                </div>
              </Box>
              <p>This stage is an example. Your practitioner will tell you when to start strengthening work.</p>
            </>
          )}
          {stage === 3 && (
            <>
              <p>Getting ready to finish treatment is a decision you and your practitioner make together.</p>
              <Box>
                <Row label="Your pain score (your slider)">{readings.pain === null ? 'not set yet' : `${readings.pain} out of 10`}</Row>
              </Box>
              <p>Only your practitioner can say when treatment can finish.</p>
              <p>If your pain is not settling, tell your practitioner. If it is severe or getting worse, call the clinic or NHS 111.</p>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className="mt-2 min-h-12 w-full rounded-2xl bg-teal-700 text-base font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Close
          </button>
        </div>
      </div>
      </div>
    </div>,
    document.body,
  );
};

export default StageDialog;
