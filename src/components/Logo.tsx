import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';
import { motion, useReducedMotion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

/** Ask the application to play the opening film again. */
export const REPLAY_INTRO_EVENT = 'ct6:replay-intro';

interface LogoProps {
  className?: string;
  size?: number;
  variant?: 'light' | 'dark' | 'gradient';
  /** Render the still frame instead of the film. */
  still?: boolean;
  /** Clicking the mark replays the opening film. */
  replayIntroOnClick?: boolean;
}

/**
 * The CT6 emblem, played as the studio logo animation.
 *
 * The clip is silent, loops seamlessly (forward then reversed) and pauses
 * whenever it scrolls out of view, so the copy in the footer costs nothing
 * while the visitor is at the top of the page.
 */
export const Logo: React.FC<LogoProps> = ({
  className,
  size = 40,
  variant = 'gradient',
  still = false,
  replayIntroOnClick = false,
}) => {
  // Sits on the inner element, which fills the wrapper exactly — the outer one
  // is a div or a button depending on whether the mark is interactive, and a
  // ref that has to satisfy both types is more trouble than it is worth.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { settings } = useSettings();
  const [inView, setInView] = useState(true);

  /* Less movement, asked for any of three ways - the device setting, the
     site's "Reduce movement" switch, or "Page movement and film" turned off -
     gives the still frame. Only the device setting used to count, so the
     header and footer emblems kept playing their film for a visitor who had
     switched movement off in Settings. */
  const calm =
    !!prefersReducedMotion || !!settings.reduceMotion || settings.animationsEnabled === false;

  /* Data saver yields here too, exactly as the wallpaper and the opening film
     do. The mark still appears — it is the still frame rather than the film,
     which is the whole point of a still frame existing. */
  const saveData =
    typeof navigator !== 'undefined' &&
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const showStill = still || calm || saveData;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || showStill) return;
    if (inView) {
      video.play().catch(() => { /* poster stands in */ });
    } else {
      video.pause();
    }
  }, [inView, showStill]);

  const replayIntro = () => {
    window.dispatchEvent(new CustomEvent(REPLAY_INTRO_EVENT));
  };

  /*
   * Where the mark is a way back into the opening film it becomes a real
   * button, so it can be reached by keyboard and announces what it does.
   * Elsewhere it stays a plain decorative element.
   */
  const Wrapper: React.ElementType = replayIntroOnClick ? 'button' : 'div';
  const wrapperProps = replayIntroOnClick
    ? {
        type: 'button' as const,
        onClick: replayIntro,
        'aria-label': 'Play the introduction film again',
        title: 'Play the introduction film',
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "relative flex items-center justify-center cursor-pointer group",
        replayIntroOnClick && "focus-visible:outline-teal-400 outline-offset-4 rounded-full",
        className
      )}
      style={{ width: size, height: size, perspective: '1000px' }}
    >
      <motion.div
        ref={wrapperRef}
        initial={calm ? false : { opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-full h-full flex items-center justify-center relative"
      >
          {/* Glow Effect - breathes only while movement is welcome; the CSS
              stillness rule does not hear "Page movement and film". */}
          <div className={cn("absolute inset-0 bg-teal-500/20 rounded-full blur-xl scale-150", !calm && "animate-pulse")} />

          {/* A true circle, not a rounded-square app-icon tile: the emblem is
              a circular medallion that is about 88% of the frame, so the disc
              is scaled to 1.12 to meet the circle and keep its rim, and the
              2px teal border is now a 1px ring. */}
          <div className={cn(
            "w-full h-full rounded-full overflow-hidden flex items-center justify-center shadow-xl border transition-all duration-500",
            variant === 'light' ? "bg-white border-white/20" :
            variant === 'dark' ? "bg-slate-900 border-slate-800" :
            "bg-slate-950 border-teal-500/30 shadow-teal-500/10"
          )}>
            {showStill ? (
              <img
                src="/video/logo-mark.jpg"
                alt=""
                decoding="async"
                className="w-full h-full object-cover scale-[1.12]"
              />
            ) : (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/video/logo-mark.jpg"
                aria-hidden="true"
                className="w-full h-full object-cover scale-[1.12]"
              >
                {/* MP4 first: the host serves .webm as text/plain, which makes
                    the browser discard that source. MP4 plays everywhere. */}
                <source src="/video/logo-mark.mp4" type="video/mp4" />
                <source src="/video/logo-mark.webm" type="video/webm" />
              </video>
            )}
          </div>
      </motion.div>

      {/* Interaction Ripple */}
      <div className="absolute inset-0 rounded-full border border-teal-500/0 group-hover:border-teal-500/20 group-hover:scale-125 transition-all duration-700 pointer-events-none" />
    </Wrapper>
  );
};

export default Logo;
