import { Component, useEffect, useRef, type ReactNode } from 'react';
import { CLINIC } from '../constants';

/*
 * WHAT STANDS IN FRONT WHILE THE FILM OR THE DOOR IS STILL ARRIVING.
 *
 * Their code is fetched on demand, and while it was on its way there was
 * nothing in front of the site: a first visitor saw the front page for up to a
 * second, then the film faded in over it. This is index.html's #boot-splash
 * carried on, picture for picture, so the opening reads as one still moment.
 * Keep the two in step. No fade-in: a fade is exactly the see-through it cures.
 */

/** How long a download may keep a patient waiting before the site opens without it. */
const LIMIT_MS = 6000;
/** If the film's download has already hung, the door is given only this. */
const SECOND_LIMIT_MS = 2000;
let alreadyWaited = false;

interface EntranceCoverProps {
  /** Finishes the film or the door this stands in for. Leave out for a cover that only holds the picture. */
  onTimeUp?: () => void;
}

export default function EntranceCover({ onTimeUp }: EntranceCoverProps) {
  const timeUp = useRef(onTimeUp);
  timeUp.current = onTimeUp;

  useEffect(() => {
    if (!timeUp.current) return;
    const timer = setTimeout(() => {
      alreadyWaited = true;
      timeUp.current?.();
    }, alreadyWaited ? SECOND_LIMIT_MS : LIMIT_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      data-keep-live=""
      className="fixed inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white font-display"
      style={{ zIndex: 'var(--z-intro)', background: 'linear-gradient(180deg, #0c5c69, #094a57 45%, #06303a)' }}
    >
      <svg width="88" height="88" viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg">
        <rect width="92" height="92" rx="26" fill="#0f766e" />
        <text x="46" y="60" fontFamily="Georgia, 'Times New Roman', serif" fontSize="34" fontWeight="700" fill="#ffffff" textAnchor="middle" letterSpacing="-1">CT6</text>
      </svg>
      <div className="text-[1.25rem] font-bold tracking-[-0.01em] leading-normal">{CLINIC.name}</div>
      <div className="text-[0.8rem] font-bold tracking-[0.25em] leading-normal text-teal-300">
        {CLINIC.address.town.toUpperCase()} · {CLINIC.address.county.toUpperCase()}
      </div>
    </div>
  );
}

/*
 * The film and the door are a welcome, not the site. If the code of one cannot
 * be had at all, it is passed over and the site opens. Without this the failure
 * reached the whole-page error card, and a film that would not load took the
 * phone number and the booking link away with it.
 */
export class EntranceGuard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
