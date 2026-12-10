import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, Info, Loader2, Brain } from 'lucide-react';
import { cn } from '../lib/utils';

export type ToastType = 'success' | 'error' | 'info' | 'warning' | 'loading' | 'system';

/*
 * The small tag above each message, in plain words. It used to print the
 * internal type name ("INFO", "SUCCESS", "ERROR") beside the word "ACTIVE" on
 * every message - faint jargon, and read aloud too, because the stack is a
 * live region.
 */
const TOAST_WORD: Record<ToastType, string> = {
  success: 'Done',
  error: 'Problem',
  warning: 'Please check',
  info: 'Note',
  loading: 'Working',
  system: 'Note',
};

const DURATION = (type: ToastType) => (type === 'error' ? 10000 : 6000);

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

const ToastContext = createContext<{
  showToast: (message: string, type: ToastType) => void;
  clearAll: () => void;
} | null>(null);

/*
 * One toast. It owns its own countdown so it can be PAUSED: while the pointer
 * is over it or the keyboard is focused inside it, the timer and the progress
 * bar both stop, so a message can be read at the reader's pace and never
 * vanishes mid-sentence. The countdown ticks ~8 times a second, which is also
 * what drives the bar, so the two can never disagree.
 */
const ToastCard: React.FC<{ toast: Toast; onDismiss: (id: number) => void }> = ({ toast, onDismiss }) => {
  const total = DURATION(toast.type);
  const [remaining, setRemaining] = useState(total);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (remaining <= 0) {
      onDismiss(toast.id);
      return;
    }
    const start = Date.now();
    const id = setTimeout(() => {
      setRemaining((r) => Math.max(0, r - (Date.now() - start)));
    }, Math.min(remaining, 120));
    return () => clearTimeout(id);
  }, [paused, remaining, toast.id, onDismiss]);

  const pct = Math.max(0, Math.min(100, (remaining / total) * 100));
  const pause = () => setPaused(true);
  const resume = () => setPaused(false);

  return (
    <motion.div
      layout
      role={toast.type === 'error' ? 'alert' : undefined}
      initial={{ opacity: 0, x: 60, scale: 0.9, filter: 'blur(8px)' }}
      animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 60, scale: 0.85, filter: 'blur(6px)', transition: { duration: 0.2 } }}
      transition={{ type: 'spring', stiffness: 400, damping: 30, mass: 0.8, layout: { duration: 0.25 } }}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      className={cn(
        'group relative p-4 rounded-2xl shadow-premium-lg flex items-start gap-3 w-full sm:w-[380px] pointer-events-auto border backdrop-blur-3xl overflow-hidden transition-all',
        toast.type === 'success' ? 'bg-emerald-50/95 border-emerald-200/50 text-emerald-950' :
        toast.type === 'error' ? 'bg-red-50/95 border-red-200/50 text-red-950' :
        toast.type === 'warning' ? 'bg-amber-50/95 border-amber-200/50 text-amber-950' :
        toast.type === 'loading' ? 'bg-slate-950/95 border-slate-800 text-white' :
        toast.type === 'system' ? 'bg-indigo-950/95 border-indigo-800 text-indigo-50' :
        'bg-white/95 border-slate-200/60 text-slate-900'
      )}
    >
      <div className={cn(
        'shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-premium-sm',
        toast.type === 'success' ? 'bg-emerald-500 text-white' :
        toast.type === 'error' ? 'bg-red-500 text-white' :
        toast.type === 'warning' ? 'bg-amber-500 text-white' :
        toast.type === 'loading' ? 'bg-slate-800 text-teal-400' :
        toast.type === 'system' ? 'bg-indigo-600 text-white' :
        'bg-slate-950 text-white'
      )}>
        {toast.type === 'success' && <CheckCircle size={20} strokeWidth={2.5} />}
        {toast.type === 'error' && <AlertCircle size={20} strokeWidth={2.5} />}
        {toast.type === 'warning' && <AlertCircle size={20} strokeWidth={2.5} />}
        {toast.type === 'loading' && <Loader2 size={20} strokeWidth={2.5} className="animate-spin" />}
        {toast.type === 'system' && <Brain size={20} strokeWidth={2.5} />}
        {toast.type === 'info' && <Info size={20} strokeWidth={2.5} />}
      </div>

      <div className="flex-1 min-w-0 pt-0.5">
        <div className={cn(
          'inline-block text-[11px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded-full mb-1',
          toast.type === 'loading' ? 'bg-teal-500/20 text-teal-300' :
          toast.type === 'system' ? 'bg-indigo-500/20 text-indigo-200' :
          'bg-black/5'
        )}>
          {TOAST_WORD[toast.type]}
        </div>
        <div className="text-base font-display font-bold tracking-tight leading-snug">
          {toast.message}
        </div>
      </div>

      <button
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="shrink-0 p-2 rounded-xl hover:bg-black/5 transition-all text-current active:scale-90"
      >
        <X size={18} strokeWidth={3} />
      </button>

      {/* Progress bar, driven by the same countdown, so it freezes when the
          toast is paused. */}
      <div className="absolute bottom-0 left-0 h-1 bg-black/10 w-full">
        <div
          style={{ width: `${pct}%` }}
          className={cn(
            'h-full rounded-r-full',
            toast.type === 'success' ? 'bg-emerald-500' :
            toast.type === 'error' ? 'bg-red-500' :
            toast.type === 'warning' ? 'bg-amber-500' :
            toast.type === 'loading' ? 'bg-teal-400' :
            toast.type === 'system' ? 'bg-indigo-400' : 'bg-slate-900'
          )}
        />
      </div>
    </motion.div>
  );
};

export const ToastProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType) => {
    const id = Date.now();
    setToasts((prev) => {
      const duplicateCount = prev.filter((t) => t.message === message).length;
      if (duplicateCount > 0 && type !== 'loading') {
        // Avoid spamming the exact same message if it isn't a loading state.
        return prev;
      }
      // Keep a small queue; the stack shows the three most recent.
      return [...prev, { id, message, type }].slice(-6);
    });
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  // The three most recent are shown; each owns a pausable timer, so as one
  // clears the next waiting message takes its place and starts its own.
  const visibleToasts = toasts.slice(-3);

  return (
    <ToastContext.Provider value={{ showToast, clearAll }}>
      {children}
      {/*
        The stack is a polite live region so a screen reader hears each new
        message. It sits UNDER the header on desktop (right-hand side) so it no
        longer covers the Book Online and full-screen buttons, and ABOVE the
        phone dock on small screens. Its z-index is below the header's so a
        toast can never hide a header control.
      */}
      <div
        role="status"
        aria-live="polite"
        className="fixed z-40 flex flex-col gap-3 px-4 pointer-events-none
                   left-0 right-0 bottom-[calc(6.5rem+env(safe-area-inset-bottom,0px))] items-stretch
                   sm:left-auto sm:right-12 sm:bottom-auto sm:px-0 sm:items-end sm:top-[calc(var(--layout-header-height)+12px)]"
      >
        <AnimatePresence mode="popLayout">
          {/* "Dismiss all (N)" only appears when more than one is showing, and
              carries the count so the old "Messages Pending" pill is gone. */}
          {toasts.length > 1 && (
            <motion.button
              layout
              key="dismiss-all"
              initial={{ opacity: 0, y: -12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.9 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearAll}
              className="pointer-events-auto self-end px-4 py-2 bg-slate-950 text-white text-[11px] font-bold uppercase tracking-[0.15em] rounded-full shadow-premium border border-white/10 hover:bg-slate-800 transition-all flex items-center gap-2"
            >
              <X size={13} strokeWidth={3} />
              <span>Dismiss all ({toasts.length})</span>
            </motion.button>
          )}

          {visibleToasts.map((toast) => (
            <ToastCard key={toast.id} toast={toast} onDismiss={removeToast} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be used within ToastProvider');
    return context;
};
