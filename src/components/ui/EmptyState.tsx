import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC } from '../../constants';

/**
 * The shared "nothing matched" panel for the Treatments and Practitioners
 * filter grids. Both pages now recover a no-match search the same way: a plain
 * message and one button that clears both the search box and the active chip.
 * The Treatments page used to leave the patient on a dead end with no way back
 * but to retype; the Practitioners page already had a button, so this makes the
 * two match.
 */
type EmptyStateProps = {
  icon: LucideIcon;
  message: string;
  onClear: () => void;
  clearLabel: string;
};

export function EmptyState({ icon: Icon, message, onClear, clearLabel }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="col-span-full text-center py-14 px-6 bg-[#fbfdfc] rounded-[2rem] shadow-lg"
    >
      <div className="max-w-xs mx-auto space-y-5">
        <div
          aria-hidden="true"
          className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto text-slate-500"
        >
          <Icon size={32} />
        </div>
        <p className="text-slate-700 text-lg">{message}</p>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex items-center gap-2 px-6 min-h-12 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white text-base font-bold transition-colors"
        >
          {clearLabel}
        </button>
        <p className="text-base text-slate-700">
          Not sure what you need?{' '}
          <a href={`tel:${CLINIC.telephoneLink}`} className="font-semibold text-teal-800 underline underline-offset-4 whitespace-nowrap">Ring {CLINIC.telephone}</a>
        </p>
      </div>
    </motion.div>
  );
}
