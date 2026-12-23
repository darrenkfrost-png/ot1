import { TREATMENTS, type Treatment } from './index';

/** The places on the spine, head to foot. */
export const SPINE_REGIONS = ['head', 'neck', 'shoulders', 'back', 'hips', 'feet'] as const;
export type SpineRegion = (typeof SPINE_REGIONS)[number];

/**
 * "WHERE DOES IT HURT?" - the front page's answers.
 *
 * Nothing here is written for the page. Each entry only POINTS at words that
 * are already on the clinic's own treatment pages (its conditions, "who is
 * this for" and benefits lists), and anything that is not found there word for
 * word is dropped rather than shown. So this can never claim to treat
 * something the clinic does not say it treats.
 */
const POINTS: Record<SpineRegion, { label: string; from: [string, string[]][] }> = {
  head: {
    label: 'Head & jaw',
    from: [
      ['osteopathy', ['Migraine prevention']],
      ['acupuncture', ['Chronic tension-type headaches', 'Migraines', 'Dental pain']],
      ['indian-head-massage', ['May ease headaches', 'May ease sinus problems']],
      ['natural-face-lift', ['Relieves jaw tension']],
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
    label: 'Shoulders & arms',
    from: [
      ['osteopathy', ['Shoulder, arm, elbow & wrist pain', 'Trapped nerves', 'Sports injuries']],
      ['indian-head-massage', ['Relieves neck & shoulder tension']],
      ['acupuncture', ['Joint pain']],
    ],
  },
  back: {
    label: 'Lower back',
    from: [
      ['osteopathy', ['Lower back pain', 'Sciatica', 'Trapped nerves', 'Pregnancy-related pain', 'Muscle spasm']],
      ['acupuncture', ['Chronic (long-term) pain']],
    ],
  },
  hips: {
    label: 'Hips & knees',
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
  id: SpineRegion;
  label: string;
  options: { treatment: Treatment; words: string[] }[];
}

export const PAIN_MAP: PainAnswer[] = SPINE_REGIONS.map((id) => ({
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
