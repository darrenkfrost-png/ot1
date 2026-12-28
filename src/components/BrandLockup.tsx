import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CLINIC } from '../constants';
import { cn } from '../lib/utils';

/**
 * ONE brand lockup for the whole site.
 *
 * The name is the brand, and it used to be typeset four different ways: the
 * sidebar was 15px bold with a 10px letter-spaced caps second line; the footer
 * was one 24px line that wrapped badly at 1440px, leaving "Osteopathy &"
 * dangling over "Wellbeing @CT6"; the screensaver was another size again; the
 * door had none. This renders one spec everywhere, from CLINIC.name:
 *
 *   Osteopathy & Wellbeing
 *   @CT6 · Herne Bay
 *
 * split into two deliberate lines so the name can never wrap into "@" leaving
 * "CT6", with the second line calm (12px, weight 600) rather than the old
 * 10px / weight 900 / wide caps that was the smallest text on the site.
 *
 * The emblem keeps its job of replaying the opening film (where asked); the
 * NAME is a link home, which is what everyone expects when they click it.
 */

type BrandLayout = 'horizontal' | 'stacked' | 'mark';
/**
 * Where the lockup sits. 'panel' uses the themed panel text colours (the
 * sidebar, which turns dark under Midnight/Ocean/Forest/Graphite); 'onLight'
 * and 'onDark' are for a known light card (footer, print) or a dark ground
 * (door, screensaver).
 */
type BrandTone = 'panel' | 'onLight' | 'onDark';

interface BrandLockupProps {
  layout?: BrandLayout;
  /** Emblem size in px. */
  size?: number;
  tone?: BrandTone;
  className?: string;
  /** The emblem replays the opening film when pressed (sidebar and footer). */
  replayIntroOnClick?: boolean;
  /** Force the still emblem instead of the film. */
  still?: boolean;
  /** Emblem background treatment, passed straight to Logo. */
  variant?: 'light' | 'dark' | 'gradient';
}

// 'Osteopathy & Wellbeing @CT6' -> primary line + '@CT6' tag, so both come
// from the single CLINIC.name and nothing is typed twice.
const [BRAND_PRIMARY, BRAND_TAG_RAW] = CLINIC.name.split(' @');
const BRAND_TAG = BRAND_TAG_RAW ? `@${BRAND_TAG_RAW}` : '';
const BRAND_SECOND = `${BRAND_TAG}${BRAND_TAG ? ' · ' : ''}${CLINIC.address.town}`;

const PRIMARY_TONE: Record<BrandTone, string> = {
  panel: 'text-[var(--panel-text)]',
  onLight: 'text-slate-900',
  onDark: 'text-white',
};
const SECOND_TONE: Record<BrandTone, string> = {
  panel: 'text-[var(--panel-text-muted)]',
  onLight: 'text-slate-600',
  onDark: 'text-slate-300',
};

export const BrandLockup: React.FC<BrandLockupProps> = ({
  layout = 'horizontal',
  size = 42,
  tone = 'panel',
  className,
  replayIntroOnClick = false,
  still = false,
  variant = 'gradient',
}) => {
  const emblem = (
    <Logo
      size={size}
      variant={variant}
      still={still}
      replayIntroOnClick={replayIntroOnClick}
      className="shrink-0"
    />
  );

  if (layout === 'mark') {
    // Emblem only (collapsed sidebar). It is still a link home when it is not
    // the film-replay button, so a logo-shaped thing always goes home.
    return replayIntroOnClick ? (
      <div className={className}>{emblem}</div>
    ) : (
      <Link
        to="/"
        aria-label={`${CLINIC.name}, home`}
        className={cn('inline-flex rounded-full focus-visible:outline-teal-500', className)}
      >
        {emblem}
      </Link>
    );
  }

  const stacked = layout === 'stacked';

  const nameBlock = (
    <Link
      to="/"
      aria-label={`${CLINIC.name}, home`}
      className={cn(
        'group/brand flex flex-col leading-tight min-w-0 rounded focus-visible:outline-teal-500',
        stacked && 'items-center text-center'
      )}
    >
      {/* 0.9375rem = 15px, set in rem so Settings > Text size still scales it.
          font-display (Outfit) bold, the practice trademark. */}
      <span
        className={cn(
          'font-display font-bold tracking-tight whitespace-nowrap',
          // Beside the emblem there is a fixed width to fill, so the name stops growing where it would be cut.
          stacked ? 'text-[0.9375rem]' : 'text-[min(0.9375rem,15px,4vw)]',
          'group-hover/brand:underline decoration-2 underline-offset-2',
          PRIMARY_TONE[tone]
        )}
      >
        {BRAND_PRIMARY}
      </span>
      {/* Calmed from 10px/900/0.35em caps to 12px/600/0.12em. Allowed to wrap. */}
      <span
        className={cn(
          'font-semibold tracking-[0.12em]',
          stacked ? 'text-xs' : 'text-[min(0.75rem,12px,3.2vw)] whitespace-nowrap',
          SECOND_TONE[tone]
        )}
      >
        {BRAND_SECOND}
      </span>
    </Link>
  );

  return (
    <div
      className={cn(
        'flex min-w-0',
        stacked ? 'flex-col items-center gap-3' : 'flex-row items-center gap-3',
        className
      )}
    >
      {emblem}
      {nameBlock}
    </div>
  );
};

export default BrandLockup;
