/**
 * The appearance themes — one list, read by the ThemePicker (and available to
 * the audits and a style guide).
 *
 * Only id, name and note live here. The COLOURS live once, in the CSS theme
 * blocks in index.css (:root / [data-app-theme='…']). The picker's swatches
 * draw themselves by setting data-app-theme on a small element and reading
 * var(--app-bg), var(--panel-bg) and var(--panel-text) from it, so a swatch
 * can never drift from the real theme the way the hand-copied hex values here
 * used to.
 */
export type ThemeId =
  | 'clinical'
  | 'midnight'
  | 'sand'
  | 'contrast'
  | 'ocean'
  | 'forest'
  | 'graphite'
  | 'blush'
  | 'ice';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  note: string;
}

export const THEMES: ThemeMeta[] = [
  { id: 'clinical', name: 'Clinical', note: 'The original — light panels, teal accents' },
  { id: 'midnight', name: 'Midnight', note: 'Dark panels, easier at night' },
  { id: 'sand', name: 'Sand', note: 'Warm paper, softer than white' },
  { id: 'contrast', name: 'High contrast', note: 'Strong edges, maximum legibility' },
  { id: 'ocean', name: 'Ocean', note: 'Deep blue, calm and cool' },
  { id: 'forest', name: 'Forest', note: 'Deep green, quiet and grounded' },
  { id: 'graphite', name: 'Graphite', note: 'Neutral dark, no colour cast' },
  { id: 'blush', name: 'Blush', note: 'Warm and gentle, softer than white' },
  { id: 'ice', name: 'Ice', note: 'Cool daylight, crisp and clean' },
];
