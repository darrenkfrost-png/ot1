import { CLINIC } from '../data/clinic';

/*
 * One way to write the opening hours.
 *
 * The site showed them with pipes, dots, caps, colons and spaced/unspaced
 * dashes in six places. These helpers read CLINIC.openingHours (the single
 * source) and present it one way everywhere, so nothing is typed twice and the
 * data stays single-sourced for the honesty audit.
 */

const DAY_ABBR: Record<string, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

/** Collapse any spaced hyphen or en dash to a tight en dash. */
const tightDash = (s: string): string => s.replace(/\s*[–-]\s*/g, '–');

/** "Monday – Friday" -> "Mon–Fri"; "Saturday" -> "Sat". */
const abbreviateDays = (days: string): string =>
  tightDash(days.replace(/Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday/g, (m) => DAY_ABBR[m] ?? m));

export interface OpeningEntry {
  days: string;
  hours: string;
}

/** The days the clinic is actually open (drops "Closed" days). */
export function openDays(): OpeningEntry[] {
  return CLINIC.openingHours
    .filter((e) => !/closed/i.test(e.hours))
    .map((e) => ({ days: abbreviateDays(e.days), hours: tightDash(e.hours) }));
}

/**
 * Compact one-liner, e.g. "Mon–Fri 8am–8pm · Sat 8am–12 noon".
 * Used in facts rows and meta lines.
 */
export function formatHours(): string {
  return openDays()
    .map((e) => `${e.days} ${e.hours}`)
    .join(' · ');
}
