type Line = { saveData?: boolean; effectiveType?: string };
const line = (): Line | undefined =>
  typeof navigator === 'undefined' ? undefined : (navigator as Navigator & { connection?: Line }).connection;

/** The visitor is paying for every byte and has asked us to spare them. */
export const savingData = () => line()?.saveData === true;

/** A line too slow for a big film to arrive in good time. */
export const slowLine = () => savingData() || /2g|3g/.test(line()?.effectiveType ?? '');

/** A phone or tablet held upright: the films have a version framed for it. */
export const isTall = () => typeof window !== 'undefined' && window.innerHeight > window.innerWidth;
