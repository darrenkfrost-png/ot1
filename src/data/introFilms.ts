import { isTall, slowLine } from '../utils/screen';

/**
 * THE OPENING FILMS.
 *
 * Three seconds, seven or ten, and the original brand film: a different one
 * each visit, in turn. The new three are made by scripts/films from the
 * clinic's own things only - its emblem, the real scanned skeleton the site
 * already draws, and pictures from its own pages. They have no words in them:
 * the name is real lettering, laid over by IntroVideo from `nameFrom`.
 */
export interface IntroFilm {
  id: string;
  seconds: number;
  src: string;
  poster: string;
  /** The same film framed for a phone held upright. */
  tall?: { src: string; poster: string };
  /** The moment the emblem is whole and the clinic's name can join it. */
  nameFrom: number;
  /** How long the last picture is held, so the name can be read. */
  hold: number;
  sound: boolean;
}

const made = (id: string, seconds: number, nameFrom: number): IntroFilm => ({
  id,
  seconds,
  nameFrom,
  hold: 900,
  sound: false,
  src: `/video/intro-${id}.mp4`,
  poster: `/video/intro-${id}.jpg`,
  tall: { src: `/video/intro-${id}-tall.mp4`, poster: `/video/intro-${id}-tall.jpg` },
});

export const INTRO_FILMS: IntroFilm[] = [
  made('tide', 7, 6),
  made('spark', 3, 2.1),
  made('journey', 10, 9),
  { id: 'ribbon', seconds: 7, src: '/video/intro.mp4', poster: '/video/intro.jpg', nameFrom: 4.5, hold: 0, sound: true },
];

const NEXT_KEY = 'ct6-intro-next';

/** The film for this visit. A slow line gets the three-second one. */
export function chooseIntroFilm(): IntroFilm {
  if (slowLine()) return INTRO_FILMS[1];
  try {
    const next = Number(localStorage.getItem(NEXT_KEY)) || 0;
    return INTRO_FILMS[Math.abs(Math.trunc(next)) % INTRO_FILMS.length];
  } catch {
    return INTRO_FILMS[0];
  }
}

/** Called once a film is on screen, so the next visit gets the one after it. */
export function rememberIntroFilm(film: IntroFilm) {
  try {
    localStorage.setItem(NEXT_KEY, String((INTRO_FILMS.indexOf(film) + 1) % INTRO_FILMS.length));
  } catch { /* private mode - the first film plays again */ }
}

export const filmFiles = (film: IntroFilm) => (film.tall && isTall() ? film.tall : { src: film.src, poster: film.poster });
