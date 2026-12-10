import { CLINIC } from './clinic';

/**
 * CONFIRMED-FACTS REGISTER
 *
 * Several pages want to answer a practical question — is there parking, is the
 * clinic step-free, what does an appointment cost, how long is it, are there
 * forms, what is the cancellation policy, which days is it open. The clinic has
 * not confirmed these yet, and the HONESTY LAW forbids guessing. So each fact
 * lives here with its confirmed value or `null`, and a page renders the value
 * if it exists or, if it does not, tells the patient to ring and ask — never a
 * made-up answer.
 *
 * HOW TO CONFIRM ONE. When the clinic confirms a fact, set its `value`, and set
 * `confirmedBy` (who at the clinic said so) and `confirmedOn` (the date). The
 * honesty audit FAILS if a fact has a value but no `confirmedOn`, so a value can
 * never slip in unattributed. It also fails if a page states one of these facts
 * in words (e.g. "free parking", a "£NN" price, a "60-minute" session) anywhere
 * but this register — that is exactly the kind of invented detail that has had
 * to be removed from this site before.
 */
export type ClinicFact = {
  /** What a patient is trying to find out. */
  question: string;
  /** The clinic's confirmed answer, or null until the clinic confirms it. */
  value: string | null;
  /** Who at the clinic confirmed the value. Required once `value` is set. */
  confirmedBy?: string;
  /** The date the value was confirmed, as YYYY-MM-DD. Required once `value` is set. */
  confirmedOn?: string;
};

export const CLINIC_FACTS: Record<string, ClinicFact> = {
  parking: { question: 'Is there parking at or near the clinic?', value: null },
  stepFreeAccess: { question: 'Is the clinic step-free and wheelchair accessible?', value: null },
  fees: { question: 'What does an appointment cost?', value: null },
  appointmentLength: { question: 'How long is an appointment?', value: null },
  firstVisitForms: { question: 'Are there forms to complete before the first visit?', value: null },
  cancellation: { question: 'What is the cancellation policy?', value: null },
  daysWorked: { question: 'Which days is the clinic open?', value: null },
};

/** What a page shows when a fact is not yet confirmed: ask, never guess. */
export const askTheClinic = `Ring ${CLINIC.telephone} to ask`;

/**
 * The confirmed answer to a fact, or an invitation to ring the clinic. Use this
 * in a page instead of writing the answer inline, so an unconfirmed fact can
 * never become an invented one.
 */
export const factOrAsk = (key: keyof typeof CLINIC_FACTS): string => {
  const fact = CLINIC_FACTS[key];
  return fact && fact.value ? fact.value : askTheClinic;
};
