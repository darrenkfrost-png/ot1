import { useSettings } from '../context/SettingsContext'; // clinical settings Hook
import { Settings as SettingsIcon, X, SlidersHorizontal, Image as ImageIcon, Volume2, Eye, Brain, Moon, Sun, Smartphone, Zap, Bell, Target, Palette, Layout, Ghost, ZapOff, CheckCircle2, Activity, RefreshCw, Radio, Server, ShieldCheck, Terminal, HardDrive, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState, useEffect, useRef } from 'react';
import { GALLERY_IMAGES, smallImage } from '../data/images';
import { VIDEO_WALLPAPERS } from '../data/videoWallpapers';
import { motion, AnimatePresence } from 'motion/react';
import { useAnalytics } from '../context/AnalyticsContext';
import { useToast } from './ToastSystem';
import { PREVIEW_SCREENSAVER_EVENT } from './Screensaver';
import { CLINIC } from '../data/clinic';
import { speechSupported } from '../utils/readAloud';
import { THEMES } from '../lib/themes';

/* The names on the tabs. Every sentence that sends somebody to one reads it from here. */
const TABS = { theme: 'Background', visuals: 'Look', accessibility: 'Easier to use', diagnostics: 'Check' } as const;

/*
 * Aura colours. The first is the original gold - toned from the highlighter
 * it used to be, but the same colour, so anyone who liked it keeps it. The
 * rest are calmer options; all of them sit behind text at 7% and glow
 * outside the box, so none of them can affect legibility.
 */
const READING_AURA_COLOURS = [
  { label: 'Gold', hex: '#f5b301' },
  { label: 'Teal', hex: '#14b8a6' },
  { label: 'Sky', hex: '#38bdf8' },
  { label: 'Lavender', hex: '#a78bfa' },
  { label: 'Rose', hex: '#fb7185' },
  { label: 'Mint', hex: '#34d399' },
];

export default function SettingsPanel() {
  const { settings, updateSetting, resetSettings } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<keyof typeof TABS>('theme');
  const goTo = (tab: keyof typeof TABS) => (
    <button type="button" onClick={() => setActiveTab(tab)} className="inline-flex min-h-11 items-center font-bold text-teal-800 underline underline-offset-4">{TABS[tab]}</button>
  );
  const { trackClick } = useAnalytics();
  const { showToast } = useToast();

  /*
   * DIAGNOSTICS REPORTS ONLY WHAT IT MEASURED. This tab used to release
   * scripted jargon lines on timers so it looked busy, print "operating
   * within nominal boundaries" whatever the checks found, count "canvas
   * nodes" from a hand-typed table (even with the film background, where no
   * canvas runs) and describe a microphone and "audio consultation" feature
   * that do not exist. Now it runs two real checks - can this browser save
   * settings, and is the contact form's server answering - and states the
   * rest as plain facts read from this device and these settings.
   */
  type ContactState = 'unchecked' | 'ready' | 'running' | 'not-set-up' | 'down';
  const [scanState, setScanState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [checkLog, setCheckLog] = useState<string[]>([]);
  const [contactState, setContactState] = useState<ContactState>('unchecked');
  const [storageState, setStorageState] = useState<'unchecked' | 'ok' | 'blocked'>('unchecked');

  const canReadAloud = speechSupported();
  const textSizePercent = Math.round((settings.fontSizeMultiplier || 1) * 100);

  const backgroundName = (() => {
    switch (settings.activeWallpaper) {
      case 'video': {
        const clip = VIDEO_WALLPAPERS.find((c) => c.id === settings.videoWallpaper) ?? VIDEO_WALLPAPERS[0];
        return `Film: ${clip?.label ?? 'emblem'}`;
      }
      case 'sea':
        return 'Sea light';
      case 'none':
        return 'Plain';
      case 'static-image':
        return 'Picture';
      default: {
        const name = settings.activeWallpaper.replace('-', ' ');
        return `${name.charAt(0).toUpperCase()}${name.slice(1)} (animated)`;
      }
    }
  })();

  /*
   * Worded to claim no more than the check saw. It asks the site's server one
   * question (/api/health) and sends nothing, so even the best answer means
   * "the server is up and says a delivery address is set", never "your
   * message will arrive". "Answering" on its own read as the second.
   */
  const contactValue: Record<ContactState, string> = {
    unchecked: 'Not checked yet',
    ready: 'Server up, sending set up',
    running: 'Server up, sending not confirmed',
    'not-set-up': 'Sending not set up - please phone or email',
    down: 'Server not answering - please phone or email',
  };

  const runSystemDiagnostic = async () => {
    trackClick("Run device check");
    setScanState('running');
    setCheckLog([]);

    let storageOk = false;
    try {
      localStorage.setItem('__ct6_diagnostic', '1');
      localStorage.removeItem('__ct6_diagnostic');
      storageOk = true;
    } catch {
      /* blocked by this browser */
    }

    /*
     * /api/health answers only while the site's own server runs, and that
     * server is what sends the contact form. It proves the server is up, not
     * that sending is configured, so "ready" needs the server to say so
     * (contactReady) - a missing answer is reported as just "running".
     */
    let contact: ContactState = 'down';
    // Only a refusal carries a code worth quoting. A host that answers every
    // address with its own web page returns 200 too, and "did not answer
    // (HTTP 200)" would read as a contradiction.
    let refusedWith = 0;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch('/api/health', { cache: 'no-store', signal: controller.signal });
      if (!res.ok) refusedWith = res.status;
      if (res.ok) {
        const body = await res.json().catch(() => null);
        if (body && body.status === 'ok') {
          contact = body.contactReady === true ? 'ready' : body.contactReady === false ? 'not-set-up' : 'running';
        }
      }
    } catch {
      /* no answer at all */
    } finally {
      window.clearTimeout(timer);
    }

    const phoneOrEmail = `Please phone ${CLINIC.telephone} or email ${CLINIC.email} instead.`;
    const lines = [
      `Checked at ${new Date().toLocaleTimeString('en-GB')}.`,
      storageOk
        ? 'Saving your settings: works on this device.'
        : 'Saving your settings: this browser is blocking it, so your choices last until you leave or reload the page.',
      contact === 'ready'
        ? 'Contact form: its server answered and says an address to send messages to is set up. No test message was sent, so this does not prove a message would arrive.'
        : contact === 'running'
          ? 'Contact form: its server answered, but did not say whether sending is set up. No test message was sent.'
          : contact === 'not-set-up'
            ? `Contact form: its server answered, but sending messages is not set up yet. ${phoneOrEmail}`
            : `Contact form: its server did not answer${refusedWith ? ` (HTTP ${refusedWith})` : ''}. ${phoneOrEmail}`,
      canReadAloud
        ? `Read aloud: available in this browser${settings.readAloudEnabled ? '' : `, but switched off under ${TABS.accessibility}`}.`
        : 'Read aloud: not available in this browser.',
      `Background: ${backgroundName}.`,
      `Text size: ${textSizePercent}%. Reduce movement: ${settings.reduceMotion ? 'on' : 'off'}. Page movement and film: ${settings.animationsEnabled ? 'on' : 'off'}.`,
    ];

    setStorageState(storageOk ? 'ok' : 'blocked');
    setContactState(contact);
    setCheckLog(lines);
    setScanState('completed');
    showToast("Check finished", "info");
  };

  const wallpaperOptions = ['sea', 'none', 'video', 'fluid', 'polymetric', 'hyperspace', 'network', 'waves', 'grid', 'matrix', 'rain', 'circuit', 'aurora', 'particles', 'constellation', 'orbs', 'ripple', 'polyrhythm', 'dna', 'static-image'];

  const handleOpen = () => {
     setIsOpen(true);
     trackClick("Open settings");
  };

  useEffect(() => {
    const handleEvent = () => handleOpen();
    window.addEventListener('open-settings', handleEvent);
    return () => window.removeEventListener('open-settings', handleEvent);
  }, []);

  const handleReset = () => {
    resetSettings();
    showToast("Settings reset to defaults", "info");
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    // Say where the choices live. In a browser that blocks site data they
    // cannot be saved, and claiming they were would be untrue.
    let canSave = false;
    try {
      localStorage.setItem('__ct6_save_probe', '1');
      localStorage.removeItem('__ct6_save_probe');
      canSave = true;
    } catch {
      /* blocked */
    }
    showToast(
      canSave
        ? "Settings saved on this device"
        : "Settings applied until you leave or reload the page - this browser is not letting the site save them",
      canSave ? "success" : "info"
    );
  };

  /*
   * The backdrop only helps a pointer user; a keyboard user needs Escape, and
   * a screen reader needs focus to land inside the dialog when it opens or the
   * page behind it is what gets read. Tab stays inside the window while it is
   * open (it used to walk out into the page hidden behind the dark overlay),
   * and closing hands focus back to whatever opened it, rather than dropping
   * it at the top of the page.
   */
  const panelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const panel = panelRef.current;
      const items = focusables();
      if (!panel || !items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!panel.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (opener && opener !== document.body && document.contains(opener)) opener.focus();
    };
  }, [isOpen]);

  return (
    <>
      {/* Opened from the top bar, the phone menu, or by typing "settings" in the
          search. It used to be a round button floating over the page, where it
          covered the writing under it. */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[var(--z-overlay)] flex items-center justify-center p-4 sm:p-6" style={{ zIndex: 'var(--z-overlay)' }}>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsOpen(false)}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            
            <motion.div
               ref={panelRef}
               role="dialog"
               aria-modal="true"
               aria-label="Settings"
               tabIndex={-1}
               initial={{ opacity: 0, scale: 0.95, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.95, y: 20 }}
               className="relative w-full max-w-5xl max-h-[92dvh] glass-premium rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/60 holographic-border outline-none"
            >
               {/* The way out stays put: the title and the X above, Reset and Apply
                   below, and only the settings themselves scroll between them.
                   All of it used to scroll away, with no way out in sight. */}
               <div className="md:hidden flex h-14 shrink-0 items-center px-5 bg-white/60 font-display text-lg font-semibold text-slate-900">Settings</div>
               <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close settings"
                  className="absolute top-1 right-2 md:top-4 md:right-6 z-20 grid h-12 w-12 place-items-center rounded-full bg-white/80 hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-all active:scale-90"
               >
                  <X size={24} aria-hidden="true" />
               </button>
               {/* Sidebar Tabs */}
               <div className="w-full md:w-72 bg-white/40 backdrop-blur-3xl border-b md:border-b-0 md:border-r border-white/40 p-3 md:p-8 grid grid-cols-4 md:flex md:flex-col gap-1.5 md:gap-3 md:overflow-y-auto shrink-0 hide-scrollbar z-10">
                  <div className="hidden md:flex items-center gap-4 mb-8 px-2">
                     <div className="p-3 bg-slate-950 text-teal-400 rounded-2xl shadow-lg ring-4 ring-teal-500/5"><SlidersHorizontal size={20} /></div>
                     <div className="flex flex-col">
                       <h3 className="font-display font-medium text-lg tracking-tight leading-none">Settings</h3>
                       <span className="text-[0.8125rem] font-semibold text-slate-600 mt-1">For this browser</span>
                     </div>
                  </div>
                  
                  <TabButton active={activeTab === 'theme'} onClick={() => setActiveTab('theme')} icon={<ImageIcon size={18} />} label={TABS.theme} />
                  <TabButton active={activeTab === 'visuals'} onClick={() => setActiveTab('visuals')} icon={<Eye size={18} />} label={TABS.visuals} />
                  <TabButton active={activeTab === 'accessibility'} onClick={() => setActiveTab('accessibility')} icon={<Volume2 size={18} />} label={TABS.accessibility} />
                  <TabButton active={activeTab === 'diagnostics'} onClick={() => setActiveTab('diagnostics')} icon={<Activity size={18} />} label={TABS.diagnostics} />
               </div>

               {/* Content Area */}
               <div className="flex-1 min-h-0 flex flex-col bg-white/60 backdrop-blur-2xl relative z-10 md:pt-16 short:pt-0!">
               <div className="flex-1 min-h-0 p-5 sm:p-8 md:px-12 md:pt-2 md:pb-8 overflow-y-auto overscroll-contain custom-scrollbar">
                  <div className="max-w-3xl">
                     {activeTab === 'theme' && (
                        <div className="space-y-12 pb-10 tab-enter">
                           <div className="space-y-3">
                             <h2 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Background</h2>
                             <p className="text-slate-600 font-light text-base leading-relaxed">Choose what sits behind the pages: a film, an animated pattern, a picture, or nothing.</p>
                           </div>

                           <div className="space-y-6">
                              <label className="text-[0.8125rem] font-semibold text-teal-700 block">Background</label>
                              {/* Two across until there is room for more, and a narrower
                                  letter-spacing: long names such as CONSTELLATION were cut
                                  off inside their buttons (nine of them on a phone), and the
                                  text-size setting now makes these labels larger still. */}
                              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                 {wallpaperOptions.map(opt => (
                                    <button 
                                       key={opt}
                                       onClick={() => updateSetting('activeWallpaper', opt as any)}
                                       aria-pressed={settings.activeWallpaper === opt}
                                       className={cn(
                                          "group relative flex flex-col items-center justify-center py-5 px-3 rounded-[1.5rem] text-[0.8125rem] font-semibold transition-all duration-500 border overflow-hidden",
                                          settings.activeWallpaper === opt 
                                             ? "bg-slate-950 border-slate-800 text-white shadow-premium ring-2 ring-teal-500/20" 
                                             : "bg-slate-50/50 border-slate-100 text-slate-600 hover:bg-white hover:border-teal-200 hover:text-slate-900"
                                       )}
                                    >
                                       {/* Active Indicator Dot */}
                                       <div className={cn(
                                          "w-1.5 h-1.5 rounded-full mb-3 shadow-[0_0_8px_rgba(20,184,166,0.5)] transition-all duration-500",
                                          settings.activeWallpaper === opt ? "bg-teal-400 animate-pulse scale-125" : "bg-slate-200 group-hover:bg-teal-300"
                                       )} />
                                       <span className="relative z-10 max-w-full text-center first-letter:uppercase block [overflow-wrap:anywhere]">{opt.replace('-', ' ')}</span>
                                       
                                       {/* Selected Backdrop Glow */}
                                       {settings.activeWallpaper === opt && (
                                          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-teal-500/10 blur-xl opacity-50 pointer-events-none"></div>
                                       )}

                                       {/* Technical border segments */}
                                       <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-teal-500/0 group-hover:border-teal-500/40 transition-colors"></div>
                                       <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-teal-500/0 group-hover:border-teal-500/40 transition-colors"></div>
                                    </button>
                                 ))}
                              </div>
                           </div>

                           {/* Always on show: pressing one also switches the background to it. */}
                              <div className="space-y-6 pt-10 border-t border-slate-100">
                                 <div className="flex items-baseline justify-between gap-4">
                                    <label className="text-[0.8125rem] font-semibold text-teal-700 block">Moving backgrounds</label>
                                    <span className="text-[0.8125rem] font-medium text-slate-600 tracking-wide">Silent · seamless loop</span>
                                 </div>
                                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {[...VIDEO_WALLPAPERS].sort((a, b) => Number(!!b.tall) - Number(!!a.tall)).map((clip) => {
                                       const isActive = settings.activeWallpaper === 'video' && (settings.videoWallpaper ?? VIDEO_WALLPAPERS[0].id) === clip.id;
                                       return (
                                          <button
                                             key={clip.id}
                                             onClick={() => { updateSetting('videoWallpaper', clip.id); updateSetting('activeWallpaper', 'video'); }}
                                             aria-pressed={isActive}
                                             className={cn(
                                                "group relative w-full aspect-video rounded-[1.5rem] overflow-hidden border-4 transition-all shadow-lg",
                                                isActive ? "border-teal-500 scale-95 shadow-teal-500/20" : "border-white hover:border-slate-100"
                                             )}
                                          >
                                             <img src={clip.poster} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                             <span className="absolute inset-x-0 bottom-0 bg-slate-950/70 backdrop-blur-sm text-white text-[0.8125rem] font-semibold py-2 px-2 truncate">
                                                {clip.label}
                                             </span>
                                             {isActive && (
                                                <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.9)] animate-pulse" />
                                             )}
                                          </button>
                                       );
                                    })}
                                 </div>
                              </div>

                           {settings.activeWallpaper === 'static-image' && (
                              <div className="space-y-6 pt-10 border-t border-slate-100">
                                 <label className="text-[0.8125rem] font-semibold text-teal-700 block">Choose a picture</label>
                                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {GALLERY_IMAGES.slice(0, 12).map((img, i) => (
                                       <button 
                                          key={i} 
                                          onClick={() => updateSetting('staticWallpaper', img)}
                                          aria-label={`Use picture ${i + 1} as the background`}
                                          aria-pressed={settings.staticWallpaper === img}
                                          className={cn("w-full aspect-square rounded-[2rem] overflow-hidden border-4 transition-all shadow-lg", settings.staticWallpaper === img ? "border-teal-500 scale-95 shadow-teal-500/20" : "border-white hover:border-slate-100")}
                                       >
                                          <img src={smallImage(img)} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                       </button>
                                    ))}
                                 </div>
                              </div>
                           )}

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-slate-100">
                              <div className="space-y-6">
                                 <div className="flex justify-between items-center">
                                     <label htmlFor="setting-background-brightness" className="text-[0.8125rem] font-semibold text-teal-700">Background brightness</label>
                                     <span className="text-xs font-black text-slate-600">{Math.round(settings.wallpaperBrightness * 100)}%</span>
                                 </div>
                                 <input
                                    id="setting-background-brightness"
                                    type="range" min="0.1" max="2" step="0.1"
                                    value={settings.wallpaperBrightness}
                                    onChange={(e) => updateSetting('wallpaperBrightness', parseFloat(e.target.value))}
                                    aria-valuetext={`${Math.round(settings.wallpaperBrightness * 100)} per cent`}
                                    className="w-full accent-teal-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                                 />
                              </div>

                              <div className="space-y-6">
                                 <div className="flex justify-between items-center">
                                     <label htmlFor="setting-background-speed" className="text-[0.8125rem] font-semibold text-teal-700">Background speed</label>
                                     <span className="text-xs font-black text-slate-600">{settings.wallpaperSpeed}x</span>
                                 </div>
                                 <input
                                    id="setting-background-speed"
                                    type="range" min="0" max="3" step="0.1"
                                    value={settings.wallpaperSpeed}
                                    onChange={(e) => updateSetting('wallpaperSpeed', parseFloat(e.target.value))}
                                    aria-valuetext={`${settings.wallpaperSpeed} times normal speed`}
                                    aria-describedby="setting-background-speed-note"
                                    className="w-full accent-teal-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                                 />
                                 <p id="setting-background-speed-note" className="text-xs text-slate-600">Animated backgrounds only, not the film.</p>
                              </div>
                           </div>

                           <div className="space-y-6 pt-10 border-t border-slate-100">
                              <label className="text-[0.8125rem] font-semibold text-teal-700 block">Animated background detail</label>
                              <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full max-w-md border border-slate-100">
                                  {['low', 'balanced', 'ultra'].map(q => (
                                      <button
                                         key={q}
                                         onClick={() => updateSetting('wallpaperQuality', q as any)}
                                         aria-pressed={settings.wallpaperQuality === q}
                                         className={cn("flex-1 py-3 rounded-xl text-sm font-bold transition-all", settings.wallpaperQuality === q ? "bg-white text-slate-950 shadow-premium" : "text-slate-600 hover:text-slate-900")}
                                      >{q[0].toUpperCase() + q.slice(1)}</button>
                                  ))}
                              </div>
                              {/* Read from WallpaperCanvas: the level sets how many points the
                                  Network, Constellation and Polymetric patterns draw and how far
                                  apart they join up. The other patterns ignore it. */}
                              <p className="text-[0.8125rem] text-slate-600 font-medium">More points on the Network, Constellation and Polymetric backgrounds. Lower is easier on older devices.</p>
                           </div>
                        </div>
                     )}

                     {activeTab === 'visuals' && (
                        <div className="space-y-12 pb-10 tab-enter">
                           <div className="space-y-3">
                             <h2 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Look and movement</h2>
                             <p className="text-slate-600 font-light text-base leading-relaxed">Choose how busy and colourful the site looks.</p>
                           </div>

                           <div className="space-y-10">
                               <fieldset className="space-y-6 pb-10 border-b border-slate-100">
                                  <legend className="text-[0.8125rem] font-semibold text-teal-800">Colours</legend>
                                  <div className="grid gap-3 sm:grid-cols-2">
                                     {THEMES.map((theme) => {
                                        const on = settings.appTheme === theme.id;
                                        return (
                                           <button
                                              key={theme.id}
                                              type="button"
                                              aria-pressed={on}
                                              onClick={() => updateSetting('appTheme', theme.id)}
                                              className={cn('flex min-h-16 items-center gap-4 rounded-2xl border-2 bg-white p-3 text-left transition-colors', on ? 'border-teal-700' : 'border-slate-200 hover:border-teal-600')}
                                           >
                                              {/* The swatch wears the look itself, so it can never drift from it. */}
                                              <span data-app-theme={theme.id} aria-hidden="true" className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-black/10" style={{ background: 'var(--app-bg)' }}>
                                                 <span className="absolute inset-x-1.5 bottom-1.5 top-4 rounded-md border border-black/10" style={{ background: 'var(--panel-bg)' }} />
                                              </span>
                                              <span className="min-w-0">
                                                 <span className="block text-base font-bold text-slate-900">{theme.name}</span>
                                                 <span className="block text-sm text-slate-600">{theme.note}</span>
                                              </span>
                                           </button>
                                        );
                                     })}
                                  </div>
                               </fieldset>
                               <div className="space-y-6 pb-10 border-b border-slate-100">
                                  <div className="space-y-2">
                                     <label className="text-[0.8125rem] font-semibold text-teal-800 block">Screensaver</label>
                                     <p className="text-sm text-slate-600 font-light leading-relaxed">
                                        How long the screen sits untouched before scenes of light, the guides or the films take over. Press the emblem to come back.
                                     </p>
                                  </div>
                                  <div className="flex justify-between items-center">
                                     <span className="text-xs font-bold text-slate-700">Appears after</span>
                                     <span className="text-xs font-black text-slate-700">
                                        {settings.screensaverDelaySeconds < 60
                                           ? `${settings.screensaverDelaySeconds} seconds`
                                           : `${Math.round(settings.screensaverDelaySeconds / 60)} minute${settings.screensaverDelaySeconds >= 120 ? 's' : ''}`}
                                     </span>
                                  </div>
                                  <input
                                     type="range" min="15" max="900" step="15"
                                     value={settings.screensaverDelaySeconds}
                                     onChange={(e) => updateSetting('screensaverDelaySeconds', parseInt(e.target.value, 10))}
                                     aria-label="Seconds of inactivity before the idle screen appears"
                                     className="w-full accent-teal-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                                  />
                                  {/* Waiting out the timer to check a change is how a stale build
                                      went unnoticed for a whole conversation. */}
                                  <button
                                     type="button"
                                     onClick={() => { setIsOpen(false); window.dispatchEvent(new Event(PREVIEW_SCREENSAVER_EVENT)); }}
                                     className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold text-white bg-teal-700 hover:bg-teal-800 transition-colors active:scale-95 focus-visible:outline-teal-500 flex items-center justify-center gap-3"
                                  >
                                     <Eye size={14} /> Preview it now
                                  </button>
                               </div>

                               <div className="space-y-6">
                                  <div className="space-y-2">
                                     <label className="text-[0.8125rem] font-semibold text-teal-700 block">Animated background colour</label>
                                     <p className="text-sm text-slate-600 font-light leading-relaxed">Used by the animated backgrounds (Fluid, Network and the others), not the film.</p>
                                  </div>
                                  <div className="flex flex-wrap gap-4" role="group" aria-label="Animated background colour">
                                     {[
                                        { hex: '#14b8a6', name: 'Teal' },
                                        { hex: '#0ea5e9', name: 'Sky blue' },
                                        { hex: '#6366f1', name: 'Indigo' },
                                        { hex: '#f43f5e', name: 'Rose' },
                                        { hex: '#f59e0b', name: 'Amber' },
                                        { hex: '#10b981', name: 'Green' },
                                     ].map(({ hex: color, name }) => (
                                        <button
                                          key={color}
                                          type="button"
                                          onClick={() => {
                                             updateSetting('colorAccent', color);
                                             updateSetting('wallpaperColor', color);
                                          }}
                                          aria-label={`Animated background colour: ${name}`}
                                          aria-pressed={settings.colorAccent === color}
                                          title={name}
                                          className={cn("w-12 h-12 rounded-2xl border-4 transition-all shadow-lg flex items-center justify-center", settings.colorAccent === color ? "border-slate-900 scale-110" : "border-white hover:scale-105")}
                                          style={{ backgroundColor: color }}
                                        >
                                          {settings.colorAccent === color && <Zap size={16} className="text-white animate-pulse" />}
                                        </button>
                                     ))}
                                  </div>
                               </div>

                               <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-slate-100">
                                  {/* These two were saved and read by nothing. They now drive
                                      decoration only (rules in the style block at the foot of
                                      this file), so no colour under any text changes. The
                                      stored values keep their old names; only the labels
                                      say what each one really does. */}
                                  <div className="space-y-4">
                                     <div className="space-y-2">
                                        <label className="text-[0.8125rem] font-semibold text-teal-700 block">Card glow</label>
                                        <p className="text-sm text-slate-600 font-light leading-relaxed">The soft light around the glass cards.</p>
                                     </div>
                                     <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full border border-slate-100" role="group" aria-label="Card glow">
                                         {([['glass', 'Breathing'], ['solid', 'Still'], ['minimal', 'Off']] as const).map(([style, name]) => (
                                             <button
                                                key={style}
                                                type="button"
                                                onClick={() => updateSetting('cardStyle', style)}
                                                aria-pressed={settings.cardStyle === style}
                                                className={cn("flex-1 py-3 rounded-xl text-sm font-bold transition-all", settings.cardStyle === style ? "bg-white text-slate-950 shadow-premium" : "text-slate-600 hover:text-slate-900")}
                                             >{name}</button>
                                         ))}
                                     </div>
                                  </div>

                                  <div className="space-y-4">
                                     <div className="space-y-2">
                                        <label className="text-[0.8125rem] font-semibold text-teal-700 block">Grid pattern</label>
                                        <p className="text-sm text-slate-600 font-light leading-relaxed">The fine grid drawn behind some panels.</p>
                                     </div>
                                     <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full border border-slate-100" role="group" aria-label="Grid pattern">
                                         {([['high', 'Full'], ['medium', 'Faint'], ['minimal', 'Off']] as const).map(([intensity, name]) => (
                                             <button
                                                key={intensity}
                                                type="button"
                                                onClick={() => updateSetting('uiIntensity', intensity)}
                                                aria-pressed={settings.uiIntensity === intensity}
                                                className={cn("flex-1 py-3 rounded-xl text-sm font-bold transition-all", settings.uiIntensity === intensity ? "bg-white text-slate-950 shadow-premium" : "text-slate-600 hover:text-slate-900")}
                                             >{name}</button>
                                         ))}
                                     </div>
                                  </div>
                               </div>

                               <div className="space-y-6 pt-10 border-t border-slate-100">
                                   <ToggleOption
                                      label="Page movement and film"
                                      description="Pages glide as they change, and the background film, the logo film and the animated backgrounds move. Turn it off and pages change without sliding, still pictures take their place, and the opening film is skipped. Films you choose to play still play. For the least movement everywhere, also turn on Reduce movement under Easier to use."
                                      enabled={settings.animationsEnabled}
                                      onToggle={() => updateSetting('animationsEnabled', !settings.animationsEnabled)}
                                   />
                                   <ToggleOption
                                      label="Clean View"
                                      description="Fewer buttons in the top bar: just search, Settings and Book Online. Press Settings to come back here."
                                      enabled={settings.hideOverlays}
                                      onToggle={() => updateSetting('hideOverlays', !settings.hideOverlays)}
                                   />
                               </div>
                           </div>
                        </div>
                     )}

                     {activeTab === 'accessibility' && (
                        <div className="space-y-12 pb-10 tab-enter">
                           <div className="space-y-3">
                             <h2 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Easier to use</h2>
                             <p className="text-slate-600 font-light text-base leading-relaxed">Adjust text, colour and motion to suit how you see and read.</p>
                           </div>

                           <div className="space-y-10">
                               <div className="space-y-5">
                                  <div className="flex justify-between items-center">
                                      <label htmlFor="setting-text-size" className="text-[0.8125rem] font-semibold text-teal-800">Text size</label>
                                      <span className="text-sm font-black text-slate-700 tabular-nums">{textSizePercent}%</span>
                                  </div>
                                  {/*
                                    * The most-used accessibility control, made easy to hit: three big
                                    * A-A-A presets for the common sizes, with the slider underneath for
                                    * anything in between. The sample sentence grows with the whole panel
                                    * (the root font-size scales), so it shows the real effect.
                                    */}
                                  <div className="flex gap-3" role="group" aria-label="Text size presets">
                                     {([{ pct: 100, mult: 1, a: 'text-lg' }, { pct: 125, mult: 1.25, a: 'text-2xl' }, { pct: 150, mult: 1.5, a: 'text-3xl' }] as const).map(({ pct, mult, a }) => {
                                        const active = Math.round(settings.fontSizeMultiplier * 100) === pct;
                                        return (
                                           <button
                                              key={pct}
                                              type="button"
                                              onClick={() => updateSetting('fontSizeMultiplier', mult)}
                                              aria-pressed={active}
                                              aria-label={`Text size ${pct} per cent`}
                                              className={cn(
                                                 'flex-1 min-h-14 rounded-2xl border-2 flex flex-col items-center justify-center gap-0.5 transition-all focus-visible:outline-teal-500 active:scale-95',
                                                 active ? 'border-teal-700 bg-teal-50 text-teal-900' : 'border-slate-200 text-slate-600 hover:border-slate-400'
                                              )}
                                           >
                                              <span className={cn('font-display font-bold leading-none', a)} aria-hidden="true">A</span>
                                              <span className="text-[0.8125rem] font-bold tabular-nums">{pct}%</span>
                                           </button>
                                        );
                                     })}
                                  </div>
                                  <input
                                     id="setting-text-size"
                                     type="range" min="0.8" max="1.5" step="0.05"
                                     value={settings.fontSizeMultiplier}
                                     onChange={(e) => updateSetting('fontSizeMultiplier', parseFloat(e.target.value))}
                                     aria-valuetext={`${textSizePercent} per cent`}
                                     className="text-size-range w-full accent-teal-700 cursor-pointer"
                                  />
                                  <div className="p-4 rounded-2xl bg-white border border-slate-100">
                                     <p className="text-slate-700 leading-relaxed">A gentle treatment plan, explained clearly.</p>
                                  </div>
                               </div>

                               <div className="space-y-6 pt-10 border-t border-slate-100">
                                   <ToggleOption
                                      label="Reduce movement"
                                      description="Turns off moving and sliding effects. Helpful if movement on screen is distracting or makes you feel unwell."
                                      enabled={settings.reduceMotion}
                                      onToggle={() => updateSetting('reduceMotion', !settings.reduceMotion)}
                                   />
                               </div>

                               <div className="space-y-6 pt-10 border-t border-slate-100">
                                   <ToggleOption
                                      label="Roomier lines"
                                      description="Opens the text up: more space between lines, and a little more between letters and words. Can make longer passages easier to follow. Nothing is removed if you leave it off."
                                      enabled={settings.roomyText}
                                      onToggle={() => updateSetting('roomyText', !settings.roomyText)}
                                   />
                               </div>

                               <div className="space-y-6 pt-10 border-t border-slate-100">
                                   <ToggleOption
                                      label="Read Aloud"
                                      description="Rest on any passage and a speaker button appears - press it to hear the text read out. Uses your device's own free voice."
                                      enabled={settings.readAloudEnabled}
                                      onToggle={() => updateSetting('readAloudEnabled', !settings.readAloudEnabled)}
                                   />
                               <div className="space-y-6 pt-10 border-t border-slate-100">
                                   <div className="space-y-2">
                                      <label className="text-[0.8125rem] font-semibold text-teal-800 block">Reading Aura</label>
                                      <p className="text-sm text-slate-600 font-light leading-relaxed">
                                         The light that surrounds a passage when you rest on it, showing it can be read aloud. Pick the colour that sits easiest with you.
                                      </p>
                                   </div>
                                   <div className="flex flex-wrap gap-3">
                                      {READING_AURA_COLOURS.map((c) => {
                                         const active = settings.readingAuraColor === c.hex;
                                         return (
                                            <button
                                               key={c.hex}
                                               type="button"
                                               onClick={() => updateSetting('readingAuraColor', c.hex)}
                                               aria-pressed={active}
                                               aria-label={`Reading aura colour: ${c.label}`}
                                               title={c.label}
                                               className={cn(
                                                  'w-12 h-12 rounded-2xl border-2 transition-all focus-visible:outline-teal-500 active:scale-95',
                                                  active ? 'border-slate-900 scale-110' : 'border-slate-200 hover:border-slate-400'
                                               )}
                                               style={{
                                                  backgroundColor: `color-mix(in srgb, ${c.hex} 18%, white)`,
                                                  boxShadow: `0 0 0 1px ${c.hex}55, 0 0 18px -4px ${c.hex}`,
                                               }}
                                            />
                                         );
                                      })}
                                   </div>
                                   {/* Shown with the real thing rather than described - the aura is
                                       the sort of change you have to see to choose. */}
                                   <div className="p-5 rounded-2xl bg-white border border-slate-100">
                                      <p
                                         className="text-sm text-slate-700 leading-relaxed rounded-xl p-3"
                                         style={{
                                            backgroundColor: `color-mix(in srgb, ${settings.readingAuraColor} 7%, transparent)`,
                                            boxShadow: `0 0 0 1px color-mix(in srgb, ${settings.readingAuraColor} 30%, transparent), 0 0 30px -8px ${settings.readingAuraColor}`,
                                         }}
                                      >
                                         This is how a passage will look when you rest on it.
                                      </p>
                                   </div>
                               </div>

                                   {settings.readAloudEnabled && (
                                      <div className="space-y-4">
                                         <div className="flex justify-between items-center">
                                            <label htmlFor="setting-reading-speed" className="text-[0.8125rem] font-semibold text-teal-800">Reading Speed</label>
                                            <span className="text-xs font-black text-slate-600">{settings.readAloudRate.toFixed(2)}x</span>
                                         </div>
                                         <input
                                            id="setting-reading-speed"
                                            type="range" min="0.7" max="1.4" step="0.05"
                                            value={settings.readAloudRate}
                                            onChange={(e) => updateSetting('readAloudRate', parseFloat(e.target.value))}
                                            aria-valuetext={`${settings.readAloudRate.toFixed(2)} times normal speed`}
                                            className="w-full accent-teal-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                                         />
                                      </div>
                                   )}
                               </div>
                           </div>
                        </div>
                     )}

                     {activeTab === 'diagnostics' && (
                        <div className="space-y-12 pb-10 tab-enter">
                           <div className="space-y-3">
                             <h2 className="text-3xl font-display font-medium text-slate-900 tracking-tight">Check this device</h2>
                             <p className="text-slate-600 font-light text-base leading-relaxed">Checks what this browser can do with the site: saving your settings, reading aloud, and whether the contact form's server answers and says sending is set up.</p>
                           </div>
                           {/* Which build is actually in front of you. The 30-second
                               answer to "why can I not see the change I just made". */}
                           <div className="flex flex-wrap items-center justify-between gap-3 p-5 rounded-2xl bg-slate-900 text-white">
                              <div className="space-y-1">
                                 <div className="text-[0.8125rem] font-semibold text-teal-300">Running build</div>
                                 <div className="text-xs text-slate-300 font-light">If this is not the newest build, the page is being served from a stale server or cache.</div>
                              </div>
                              <code className="font-mono text-sm font-bold text-white bg-white/10 px-4 py-2 rounded-xl">
                                 {__BUILD_ID__} · {__BUILD_TIME__}
                              </code>
                           </div>


                           <div className="space-y-8">
                              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                 <div className="space-y-1">
                                    <div className="font-bold text-slate-900 text-sm">Check this device</div>
                                    <div className="text-slate-600 font-light text-xs">Runs the checks below on this device.</div>
                                 </div>
                                 <button
                                    type="button"
                                    onClick={runSystemDiagnostic}
                                    disabled={scanState === 'running'}
                                    className="px-6 py-3 rounded-xl text-sm font-bold transition-all text-white flex items-center gap-3 bg-teal-700 hover:bg-teal-800 hover:shadow-teal-500/25 active:scale-95 shadow-lg cursor-pointer"
                                 >
                                    <RefreshCw size={14} className={scanState === 'running' ? "animate-spin" : ""} />
                                    {scanState === 'running' ? 'Checking...' : scanState === 'completed' ? 'Run it again' : 'Run the check'}
                                 </button>
                              </div>

                              {/* Each tile is a real reading. The first two come from the
                                  check above; the rest are read live from this browser and
                                  these settings, so they never wait on a button. */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                 <div className="p-6 rounded-3xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between gap-4 min-h-36">
                                    <div className="flex items-center gap-3 text-slate-600">
                                       <Server size={16} />
                                       <span className="text-[0.8125rem] font-semibold  ">Contact form service</span>
                                    </div>
                                    <div className="space-y-1">
                                       <div className="font-bold text-lg text-slate-900 tracking-tight">{contactValue[contactState]}</div>
                                       {(contactState === 'down' || contactState === 'not-set-up') && (
                                          <div className="text-xs font-medium text-slate-700">
                                             Call <a href={`tel:${CLINIC.telephoneLink}`} className="font-bold text-teal-800 underline">{CLINIC.telephone}</a>
                                          </div>
                                       )}
                                       {(contactState === 'ready' || contactState === 'running') && (
                                          <div className="text-xs font-medium text-slate-700">
                                             No test message is sent.
                                          </div>
                                       )}
                                    </div>
                                 </div>

                                 <div className="p-6 rounded-3xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between gap-4 min-h-36">
                                    <div className="flex items-center gap-3 text-slate-600">
                                       <HardDrive size={16} />
                                       <span className="text-[0.8125rem] font-semibold  ">Saving your settings</span>
                                    </div>
                                    <div className="space-y-1">
                                       <div className="font-bold text-lg text-slate-900 tracking-tight">
                                          {storageState === 'unchecked' ? 'Not checked yet' : storageState === 'ok' ? 'Works on this device' : 'Blocked by this browser'}
                                       </div>
                                       <div className="text-xs font-medium text-slate-600">
                                          {storageState === 'blocked' ? 'Your choices last until you leave or reload the page.' : 'Kept in this browser only.'}
                                       </div>
                                    </div>
                                 </div>

                                 <div className="p-6 rounded-3xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between gap-4 min-h-36">
                                    <div className="flex items-center gap-3 text-slate-600">
                                       <Volume2 size={16} />
                                       <span className="text-[0.8125rem] font-semibold  ">Read aloud</span>
                                    </div>
                                    <div className="space-y-1">
                                       <div className="font-bold text-lg text-slate-900 tracking-tight">
                                          {canReadAloud ? 'Available on this device' : 'Not available in this browser'}
                                       </div>
                                       {canReadAloud && (
                                          <div className="text-xs font-medium text-slate-600">
                                             {settings.readAloudEnabled ? 'Switched on' : 'Switched off'} under {goTo('accessibility')}
                                          </div>
                                       )}
                                    </div>
                                 </div>

                                 <div className="p-6 rounded-3xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between gap-4 min-h-36">
                                    <div className="flex items-center gap-3 text-slate-600">
                                       <ImageIcon size={16} />
                                       <span className="text-[0.8125rem] font-semibold  ">Background</span>
                                    </div>
                                    <div className="space-y-1">
                                       <div className="font-bold text-lg text-slate-900 tracking-tight">{backgroundName}</div>
                                       <div className="text-xs font-medium text-slate-600">Change it under {goTo('theme')}</div>
                                    </div>
                                 </div>

                                 <div className="p-6 rounded-3xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between gap-4 min-h-36 sm:col-span-2">
                                    <div className="flex items-center gap-3 text-slate-600">
                                       <Eye size={16} />
                                       <span className="text-[0.8125rem] font-semibold  ">Text size and movement</span>
                                    </div>
                                    <div className="space-y-1">
                                       <div className="font-bold text-lg text-slate-900 tracking-tight">Text size {textSizePercent}%</div>
                                       <div className="text-xs font-medium text-slate-600">
                                          Reduce movement is {settings.reduceMotion ? 'on' : 'off'} ({goTo('accessibility')}). Page movement and film is {settings.animationsEnabled ? 'on' : 'off'} ({goTo('visuals')}).
                                       </div>
                                    </div>
                                 </div>
                              </div>

                              {/* Always mounted, so a screen reader hears the findings arrive. */}
                              <div aria-live="polite">
                              {checkLog.length > 0 && (
                                 <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-slate-700">
                                       <Terminal size={14} />
                                       <h3 className="text-[0.8125rem] font-semibold  ">What the check found</h3>
                                    </div>
                                    <ul className="bg-white text-sm text-slate-800 p-5 rounded-2xl border border-slate-200 leading-relaxed space-y-1.5 list-disc pl-9">
                                       {checkLog.map((line, i) => (
                                          <li key={i} className="select-text">{line}</li>
                                       ))}
                                    </ul>
                                 </div>
                              )}
                              </div>
                           </div>
                        </div>
                     )}
                  </div>

               </div>
                  <div className="border-t border-slate-200 flex items-center justify-between gap-6 shrink-0 bg-white/80 px-4 py-3 sm:px-8 lg:px-12 lg:py-5 short:py-2!">
                      <div className="hidden lg:flex flex-col">
                        <span className="text-sm font-bold text-slate-900">Reset all settings</span>
                        <span className="text-xs text-slate-600">Puts every setting back to how it started.</span>
                      </div>
                      <div className="flex gap-3 w-full lg:w-auto">
                         <button 
                            onClick={handleReset}
                            className="flex-1 lg:flex-none whitespace-nowrap px-4 lg:px-6 py-3.5 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-2xl font-bold text-[0.8125rem] transition-all border border-slate-100"
                         >
                            Reset<span className="lg:hidden"> all</span>
                         </button>
                         <button 
                            onClick={handleClose}
                            className="flex-1 lg:flex-none whitespace-nowrap px-4 lg:px-10 py-3.5 bg-slate-950 text-white hover:bg-slate-800 rounded-2xl font-bold text-[0.8125rem] transition-all shadow-xl shadow-slate-900/20 active:translate-y-0.5"
                         >
                            Apply & Close
                         </button>
                      </div>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <style dangerouslySetInnerHTML={{__html: `
         .hide-scrollbar::-webkit-scrollbar { display: none; }
         .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
         .custom-scrollbar::-webkit-scrollbar { width: 6px; }
         .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
         .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }

         /*
          * Card glow + Grid pattern (Look). SettingsContext puts the
          * choice on <html> as data-card-style / data-ui-intensity. Decoration
          * only: the glow is box-shadow outside each card and the grid is a
          * faint line pattern, so no colour under any text changes.
          * Unlayered, so they win over the layered .crystal-glass and
          * .neural-grid rules in index.css. :not(:focus-visible) keeps the
          * focus ring's white band on glass tiles that take keyboard focus.
          */
         [data-card-style="solid"] .crystal-glass:not(:focus-visible) {
           animation: none !important;
           box-shadow: 0 0 42px -12px rgba(45, 212, 191, 0.28);
         }
         [data-card-style="minimal"] .crystal-glass:not(:focus-visible) {
           animation: none !important;
           box-shadow: none !important;
         }
         [data-ui-intensity="medium"] .neural-grid {
           background-image:
             linear-gradient(to right, rgba(13, 148, 136, 0.02) 1px, transparent 1px),
             linear-gradient(to bottom, rgba(13, 148, 136, 0.02) 1px, transparent 1px);
         }
         [data-ui-intensity="minimal"] .neural-grid {
           background-image: none;
         }
      `}} />
    </>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
   return (
      <button
         type="button"
         onClick={onClick}
         aria-pressed={active}
         className={cn(
            "flex flex-col md:flex-row items-center gap-1.5 md:gap-4 px-1 py-2.5 md:px-5 md:py-4 rounded-2xl text-[0.8125rem] md:text-base text-center md:text-left leading-tight font-bold transition-all w-full min-w-0 md:shrink-0",
            active ? "bg-white text-slate-950 shadow-premium ring-4 ring-slate-100" : "text-slate-600 hover:bg-slate-100/50 hover:text-slate-900"
         )}
      >
         <span className={cn("shrink-0 p-2 rounded-xl transition-all", active ? "bg-teal-500 text-white shadow-lg shadow-teal-500/20" : "bg-slate-200 text-slate-600")}>{icon}</span>
         <span className="tracking-tight">{label}</span>
      </button>
   )
}

function ToggleOption({ label, description, enabled, onToggle }: { label: string, description: string, enabled: boolean, onToggle: () => void }) {
   /*
    * The whole row is one real button: a styled div takes a click but nothing
    * else, while role="switch" + aria-checked is how assistive tech learns
    * both what this is and which way it currently points, and Enter/Space
    * come free with the element.
    */
   return (
      <button
         type="button"
         role="switch"
         aria-checked={enabled}
         onClick={onToggle}
         className="w-full text-left flex items-start gap-6 cursor-pointer group p-4 hover:bg-slate-50/50 rounded-3xl transition-all border border-transparent hover:border-slate-100 focus-visible:outline-teal-500"
      >
         <div className="flex-1">
            <div className="font-bold text-slate-900 text-sm tracking-tight">{label}</div>
            <div className="text-slate-600 font-light text-xs leading-relaxed mt-0.5">{description}</div>
         </div>
         <div className={cn("relative w-14 h-8 rounded-full shrink-0 transition-all duration-500 border-2 shadow-inner mt-1", enabled ? "bg-teal-500 border-teal-600 ring-4 ring-teal-500/10" : "bg-slate-200 border-slate-300 ring-4 ring-slate-200/5")}>
             <div data-bright className={cn("absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white shadow-xl transition-all duration-500", enabled ? "left-[calc(100%-24px)]" : "left-1.5")}></div>
         </div>
      </button>
   )
}
