import React from 'react';
import { cn } from '../lib/utils';

/**
 * Quiet anatomical detail.
 *
 * A clinic's decoration may as well be about the body. These are drawn as flat
 * SVG at very low opacity — no blur filters, no per-frame work — so they cost
 * essentially nothing to composite, which matters on pages that already carry
 * moving artwork.
 */

type MotifProps = {
  className?: string;
  /** 0–100. Kept deliberately faint; this is texture, not illustration. */
  opacity?: number;
};

/** A column of vertebrae with their discs, seen from behind. */
export const SpineMotif: React.FC<MotifProps> = ({ className, opacity = 6 }) => (
  <svg
    viewBox="0 0 120 460"
    aria-hidden="true"
    className={cn('pointer-events-none select-none', className)}
    style={{ opacity: opacity / 100 }}
    fill="none"
  >
    {Array.from({ length: 11 }).map((_, i) => {
      const y = 24 + i * 38;
      const width = 34 + i * 2.6;
      return (
        <g key={i} stroke="currentColor" strokeWidth="2">
          {/* vertebral body */}
          <rect pathLength={1} x={60 - width / 2} y={y} width={width} height="20" rx="7" />
          {/* transverse processes */}
          <line pathLength={1} x1={60 - width / 2 - 13} y1={y + 10} x2={60 - width / 2} y2={y + 10} strokeLinecap="round" />
          <line pathLength={1} x1={60 + width / 2} y1={y + 10} x2={60 + width / 2 + 13} y2={y + 10} strokeLinecap="round" />
          {/* the disc below it */}
          {i < 10 && <line pathLength={1} x1={60 - width / 2 + 4} y1={y + 28} x2={60 + width / 2 - 4} y2={y + 28} strokeLinecap="round" opacity="0.55" />}
        </g>
      );
    })}
  </svg>
);

/** Shoulder, neck and the line of the trapezius. */
export const NeckMotif: React.FC<MotifProps> = ({ className, opacity = 6 }) => (
  <svg
    viewBox="0 0 220 200"
    aria-hidden="true"
    className={cn('pointer-events-none select-none', className)}
    style={{ opacity: opacity / 100 }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    {/* the head, down to the jaw */}
    <path pathLength={1} d="M92 74c-2-8-14-16-16-34C74 18 90 6 110 6s36 12 34 34c-2 18-14 26-16 34" />
    <path pathLength={1} d="M84 56c6 14 16 20 26 20s20-6 26-20" opacity="0.6" />
    {/* neck to shoulders */}
    <path pathLength={1} d="M92 74c0 18-2 26-22 34-24 8-44 14-52 40-3 12-4 24-4 40" />
    <path pathLength={1} d="M128 74c0 18 2 26 22 34 24 8 44 14 52 40 3 12 4 24 4 40" />
    {/* the seven bones of the neck, collarbones and spine */}
    <path pathLength={1} d="M103 84c4.2 4 9.8 4 14 0" opacity="0.75" />
    <path pathLength={1} d="M102.5 92c4.5 4 10.5 4 15.0 0" opacity="0.75" />
    <path pathLength={1} d="M102 100c4.8 4 11.2 4 16 0" opacity="0.75" />
    <path pathLength={1} d="M101 108c5.4 4 12.6 4 18 0" opacity="0.75" />
    <path pathLength={1} d="M100 116c6.0 4 14.0 4 20 0" opacity="0.75" />
    <path pathLength={1} d="M99 124c6.6 4 15.4 4 22 0" opacity="0.75" />
    <path pathLength={1} d="M98 133c7.2 4 16.8 4 24 0" opacity="0.75" />
    <path pathLength={1} d="M104 146C84 138 60 142 34 132" opacity="0.7" />
    <path pathLength={1} d="M116 146c20-8 44-4 70-14" opacity="0.7" />
    <path pathLength={1} d="M110 142v48" opacity="0.5" />
  </svg>
);

/** Hip, femur and knee — the line a leg takes under load. */
export const LegMotif: React.FC<MotifProps> = ({ className, opacity = 6 }) => (
  <svg
    viewBox="0 0 140 420"
    aria-hidden="true"
    className={cn('pointer-events-none select-none', className)}
    style={{ opacity: opacity / 100 }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    {/* thigh bone, with its ball and its two knuckles at the knee */}
    <path pathLength={1} d="M52 26a20 20 0 1 0 14 36c4 40 2 78-2 112-2 12-12 16-12 28 0 10 12 14 20 8 8 6 24 4 24-8 0-12-10-16-12-28-4-36-2-74 6-108 6-12 6-28-6-34-10-4-16-2-22-4Z" />
    {/* kneecap */}
    <path pathLength={1} d="M62 206c0-8 6-13 12-13s12 5 12 13-6 14-12 14-12-6-12-14Z" opacity="0.7" />
    {/* shin bone and the slim one beside it */}
    <path pathLength={1} d="M52 230c10-6 34-6 44 0 2 10-8 16-12 26-6 34-4 76 0 108 0 10 4 14 2 22-8 4-20 4-26-2 0-34 0-92-2-126 0-10-10-16-6-28Z" />
    <path pathLength={1} d="M100 240c6 4 4 12 0 18-2 40-2 82-6 118 2 8 0 14-4 18" opacity="0.6" />
    <path pathLength={1} d="M48 404c18 8 42 8 60 0" opacity="0.5" />
  </svg>
);

/** Foot in profile — arch, heel and the line of the toes. */
export const FootMotif: React.FC<MotifProps> = ({ className, opacity = 6 }) => (
  <svg
    viewBox="0 0 260 180"
    aria-hidden="true"
    className={cn('pointer-events-none select-none', className)}
    style={{ opacity: opacity / 100 }}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    {/* one outline: shin, heel, sole with its arch, toes and instep */}
    <path pathLength={1} d="M66 8c2 26-2 44-10 62-10 20-22 40-18 62 3 18 22 26 44 24 26-2 38-20 62-20 24 0 36 16 62 18 20 2 34-4 36-14 2-12-14-20-34-26-34-10-66-24-82-46-8-12-10-34-8-60" />
    {/* the bones that carry the arch */}
    <path pathLength={1} d="M52 122c6-16 24-24 42-18 10 4 14 14 8 24-10 14-32 20-44 14-6-4-8-12-6-20Z" opacity="0.7" />
    <path pathLength={1} d="M80 98c0-14 10-24 24-22 12 2 18 12 14 22" opacity="0.7" />
    <path pathLength={1} d="M108 122c22-8 48-2 84 16" opacity="0.6" />
    <path pathLength={1} d="M116 108c26-4 52 8 82 24" opacity="0.6" />
    <path pathLength={1} d="M200 138c10 2 18 4 26 8" opacity="0.6" />
  </svg>
);

/** The CT6 emblem, faint, as a watermark. */
export const EmblemWatermark: React.FC<MotifProps> = ({ className, opacity = 4 }) => (
  <svg
    viewBox="0 0 100 100"
    aria-hidden="true"
    className={cn('pointer-events-none select-none', className)}
    style={{ opacity: opacity / 100 }}
  >
    <circle pathLength={1} cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="4" />
    <circle pathLength={1} cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.6" />
    <text
      x="50"
      y="50"
      fill="currentColor"
      fontFamily="Outfit, system-ui, sans-serif"
      fontSize="30"
      fontWeight="700"
      textAnchor="middle"
      dominantBaseline="central"
    >
      @6t
    </text>
  </svg>
);

/**
 * Which part of the body each treatment is actually about.
 *
 * Mapped by hand rather than guessed from the name: a Thai *foot* massage and a
 * Thai *oil body* massage share a word and share nothing else. Where a treatment
 * has no single region — hypnotherapy, acupuncture, digestive work — it takes
 * the emblem instead of being forced onto a limb it has nothing to do with.
 */
export type MotifKind = 'spine' | 'neck' | 'leg' | 'foot' | 'emblem';

const TREATMENT_MOTIFS: Record<string, MotifKind> = {
  osteopathy: 'spine',
  'therapeutic-massage': 'spine',
  'swedish-massage': 'spine',
  'thai-oil-massage': 'spine',
  'hot-stone-massage': 'spine',
  'pregnancy-massage': 'spine',
  'indian-head-massage': 'neck',
  'natural-face-lift': 'neck',
  'sports-massage': 'leg',
  physiotherapy: 'leg',
  'thai-foot-massage': 'foot',
  footcare: 'foot',
  acupuncture: 'emblem',
  hypnotherapy: 'emblem',
  'digestive-massage': 'emblem',
};

export const motifKindFor = (treatmentId?: string): MotifKind =>
  (treatmentId && TREATMENT_MOTIFS[treatmentId]) || 'emblem';

/** Renders whichever motif belongs to a treatment. */
export const TreatmentMotif: React.FC<MotifProps & { treatmentId?: string }> = ({
  treatmentId,
  className,
  opacity = 6,
}) => {
  const kind = motifKindFor(treatmentId);
  if (kind === 'spine') return <SpineMotif className={className} opacity={opacity} />;
  if (kind === 'neck') return <NeckMotif className={className} opacity={opacity} />;
  if (kind === 'leg') return <LegMotif className={className} opacity={opacity} />;
  if (kind === 'foot') return <FootMotif className={className} opacity={opacity} />;
  return <EmblemWatermark className={className} opacity={opacity} />;
};
