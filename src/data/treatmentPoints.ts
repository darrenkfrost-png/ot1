import type { Treatment } from './index';

/*
 * AT A GLANCE, for the treatments that have no "who is it for" list.
 *
 * HONESTY LAW: every line is lifted word for word from that treatment's own
 * text on the clinic's page. A line that is no longer in the text is dropped,
 * never shown. Lines the text does not support ("Prevents tendon injuries",
 * "Accelerates recovery time") are deliberately not here.
 */
const LINES: Record<string, string[]> = {
  'swedish-massage': ['loosen tight muscles and improve circulation', 'moderate pressure and oils or creams', 'encourage relaxation', 'relieve stress'],
  'therapeutic-massage': ['working on the soft tissues of the body', 'a therapeutic full-body massage', 'a therapeutic back massage'],
  'thai-oil-massage': ['tailor-made for you', 'a blend of aromatic oils chosen to suit the needs of your problem areas'],
  'digestive-massage': ['designed to support gastrointestinal function', 'relieve discomfort associated with conditions like constipation, bloating, and menstrual cramps', 'release muscular and fascial tension in the abdominal area'],
  'pregnancy-massage': ['not a deep tissue massage', 'light, relaxing, long strokes that help circulation', 'gentle strokes over your bump', 'designed to help you feel comfortable and at ease'],
  'natural-face-lift': ['gentle, non-invasive and deeply relaxing', 'soften the appearance of wrinkles and puffiness', 'eases tension in the jaw, neck and shoulders', 'leaves skin looking and feeling refreshed'],
  'indian-head-massage': ['relieves head, neck and shoulder tension', 'improves circulation', 'may help some people with sinus and headache problems'],
  'thai-foot-massage': ['a massage of the feet and lower legs', 'invigorating and deeply relaxing', 'massage, stretching and acupressure to stimulate reflex points'],
  'hot-stone-massage': ['smooth, heated basalt stones placed on key points of the body', 'long, gliding strokes', 'deeply relaxing'],
  'sports-massage': ['anyone from professional athletes to weekend players', 'more vigorous', 'pre-event (invigorating), post-event (recovery), or maintenance care'],
};

export const pointsFor = (t: Treatment): string[] =>
  (LINES[t.id] ?? []).filter((line) => t.content.includes(line)).map((line) => line[0].toUpperCase() + line.slice(1));
