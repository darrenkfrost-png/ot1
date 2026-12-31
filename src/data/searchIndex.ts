import { PRACTITIONERS, TREATMENTS } from './index';
import { FAQS, type FaqItem } from './faq';
import { CLINIC } from './clinic';
import { CLINIC_FACTS } from './clinicFacts';
import { GALLERY_IMAGES } from './images';
import { GUIDE_PLACES, GUIDE_TOPICS } from './guideTopics';
import { NAV_PAGES } from './navigation';
import { BOOKING_URL } from '../constants';
import {
  NEVER_GUESS, askFrom, faqId, matchLines, matchPeople, matchTreatments, personLines, respell, treatmentLines, wordsIn,
  type Ask, type Line,
} from '../utils/careSearch';
import { isEmergency } from '../utils/urgentWords';

/*
 * EVERYTHING THE HEADER SEARCH CAN ANSWER WITH, in one place and fetched only
 * when somebody first reaches for the search box.
 *
 * HONESTY LAW: every row is a page of this site and every word on it is read
 * from the clinic's own data. What the clinic has not told us (parking, prices)
 * is answered with "ring", from clinicFacts.ts, never with a guess.
 */
export interface SearchRow {
  kind: 'urgent' | 'answer' | 'treatment' | 'person' | 'question' | 'guide' | 'page';
  label: string;
  /** The small tag: what this is, or why it matched. */
  hint: string;
  /** The clinic's own words, under the title. */
  note?: string;
  href: string;
  /** Opens outside the site (booking) or dials. The caller must not route it. */
  outside?: 'tab' | 'device';
}
export interface SearchAnswer {
  rows: SearchRow[];
  /** Said above the rows when they are not quite what was typed. */
  say?: string;
  /** The words really looked for, when a misspelling was put right or a word left out. */
  used?: string;
}

/*
 * URGENT WORDS COME FIRST, whatever else matches. The first two lines are the
 * words of the clinic's own answer; the rest are what frightened people type.
 */
const URGENT_FAQ = FAQS.find((f) => /urgent medical help/i.test(f.q));
const URGENT = ('bladder bowel bowels numb numbness saddle fever weakness weak sudden suddenly severe emergency urgent urgently 999 ae ' +
  '111 ambulance hospital chest stroke heart breathless collapse collapsed unconscious paralysed paralysis bleeding overdose suicide suicidal ' +
  'accident crash fracture fractured incontinence incontinent urine urinate seizure convulsion thrombosis clot slurred meningitis sepsis concussion dislocated').split(' ');
const isUrgent = (query: string) => {
  if (isEmergency(query)) return true;
  const typed = wordsIn(query);
  return /\b(weight loss|los(t|ing) weight|cant breathe|not breathing)\b/.test(typed.join(' '))
    || typed.some((w, i) => URGENT.includes(w) || (i === typed.length - 1 && w.length >= 4 && URGENT.some((u) => u.length > 5 && u.startsWith(w))));
};

/* The practical answers. `asks` are the words people use for each. */
const PHONE = CLINIC.telephone.replace(' ', '\u00a0'); // never split over two lines
const ring = `Not on the website yet: ring ${PHONE} to ask.`;
const fact = (key: keyof typeof CLINIC_FACTS, asks: string) => {
  const { question, value } = CLINIC_FACTS[key];
  return { asks: asks.split(' '), row: { kind: 'answer', label: question, hint: 'Contact', note: value ?? ring, href: '/contact' } as SearchRow };
};
const ANSWERS: { asks: string[]; row: SearchRow }[] = [
  {
    asks: 'open opening hours hour times time closed closing monday tuesday wednesday thursday friday saturday sunday weekend evening today tomorrow'.split(' '),
    row: { kind: 'answer', label: 'Opening hours', hint: 'Locations', note: CLINIC.openingHours.map((o) => `${o.days} ${o.hours}`).join(' · '), href: '/locations' },
  },
  {
    asks: 'phone telephone number call ring ringing mobile contact speak'.split(' '),
    row: { kind: 'answer', label: `Call ${PHONE}`, hint: 'Phone', href: `tel:${CLINIC.telephoneLink}`, outside: 'device' },
  },
  {
    asks: 'email mail message write contact'.split(' '),
    row: { kind: 'answer', label: 'Send the clinic a message', hint: 'Contact', note: CLINIC.email, href: '/contact' },
  },
  {
    asks: 'address directions direction where map find location located postcode herne bay kent travel bus train street'.split(' '),
    row: { kind: 'answer', label: 'Find the clinic', hint: 'Locations', note: CLINIC.addressLine, href: '/locations' },
  },
  {
    asks: 'book booking bookings appointment appointments appt reserve availability available'.split(' '),
    row: { kind: 'answer', label: 'Book online', hint: 'Opens in a new tab', note: `Or call ${PHONE}`, href: BOOKING_URL, outside: 'tab' },
  },
  fact('parking', 'parking park car cars'),
  fact('fees', 'price prices pricing priced cost costs fee fees charge charges pay paying payment expensive cheap money tariff'),
  fact('stepFreeAccess', 'accessible accessibility access disabled disability stairs steps lift ramp wheelchair'),
  fact('cancellation', 'cancel cancelling cancellation reschedule rearrange'),
  fact('firstVisitForms', 'form forms paperwork'),
  fact('appointmentLength', 'length duration minutes'),
];
const answers = (word: string, asks: string[]) =>
  asks.some((a) => a === word || (word.length >= 4 && a.startsWith(word) && !URGENT.includes(word)));

/** "How much" and "how long is it" are questions about one fact, in words the search would otherwise drop. */
const plain = (query: string) =>
  query
    .replace(/\bhow much\b(?!\s+(pain|exercise|water))/gi, 'price')
    .replace(/\bhow long (is|are|does|do|will)\b/gi, 'length')
    .replace(/\bwhere (is|are|can|do)\b/gi, 'address');

const TREATMENT_HINT: Record<string, string> = { conditions: 'Treats this', whoFor: 'Who it is for' };
const faqLines = (f: FaqItem): Line[] => [{ text: f.q, where: 'title' }, { text: f.a, where: 'page' }];
const guideTopics = GUIDE_PLACES.map((place) => ({
  place,
  topics: GALLERY_IMAGES.map((src) => GUIDE_TOPICS[src] ?? '').filter((topic) => place.words.test(topic)),
}));

/** What people call a page, when it is not the name on the menu. */
const PAGE_ASKS: Record<string, string> = {
  '/dashboard': 'dashboard tool',
  '/treatments': 'service',
  '/practitioners': 'staff practitioner therapist who',
  '/gallery': 'leaflet poster',
  '/resources': 'video film youtube download leaflet',
  '/faq': 'faq faqs help',
};

/**
 * What a misspelling is measured against: names, lists and titles only. With
 * every word of every answer in it, "bunion" was "corrected" to "union".
 */
let vocabulary: Set<string> | null = null;
const known = () =>
  (vocabulary ??= new Set([
    ...[...TREATMENTS.flatMap(treatmentLines), ...PRACTITIONERS.flatMap(personLines), ...FAQS.flatMap(faqLines)]
      .filter((l) => l.where !== 'page')
      .flatMap((l) => wordsIn(l.text)),
    ...guideTopics.flatMap((g) => g.topics.flatMap(wordsIn)),
    ...NAV_PAGES.flatMap((p) => wordsIn(p.label)),
    ...ANSWERS.flatMap((a) => a.asks),
    ...URGENT,
  ]));

const questionRow = (f: FaqItem, kind: 'urgent' | 'question' = 'question'): SearchRow => ({
  kind, label: f.q, hint: kind === 'urgent' ? 'Urgent help' : 'Question', note: f.a, href: `/faq#${faqId(f.q)}`,
});

function look(query: string): SearchRow[] {
  const ask = askFrom(query);
  if (!ask.must.length) return [];
  const found: { row: SearchRow; score: number }[] = [];
  const add = (row: SearchRow, score: number) => found.push({ row, score });

  for (const a of ANSWERS) {
    const hits = ask.must.filter((w) => answers(w, a.asks));
    // "First appointment" is a question before it is a booking.
    const inPassing = hits.length < ask.must.length && hits.every((w) => w.startsWith('app'));
    if (hits.length) add(a.row, inPassing ? 27 : 40 + hits.length);
  }
  // "Price of sports massage" is answered above; the treatment itself is looked for without the word "price".
  const words = ask.must.filter((w) => !ANSWERS.some((a) => answers(w, a.asks)));
  const rest: Ask = words.length ? { must: words, soft: [...ask.soft, ...ask.must.filter((w) => !words.includes(w))] } : ask;
  const text = [...rest.must, ...ask.soft].join(' ');

  matchTreatments(text, TREATMENTS, true).slice(0, 6).forEach(({ item, where, line, list, score }) =>
    add({
      kind: 'treatment', label: item.title, note: line, href: `/treatments/${item.id}`,
      hint: where === 'title' ? 'Treatment' : TREATMENT_HINT[where === 'listed' ? list ?? '' : ''] ?? 'Mentioned on this page',
    }, score));
  matchPeople(text, PRACTITIONERS, true).slice(0, 3).forEach(({ item, where, line, score }) =>
    add({ kind: 'person', label: item.name, hint: where === 'page' ? 'Mentioned on this page' : 'Our team', note: where === 'listed' ? `${item.role}: ${line}` : item.role, href: `/practitioners/${item.id}` }, score - 1));
  // "Book" or "phone" on its own is already answered; a question that only uses the word in passing is noise.
  FAQS.flatMap((f) => { const m = matchLines(faqLines(f), rest); return m && (words.length || (m.where === 'title' && f !== URGENT_FAQ)) ? [{ f, m }] : []; })
    .sort((a, b) => b.m.score - a.m.score).slice(0, 2)
    .forEach(({ f, m }) => add(questionRow(f), m.score - 1));
  guideTopics.flatMap(({ place, topics }) => {
    const finds = (text: string) => !!matchLines([{ text, where: 'title' }], rest);
    const topic = topics.filter(finds).sort((a, b) => a.length - b.length)[0];
    const named = finds(place.label);
    if (!topic) return [];
    // "Elbow" is in a guide filed under three places; the one meant for elbows comes first.
    const meant = rest.must.some((w) => place.words.test(w));
    const row: SearchRow = { kind: 'guide', label: `Guides: ${place.label}`, hint: 'Read', note: named ? undefined : topic, href: `/gallery?part=${encodeURIComponent(place.label)}` };
    return [{ row, score: named ? 25 : meant ? 24 : 22 }];
  }).sort((a, b) => b.score - a.score).slice(0, 2).forEach(({ row, score }) => add(row, score));
  NAV_PAGES.forEach((p) => { if (matchLines([{ text: `${p.label} ${PAGE_ASKS[p.path] ?? ''}`, where: 'title' }], ask)) add({ kind: 'page', label: p.label, hint: 'Page', href: p.path }, 29); });

  return found.sort((a, b) => b.score - a.score).map((x) => x.row);
}

/**
 * The warnings inside a treatment's long text ("if you are taking
 * anticoagulants, talk to your GP"). Shown as the whole sentence and named a
 * safety note, so it can never read as something the clinic treats.
 */
const WARNING = /\b(your (GP|midwife|doctor)|if you (have|think|are taking)|do not|avoid)\b/i;
const safetyNotes = (query: string): SearchRow[] => {
  const ask = askFrom(query);
  if (!ask.must.length) return [];
  return TREATMENTS.flatMap((t): SearchRow[] => {
    const note = t.content.split(/(?<=[.!?])\s+/).find((line) => WARNING.test(line) && matchLines([{ text: line, where: 'page' }], ask));
    return note ? [{ kind: 'answer', label: `Safety note on the ${t.title} page`, hint: 'Please read', note, href: `/treatments/${t.id}` }] : [];
  });
};

/** Words that are asking for a kind of treatment, rather than naming a part of the body or a symptom. */
const ASKS_FOR_TREATMENT = /^(massage|osteopath|acupunct|hypno|footcare|reflexolog|thai|swedish|aromatherap)/;

export function searchSite(typed: string): SearchAnswer {
  const query = plain(typed);
  let rows = look(query);
  let say: string | undefined;
  let urgent = isUrgent(query);
  let respelt = '';
  let used = query;

  if (!rows.length && !urgent) rows = safetyNotes(query);
  if (!rows.length && !urgent) {
    const ask = askFrom(query);
    const put = respell(ask, known());
    if (put) {
      const again = [...put.must, ...put.soft].join(' ');
      rows = look(again);
      urgent = isUrgent(again);
      respelt = again;
      if (rows.length || urgent) used = again;
      if (rows.length || urgent) say = `Showing results for “${[...put.must, ...put.soft].join(' ')}”.`;
    }
    // Still nothing: leave out a word no page has, and say which.
    if (!rows.length && !urgent && !ask.must.some((w) => NEVER_GUESS.has(w))) {
      const has = (w: string) => look(w).length > 0;
      const kept = ask.must.filter(has);
      const missing = ask.must.filter((w) => !has(w));
      if (kept.length && missing.length) {
        rows = look([...kept, ...ask.soft].join(' '));
        used = [...kept, ...ask.soft].join(' ');
        // The word left out may be the one that matters, so "face" alone must not offer a face massage.
        if (!kept.some((w) => ASKS_FOR_TREATMENT.test(w))) rows = rows.filter((r) => r.kind !== 'treatment' && r.kind !== 'person');
        if (rows.length) say = `The search did not find “${missing.join(' ')}”. These mention “${kept.join(' ')}”.`;
      }
    }
  }
  if (urgent && URGENT_FAQ) {
    const first = questionRow(URGENT_FAQ, 'urgent');
    const alone = isEmergency(typed) || isEmergency(query) || (!!say && !!respelt && isEmergency(respelt));
    rows = [first, ...rows.filter((r) => r.href !== first.href && !(alone && (r.kind === 'treatment' || r.kind === 'person')))];
  }
  return { rows: rows.slice(0, 9), say, used };
}
