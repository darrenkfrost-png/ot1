/**
 * The first whole sentence of a longer passage, for a card summary.
 *
 * Practitioner cards used to clamp the bio to three lines, which cut every one
 * of them mid-word ("postgraduate diplom…", "before a wat…"). A cut-off word
 * looks careless on a healthcare site. This returns the first complete sentence
 * instead, so the card ends on a full stop. The full bio stays on the detail
 * page.
 *
 * If the text has no sentence break and runs past `maxLength`, it is trimmed at
 * the last whole word with an ellipsis, so even then nothing is cut mid-word.
 * A first sentence longer than `maxLength` is still returned whole — the caller
 * clamps it to a few lines, which cuts at a line boundary rather than a comma.
 */
export function excerpt(text: string, maxLength = 200): string {
  const trimmed = text.trim();
  if (!trimmed) return '';

  const match = trimmed.match(/^[\s\S]*?[.!?](?=\s|$)/);
  if (match) return match[0].trim();

  // No sentence terminator at all: trim to a whole word rather than cut one.
  if (trimmed.length <= maxLength) return trimmed;
  const cut = trimmed.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}
