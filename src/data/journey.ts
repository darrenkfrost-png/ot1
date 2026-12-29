import { PRACTITIONERS, TREATMENTS } from './index';
import { GUIDE_PLACES, GUIDE_TOPICS } from './guideTopics';

/*
 * What hangs in the front page's tunnel, in the order you pass it. Names,
 * words and pictures are all read from the clinic's own data; nothing about
 * the clinic is written here.
 */

/** One each of the treatments whose picture is its own: several share a photograph, and passing the same one twice looks like a mistake. Sports massage is left out until its photograph is replaced: the file has a picture library's watermark across it. */
const SHOWN = ['osteopathy', 'acupuncture', 'swedish-massage', 'indian-head-massage', 'footcare', 'pregnancy-massage', 'hypnotherapy', 'thai-oil-massage', 'thai-foot-massage'];
/** Guides that are mostly picture, so they still say something at a glance. */
const GUIDES = ['05', '19', '22b', '15b', '24b', '08', '16'];

/** The guides page, already sorted to this guide's part of the body. */
const guidesAbout = (title: string) => {
  const part = GUIDE_PLACES.find((g) => g.words.test(title))?.label;
  return part ? `/gallery?part=${encodeURIComponent(part)}` : '/gallery';
};

export interface Stop {
  id: string;
  to: string;
  title: string;
  note?: string;
  image: string;
  shape: 'wide' | 'tall' | 'page';
}
export interface Chapter {
  id: string;
  name: string;
  heading: string;
  all: { to: string; label: string };
  stops: Stop[];
}

export const JOURNEY: Chapter[] = [
  {
    id: 'treatments',
    name: 'Treatments',
    heading: 'What we offer',
    all: { to: '/treatments', label: `All ${TREATMENTS.length} treatments` },
    stops: SHOWN.flatMap((id) => {
      const t = TREATMENTS.find((x) => x.id === id);
      return t ? [{ id: t.id, to: `/treatments/${t.id}`, title: t.title, image: t.image, shape: 'wide' as const }] : [];
    }),
  },
  {
    id: 'people',
    name: 'People',
    heading: 'Who you will see',
    all: { to: '/practitioners', label: 'Meet the whole team' },
    stops: PRACTITIONERS.map((p) => ({ id: p.id, to: `/practitioners/${p.id}`, title: p.name, note: p.role, image: p.image, shape: 'tall' as const })),
  },
  {
    id: 'guides',
    name: 'Guides',
    heading: 'Guides to read at home',
    all: { to: '/gallery', label: 'All the patient guides' },
    stops: GUIDES.flatMap((n) => {
      const file = `gallery-${n}.webp`;
      const title = GUIDE_TOPICS[`/images/${file}`];
      return title ? [{ id: `guide-${n}`, to: guidesAbout(title), title, note: 'Patient guide', image: `/images/small/${file}`, shape: 'page' as const }] : [];
    }),
  },
];
