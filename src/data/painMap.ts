import { TREATMENTS, type Treatment } from './index';

/** The places on the body, head to foot. */
export const BODY_PLACES = ['head', 'jaw', 'neck', 'shoulders', 'chest', 'arms', 'tummy', 'back', 'hands', 'hips', 'knees', 'feet'] as const;
export type BodyPlace = (typeof BODY_PLACES)[number];

/** Whose bones these are. Their licence asks for this line wherever the figure is shown. */
export const BODY_CREDIT = {
  text: 'BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International',
  source: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html',
};

/**
 * "WHERE DOES IT HURT?" - the front page's answers.
 *
 * Nothing here is written for the page. Each entry only POINTS at words that
 * are already on the clinic's own treatment pages (its conditions, "who is
 * this for" and benefits lists), and anything that is not found there word for
 * word is dropped rather than shown. So this can never claim to treat
 * something the clinic does not say it treats.
 */
const POINTS: Record<BodyPlace, { label: string; from: [string, string[]][] }> = {
  head: {
    label: 'Head',
    from: [
      ['osteopathy', ['Migraine prevention']],
      ['acupuncture', ['Chronic tension-type headaches', 'Migraines']],
      ['indian-head-massage', ['May ease headaches', 'May ease sinus problems']],
    ],
  },
  jaw: {
    label: 'Jaw & teeth',
    from: [
      ['natural-face-lift', ['Relieves jaw tension']],
      ['hypnotherapy', ['Dental Phobia & Bruxism']],
      ['acupuncture', ['Dental pain']],
    ],
  },
  neck: {
    label: 'Neck',
    from: [
      ['osteopathy', ['Neck pain', 'Trapped nerves', 'Muscle spasm']],
      ['indian-head-massage', ['Relieves neck & shoulder tension']],
    ],
  },
  shoulders: {
    label: 'Shoulders',
    from: [
      ['osteopathy', ['Shoulder, arm, elbow & wrist pain', 'Trapped nerves', 'Sports injuries']],
      ['indian-head-massage', ['Relieves neck & shoulder tension']],
      ['acupuncture', ['Joint pain']],
    ],
  },
  chest: {
    label: 'Upper back',
    from: [
      ['osteopathy', ['Muscle spasm', 'Trapped nerves', 'General aches & pains']],
      ['hot-stone-massage', ['Reduces muscle spasms', 'Improves flexibility']],
      ['swedish-massage', ['Eases stress and pain']],
    ],
  },
  arms: {
    label: 'Arms & elbows',
    from: [
      ['osteopathy', ['Shoulder, arm, elbow & wrist pain', 'Trapped nerves', 'Sports injuries']],
      ['acupuncture', ['Joint pain']],
      ['sports-massage', ['Reduces muscle fatigue', 'Prevents tendon injuries']],
    ],
  },
  tummy: {
    label: 'Tummy',
    from: [
      ['digestive-massage', ['Eases constipation', 'Reduces bloating', 'Relieves menstrual cramps']],
      ['hypnotherapy', ['IBS – Gut Directed Hypnotherapy']],
    ],
  },
  back: {
    label: 'Lower back',
    from: [
      ['osteopathy', ['Lower back pain', 'Sciatica', 'Trapped nerves', 'Pregnancy-related pain', 'Muscle spasm']],
      ['acupuncture', ['Chronic (long-term) pain']],
    ],
  },
  hands: {
    label: 'Wrists & hands',
    from: [
      ['osteopathy', ['Shoulder, arm, elbow & wrist pain', 'Arthritic pain', 'Trapped nerves']],
      ['acupuncture', ['Joint pain']],
    ],
  },
  hips: {
    label: 'Hips & pelvis',
    from: [
      ['osteopathy', ['Hip & knee pain', 'Arthritic pain', 'Pregnancy-related pain', 'Sciatica']],
      ['acupuncture', ['Joint pain']],
    ],
  },
  knees: {
    label: 'Knees',
    from: [
      ['osteopathy', ['Hip & knee pain', 'Arthritic pain', 'Sports injuries']],
      ['acupuncture', ['Joint pain']],
    ],
  },
  feet: {
    label: 'Feet & ankles',
    from: [
      ['osteopathy', ['Foot & ankle pain']],
      ['footcare', ['Removal of corns and hard skin', 'Cracked heels', 'Ingrown toenails', 'Verrucae']],
      ['thai-foot-massage', ['Invigorating and deeply relaxing']],
    ],
  },
};

export interface PainAnswer {
  id: BodyPlace;
  label: string;
  options: { treatment: Treatment; words: string[] }[];
}

export const PAIN_MAP: PainAnswer[] = BODY_PLACES.map((id) => ({
  id,
  label: POINTS[id].label,
  options: POINTS[id].from.flatMap(([treatmentId, words]) => {
    const treatment = TREATMENTS.find((t) => t.id === treatmentId);
    if (!treatment) return [];
    const said = new Set([...(treatment.conditions ?? []), ...(treatment.whoFor ?? []), ...(treatment.benefits ?? [])]);
    const kept = words.filter((w) => said.has(w));
    return kept.length ? [{ treatment, words: kept }] : [];
  }),
}));
