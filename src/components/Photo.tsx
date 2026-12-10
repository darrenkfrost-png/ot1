import { useState } from 'react';
import { cn } from '../lib/utils';

/**
 * A photo that degrades into something deliberate when it fails to load.
 *
 * No <img> on the site had an onError handler, so a missing or blocked photo
 * showed the browser's broken-image icon and the raw alt text on a page
 * patients rely on. This keeps the box the caller gives it (an aspect wrapper)
 * and, on error, fills that box with a dark tile carrying the @6t mark and the
 * person's name or the treatment's title, so a failed picture reads as a
 * placeholder rather than a broken box.
 *
 * loading=lazy and decoding=async are kept; pass fetchPriority="high" and
 * loading="eager" for an above-the-fold hero. srcSet/sizes and objectPosition
 * pass straight through.
 */
type PhotoProps = {
  src: string;
  alt: string;
  /** Shown on the fallback tile. Falls back to alt. */
  label?: string;
  /** Applied to the <img> (and the fallback tile) — e.g. hover transitions. */
  className?: string;
  objectPosition?: string;
  srcSet?: string;
  sizes?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'lazy' | 'eager';
};

export function Photo({
  src,
  alt,
  label,
  className,
  objectPosition,
  srcSet,
  sizes,
  fetchPriority,
  loading = 'lazy',
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const caption = label ?? alt;
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative w-full h-full flex items-center justify-center bg-slate-950 overflow-hidden',
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 neural-grid opacity-20 mix-blend-screen pointer-events-none"
        />
        <div className="relative z-10 flex flex-col items-center gap-3 p-6 text-center">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-teal-400/50 font-display text-base font-bold text-teal-200"
          >
            @6t
          </span>
          {caption && (
            <span className="text-sm font-semibold leading-snug text-white/90">{caption}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      style={objectPosition ? { objectPosition } : undefined}
      className={cn('w-full h-full object-cover', className)}
    />
  );
}
