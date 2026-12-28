import React, { useId } from 'react';
import { cn } from '../lib/utils';
import BodyStage from './BodyStage';
import { useCalm } from '../hooks/useCalm';
import { BODY_CREDIT } from '../constants';
import { PAIN_MAP, type BodyPlace } from '../data/painMap';
import type { BodyView } from '../lib/bodyEngine';

const WHOLE: BodyView = { at: [0, -1.2, 0], tall: 33, yaw: -0.62 };
const HEAD_TO_FOOT: BodyView = { at: [0, -11.2, 0], tall: 57, yaw: -0.62 };

export interface BodyOption<T extends string = string> {
  id: T;
  label: string;
  /** The bones that warm. None: the whole figure is shown as it is. */
  lit: readonly BodyPlace[];
  /** Where the figure is looked at from. */
  look: BodyPlace | null;
}

/** The clinic's own places, as choices. */
export const placeOptions = (places: readonly BodyPlace[]): BodyOption<BodyPlace>[] =>
  PAIN_MAP.filter((p) => places.includes(p.id)).map(({ id, label }) => ({ id, label, lit: [id], look: id }));

interface BodyPickerProps<T extends string> {
  title: string;
  /** One plain sentence saying what pressing a place does. */
  intro: React.ReactNode;
  options: readonly BodyOption<T>[];
  value: T | null;
  /** Pressing the chosen one again gives null. */
  onChange: (id: T | null) => void;
  /** Light every place on offer until one is chosen. */
  lightAll?: boolean;
  /** Under the places: what the choice means here. */
  children?: React.ReactNode;
  className?: string;
  ref?: React.Ref<HTMLElement>;
}

/** The clinic's figure beside a row of places, for pages that ask "where?". */
const BodyPicker = <T extends string,>({ title, intro, options, value, onChange, lightAll = false, children, className, ref }: BodyPickerProps<T>) => {
  const still = useCalm();
  const heading = useId();
  const chosen = options.find((o) => o.id === value);
  const all = options.flatMap((o) => o.lit);
  const legs = lightAll && (all.includes('feet') || all.includes('knees'));
  return (
    <section ref={ref} aria-labelledby={heading} className={cn('sea-quiet @container relative overflow-hidden text-white', className)}>
      <div className="grid grid-cols-1 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="relative h-72 @lg:h-96 @3xl:h-auto @3xl:min-h-[30rem]">
          <div className="body-stage absolute inset-0 [--stage-top:2rem]">
            <BodyStage lit={chosen ? chosen.lit : lightAll ? all : undefined} look={chosen?.look ?? null} home={legs ? HEAD_TO_FOOT : WHOLE} still={still} />
          </div>
          <p className="absolute inset-x-0 bottom-1.5 text-center text-xs text-teal-50">
            Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-white">BodyParts3D, CC BY 4.0</a>
          </p>
        </div>
        <div className="min-w-0 flex flex-col justify-center px-5 pb-6 pt-4 @lg:px-8 @3xl:py-10 @3xl:pl-4 @3xl:pr-10">
          <h2 id={heading} className="font-display font-medium text-3xl @lg:text-4xl tracking-tight">{title}</h2>
          <p className="mt-2 text-base @lg:text-lg text-slate-100 leading-relaxed">{intro}</p>
          {options.length > 1 && <div role="group" aria-labelledby={heading} className="mt-5 flex flex-wrap gap-2">
            {options.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={value === id}
                onClick={() => onChange(value === id ? null : id)}
                className={cn(
                  'min-h-11 px-4 rounded-full border text-[0.9375rem] font-semibold transition-colors duration-300',
                  value === id ? 'bg-[#ffd9cb] border-[#ffd9cb] text-slate-950' : 'bg-slate-950/60 border-white/30 text-white hover:bg-slate-950 hover:border-[#ffb59c]',
                )}
              >
                {label}
              </button>
            ))}
          </div>}
          {children && <div className="mt-6 pt-5 border-t border-white/20">{children}</div>}
        </div>
      </div>
    </section>
  );
};

export default BodyPicker;
