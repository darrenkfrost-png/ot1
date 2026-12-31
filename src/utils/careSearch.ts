import type { Practitioner, Treatment } from '../data';

/*
 * SEARCH IN A PATIENT'S OWN WORDS.
 *
 * All three search boxes used to look for one exact run of letters, so "bad
 * back", "shoulder pain", "feet" and any small misspelling found nothing. This
 * splits what was typed into words, sets the small ones aside, and asks for
 * every word that is left, matched from the start of a word.
 *
 * HONESTY LAW: it only ever finds words the clinic has published, and says
 * where they were found. A treatment's long description (`content`) and its
 * aftercare are deliberately NOT searched: they hold warnings ("if you have
 * sudden swelling...", "if you think you may have an infection..."), and a
 * treatment listed under one of those words would read as a claim to treat it.
 */

/** Said by everybody, meaning nothing to a search. */
const FILLER = new Set(
  ('a an the and or of for to in on at is are am i im ive me my we our you your it its this that with have has had got get getting do does dont ' +
    'can cant could would should will what whats which who hi hello please there some any from by be been help need want looking look feel feeling ' +
    'like if when how about up out so really very near after during while').split(' ')
);

/**
 * Worth having, never insisted on: "bad back" must find a page that says "back".
 * On their own ("pain") they are searched for like any other word.
 */
const SOFT = new Set(
  ('bad sore pain pains painful ache aches aching achy hurt hurts hurting problem problems trouble issue issues stiff tight tense severe constant chronic ' +
    'awful terrible left right side upper lower treatment treatments treat treated treats therapy cure fix relief best good clinic loss lose losing lost ' +
    'old new long term broken').split(' ')
);

/** Of those, the ones that say something hurts: then what the clinic lists as treating comes before a matching name. */
const HURTS = new Set('bad sore pain pains painful ache aches aching achy hurt hurts hurting stiff tight severe chronic'.split(' '));

/** The same thing said another way: the word typed, then the beginnings to look for in the clinic's words. */
const ALSO: Record<string, string[]> = {};
const same = (typed: string, ...starts: string[]) => typed.split(' ').forEach((w) => { ALSO[w] = starts; });
same('feet foot', 'foot', 'feet');
same('tummy stomach belly abdomen', 'stomach', 'tummy', 'abdom', 'digest');
same('irritable', 'ibs');
same('bowel bowels', 'bowel', 'ibs');
same('pregnant pregnancy expecting maternity', 'pregnan');
same('sleep sleeping asleep insomnia sleepless', 'sleep', 'insomnia');
same('anxious anxiety', 'anxi');
same('stressed', 'stress');
same('depressed', 'depress');
same('tooth teeth dentist', 'dental', 'teeth', 'bruxism');
same('grind grinding clenching', 'bruxism');
same('drinking drink', 'alcohol');
same('scared afraid phobia phobias', 'phobia', 'fear');
same('nail nails', 'nail', 'toenail');
same('arthritis arthritic', 'arthrit', 'osteoarthrit');
same('jaw tmj', 'jaw', 'tmj');
same('spine spinal', 'spin');
same('period periods menstrual', 'menstrual');
same('bloated bloating', 'bloat');
same('constipated constipation', 'constipat');
same('injury injuries injured', 'injur');
same('diabetes diabetic', 'diabet');
same('disk disc discs', 'disc');
same('physio physiotherapist physiotherapy', 'physiotherap');
same('masseur masseuse', 'massage');
same('posture postural', 'postur');
same('privacy private', 'privat');
same('verruca verrucas verucca veruca verucas', 'verruca');
same('bupa axa aviva vitality insurer insurers insured', 'insur');
same('nhs', 'referral');
same('swollen swelling', 'swell', 'swollen');
same('thinner thinners warfarin', 'thinning', 'anticoag');

/** Words that must never be "corrected" into another: a guess here would mislead. */
export const NEVER_GUESS = new Set(
  'cancer cancers tumour tumor heart chest stroke lump lumps bleeding sepsis dementia epilepsy asthma pneumonia'.split(' ')
);

/** Plain lower-case words. "A&E" is kept as one word, and "hands-on" is not about hands, "pins and needles" is not about needles. */
export const wordsIn = (text: string): string[] =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/\ba\s?&\s?e\b/g, 'ae')
    .replace(/\bhands-on\b/g, 'manual')
    .replace(/\bathletes? foot\b/g, 'fungal')
    .replace(/\bpins (and|n|&) needles\b/g, 'numbness')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/** The beginnings a typed word may match. */
export const startsFor = (word: string): string[] => {
  if (ALSO[word]) return ALSO[word];
  if (word.length > 4 && word.endsWith('ies')) return [word.slice(0, -3)];
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return [word.slice(0, -1)];
  return [word];
};

export interface Ask {
  /** Every one of these has to be found. */
  must: string[];
  /** These only help decide the order. */
  soft: string[];
}

export function askFrom(query: string): Ask {
  const words = wordsIn(query).filter((w) => !FILLER.has(w));
  const must = words.filter((w) => !SOFT.has(w));
  return must.length ? { must, soft: words.filter((w) => SOFT.has(w)) } : { must: words, soft: [] };
}

const has = (textWords: string[], word: string) =>
  startsFor(word).some((start) => textWords.some((t) => t.startsWith(start)));

/** Where a match was found. 'listed' is one of the clinic's own lists for that treatment or person. */
export type Where = 'title' | 'listed' | 'page';

export interface Line {
  text: string;
  where: Where;
  /** Which list it came from, for a caller that words each one differently. */
  list?: string;
}

export interface Match<T> {
  item: T;
  where: Where;
  /** The clinic's own words that matched, when they are not the title. */
  line?: string;
  list?: string;
  score: number;
}

const WEIGHT: Record<Where, number> = { title: 30, listed: 26, page: 12 };

/** Does this set of lines hold every word asked for, and where best? */
export function matchLines(lines: Line[], ask: Ask): Omit<Match<never>, 'item'> | null {
  if (!ask.must.length) return null;
  const read = lines.map((l) => ({ ...l, words: wordsIn(l.text) }));
  if (!ask.must.every((w) => read.some((l) => has(l.words, w)))) return null;

  let best: Omit<Match<never>, 'item'> | null = null;
  for (const l of read) {
    if (!ask.must.every((w) => has(l.words, w))) continue;
    const whole = ask.must.filter((w) => l.words.includes(w)).length;
    const hurts = l.where === 'listed' && ask.soft.some((w) => HURTS.has(w)) ? 6 : 0;
    const score = WEIGHT[l.where] + whole + hurts + 2 * ask.soft.filter((w) => has(l.words, w)).length;
    if (!best || score > best.score) {
      best = { where: l.where, line: l.where === 'title' ? undefined : l.text, list: l.list, score };
    }
  }
  if (best) return best;
  // The words are all here, but in different places. Say so by the lowest of the three.
  const rest = read.find((l) => l.where !== 'title' && ask.must.some((w) => has(l.words, w)));
  return { where: 'page', line: rest?.text, list: rest?.list, score: WEIGHT.page - 2 };
}

/** One slip apart (a letter wrong, missing, extra, or two swapped), or two in a long word. */
function nearly(a: string, b: string): boolean {
  const most = Math.min(a.length, b.length) >= 9 ? 2 : 1;
  if (Math.abs(a.length - b.length) > most) return false;
  let two: number[] = [];
  let one = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1);
    }
    two = one;
    one = row;
  }
  return one[b.length] <= most;
}

/**
 * The same question with misspelt words put right, or null if there is nothing
 * to put right. Only words of five letters or more, only when nothing was found.
 */
export function respell(ask: Ask, known: Iterable<string>): Ask | null {
  const words = [...new Set([...known, ...Object.keys(ALSO), ...SOFT])];
  let changed = false;
  const must = ask.must.map((w) => {
    if (w.length < 5 || NEVER_GUESS.has(w) || words.some((k) => k.startsWith(w))) return w;
    const near = words.filter((k) => k.length >= 4 && nearly(w, k));
    const pick = near.find((k) => k[0] === w[0]) ?? near[0];
    if (!pick) return w;
    changed = true;
    return pick;
  });
  return changed ? { must, soft: ask.soft } : null;
}

function search<T>(query: string, list: readonly T[], asTyped: boolean, linesOf: (item: T) => Line[], extra?: (item: T, ask: Ask) => boolean): Match<T>[] {
  const ask = askFrom(query);
  if (!ask.must.length) return list.map((item) => ({ item, where: 'page' as const, score: 0 }));
  const run = (a: Ask) =>
    list
      .flatMap((item): Match<T>[] => {
        const found = matchLines(linesOf(item), a);
        if (found) return [{ item, ...found }];
        return extra?.(item, a) ? [{ item, where: 'page', score: WEIGHT.page - 4 }] : [];
      })
      .sort((a1, b1) => b1.score - a1.score);
  const found = run(ask);
  if (found.length || asTyped) return found;
  const again = respell(ask, list.flatMap((item) => linesOf(item).filter((l) => l.where !== 'page').flatMap((l) => wordsIn(l.text))));
  return again ? run(again) : found;
}

const lines = (where: Where, list: string, texts: readonly (string | undefined)[] | undefined): Line[] =>
  (texts ?? []).filter((t): t is string => !!t).map((text) => ({ text, where, list }));

export const treatmentLines = (t: Treatment): Line[] => [
  { text: t.title, where: 'title' },
  ...lines('listed', 'conditions', t.conditions),
  ...lines('listed', 'whoFor', t.whoFor),
  ...lines('page', 'desc', [t.desc]),
  ...lines('page', 'benefits', t.benefits),
  ...lines('page', 'techniques', t.techniques),
];

/** "Get back to your sport" is not about backs. */
const withoutGoingBack = (text?: string) => text?.replace(/\b(get|gets|getting|come|coming|go|going|put|give) back\b/gi, '$1');

export const personLines = (p: Practitioner): Line[] => [
  { text: p.name, where: 'title' },
  { text: p.role, where: 'title' },
  ...lines('listed', 'specialisations', p.specialisations),
  ...lines('listed', 'services', p.services),
  ...lines('page', 'philosophy', [withoutGoingBack(p.philosophy)]),
  ...lines('page', 'approach', [withoutGoingBack(p.approach)]),
];

/** A life story uses many words in passing, so it answers only to the whole phrase ("rugby", "deep tissue massage"). */
const inTheirStory = (p: Practitioner, ask: Ask) =>
  ` ${wordsIn(withoutGoingBack(p.bio) ?? '').join(' ')}`.includes(` ${ask.must.join(' ')}`);

/**
 * The treatments that match, best first. With nothing typed, the whole list in
 * its own order, so a page can use this as its only list. A small misspelling
 * is put right when nothing matches; `asTyped` turns that off.
 */
export const matchTreatments = (query: string, list: readonly Treatment[], asTyped = false): Match<Treatment>[] =>
  search(query, list, asTyped, treatmentLines);

/** The people who match, best first. With nothing typed, everybody. */
export const matchPeople = (query: string, list: readonly Practitioner[], asTyped = false): Match<Practitioner>[] =>
  search(query, list, asTyped, personLines, inTheirStory);

/** The address of one question on the Questions page: /faq#will-treatment-hurt */
export const faqId = (question: string): string => wordsIn(question).slice(0, 9).join('-');
