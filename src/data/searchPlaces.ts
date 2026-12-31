import { PAIN_MAP, type BodyPlace } from './painMap';
import type { SearchRow } from './searchIndex';
import { wordsIn } from '../utils/careSearch';

/*
 * WHICH PLACES THE SEARCH LIGHTS on the figure.
 *
 * HONESTY LAW: a place only lights when a treatment the clinic lists for it
 * (painMap) is among the answers on screen. It shows where the answers belong.
 * It never says what is wrong with anybody.
 */
const WORDS: Record<BodyPlace, string> = {
  head: 'head heads headache headaches migraine migraines',
  jaw: 'jaw jaws tmj teeth tooth dental bruxism grinding',
  neck: 'neck necks',
  shoulders: 'shoulder shoulders',
  chest: '', // "Upper back" is two words, below. "Chest" itself is an urgent word.
  arms: 'arm arms elbow elbows',
  tummy: 'tummy stomach belly abdomen ibs bloating bloated constipation constipated digestion digestive',
  back: 'back sciatica lumbar',
  hands: 'hand hands wrist wrists finger fingers thumb thumbs',
  hips: 'hip hips pelvis pelvic',
  knees: 'knee knees',
  feet: 'foot feet ankle ankles heel heels toe toes toenail toenails verruca verrucas verrucae corn corns',
};

/** What to ask for when a place is pressed. Each of these finds a treatment listed for that place. */
export const PLACE_ASK: Record<BodyPlace, string> = {
  head: 'headaches', jaw: 'jaw', neck: 'neck', shoulders: 'shoulder', chest: 'upper back', arms: 'elbow',
  tummy: 'tummy', back: 'lower back', hands: 'wrist', hips: 'hip', knees: 'knee', feet: 'foot',
};

export function placesFor(asked: string, rows: readonly SearchRow[]): BodyPlace[] {
  if (rows.some((r) => r.kind === 'urgent')) return [];
  // A passing mention does not count, unless it is one of the very lines painMap points at ("Relieves jaw tension").
  const pointed = new Set(PAIN_MAP.flatMap((p) => p.options.flatMap((o) => o.words.map((w) => `${o.treatment.id}|${w}`))));
  const treatments = rows.filter((r) => r.kind === 'treatment'
    && (r.hint !== 'Mentioned on this page' || pointed.has(`${r.href.split('/').pop()}|${r.note}`)));
  const shown = new Set(treatments.map((r) => r.href.split('/').pop()));
  const listed = PAIN_MAP.filter((p) => p.options.some((o) => shown.has(o.treatment.id)));

  // A part of the body, named.
  const typed = wordsIn(asked);
  const upperBack = /\b(upper|middle|mid) back\b/.test(typed.join(' '));
  const named = listed.filter(({ id }) =>
    id === 'chest' ? upperBack : id === 'back' && upperBack ? false : typed.some((w) => WORDS[id].split(' ').includes(w)));
  if (named.length) return named.map((p) => p.id);

  // Something the clinic lists ("Trapped nerves"): the places it is listed for.
  const lines = new Set(treatments.map((r) => r.note));
  const byLine = listed.filter((p) => p.options.some((o) => o.words.some((w) => lines.has(w))));
  if (byLine.length) return byLine.map((p) => p.id);

  // A treatment by its own name: every place it is listed for.
  const byName = new Set(treatments.filter((r) => r.hint === 'Treatment').map((r) => r.href.split('/').pop()));
  return listed.filter((p) => p.options.some((o) => byName.has(o.treatment.id))).map((p) => p.id);
}
