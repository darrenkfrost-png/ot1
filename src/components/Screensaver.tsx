import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles, Images, Grid3x3, Film, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/images';
import { VIDEOS } from '../data/resources';
import { CLINIC } from '../data/clinic';
import { Logo } from './Logo';
import LightScenes from './LightScenes';
import { PolymetricField, POLYMETRIC_LAYOUTS, type PolymetricLayout } from './PolymetricField';
import { cn } from '../lib/utils';
import { useSettings } from '../context/SettingsContext';

/** Show the idle screen now, without waiting out the timer. */
export const PREVIEW_SCREENSAVER_EVENT = 'ct6:preview-screensaver';

/**
 * THE IDLE SCREEN.
 *
 * After a quiet minute the clinic's screen becomes something worth looking
 * at: scenes of light and bone melting into one another (the sea, the spine,
 * a tunnel, the whole body, a hand), the patient guides drifting down, a drawn field of chiropractic geometry
 * behind them, or one of the clinic's own films — with the emblem holding the
 * centre.
 *
 * THE EMBLEM IS THE DOOR, AND THE ONLY ONE.
 * The old version dismissed on the first mousemove, which meant a waiting-room
 * screen was destroyed by anyone walking past the desk, and a patient who
 * nudged the mouse never really saw it. Nothing passive dismisses this now:
 * the emblem in the middle must be pressed. Escape also works, because a
 * keyboard user needs a way out that does not involve hunting for a target —
 * and pressing Escape is a deliberate act, not an accident.
 *
 * WHY MOVEMENT STILL MATTERS WHILE THE SCREEN IS AWAKE.
 * The idle countdown is fed by movement, keys, touch, scroll and wheel. Scroll
 * was missing before, so reading a long page while sitting still could raise
 * the screensaver over the very words being read. Once the screen IS showing,
 * those listeners stand down — they would only be re-arming a timer for a
 * screen that is already up.
 */

/* The default, and the floor. The delay itself is a setting now: waiting out
   the timer to check a change is exactly how a stale build went unnoticed. */
const DEFAULT_IDLE_SECONDS = 60;
const IMAGE_COUNT = 26;
const LAYOUT_ROTATE_MS = 45000;

/*
 * A FILM BEING WATCHED IS NOT IDLE.
 * Once someone presses play inside one of the clinic's films, every click and
 * movement goes to the video player's own frame, so the page itself hears
 * nothing - and at the default minute the idle screen rose over a patient
 * part-way through a three-and-a-half-minute film, with the film still
 * playing underneath. The same goes for someone sitting still while the page
 * reads itself aloud. So when the countdown runs out, the screen only rises if
 * nothing is being watched or listened to; otherwise it waits another full
 * delay and looks again.
 *
 * The hold is capped, so a film pop-up left open on an empty waiting-room
 * screen cannot keep the idle screen away for ever.
 */
const WATCHING_HOLD_MAX_MS = 15 * 60 * 1000;

function somethingIsPlaying(): boolean {
  // Clicking into a film moves the page's focus onto the player's frame.
  if (document.activeElement instanceof HTMLIFrameElement) return true;
  // A film pop-up is open (Resources' films, the clinic's film).
  if (document.querySelector('[role="dialog"][aria-modal="true"]:not(.screensaver-field) iframe')) return true;
  // The page is reading itself aloud.
  if (typeof window.speechSynthesis !== 'undefined' && window.speechSynthesis.speaking) return true;
  // A film with its sound on, playing on the page (never the silent wallpaper).
  return Array.from(document.querySelectorAll('video')).some((v) => !v.paused && !v.ended && !v.muted);
}

type Mode = 'light' | 'images' | 'polymetric' | 'film';

const MODES: { id: Mode; label: string; Icon: typeof Images }[] = [
  { id: 'light', label: 'Light', Icon: Sparkles },
  { id: 'images', label: 'Guides', Icon: Images },
  { id: 'polymetric', label: 'Geometry', Icon: Grid3x3 },
  { id: 'film', label: 'Films', Icon: Film },
];

export default function Screensaver({ onDismiss }: { onDismiss: () => void }) {
  const idleTimer = useRef<number | undefined>(undefined);
  const [isIdle, setIsIdle] = useState(false);
  const [mode, setMode] = useState<Mode>('light');
  const [layout, setLayout] = useState<PolymetricLayout>('column');
  const [videoIndex, setVideoIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const { settings } = useSettings();
  /* Stillness is asked for on the device, with the site's own "Reduce
     movement" switch, or by turning "Page movement and film" off - the same
     three signals the door, the home page and the wallpaper obey. The falling
     guides and the floating emblem are motion's JavaScript, which the
     .reduce-motion CSS class cannot reach, so the switches have to be read
     here too - they used to be ignored on this screen. (A film the viewer
     picks with the Films button still plays: that is asked for, not ambient.) */
  const still = !!prefersReducedMotion || !!settings.reduceMotion || settings.animationsEnabled === false;
  const idleMs = Math.max(5, settings.screensaverDelaySeconds || DEFAULT_IDLE_SECONDS) * 1000;

  /* The timer closes over the delay, so a ref keeps the live value without
     making every listener re-bind when the slider moves. */
  const idleMsRef = useRef(idleMs);
  idleMsRef.current = idleMs;

  /*
   * The countdown is re-armed only while the screen is awake. `isIdle` is read
   * through a ref so the listeners can be bound once and still see the truth —
   * re-binding six window listeners on every state change is how a screensaver
   * ends up fighting the page it is sitting on.
   */
  const idleRef = useRef(false);
  idleRef.current = isIdle;

  /* When the current stretch of watching or listening began (0 = not holding). */
  const holdingSince = useRef(0);

  /* Start the countdown afresh. When it runs out, the screen rises - unless a
     film is being watched or the page is being read aloud (see
     somethingIsPlaying), in which case it waits another delay and looks again. */
  const arm = useCallback(() => {
    clearTimeout(idleTimer.current);
    const fire = () => {
      if (somethingIsPlaying()) {
        const now = Date.now();
        if (!holdingSince.current) holdingSince.current = now;
        if (now - holdingSince.current < WATCHING_HOLD_MAX_MS) {
          idleTimer.current = window.setTimeout(fire, idleMsRef.current);
          return;
        }
      }
      holdingSince.current = 0;
      setIsIdle(true);
    };
    idleTimer.current = window.setTimeout(fire, idleMsRef.current);
  }, []);

  const resetTimer = useCallback(() => {
    if (idleRef.current) return;
    holdingSince.current = 0;
    arm();
  }, [arm]);

  const wake = useCallback(() => {
    setIsIdle(false);
    setMuted(true); // never leave sound playing behind the app
    holdingSince.current = 0;
    arm();
    onDismiss?.();
  }, [arm, onDismiss]);

  useEffect(() => {
    const events: (keyof WindowEventMap)[] = [
      'mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'wheel',
    ];
    events.forEach((e) => window.addEventListener(e, resetTimer, { passive: true }));
    resetTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      clearTimeout(idleTimer.current);
    };
  }, [resetTimer]);

  // Settings can raise the screen on demand, so a change can be seen at once.
  useEffect(() => {
    const show = () => setIsIdle(true);
    window.addEventListener(PREVIEW_SCREENSAVER_EVENT, show);
    return () => window.removeEventListener(PREVIEW_SCREENSAVER_EVENT, show);
  }, []);

  // Escape is the keyboard's door, bound only while the screen is up.
  useEffect(() => {
    if (!isIdle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') wake();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isIdle, wake]);

  // The geometry changes its mind now and then, so a long sit is not one picture.
  useEffect(() => {
    if (!isIdle || mode !== 'polymetric' || still) return;
    const t = window.setInterval(() => {
      setLayout((cur) => {
        const i = POLYMETRIC_LAYOUTS.findIndex((l) => l.id === cur);
        return POLYMETRIC_LAYOUTS[(i + 1) % POLYMETRIC_LAYOUTS.length].id;
      });
    }, LAYOUT_ROTATE_MS);
    return () => clearInterval(t);
  }, [isIdle, mode, still]);

  if (!isIdle) return null;

  const film = VIDEOS[videoIndex % VIDEOS.length];

  /*
   * Muted autoplay is the only kind a browser will start by itself. Sound
   * arrives when the viewer asks for it — and pressing that button is itself
   * the gesture the browser requires, so it works on the first press.
   */
  const filmSrc =
    `https://www.youtube-nocookie.com/embed/${film.youtubeId}` +
    `?autoplay=1&mute=${muted ? 1 : 0}&controls=0&loop=1&playlist=${film.youtubeId}` +
    `&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3`;

  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div
      className="screensaver-field fixed inset-0 bg-slate-950 overflow-hidden"
      style={{ zIndex: 'var(--z-screensaver)' }}
      /* Never put to sleep by the door or the opening film (see
         useInertBehind in IntroPage): the idle screen can rise over them, and
         its emblem is the only way back. */
      data-keep-live=""
      role="dialog"
      aria-modal="true"
      aria-label={`${CLINIC.name} idle screen. Select the emblem to return to the site.`}
    >
      {/* --------------------------------------- the scenes of light and bone */}
      {mode === 'light' && (
        <>
          <LightScenes still={still} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#02141a] via-[#02141a]/25 via-35% to-transparent" />
        </>
      )}

      {/* --------------------------------------------- the falling guides */}
      {mode === 'images' &&
        GALLERY_IMAGES.slice(0, IMAGE_COUNT).map((src, i) => {
          /*
           * Deterministic from the index rather than Math.random: a random
           * layout is a different picture on every re-render, so pressing a
           * control made the whole cascade jump.
           */
          const size = 110 + ((i * 47) % 140);
          const speed = 16 + ((i * 13) % 16);
          const xPos = (i * 37) % 94;
          const delay = (i * 1.7) % 20;
          return (
            <motion.img
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute object-cover rounded-2xl shadow-2xl shadow-black/60 opacity-70"
              style={{ width: size, height: size }}
              initial={{ top: -320, left: `${xPos}%` }}
              animate={still ? { top: `${(i * 7) % 80}vh` } : { top: '112vh' }}
              transition={
                still
                  ? { duration: 0 }
                  : { duration: speed, repeat: Infinity, delay, ease: 'linear' }
              }
            />
          );
        })}

      {/* ------------------------------------------------ the drawn geometry */}
      {mode === 'polymetric' && (
        <>
          <PolymetricField layout={layout} still={still} className="opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/70" />
        </>
      )}

      {/* ------------------------------------------------------- the films */}
      {mode === 'film' && (
        <>
          <iframe
            key={`${film.youtubeId}-${muted}`}
            src={filmSrc}
            title={film.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] h-[56.25vw] min-w-full min-h-full border-0 pointer-events-none"
          />
          {/* Held back so the emblem stays the brightest thing on the screen. */}
          <div className="absolute inset-0 bg-slate-950/45" />
        </>
      )}

      {/* ------------------------------------------------------- the emblem */}
      <div className={cn('absolute inset-0 flex justify-center z-10 pointer-events-none', mode === 'light' ? 'items-end pb-24 sm:pb-28 lg:justify-start lg:pl-10' : 'items-center')}>
        {/*
          * THE HIT AREA NEVER MOVES. Only the emblem inside it drifts. Floating
          * the button itself made the one way out of this screen a moving
          * target — hard for anyone with a tremor, and provably unclickable:
          * the automated pass could not land on it either, failing for exactly
          * the reason a person would. The look is unchanged; the target is now
          * a fixed rectangle.
          */}
        <button
          type="button"
          onClick={wake}
          className={cn('pointer-events-auto group flex flex-col items-center rounded-[3rem] px-10 sm:px-14 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300', mode === 'light' ? 'gap-3 py-5' : 'gap-6 py-10 sm:py-12')}
          aria-label={`Return to ${CLINIC.name}`}
        >
          <motion.span
            animate={still ? undefined : { y: [0, -14, 0] }}
            transition={still ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center justify-center rounded-[2.5rem] p-5 sm:p-6 bg-white/5 backdrop-blur-md border border-white/15 transition-transform group-hover:scale-105"
            style={{
              boxShadow:
                '0 0 90px -20px rgba(45,212,191,0.55), 0 0 40px -12px rgba(255,255,255,0.18)',
            }}
          >
            <Logo size={mode === 'light' ? 64 : 112} variant="gradient" still={still} />
          </motion.span>
          {/* Solid colours: this sits over moving guides and films, where a
              see-through colour's contrast changes from frame to frame. */}
          <span className={cn('flex flex-col items-center', mode === 'light' ? 'gap-1.5 rounded-2xl bg-[#02141a]/85 px-5 py-3' : 'gap-6')}>
          <span className="text-white font-display font-medium text-xl sm:text-2xl tracking-tight drop-shadow text-center">
            {CLINIC.name}
          </span>
          <span className="text-[0.8125rem] font-semibold text-teal-300 text-center">
            Touch the emblem to continue
          </span>
          </span>
        </button>
      </div>

      {/* ------------------------------------------------------ the controls */}
      <div
        onClick={stop}
        /* Held by both edges, not by its middle: pinned at left-1/2 it could only be half
           the screen wide, so on a phone the buttons stacked up over the clinic's name. */
        className={cn(
          'absolute bottom-6 sm:bottom-8 inset-x-3 mx-auto w-fit z-20 flex flex-wrap items-center justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 sm:py-3 rounded-3xl bg-slate-900/85 backdrop-blur-xl border border-white/10',
          mode === 'light' && 'lg:mx-0 lg:left-10'
        )}
      >
        {MODES.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={cn(
              'flex items-center gap-2 px-3 sm:px-4 min-h-11 rounded-2xl text-[0.8125rem] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300',
              mode === id ? 'bg-teal-600 text-white' : 'text-slate-300 hover:text-white hover:bg-white/10'
            )}
          >
            <Icon size={14} className="max-sm:hidden" /> {label}
          </button>
        ))}

        {mode === 'polymetric' && (
          <>
            <span className="w-px h-6 bg-white/15 mx-1" />
            {POLYMETRIC_LAYOUTS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLayout(l.id)}
                aria-pressed={layout === l.id}
                className={cn(
                  'px-3 py-2 rounded-xl text-[0.8125rem] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300',
                  layout === l.id ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                )}
              >
                {l.label}
              </button>
            ))}
          </>
        )}

        {mode === 'film' && (
          <>
            <span className="w-px h-6 bg-white/15 mx-1" />
            <button
              type="button"
              onClick={() => setVideoIndex((i) => (i - 1 + VIDEOS.length) % VIDEOS.length)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300"
              aria-label="Previous film"
            >
              <ChevronLeft size={16} />
            </button>
            <span
              className="text-[0.8125rem] text-slate-200 font-bold max-w-[42vw] sm:max-w-xs truncate"
              title={film.title}
            >
              {film.title}
            </span>
            <button
              type="button"
              onClick={() => setVideoIndex((i) => (i + 1) % VIDEOS.length)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300"
              aria-label="Next film"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-pressed={!muted}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 rounded-2xl text-[0.8125rem] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300',
                muted ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'bg-teal-600 text-white'
              )}
            >
              {muted ? <VolumeX size={14} /> : <Volume2 size={14} />} {muted ? 'Sound off' : 'Sound on'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
