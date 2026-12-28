import { GALLERY_IMAGES } from './images';
import type { BodyPlace } from './painMap';

/*
 * WHAT EACH GUIDE IS ABOUT, IN WORDS.
 *
 * The guides are pictures of text. A screen reader used to announce them as
 * "Open patient guide 1 of 42, Open patient guide 2 of 42…", so a blind or
 * partially sighted patient had no way to tell the sciatica guides from the
 * headache ones. Each subject below was read off the guide itself by looking
 * at it — its real subject, not its printed headline, because several print
 * production labels ("Headline:", "Hero Illustration") that must never become
 * a control's name. A guide restored later without a line here falls back to
 * its number, so nothing breaks; add its subject when it comes back.
 *
 * These name the subject only. A text version of what each guide SAYS needs
 * the clinic to approve the medical wording first.
 */
export const GUIDE_TOPICS: Record<string, string> = {
  '/images/gallery-02.webp': 'Sciatica: three common causes',
  '/images/gallery-03.webp': 'Understanding sciatica',
  '/images/gallery-05.webp': 'The path of the sciatic nerve',
  '/images/gallery-06.webp': 'The sciatic nerve through the hip and leg',
  '/images/gallery-07.webp': 'Sciatica: its three main causes and how each is treated',
  '/images/gallery-08.webp': 'How a compressed spine irritates the sciatic nerve',
  '/images/gallery-09.webp': 'Sciatica: warning signs and self-help',
  '/images/gallery-11.webp': 'Sciatica: its three main causes, in a table',
  '/images/gallery-13.webp': 'Neck-related headaches, tennis elbow and heel pain',
  '/images/gallery-14b.webp': 'Headaches that start in the neck',
  '/images/gallery-15b.webp': 'Plantar fasciitis: heel and arch pain',
  '/images/gallery-16.webp': "Tennis elbow and golfer's elbow",
  '/images/gallery-17.webp': 'Headaches that start in the neck',
  '/images/gallery-18.webp': 'Arch and heel pain',
  '/images/gallery-19.webp': 'Headaches that start in the neck',
  '/images/gallery-22b.webp': 'Head posture and neck-related headaches',
  '/images/gallery-24b.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-25.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-26b.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-28.webp': 'Sports massage for active people',
  '/images/gallery-29.webp': 'Hip, pelvic and back changes in pregnancy',
  '/images/gallery-31b.webp': 'Jaw pain (TMJ)',
  '/images/gallery-33b.webp': 'Rib pain and breathing',
  '/images/gallery-35.webp': 'Ankle sprains and balance',
  '/images/gallery-37.webp': 'Knee pain in growing young athletes',
  '/images/gallery-38.webp': 'Long-lasting pain and a sensitive nervous system',
  '/images/gallery-40b.webp': 'Long-lasting pain and a sensitive nervous system',
  '/images/gallery-41b.webp': 'Wear and tear in the hip (osteoarthritis)',
  '/images/gallery-42.webp': 'How your treatment is chosen with you',
  '/images/gallery-44.webp': 'Neck strain from screens and desk work',
  '/images/gallery-45b.webp': 'Sitting well: the pelvis at a desk',
  '/images/gallery-46b.webp': 'Neck strain from screens and desk work',
  '/images/gallery-47b.webp': 'Massage for muscle tension from stress',
  '/images/gallery-49.webp': 'Sleeping positions and a pillow between the knees',
  '/images/gallery-50.webp': "The clinic's approach to recovery",
  '/images/gallery-51.webp': 'Spinal stenosis: a narrowed spinal canal',
  '/images/gallery-52.webp': 'Piriformis syndrome: a hip muscle and the sciatic nerve',
  '/images/gallery-53.webp': 'A slipped (herniated) disc',
  '/images/gallery-54.webp': 'Sciatica: how lying, sitting and standing change it',
  '/images/gallery-55.webp': 'Sciatica: the different kinds of symptoms',
  '/images/gallery-56.webp': 'The sciatic nerve, the largest nerve in the body',
  '/images/gallery-57b.webp': 'Sciatica: similar symptoms, different causes',
};

/** `lit` and `look` say which bones of the 3D figure go with each choice; none means the whole figure. */
export const GUIDE_PLACES = ([
  { label: 'Back and sciatica', words: /sciati|spine|spinal|disc\b|\bback\b/i, lit: ['back', 'hips'], look: 'back' },
  { label: 'Neck and headaches', words: /neck|headache/i, lit: ['neck', 'head'], look: 'neck' },
  { label: 'Hip and knee', words: /\bhip\b|knee|pelvi/i, lit: ['hips', 'knees'], look: 'hips' },
  { label: 'Foot and ankle', words: /heel|arch|ankle|plantar/i, lit: ['feet'], look: 'feet' },
  { label: 'Arm, jaw and ribs', words: /elbow|jaw|\brib\b/i, lit: ['arms', 'jaw', 'chest'], look: null },
  { label: 'Long-lasting pain', words: /long-lasting/i, lit: [], look: null },
  { label: 'Everyday life', words: /desk|sleep|sitting|pregnancy|stress|active people|athletes/i, lit: [], look: null },
  { label: 'Your treatment', words: /treatment is chosen|approach|massage/i, lit: [], look: null },
] satisfies { label: string; words: RegExp; lit: BodyPlace[]; look: BodyPlace | null }[]).filter(({ words }) => GALLERY_IMAGES.some((src) => words.test(GUIDE_TOPICS[src] ?? '')));
