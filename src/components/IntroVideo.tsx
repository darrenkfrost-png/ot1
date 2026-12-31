import React, { useEffect, useRef, useState } from 'react';
import { ignoreSecondTap } from '../utils/secondTap';
import { motion, useIsPresent } from 'motion/react';
import { SkipForward, Volume2, VolumeX } from 'lucide-react';
import { useInertBehind } from './IntroPage';
import EntranceCover from './EntranceCover';
import { useSettings } from '../context/SettingsContext';
import { CLINIC } from '../constants';
import { chooseIntroFilm, filmFiles, rememberIntroFilm } from '../data/introFilms';
import { savingData } from '../utils/screen';

/* "Osteopathy & Wellbeing @CT6" on two deliberate lines, never broken mid-name. */
const [NAME_MAIN, NAME_PLACE] = CLINIC.name.split(/\s+(?=@)/);

interface IntroVideoProps {
  onComplete: () => void;
  /**
   * The visitor pressed the emblem to play the film again. A film asked for
   * by name plays; only the unasked opening film yields to the settings.
   */
  requested?: boolean;
}

/**
 * The brand film that opens the application.
 * Starts muted because browsers refuse to autoplay audio, with a control to
 * turn sound on. Always skippable — by button, Escape, or Enter.
 */
const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete, requested = false }) => {
  const { settings } = useSettings();
  const videoRef = useRef<HTMLVideoElement>(null);
  /* Three seconds, seven, ten or the original: chosen once, as this opens. */
  const [film] = useState(chooseIntroFilm);
  const [files] = useState(() => filmFiles(film));
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  /*
   * The clinic's name, set as real lettering once the ribbon of light has
   * become a spine. It used to be painted into the film itself, where it was
   * misspelt ("Osteopahy") and where a phone cropped it to "ahy and We". The
   * lettering was lifted out of the film; this reads CLINIC.name, so it can
   * only ever be spelt one way and it fits every screen.
   */
  const [showName, setShowName] = useState(false);
  /* Shown until the first frame plays, so a slow connection sees "the film is
     coming" instead of a silent dark screen. */
  const [starting, setStarting] = useState(true);
  const finished = useRef(false);
  /* Turns true the moment a frame actually plays. Before that, a film that has
     not started gets a short six-second allowance, not the full twenty. */
  const played = useRef(false);

  /* Like the door, the film puts the site behind it to sleep while it plays,
     so Tab and a screen reader stay with the film's own two buttons. The site
     wakes the moment the film starts to leave. */
  const filmRef = useRef<HTMLDivElement>(null);
  const isPresent = useIsPresent();
  useInertBehind(filmRef, isPresent);

  /*
   * ~4.5MB of film before a patient has read a word, often on a phone in a
   * waiting room. Anyone who has asked for less movement - on their device,
   * with the site's own "Reduce movement" switch, or by turning "Page
   * movement and film" off - or has switched on data saver, goes straight to
   * the door: the component returns before the <video> is ever rendered, so
   * nothing is fetched. The film is decoration, and decoration yields. The
   * two switches in Settings used to be ignored here, so the film played on
   * for the very visitors who had turned movement off.
   *
   * Decided once, when the film opens: a choice that changed while it was
   * showing would unmount the film without finishing it and leave the door
   * waiting for a hand-over that never came.
   */
  const [skipFilm] = useState(
    () =>
      !requested &&
      typeof window !== 'undefined' &&
      (!!settings.reduceMotion ||
        settings.animationsEnabled === false ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        savingData())
  );

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onComplete();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      /* A focused control owns its own keys. Without this, pressing Space
         on the sound button skipped the film rather than toggling sound. */
      if ((e.target as HTMLElement | null)?.closest('button')) return;
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Browsers reject play() for reasons that are often temporary — a backgrounded
  // tab, power saving, a pending autoplay decision. Retry rather than treating it
  // as failure, or visitors get the film skipped out from under them.
  useEffect(() => {
    const attemptPlay = () => {
      const video = videoRef.current;
      if (!video || finished.current || document.hidden) return;
      video.play().catch(() => { /* the poster holds; Skip is always available */ });
    };
    attemptPlay();
    document.addEventListener('visibilitychange', attemptPlay);
    window.addEventListener('pointerdown', attemptPlay);
    return () => {
      document.removeEventListener('visibilitychange', attemptPlay);
      window.removeEventListener('pointerdown', attemptPlay);
    };
  }, []);

  // A stalled video must never trap anyone at the door. The allowance counts only
  // time the tab is actually on screen, so a film paused in a background tab is
  // still waiting when the visitor returns.
  useEffect(() => {
    let visibleMs = 0;
    const tick = setInterval(() => {
      if (document.hidden) return;
      visibleMs += 500;
      // A film that has not put up a single frame after six on-screen seconds is
      // not coming on this connection — open the door rather than make a patient
      // wait. The full allowance stays for a stall AFTER playback has begun.
      if (!played.current && visibleMs >= 6000) finish();
      if (visibleMs >= 20000) finish();
    }, 500);
    return () => clearInterval(tick);
  }, []);

  /* The last picture is held a moment, so the clinic's name can be read. */
  const holdTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(holdTimer.current), []);
  const ended = () => {
    setProgress(100);
    holdTimer.current = window.setTimeout(finish, film.hold);
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) video.play().catch(() => { /* keep playing muted */ });
  };

  useEffect(() => {
    if (skipFilm) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The splash stays for the moment it takes to hand over to the door: an empty
  // frame here showed the site for an instant.
  if (skipFilm) return <EntranceCover />;

  return (
    <motion.div
      ref={filmRef}
      /* The opening film is solid from its first frame; fading in let the site
         show through it. A film asked for later fades in over the page. */
      initial={requested ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-slate-950 flex items-center justify-center"
      style={{ zIndex: 'var(--z-screensaver)', pointerEvents: isPresent ? undefined : 'none' }}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction film"
      data-keep-live=""
    >
      {/* The still frame, asked for at high priority so it paints at once on a
          slow phone instead of a flat dark screen while the 3.4MB film arrives.
          It sits behind the film and is covered the moment the first frame plays. */}
      <img
        src={files.poster}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <video
        ref={videoRef}
        src={files.src}
        poster={files.poster}
        data-film={film.id}
        autoPlay
        muted={muted}
        playsInline
        preload="auto"
        onPlaying={() => {
          if (!played.current) rememberIntroFilm(film);
          played.current = true;
          setStarting(false);
        }}
        onEnded={ended}
        onError={finish}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress((v.currentTime / v.duration) * 100);
          setShowName(v.currentTime >= film.nameFrom);
        }}
        className="relative w-full h-full object-cover"
      />

      {/* Edge vignette so the controls stay readable over bright frames */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

      <motion.p
        initial={false}
        animate={showName ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!showName}
        className="absolute inset-x-0 bottom-28 px-6 text-center sm:right-auto sm:bottom-7 sm:left-3 lg:left-8 sm:text-left text-white pointer-events-none font-display"
      >
        <span className="block font-medium tracking-tight leading-tight text-[clamp(1.75rem,3.4vw,3.25rem)]">{NAME_MAIN}</span>
        <span className="block font-medium leading-tight text-[clamp(1.15rem,1.8vw,1.75rem)] text-teal-100">{NAME_PLACE}</span>
      </motion.p>

      <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10">
        <div
          className="h-full bg-teal-400 transition-[width] duration-200 ease-linear shadow-[0_0_12px_rgba(45,212,191,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* While nothing has played yet, a quiet word that the film is on its way.
          A solid dark panel keeps the white text well clear of 4.5:1 over any
          frame; it clears the instant the first frame plays. */}
      {starting && (
        <div
          role="status"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none px-6"
        >
          <span className="px-5 py-2.5 rounded-full bg-slate-950/80 border border-white/15 text-white text-sm font-semibold backdrop-blur-sm">
            Starting the film
          </span>
        </div>
      )}

      <div className="absolute bottom-8 right-6 sm:right-10 flex items-center gap-3">
        {film.sound && <button
          onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 text-white flex items-center justify-center transition-all active:scale-95 focus-visible:outline-teal-400"
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>}

        <button
          onClick={(e) => { ignoreSecondTap(e); finish(); }}
          className="group flex items-center gap-3 px-6 h-12 rounded-2xl bg-white/10 hover:bg-teal-700 backdrop-blur-xl border border-white/20 hover:border-teal-500 text-white text-sm font-semibold transition-all active:scale-95 focus-visible:outline-teal-400"
        >
          Skip intro
          <SkipForward size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};

export default IntroVideo;
