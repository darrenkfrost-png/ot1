import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Check } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { cn } from '../lib/utils';
import { THEMES } from '../lib/themes';

export default function ThemePicker({ inMenu = false }: { inMenu?: boolean }) {
  const { settings, updateSetting } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on an outside click or Escape, as any menu should.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const current = THEMES.find((t) => t.id === settings.appTheme) ?? THEMES[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-label={`Appearance — currently ${current.name}`}
        title="Appearance"
        className={inMenu
          ? 'w-full min-h-12 flex items-center gap-4 px-4 rounded-2xl text-[0.9375rem] font-semibold text-[var(--panel-text)] hover:bg-[var(--panel-hover)] transition-colors text-left focus-inset group'
          : 'p-3 rounded-full hover:bg-[var(--panel-hover)] text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] relative transition-all cursor-pointer focus-visible:outline-teal-500 group'}
      >
        <Palette size={inMenu ? 20 : 21} aria-hidden="true" className={cn('group-hover:rotate-12 transition-transform', inMenu && 'ml-1.5')} />
        {inMenu && 'Colours'}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            aria-label="Appearance"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            /* Nine of them, so the list scrolls rather than running off the
               bottom of a laptop screen. */
            className={inMenu
              ? 'my-1 rounded-[1.25rem] border border-[var(--panel-border)] p-1'
              : 'absolute right-0 mt-3 w-72 max-h-[70vh] overflow-y-auto rounded-[1.5rem] border border-[var(--panel-border)] bg-[var(--panel-bg)] backdrop-blur-3xl shadow-premium-lg p-2 z-50'}
          >
            <p className={inMenu ? 'sr-only' : "sticky top-0 bg-[var(--panel-bg)] px-3 pt-2 pb-3 text-[0.8125rem] font-semibold text-[var(--panel-text-muted)]"}>
              Appearance
            </p>

            {THEMES.map((theme) => {
              const isCurrent = settings.appTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  role="menuitemradio"
                  aria-checked={isCurrent}
                  onClick={() => {
                    updateSetting('appTheme', theme.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-2xl text-left transition-all focus-visible:outline-teal-500',
                    isCurrent ? 'bg-[var(--panel-hover)]' : 'hover:bg-[var(--panel-hover)]'
                  )}
                >
                  {/*
                    * The swatch IS the theme: data-app-theme makes this element
                    * resolve the theme's own CSS variables, so the ground and
                    * panel squares, and the "A" on the panel, are the real
                    * colours rather than hand-copied hex that could drift.
                    */}
                  <span
                    data-app-theme={theme.id}
                    className="relative w-10 h-10 rounded-xl shrink-0 border border-black/10 overflow-hidden shadow-inner"
                    style={{ background: 'var(--app-bg)' }}
                    aria-hidden="true"
                  >
                    <span
                      className="absolute inset-x-1 bottom-1 top-3 rounded-lg border border-black/10 flex items-center justify-center text-[0.8125rem] font-black leading-none"
                      style={{ background: 'var(--panel-bg)', color: 'var(--panel-text)' }}
                    >
                      A
                    </span>
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-bold text-[var(--panel-text)] truncate">
                      {theme.name}
                      {theme.id === 'clinical' && (
                        <span className="ml-2 text-[0.8125rem] font-semibold text-teal-500">
                          Default
                        </span>
                      )}
                    </span>
                    <span className="block text-[0.8125rem] font-light text-[var(--panel-text-muted)] truncate">
                      {theme.note}
                    </span>
                  </span>

                  {isCurrent && <Check size={16} className="text-teal-500 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
