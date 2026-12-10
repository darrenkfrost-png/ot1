import { Printer } from 'lucide-react';

/*
 * A visible "Print this page" control for older patients who look for a button
 * rather than reaching for Ctrl+P. It uses the site's teal outline button
 * style, keeps a 44px target and the two-band focus ring, and carries .no-print
 * so it never prints itself. The clean print stylesheet lives in index.css.
 *
 * The fill is a solid white, not transparent: these buttons sit on the moving
 * wallpaper film, so a see-through outline would leave teal-800 text measured
 * against the wallpaper (well under 4.5:1). On its own white panel the label
 * clears contrast on any ground the film shows.
 */
export default function PrintButton({ onPrint, className = '' }: { onPrint?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        onPrint?.();
        window.print();
      }}
      className={`no-print inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-teal-700 bg-white px-6 py-3 font-semibold text-teal-800 shadow-sm transition-colors hover:bg-teal-700 hover:text-white focus-visible:outline-teal-500 ${className}`}
    >
      <Printer size={18} aria-hidden="true" />
      Print this page
    </button>
  );
}
