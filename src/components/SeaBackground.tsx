import React from 'react';
import { useSettings } from '../context/SettingsContext';

/**
 * THE CLINIC'S OWN GROUND: light coming down through the sea at Herne Bay,
 * with the line of the logo unwound across it as strands of light - the same
 * ribbon that becomes the spine in the opening film.
 *
 * It holds still on purpose. The film that used to loop here (about 1MB, for
 * every visitor) repainted the whole page behind every translucent card, many
 * times a second, and showed as flat grey. All the old backgrounds are still
 * in Settings for anyone who prefers one.
 *
 * Colours come from --sea-top / --sea-mid / --sea-deep in index.css, which
 * each theme sets, so Midnight stays midnight.
 */

/* Six strands, each a slightly different reading of one long curve. */
const STRANDS = Array.from({ length: 6 }, (_, i) => {
  const o = i * 17;
  return {
    d: `M-60 ${700 + o * 1.5} C ${240 + o} ${420 - o * 1.3}, ${560 - o * 0.6} ${930 + o * 0.4}, ${860 + o * 0.7} ${560 + o * 0.5} S ${1330 - o} ${60 + o * 1.7}, 1680 ${330 + o * 2.1}`,
    width: [5, 2.4, 1.4, 3.2, 1, 1.8][i],
    opacity: [0.17, 0.13, 0.12, 0.09, 0.12, 0.07][i],
  };
});

const SeaBackground: React.FC = () => {
  const { settings } = useSettings();
  if (settings.activeWallpaper !== 'sea') return null;

  return (
    <div
      className="sea-ground fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 'var(--z-background)' }}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="var(--sea-light)"
        strokeLinecap="round"
      >
        {STRANDS.map((s) => (
          <path key={s.d} d={s.d} strokeWidth={s.width} strokeOpacity={s.opacity} />
        ))}
      </svg>
    </div>
  );
};

export default SeaBackground;
