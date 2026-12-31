import { useEffect, useRef, useState } from 'react';
import { getVideoWallpaper, wallpaperFiles } from '../data/videoWallpapers';
import { savingData } from '../utils/screen';

/** One seamless loop, filling whatever it is put in. Still, or on a line being spared, it is a picture. */
export function LightScene({ id, still, playing = true, onReady }: { id: string; still?: boolean; playing?: boolean; onReady?: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [files] = useState(() => wallpaperFiles(getVideoWallpaper(id)));

  useEffect(() => {
    const play = () => {
      const video = ref.current;
      if (!video) return;
      if (document.hidden || !playing) video.pause();
      else video.play().catch(() => { /* refused: the picture stands in */ });
    };
    play();
    document.addEventListener('visibilitychange', play);
    return () => document.removeEventListener('visibilitychange', play);
  }, [playing]);

  if (still || savingData()) {
    return <img src={files.poster} alt="" aria-hidden="true" decoding="async" className="absolute inset-0 w-full h-full object-cover" />;
  }
  return (
    <video
      ref={ref}
      src={files.mp4}
      poster={files.poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onCanPlay={onReady}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

/** The order the idle screen travels in. The emblem is left out: it is already on that screen. */
const TOUR = ['night-tide', 'spine-light', 'light-tunnel', 'whole-body', 'open-hand'];
const SCENE_MS = 12000;
const FADE_MS = 1800;

/**
 * One scene melting into the next. The next is fetched quietly underneath and
 * only takes over once it can play, so a slow line lingers on a scene instead
 * of showing a gap.
 */
export default function LightScenes({ still }: { still: boolean }) {
  const [now, setNow] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [due, setDue] = useState(false);
  const [ready, setReady] = useState(false);
  const holding = still || savingData();
  const next = (now + 1) % TOUR.length;

  useEffect(() => {
    if (holding) return;
    const t = window.setTimeout(() => setDue(true), SCENE_MS);
    return () => clearTimeout(t);
  }, [now, holding]);

  useEffect(() => {
    if (!due || !ready) return;
    setLeaving(now);
    setNow(next);
    setDue(false);
    setReady(false);
  }, [due, ready, now, next]);

  useEffect(() => {
    if (leaving === null) return;
    const t = window.setTimeout(() => setLeaving(null), FADE_MS);
    return () => clearTimeout(t);
  }, [leaving]);

  if (holding) return <LightScene id={TOUR[0]} still />;
  // The scene now showing fades in over the one that is leaving.
  const shown = [leaving === null ? next : null, leaving, now].filter((i): i is number => i !== null);
  return (
    <div className="absolute inset-0" data-scene={TOUR[now]}>
      {shown.map((i) => (
        <div
          key={TOUR[i]}
          className="absolute inset-0 transition-opacity ease-in-out"
          style={{ opacity: i === now || i === leaving ? 1 : 0, zIndex: i === now ? 2 : 1, transitionDuration: i === now ? `${FADE_MS}ms` : '0ms' }}
        >
          <LightScene id={TOUR[i]} playing={i === now || i === leaving} onReady={i === next ? () => setReady(true) : undefined} />
        </div>
      ))}
    </div>
  );
}
