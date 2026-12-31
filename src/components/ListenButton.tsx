import { useEffect, useRef, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { speak, stop, speechSupported } from '../utils/readAloud';

/**
 * The listen chip. Rest a pointer or finger on any passage - the same gesture
 * that turns the text gold - and a small speaker button appears beside it.
 * Pressing it reads that passage aloud with the browser's own free voice;
 * highlighting a few words first reads just those words. Pressing again stops.
 *
 * The chip is one fixed-position button, moved rather than re-created, and it
 * stays on screen for the whole reading so Stop is always within reach.
 */

const TEXT_SELECTOR =
  '#main-content p, #main-content li, #main-content blockquote, #main-content dd, ' +
  '#main-content dt, #main-content figcaption, #main-content h1, #main-content h2, ' +
  '#main-content h3, #main-content h4, #main-content h5, #main-content h6';

const HINT_KEY = 'ct6-listen-hint-seen';

export default function ListenButton() {
  const { settings } = useSettings();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [hint, setHint] = useState(false);
  const anchorRef = useRef<Element | null>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const frame = useRef(0);
  const speakingRef = useRef(false);
  speakingRef.current = speaking;

  const enabled = settings.readAloudEnabled && speechSupported();

  useEffect(() => {
    if (!enabled) return;

    const placeBeside = (el: Element) => {
      const r = el.getBoundingClientRect();
      // Just outside the block's top-right corner, clamped to the LAYOUT
      // viewport. clientWidth, not innerWidth: on phones the two can disagree,
      // and the first phone test put the chip at x=463 on a 375px screen -
      // visible in the tree, untappable in reality.
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      setPos({
        x: Math.max(52, Math.min(vw - 8, r.right + 8)),
        y: Math.max(56, Math.min(vh - 30, r.top + 2)),
      });
    };

    const showFor = (el: Element | null) => {
      if (speakingRef.current) return; // pinned while reading
      window.clearTimeout(hideTimer.current);
      if (!el) {
        hideTimer.current = window.setTimeout(() => setPos(null), 700);
        return;
      }
      if (el !== anchorRef.current) {
        anchorRef.current = el;
        placeBeside(el);
      }
      try {
        if (!localStorage.getItem(HINT_KEY)) {
          localStorage.setItem(HINT_KEY, '1');
          setHint(true);
          window.setTimeout(() => setHint(false), 6000);
        }
      } catch { /* private windows can refuse storage; the hint is optional */ }
    };

    // After a tap a phone also sends a pretend mouse move to the same spot.
    let touchedAt = 0;
    const onMove = (e: MouseEvent) => {
      if (e.timeStamp - touchedAt < 1000) return;
      if (frame.current) return;
      const { clientX, clientY } = e;
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        const el = document.elementFromPoint(clientX, clientY);
        if (el?.closest('[data-listen-chip]')) return; // hovering the chip itself
        // Not over a question that opens: the bubble hid its words. The answer inside still gets the button.
        showFor(el?.closest('summary') ? null : el?.closest(TEXT_SELECTOR) ?? null);
      });
    };

    // On touch, ReadingHighlight has already marked the passage gold - anchor
    // to that mark when the finger lifts, and linger long enough to be tapped.
    const onTouchEnd = (e: TouchEvent) => {
      touchedAt = e.timeStamp;
      window.setTimeout(() => {
        const marked = document.querySelector('.reading-touch-active');
        // A finger on a question is there to open it. The answer inside gets the
        // button once it is open; over the question it only stole the next tap.
        if (marked && !marked.closest('summary, button, a') && !marked.querySelector('summary, button')) {
          anchorRef.current = marked;
          placeBeside(marked);
          window.clearTimeout(hideTimer.current);
          hideTimer.current = window.setTimeout(() => {
            if (!speakingRef.current) setPos(null);
          }, 4500);
        }
      }, 50);
    };

    // The button stands where the passage was, so once the page moves it is
    // beside something else. While it is reading it stays: it is the way to stop.
    const onScroll = () => {
      if (speakingRef.current) return;
      window.clearTimeout(hideTimer.current);
      setPos(null);
      anchorRef.current = null;
    };

    // Leaving the page mid-sentence must not leave the voice reading a page
    // that is no longer on screen.
    const onNavigate = () => {
      stop();
      setPos(null);
      anchorRef.current = null;
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onNavigate);
    window.addEventListener('popstate', onNavigate);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onNavigate);
      window.removeEventListener('popstate', onNavigate);
      if (frame.current) cancelAnimationFrame(frame.current);
      window.clearTimeout(hideTimer.current);
      stop();
    };
  }, [enabled]);

  if (!enabled || !pos) return null;

  const onPress = () => {
    if (speaking) {
      stop(); // stop() fires the done callback, which resets the state below
      return;
    }
    // A live selection wins: highlight three words, hear three words.
    const sel = window.getSelection();
    const selected = sel && !sel.isCollapsed ? sel.toString().trim() : '';
    const text = selected.length > 2
      ? selected
      : ((anchorRef.current as HTMLElement | null)?.innerText ?? '').trim();
    if (!text) return;
    const ok = speak(text, settings.readAloudRate, () => setSpeaking(false));
    if (ok) setSpeaking(true);
  };

  return (
    <div
      data-listen-chip
      className="no-print pointer-events-none fixed z-[9000] flex items-center gap-2"
      /*
       * The RIGHT edge sits at the anchor point, not the centre: the first-run
       * hint bubble widens this container leftward, and centring it pushed the
       * button itself off the right of a phone screen (measured at x=459 on a
       * 375px viewport). Growing leftward keeps the button under the thumb.
       */
      style={{ left: pos.x, top: pos.y, transform: 'translate(-100%, -50%)' }}
    >
      {hint && !speaking && (
        <span style={{ maxWidth: Math.max(120, pos.x - 64) }} className="order-first w-max px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[0.8125rem] font-medium shadow-lg">
          Tap to hear this read aloud — free, no sign-up
        </span>
      )}
      <button
        type="button"
        onClick={onPress}
        aria-label={speaking ? 'Stop reading aloud' : 'Read this passage aloud'}
        title={speaking ? 'Stop' : 'Listen'}
        className={`pointer-events-auto shrink-0 w-11 h-11 rounded-full flex items-center justify-center shadow-lg border transition-colors ${
          speaking
            ? 'bg-teal-700 border-teal-600 text-white'
            : 'bg-white/95 border-slate-200 text-teal-700 hover:bg-teal-50'
        }`}
      >
        {speaking ? <Square size={16} className="fill-current" /> : <Volume2 size={19} />}
      </button>
    </div>
  );
}
