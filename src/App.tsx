import { useState, useEffect, useRef, Suspense, useMemo, useCallback } from 'react';
import { BOOKING_URL, SOCIAL_LINKS, GOVERNANCE_DOCS, BODY_CREDIT, CLINIC } from './constants';
import { BrowserRouter, Routes, Route, Outlet, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  ChevronLeft, 
  ChevronRight,
  Stethoscope,
  Activity,
  HeartPulse,
  Search,
  Bell,
  MapPin,
  Clock,
  Image as ImageIcon,
  BookOpen,
  Menu,
  ShieldCheck,
  Facebook,
  Youtube,
  Users,
  MessageSquare,
  Calendar,
  Sparkles,
  ArrowRight,
  Phone,
  Mail,
  Maximize,
  Minimize,
  ExternalLink,
  HelpCircle,
  Eye,
  EyeOff,
  X,
  AlertTriangle,
  Settings as SettingsIcon
} from 'lucide-react';
import { cn } from './lib/utils';
/*
 * Every page is loaded on demand, which means every page is a separate file
 * whose name changes on each deploy. lazyWithRetry is what stops a tab that
 * was open across a deploy from crashing on the next link click - see
 * src/utils/chunkGuard.ts for the full story.
 */
import { lazyWithRetry } from './utils/lazyWithRetry';

const TreatmentsPage = lazyWithRetry(() => import('./pages/TreatmentsPage'));
const TreatmentDetailPage = lazyWithRetry(() => import('./pages/TreatmentDetailPage'));
const PractitionerDetailPage = lazyWithRetry(() => import('./pages/PractitionerDetailPage'));
const PractitionersPage = lazyWithRetry(() => import('./pages/PractitionersPage'));
const GalleryPage = lazyWithRetry(() => import('./pages/GalleryPage'));
const ResourcesPage = lazyWithRetry(() => import('./pages/ResourcesPage'));
const HomePage = lazyWithRetry(() => import('./pages/HomePage'));
const DashboardPage = lazyWithRetry(() => import('./pages/DashboardPage'));
const LocationsPage = lazyWithRetry(() => import('./pages/LocationsPage'));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage'));
const FaqPage = lazyWithRetry(() => import('./pages/FaqPage'));

/** The code behind an address, so it can be fetched while a visitor is still pointing at the link. */
const preloaderFor = (path: string) => {
  const [, section, id] = path.split('/');
  switch (section) {
    case '': return HomePage.preload;
    case 'treatments': return id ? TreatmentDetailPage.preload : TreatmentsPage.preload;
    case 'practitioners': return id ? PractitionerDetailPage.preload : PractitionersPage.preload;
    case 'gallery': return GalleryPage.preload;
    case 'resources': return ResourcesPage.preload;
    case 'dashboard': return DashboardPage.preload;
    case 'locations': return LocationsPage.preload;
    case 'contact': return ContactPage.preload;
    case 'faq': return FaqPage.preload;
    default: return undefined;
  }
};

import Screensaver from './components/Screensaver';
import { usePageChange } from './hooks/usePageChange';
import WallpaperCanvas from './components/WallpaperCanvas';
import StaticBackground from './components/StaticBackground';
import VideoBackground from './components/VideoBackground';
import SeaBackground from './components/SeaBackground';
import SettingsPanel from './components/SettingsPanel';
/*
 * The opening door and brand film are loaded on demand, not shipped in the
 * entry bundle. A returning visitor this session has already been through both
 * and never mounts them, so their code (about 36KB of source) no longer has to
 * be downloaded and parsed on the way to the page they asked for. They mount
 * only on a first visit, or when the emblem is pressed to replay the film.
 */
const IntroPage = lazyWithRetry(() => import('./components/IntroPage'));
const IntroVideo = lazyWithRetry(() => import('./components/IntroVideo'));
// Asked for before React has drawn anything, so a first visit waits as little as it can.
if (!seenThisVisit('ct6-intro-film-seen')) IntroVideo.preload().catch(() => {});
import PageMeta from './components/PageMeta';
import ThemePicker from './components/ThemePicker';
import MobileNavDock from './components/MobileNavDock';
import ReadingHighlight from './components/ReadingHighlight';
import ListenButton from './components/ListenButton';
import Breadcrumbs from './components/Breadcrumbs';
import { Logo, REPLAY_INTRO_EVENT } from './components/Logo';
import BrandLockup from './components/BrandLockup';
import EntranceCover, { EntranceGuard } from './components/EntranceCover';
import NotFoundBlock from './components/NotFoundBlock';
import { EmblemWatermark, SpineMotif } from './components/AnatomyMotif';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ToastProvider, useToast } from './components/ToastSystem';
/*
 * FirebaseInitializer is deliberately NOT imported or mounted (2026-09-27).
 * The site reads nothing from Firebase, and the config it carried was a
 * template placeholder ("remixed-project-id"). Mounted, it downloaded about
 * 600KB of Google code on every visit, kept a connection open to
 * firestore.googleapis.com, tried to upload the treatments and practitioners,
 * and left two IndexedDB databases on the visitor's device without asking.
 * Nothing a visitor could see depended on it. The file is kept in case the
 * clinic ever wants a real database - read the warning at its top first.
 */
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { AnalyticsProvider } from './context/AnalyticsContext';
import { CommandProvider, useCommand } from './context/CommandContext';
import { PageContextBridgeProvider } from './context/PageContextContext';
import type { SearchRow } from './data/searchIndex';
import { NAV_PAGES } from './data/navigation';

// --- Components ---
// The sidebar menu reads the one shared navigation list (src/data/navigation.ts),
// which the footer, the phone dock and the breadcrumb trail read too, so every
// page has the same name on every surface.
const NAV_ITEMS = NAV_PAGES;

/*
 * The page routes are keyed by address, so the whole frame - menu, header,
 * footer - is rebuilt on every change of page. These two remember what the
 * visitor has already been through, so that:
 *  - the menu's staggered fade-in plays once per visit, not on every click;
 *  - keyboard focus moves to the new page after a real change of page, and
 *    never on the very first load (or on React's development double-run).
 */
let shellHasAppeared = false;
let lastFocusedPath: string | null = null;

/*
 * Less movement is asked for three ways: the visitor's device setting, the
 * site's own "Reduce movement" switch, and "Page movement and film" turned
 * off. useReducedMotion() alone heard only the first, so the two switches in
 * Settings left this frame's ribbon tracing and its pages sliding. Everything
 * in this file that moves on its own asks here. (The same three signals the
 * door, the idle screen, the home page and the backgrounds obey.)
 */
function useStillMotion(): boolean {
  const deviceCalm = useReducedMotion();
  const { settings } = useSettings();
  return !!deviceCalm || !!settings.reduceMotion || settings.animationsEnabled === false;
}

/**
 * Ornament for the foot of the navigation.
 *
 * Deliberately carries no figures. The estate already displays statistics that
 * nobody can substantiate; decoration that looks like a readout would be one
 * more. This is a rhythm, not a reading.
 */
const PulseRibbon = () => {
  const reduceMotion = useStillMotion();
  return (
    <div className="px-5 pb-4 shrink-0" aria-hidden="true">
      <div className="relative h-16 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800/80 shadow-inner">
        <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_50%,rgba(45,212,191,0.22),transparent_70%)]" />
        <div className="absolute inset-0 neural-grid opacity-40" />
        <svg viewBox="0 0 240 64" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <polyline
            points="0,34 44,34 56,14 68,52 80,34 116,34 128,24 140,44 152,34 240,34"
            fill="none"
            stroke="rgb(45,212,191)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={reduceMotion ? 'opacity-70' : 'pulse-trace'}
            style={{ filter: 'drop-shadow(0 0 6px rgba(45,212,191,0.7))' }}
          />
        </svg>
      </div>
    </div>
  );
};

/* Full screen, shared by the top bar's button and the phone menu's row. */
function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);
  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
      return;
    }
    if (!canGoFullscreen()) return;
    document.documentElement.requestFullscreen().catch((err) => {
      console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
    });
  }, []);
  return { isFullscreen, toggleFullscreen };
}

const openSettings = () => window.dispatchEvent(new CustomEvent('open-settings'));

/*
 * The controls that used to be seven unlabelled icons squeezed into a phone's
 * top bar (with the search box cut down to "Se"). All still here, in the menu,
 * each with its name beside it.
 */
const MenuExtras = ({ onClose, onEnterImmersive }: { onClose: () => void; onEnterImmersive: () => void }) => {
  const { showToast } = useToast();
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const row = "w-full min-h-12 flex items-center gap-4 px-4 rounded-2xl text-[0.9375rem] font-semibold text-[var(--panel-text)] hover:bg-[var(--panel-hover)] transition-colors text-left focus-inset";
  return (
    <div className="pt-3 mt-3 border-t border-[var(--panel-border)] space-y-1">
      <button type="button" className={row} onClick={() => { onClose(); openSettings(); }}>
        <SettingsIcon size={20} aria-hidden="true" className="ml-1.5" /> Settings
      </button>
      <ThemePicker inMenu />
      <button type="button" className={row} onClick={() => { onClose(); showToast(todaysHoursNotice(), 'info'); }}>
        <Bell size={20} aria-hidden="true" className="ml-1.5" /> Today's opening hours
      </button>
      <button type="button" className={row} onClick={() => { onClose(); onEnterImmersive(); }}>
        <EyeOff size={20} aria-hidden="true" className="ml-1.5" /> Hide the menus
      </button>
      {canGoFullscreen() && (
        <button type="button" className={row} onClick={() => { onClose(); toggleFullscreen(); }}>
          {isFullscreen ? <Minimize size={20} aria-hidden="true" className="ml-1.5" /> : <Maximize size={20} aria-hidden="true" className="ml-1.5" />}
          {isFullscreen ? 'Leave full screen' : 'Full screen'}
        </button>
      )}
    </div>
  );
};

const Sidebar = ({ isCollapsed, onToggle, isMobile, isOpenMobile, onCloseMobile, onEnterImmersive }: { isCollapsed: boolean; onToggle: () => void; isMobile: boolean; isOpenMobile: boolean; onCloseMobile: () => void; onEnterImmersive: () => void }) => {
  /* Less movement, by any of the three routes (see useStillMotion): the
     emblem no longer spins on hover, and the current page's icon and dot
     stop pulsing. With only "Page movement and film" off, all three kept
     moving, because the CSS stillness rule hears the other two routes only. */
  const still = useStillMotion();
  return (
  <>
    {/* Mobile backdrop */}
    <AnimatePresence>
      {isMobile && isOpenMobile && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-950/40 backdrop-blur-md"
          style={{ zIndex: 'var(--z-sidebar-backdrop)' }}
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
    </AnimatePresence>
    {/* On phones and tablets the closed drawer is only slid off-screen, so
        its ten controls used to sit in the Tab order straight after the skip
        link - ten presses with nothing visible happening. inert takes the
        closed drawer out of the keyboard's path and out of screen readers'. */}
    <aside
      id="main-sidebar"
      inert={isMobile && !isOpenMobile}
      className="fixed left-0 top-0 h-full bg-[var(--panel-bg)] backdrop-blur-3xl border-r border-[var(--panel-border)] text-[var(--panel-text)] flex flex-col overflow-hidden origin-left will-change-transform shadow-premium group/sidebar"
      style={{
        zIndex: 'var(--z-sidebar)',
        width: isMobile ? 'var(--layout-mobile-sidebar-width)' : (isCollapsed ? 'var(--layout-sidebar-collapsed-width)' : 'var(--layout-sidebar-width)'),
        transitionProperty: 'width, transform',
        transitionDuration: 'var(--layout-transition-duration)',
        transitionTimingFunction: 'var(--layout-transition-ease)',
        transform: isMobile ? (isOpenMobile ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)',
      }}
    >
      {/* aria-expanded belongs on the buttons that control this panel (the
          menu button and the collapse button both carry it) — on the
          landmark itself it describes nothing a reader can use. */}
      <div className="h-[var(--layout-header-height)] flex items-center gap-2 pl-5 pr-6 border-b border-[var(--panel-border)] flex-none justify-between relative group/header overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-transparent -translate-x-full group-hover/header:translate-x-0 transition-transform duration-700"></div>
        <div className="flex items-center relative z-10 min-w-0">
          {/* One brand lockup, shared with the footer (and the spec the door,
              screensaver and print letterhead follow). The emblem replays the
              opening film; the name is a link home. Collapsed, only the emblem
              shows. The second line is calmed from 10px/900/0.35em caps to
              12px/600 so it is no longer the smallest text on the site. */}
          <BrandLockup
            layout={(!isCollapsed || isMobile) ? 'horizontal' : 'mark'}
            size={isMobile ? 38 : 42}
            tone="panel"
            replayIntroOnClick
            still={still}
          />
        </div>
        {isMobile && (
          <button
            onClick={() => {
              onCloseMobile();
              document.querySelector<HTMLElement>('button[aria-label="Open menu"]')?.focus();
            }}
            aria-label="Close menu"
            className="focus-inset relative z-10 -mr-3 grid h-12 w-12 shrink-0 place-items-center rounded-full text-[var(--panel-text)] hover:bg-[var(--panel-hover)] transition-colors"
          >
            <X size={24} aria-hidden="true" />
          </button>
        )}
      </div>
      {/* On a screen shorter than about 890px the nine entries plus the ribbon
          and the Collapse button no longer fit, so Questions and Contact sat
          below the fold of a scroll area nobody knew was there (a 1366x768
          laptop lost the last three). Below that height the spacing tightens
          in two steps (items 52px tall under 893px, 48px under 765px; the
          steps are exclusive ranges because arbitrary media variants do not
          sort by size) - nothing is removed - so all nine stay in view down to
          about 730px; the scroll area is still there for anything shorter. */}
      <nav id="main-navigation" className="flex-1 py-6 px-5 space-y-2 [@media(max-height:892px)]:py-3 [@media(max-height:892px)]:space-y-1 overflow-y-auto custom-scrollbar" aria-label="Main Navigation">
        {/* initial: the fade-in plays on the first frame of the visit only,
            not again every time a page change rebuilds the menu. */}
        <AnimatePresence mode="popLayout" initial={!shellHasAppeared}>
          {NAV_ITEMS.map((item, index) => (
            // No `layout` here: the menu stays between pages, and motion read the
            // page scrolling under it as the entries themselves having moved.
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <NavLink 
                to={item.path} 
                end={item.path === '/'}
                onClick={() => isMobile && onCloseMobile()}
                className={({ isActive }) => cn(
                  "w-full flex items-center gap-4 px-4 py-3 [@media(min-height:765px)_and_(max-height:892px)]:py-2 [@media(max-height:764px)]:py-1.5 rounded-2xl transition-all group relative focus-visible:outline-teal-500 overflow-hidden border",
                  isActive
                    ? "bg-slate-900 border-slate-800 shadow-xl text-white scale-[1.02]"
                    : "text-[var(--panel-text-muted)] hover:bg-[var(--panel-hover)] hover:text-[var(--panel-text)] border-transparent"
                )}
                title={isCollapsed && !isMobile ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className="absolute left-0 w-1 h-6 bg-teal-600 rounded-full" />
                    )}
                    <div className={cn(
                      "p-1.5 rounded-xl transition-all shrink-0",
                      isActive ? "calm-active bg-teal-500/10 text-teal-400" : "text-[var(--panel-text-muted)] group-hover:text-teal-500 group-hover:bg-teal-500/5"
                    )}>
                      <item.icon size={22} className={isActive && !still ? "animate-pulse" : ""} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    {/* Still fades in when the menu is expanded again. */}
                    <AnimatePresence mode="wait" initial={!shellHasAppeared}>
                      {(!isCollapsed || isMobile) && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className={cn(
                            // Readable menu labels: 15px in rem (so the text-size
                            // slider still scales them), weight 600, near-normal
                            // tracking — not the old 9.5px/900/0.3em caps, which
                            // were the smallest text on the whole site. Shown as
                            // written in NAV_PAGES ('Recovery Tools', not forced
                            // uppercase).
                            "text-[0.9375rem] font-semibold tracking-[0.01em] flex-1",
                            // The panel's own text colour for every theme. A
                            // fixed slate-700 measured about 1.9:1 on the dark
                            // panels (Midnight, Ocean, Forest, Graphite) - only
                            // the active item could be read. On the default
                            // light panel this is darker than before, not lighter.
                            isActive ? "text-white" : "text-[var(--panel-text)]"
                          )}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {isActive && (
                       <div className={cn("ml-auto w-1 h-1 bg-teal-400 rounded-full mr-2", !still && "animate-ping")}></div>
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </AnimatePresence>
        {isMobile && <MenuExtras onClose={onCloseMobile} onEnterImmersive={onEnterImmersive} />}
      </nav>
      {!isMobile && !isCollapsed && <PulseRibbon />}
      {!isMobile && (
        <div className="p-4 border-t border-[var(--panel-border)] shrink-0">
          <button
            onClick={onToggle}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
            aria-controls="main-sidebar"
            className="w-full flex items-center justify-center gap-3 p-3.5 rounded-2xl bg-[var(--panel-hover)] text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-teal-500/20 outline-none"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <><ChevronLeft size={20} /><span className="text-sm font-bold px-1">Collapse</span></>}
          </button>
        </div>
      )}
    </aside>
  </>
  );
};

/*
 * iPhone Safari has no element full screen (only iPad does): calling it threw
 * before anything happened, so the button did nothing and said nothing. The
 * control is shown only where the browser can actually do it.
 */
const canGoFullscreen = () =>
  typeof document !== 'undefined' &&
  !!document.fullscreenEnabled &&
  typeof document.documentElement.requestFullscreen === 'function';

/* "08:00" -> "8am", "12:00" -> "12 noon", the way the footer writes hours. */
function formatClock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  if (h === 12 && m === 0) return '12 noon';
  const suffix = h < 12 ? 'am' : 'pm';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}.${String(m).padStart(2, '0')}${suffix}` : `${h12}${suffix}`;
}

/*
 * The bell used to answer "No new notifications at this time." on every
 * press - the site has no notifications, so it could never say anything
 * else. It now gives today's opening hours, read from the clinic's own
 * published hours in clinic.ts. "Usual", because bank holidays and closures
 * are not recorded anywhere on this site.
 */
function todaysHoursNotice(): string {
  let day: string;
  try {
    day = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'Europe/London' }).format(new Date());
  } catch {
    day = new Date().toLocaleDateString('en-GB', { weekday: 'long' });
  }
  const slot = CLINIC.openingHoursSpec.find((s) => (s.days as readonly string[]).includes(day));
  return slot
    ? `Today (${day}) the clinic's usual hours are ${formatClock(slot.opens)} to ${formatClock(slot.closes)}. Call ${CLINIC.telephone} or book online.`
    : `The clinic is usually closed on ${day}s. You can still book online.`;
}

type SearchSite = typeof import('./data/searchIndex').searchSite;
type Sheet = typeof import('./components/SearchSheet').default;

/* One picture per kind of answer, so the list can be read at a glance. */
const RESULT_ICON: Record<SearchRow['kind'], typeof HelpCircle> = {
  urgent: AlertTriangle,
  answer: Clock,
  treatment: HeartPulse,
  person: Users,
  question: HelpCircle,
  guide: BookOpen,
  page: ArrowRight,
};

const Header = ({ isCollapsed, isMobile, onOpenMobile, isOpenMobile, onEnterImmersive }: { isCollapsed: boolean; isMobile: boolean; onOpenMobile: () => void; isOpenMobile: boolean; onEnterImmersive: () => void }) => {
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const { settings } = useSettings();
  /* On a phone the search is one button until it is wanted, then the whole bar. */
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { showToast } = useToast();
  const { commands, executeCommand } = useCommand();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const navigate = useNavigate();
  // The two ends of the thread the keyboard follows: the box you type in,
  // and the list the arrow keys walk through.
  const searchInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);

  /*
   * Results travel through the router, the same road the nav pills take.
   * A full page load here would replay the intro film and the entry door
   * between a patient and the page they just chose.
   */
  const openResult = useCallback((path: string, replace = false) => {
    navigate(path, { replace });
    setSearchQuery('');
    setIsSearchFocused(false);
    setIsSearchOpen(false);
  }, [navigate]);

  /*
   * REAL SEARCH, not an announcement of one.
   *
   * Pressing Enter used to say "Matching across our diagnostic database" and
   * display nothing. Then it searched, but for one exact run of letters, so
   * "parking", "opening hours", "bad back" and "shoulder pain" found nothing.
   * The words, the ranking and the honest labels live in src/data/searchIndex.ts
   * and src/utils/careSearch.ts; they are fetched when somebody first reaches
   * for the box, so nobody pays for a search they do not use.
   */
  const [searchSite, setSearchSite] = useState<SearchSite | null>(null);
  const [searchFailed, setSearchFailed] = useState(false);
  /* The full-screen search. It is wanted as soon as the box is pressed or typed
     in; until its code has arrived (or if it never does) the list below answers.
     Reaching the box with the Tab key alone opens nothing. */
  const [Sheet, setSheet] = useState<Sheet | null>(null);
  const [sheetWanted, setSheetWanted] = useState(false);
  const sheetOpen = !!Sheet && sheetWanted;
  const sheetOpener = useRef<HTMLElement | null>(null);
  const fetchSearch = useCallback(() => {
    import('./components/SearchSheet').then((m) => setSheet(() => m.default), () => {});
    if (searchSite) return;
    import('./data/searchIndex').then(
      (index) => { setSearchFailed(false); setSearchSite(() => index.searchSite); },
      () => setSearchFailed(true)
    );
  }, [searchSite]);
  const asked = searchQuery.trim();
  const answer = useMemo(
    () => (searchSite && asked.length > 1 ? searchSite(asked) : { rows: [], say: undefined }),
    [searchSite, asked]
  );
  const { rows: contentMatches, say } = answer;

  const wantSheet = useCallback((opener: HTMLElement | null) => {
    sheetOpener.current = opener;
    fetchSearch();
    setSheetWanted(true);
  }, [fetchSearch]);
  const closeSheet = useCallback(() => {
    setSheetWanted(false);
    setSearchQuery('');
    setIsSearchFocused(false);
    setIsSearchOpen(false);
    // After the sheet has gone: nothing behind it can take the keyboard before that.
    requestAnimationFrame(() => {
      const showing = (el: HTMLElement | null) => (el && el.isConnected && el.getClientRects().length ? el : null);
      (showing(sheetOpener.current) ?? showing(searchInputRef.current) ?? showing(searchToggleRef.current))?.focus({ preventScroll: true });
    });
  }, []);
  const goFromSheet = useCallback((path: string) => {
    openResult(path, true); // takes the place of the sheet's own Back step
    setSheetWanted(false);
  }, [openResult]);

  /* "/" opens the search, when nobody is typing and nothing else is open. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      const on = document.activeElement as HTMLElement | null;
      if (on?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (document.querySelector('[aria-modal="true"], dialog[open]') || searchToggleRef.current?.closest('[inert]')) return;
      e.preventDefault();
      wantSheet(on && on !== document.body ? on : null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [wantSheet]);

  /* Escape clears the words first, which puts the list away; with nothing
     typed it closes the phone's search bar. From the box or from the list. */
  const escapeSearch = () => {
    if (searchQuery) {
      setSearchQuery('');
      searchInputRef.current?.focus();
    } else if (isSearchOpen) {
      setIsSearchOpen(false);
      searchToggleRef.current?.focus();
    } else {
      searchInputRef.current?.blur();
    }
  };

  /*
   * Commands match on their LABEL only, and only from two characters up.
   * Matching descriptions too meant a patient typing "back" - as in back pain -
   * hit "Changes the background engine" and had the wallpaper change under
   * them; matching an empty string meant every command matched, so pressing
   * Enter in an empty box ran the first one (fullscreen) with nothing on
   * screen to explain it.
   */
  const filteredCommands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return commands.filter(cmd => cmd.label.toLowerCase().includes(q));
  }, [commands, searchQuery]);

  return (
    <header 
      data-frame="header"
      className={cn(
        "fixed top-0 right-0 flex items-center border-b",
        "h-[var(--layout-header-height)] backdrop-blur-3xl shadow-sm",
        "bg-[var(--panel-bg)] border-[var(--panel-border)] text-[var(--panel-text)]"
      )}
      style={{ 
        left: isMobile ? '0px' : (isCollapsed ? 'var(--layout-sidebar-collapsed-width)' : 'var(--layout-sidebar-width)'),
        zIndex: 'var(--z-header)',
        transitionProperty: 'left',
        transitionDuration: 'var(--layout-transition-duration)',
        transitionTimingFunction: 'var(--layout-transition-ease)'
      }}
    >
      <div className="w-full max-w-[var(--layout-content-max-width)] mx-auto px-[var(--layout-shell-padding)] flex items-center justify-between">
        {/* Fitting the bar. The gaps here and on the right (24px each) added
            up to more than a 360px phone, so the full-screen button was drawn
            half off the edge (and fully off it at 320px); and the search box
            held a floor of 320px (md) / 400px (lg), which pushed "Book
            Online" onto two lines and the full-screen button off the edge
            between 640 and 1180px. Now: tight gaps on a phone, 12px/8px
            from sm, the old 24px only from xl (1280px, where the width is
            there for it); the search box has a 200px floor at md and 400px
            only from xl, and grows into whatever room is left; the right-hand
            group and the Book button never shrink or wrap. Measured with
            every control inside the screen at 320, 375, 414, 640, 768, 900,
            1024, 1100, 1180, 1280, 1440 and 1920px. */}
        <div className="flex items-center flex-1 min-w-0 gap-1 sm:gap-3 xl:gap-6 max-w-2xl relative">
          {isMobile && (
            <>
              <button
                onClick={onOpenMobile}
                className="p-3 -ml-3 rounded-xl text-[var(--panel-text-muted)] hover:bg-[var(--panel-hover)] hover:text-[var(--panel-text)] focus-visible:outline-teal-500 cursor-pointer transition-colors"
                aria-label="Open menu"
                aria-expanded={isOpenMobile}
                aria-controls="main-sidebar"
              >
                <Menu size={24} />
              </button>
              {/* The emblem on every phone page: the top bar carried no name or
                  mark unless the drawer was opened, so after the first screen a
                  patient on a phone could not tell whose site they were on. A
                  still emblem (no film weight in the bar), linking home. */}
              <Link
                to="/"
                aria-label={`${CLINIC.name}, home`}
                className="hidden sm:block p-1.5 shrink-0 rounded-full focus-visible:outline-teal-500"
              >
                <Logo size={32} still />
              </Link>
              <div className="sm:hidden flex-1 min-w-0 overflow-hidden">
                <BrandLockup layout="horizontal" size={36} tone="panel" still />
              </div>
            </>
          )}
          {/*
            Clears the screen of everything the clinic's own interface draws -
            this bar and the menu down the left - so the page itself can be
            read without a frame around it. The way back is a matching button
            that stays on screen, plus the Escape key.
          */}
          <button
            onClick={onEnterImmersive}
            className={cn("hidden md:block p-2.5 -ml-1 shrink-0 rounded-xl text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] hover:bg-[var(--panel-hover)] focus-visible:outline-teal-500 cursor-pointer transition-colors", settings.hideOverlays && 'md:hidden')}
            aria-label="Hide the menus for a clear, full-screen view"
            title="Hide the menus (Esc to bring them back)"
          >
            <EyeOff size={20} />
          </button>
          {/*
            Whether the results stay open is decided by where focus lands,
            not by the input losing it — otherwise the Tab key closes the
            list the moment it tries to reach the second result.
          */}
          <div
            className={cn("relative group min-w-0 md:w-[200px] xl:w-[400px] flex-1 z-50", isSearchOpen ? "max-sm:absolute max-sm:inset-x-0 max-sm:top-1/2 max-sm:-translate-y-1/2 max-sm:bg-[var(--panel-bg)]" : "max-sm:hidden")}
            onFocus={() => { setIsSearchFocused(true); fetchSearch(); }}
            onPointerEnter={fetchSearch}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setIsSearchFocused(false);
                // Moved on before the full-screen search arrived: it must not jump up later.
                if (!Sheet) setSheetWanted(false);
              }
            }}
          >
            <Search className="absolute left-3.5 sm:left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-700 transition-colors" size={18} />
            <input
              ref={searchInputRef}
              type="text"
              aria-label="Search the site or type a command"
              // The longer prompt was cut off in the middle on a phone and a tablet.
              placeholder={isMobile ? 'Search the site' : 'Search the site or type a command…'}
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); if (!sheetWanted) wantSheet(e.currentTarget); }}
              onClick={(e) => wantSheet(e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  escapeSearch();
                } else if (e.key === 'Enter') {
                  // Enter takes the first row the dropdown is SHOWING, whatever it is.
                  const first = resultsRef.current?.querySelector<HTMLElement>('[data-result]');
                  if (first) {
                    first.click();
                    (e.target as HTMLInputElement).blur();
                  }
                } else if (e.key === 'ArrowDown') {
                  // Down from the box steps into the list itself.
                  const first = resultsRef.current?.querySelector<HTMLElement>('a, button');
                  if (first) {
                    e.preventDefault();
                    first.focus();
                  }
                }
              }}
              // The field is always light, so its words are always dark. It
              // used to inherit the panel's text colour, which on the dark
              // themes meant near-white typing on a near-white box.
              className="w-full bg-slate-100 hover:bg-slate-200 focus:bg-white text-slate-900 placeholder:text-slate-600 border-2 border-transparent focus:border-teal-100 rounded-2xl py-2.5 sm:py-3 pl-10 pr-3 sm:pl-12 sm:pr-6 text-sm focus:ring-8 focus:ring-teal-500/5 transition-all outline-none"
            />
            {/* Said aloud, so the list is not a surprise found only by arrowing down. */}
            <span role="status" className="sr-only">
              {isSearchFocused && !sheetOpen && searchSite && asked.length > 1
                ? `${contentMatches.length + filteredCommands.length || 'No'} ${contentMatches.length + filteredCommands.length === 1 ? 'result' : 'results'}. ${say ?? ''}`
                : ''}
            </span>
            <AnimatePresence>
              {isSearchFocused && asked && !sheetOpen && (
                <motion.div
                  ref={resultsRef}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 py-2 max-h-[min(60dvh,30rem)] overflow-y-auto overscroll-contain"
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      escapeSearch();
                      return;
                    }
                    // Arrow keys walk the list; Up from the first row hands
                    // the keyboard back to the box.
                    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                    e.preventDefault();
                    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('a, button'));
                    const index = items.indexOf(document.activeElement as HTMLElement);
                    if (e.key === 'ArrowDown') {
                      (items[index + 1] ?? items[0])?.focus();
                    } else if (index <= 0) {
                      searchInputRef.current?.focus();
                    } else {
                      items[index - 1]?.focus();
                    }
                  }}
                >
                  {/*
                    A real link, so middle-click and long-press still offer a
                    new tab — but a plain click stays inside the app. The
                    mousedown guard keeps focus in the search so the list is
                    still mounted when the click arrives.
                  */}
                  {say && contentMatches.length > 0 && (
                    <p className="px-4 pt-2 pb-3 text-sm text-slate-700 border-b border-slate-100">{say}</p>
                  )}
                  {contentMatches.map((m) => {
                    const Icon = RESULT_ICON[m.kind];
                    const urgent = m.kind === 'urgent';
                    return (
                      <a
                        key={m.label + m.href}
                        data-result=""
                        href={m.href}
                        {...(m.outside === 'tab' && { target: '_blank', rel: 'noopener noreferrer' })}
                        onMouseDown={(e) => { if (e.button === 0) e.preventDefault(); }}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          if (m.outside) {
                            // Booking and the telephone are the browser's to open.
                            setSearchQuery('');
                            setIsSearchFocused(false);
                            setIsSearchOpen(false);
                            return;
                          }
                          e.preventDefault();
                          openResult(m.href);
                        }}
                        className={cn(
                          'flex gap-3 w-full text-left px-4 py-3 transition-colors border-b border-slate-100 last:border-0 focus-inset',
                          urgent ? 'bg-amber-50 hover:bg-amber-100' : 'hover:bg-slate-50 focus:bg-slate-50'
                        )}
                      >
                        <Icon size={18} aria-hidden="true" className={cn('mt-0.5 shrink-0', urgent ? 'text-amber-800' : 'text-teal-700')} />
                        <span className="min-w-0 flex-1 space-y-1">
                          <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className={cn('text-[0.9375rem] font-bold leading-snug', urgent ? 'text-amber-950' : 'text-slate-900')}>{m.label}</span>
                            <span className={cn('text-[0.8125rem] font-bold px-2 py-0.5 rounded-md', urgent ? 'text-amber-950 bg-amber-200' : 'text-teal-800 bg-teal-50')}>{m.hint}</span>
                          </span>
                          {m.note && (
                            <span className={cn('block text-sm leading-snug', urgent ? 'text-amber-950' : 'text-slate-600 line-clamp-2')}>{m.note}</span>
                          )}
                        </span>
                      </a>
                    );
                  })}
                  {(filteredCommands.length > 0 || contentMatches.length > 0) ? (
                    filteredCommands.map((cmd) => (
                      <button
                        key={cmd.id}
                        data-result=""
                        onMouseDown={(e) => { if (e.button === 0) e.preventDefault(); }}
                        onClick={() => {
                          // click, not mousedown: the Enter key on a focused
                          // row fires click, and only click.
                          executeCommand(cmd.id);
                          setSearchQuery('');
                          setIsSearchFocused(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-slate-50 flex flex-col gap-1 transition-colors focus:bg-slate-50 focus:outline-none"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-800">{cmd.label}</span>
                          <span className="text-[0.8125rem] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">{cmd.category}</span>
                        </div>
                        <span className="text-xs text-slate-500">{cmd.description}</span>
                      </button>
                    ))
                  ) : (
                    // Both lists wait for two letters, so after one letter
                    // "Nothing matches" was said before a word was finished.
                    <div className="px-4 py-6 text-center text-sm text-slate-700 leading-relaxed">
                      {asked.length < 2 ? (
                        'Keep typing: a treatment, a problem, a name or a question.'
                      ) : !searchSite && !searchFailed ? (
                        'Looking…'
                      ) : (
                        <>
                          {searchFailed ? 'The search did not open. ' : `The search did not find “${asked}”. `}
                          Ring{' '}
                          <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-11 items-center whitespace-nowrap font-bold text-teal-800 underline underline-offset-4">
                            {CLINIC.telephone}
                          </a>{' '}
                          and ask us.
                        </>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex items-center shrink-0 gap-0.5 sm:gap-2 xl:gap-3 ml-1 sm:ml-3 xl:ml-4">
          <button
            ref={searchToggleRef}
            type="button"
            onClick={() => {
              const next = !isSearchOpen;
              if (next) wantSheet(searchToggleRef.current);
              else setSheetWanted(false);
              if (next && Sheet) return;
              setIsSearchOpen(next);
              if (next) requestAnimationFrame(() => searchInputRef.current?.focus());
              else setSearchQuery('');
            }}
            aria-expanded={isSearchOpen}
            aria-label={isSearchOpen ? 'Close search' : 'Search the site'}
            className="sm:hidden relative z-50 w-12 h-12 -mr-2 rounded-xl flex items-center justify-center text-[var(--panel-text)] hover:bg-[var(--panel-hover)]"
          >
            {isSearchOpen ? <X size={22} aria-hidden="true" /> : <Search size={22} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={openSettings}
            aria-label="Open Settings"
            title="Settings"
            className="hidden sm:block p-3 rounded-full hover:bg-[var(--panel-hover)] text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] transition-all cursor-pointer focus-visible:outline-teal-500 group"
          >
            <SettingsIcon size={21} className="group-hover:rotate-90 transition-transform duration-500" />
          </button>
          <div className={cn('hidden sm:block', settings.hideOverlays && 'sm:hidden')}><ThemePicker /></div>
          <button
            onClick={() => showToast(todaysHoursNotice(), "info")}
            className={cn("hidden md:block p-3 rounded-full hover:bg-[var(--panel-hover)] text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] relative transition-all cursor-pointer focus-visible:outline-teal-500 group", settings.hideOverlays && 'md:hidden')}
            aria-label="Clinic notices: today's opening hours"
            title="Today's opening hours"
          >
            <Bell size={21} className="group-hover:rotate-12 transition-transform" />
          </button>
          {/*
            A real link, not a scripted window.open: it survives pop-up
            blockers, opens with a middle-click or ctrl-click, and tells a
            screen reader where it is going.
          */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="calm-cta hidden sm:flex shrink-0 whitespace-nowrap items-center gap-2 px-5 py-2.5 bg-teal-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-teal-500/25 hover:bg-teal-700 hover:shadow-teal-500/40 transition-all active:scale-95 focus-visible:outline-teal-500 group"
            // Starts with the words on the button, so "click Book Online"
            // works for voice-control users (WCAG 2.5.3).
            aria-label="Book Online — opens our booking system in a new tab"
          >
            <Calendar size={16} className="group-hover:rotate-12 transition-transform" />
            <span>Book Online</span>
            <ExternalLink size={12} className="opacity-60" aria-hidden="true" />
          </a>
          
          {canGoFullscreen() && !settings.hideOverlays && (
            <>
              <button
                onClick={toggleFullscreen}
                className="hidden lg:block p-3 rounded-xl hover:bg-[var(--panel-hover)] text-[var(--panel-text-muted)] hover:text-[var(--panel-text)] transition-all cursor-pointer focus-visible:outline-teal-500 group"
                aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"}
              >
                {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </button>
            </>
          )}
        </div>
      </div>
      {Sheet && sheetWanted && (
        <Sheet
          query={searchQuery}
          onQuery={setSearchQuery}
          answer={answer}
          index={searchSite ? 'ready' : searchFailed ? 'failed' : 'waiting'}
          commands={filteredCommands}
          onCommand={(id) => { closeSheet(); executeCommand(id); }}
          onGo={goFromSheet}
          onClose={closeSheet}
        />
      )}
    </header>
  );
};

/*
 * What stands in a page's place while its code arrives on a slow connection:
 * the shape of a page top, breathing gently, instead of an empty sea. It waits
 * a moment before it appears, so a quick page never flashes it.
 */
const PagePlaceholder = () => (
  <div role="status" className="page-placeholder max-w-7xl mx-auto space-y-8">
    <div className="hero-sea rounded-[2rem] md:rounded-[3rem] p-7 sm:p-12 min-h-64 flex flex-col justify-center gap-4">
      <span className="h-10 w-3/5 max-w-sm rounded-xl bg-white/20" />
      <span className="h-5 w-4/5 max-w-lg rounded-lg bg-white/15" />
      <span className="mt-2 text-lg text-white">Opening the page…</span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" aria-hidden="true">
      {[0, 1, 2].map((i) => <div key={i} className="h-44 rounded-[2rem] bg-white/10" />)}
    </div>
  </div>
);

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  // Nothing here may hold a page back: see usePageChange. `key` gives every
  // address a fresh page, while the menu, header and footer around it stay put.
  const { pathname } = useLocation();
  return (
    <Suspense key={pathname} fallback={<PagePlaceholder />}>
      <div className="w-full page-arrive">{children}</div>
    </Suspense>
  );
};

/*
 * The four footer columns share one head: a clear rule across the top with a
 * short teal stroke at its left end, then a 44px title row (the brand's logo
 * row is the same height, so every column's first line sits on one line).
 */
const FOOTER_COLUMN =
  "relative space-y-4 border-t border-slate-300 pt-4 before:content-[''] before:absolute before:-top-px before:left-0 before:h-0.5 before:w-12 before:bg-teal-700";
const FOOTER_HEADING =
  "flex min-h-11 items-center text-sm font-bold text-slate-800";

const Layout = ({ isCollapsed, onToggle }: { isCollapsed: boolean; onToggle: () => void }) => {
  /*
   * Start from the real width. This frame is rebuilt on every change of page,
   * and starting from "not a phone" drew the full desktop menu over the page
   * (and squeezed the page to a sliver) for a few frames on every tap, before
   * the resize check below corrected it.
   */
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 1024);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const location = useLocation();
  /*
   * Immersive mode: everything the app draws around the page - the top bar,
   * the left menu, the mobile dock - is taken off the screen so the content
   * has the full window to itself.
   *
   * Deliberately not remembered between visits. Someone who lands on a site
   * with all of its navigation already hidden has no way to know what is
   * missing, so each visit starts with the menus present.
   */
  const [isImmersive, setIsImmersive] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // From now on the menu has been seen: rebuilt frames skip its fade-in.
  useEffect(() => {
    shellHasAppeared = true;
  }, []);

  /*
   * After a change of page, put keyboard focus at the start of the new page.
   * Otherwise the pressed link is destroyed with the old frame, focus falls to
   * the top of the document, and a keyboard or screen-reader user has to Tab
   * through the whole menu again - and hears nothing to say the page changed.
   * Keyed on the address, not on "second render": the frame is rebuilt on
   * every page, so each one is a first render.
   */
  useEffect(() => {
    const path = location.pathname;
    if (lastFocusedPath !== null && lastFocusedPath !== path) {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    lastFocusedPath = path;
    // The frame stays between pages now, so an open menu has to be put away.
    setIsOpenMobile(false);
  }, [location.pathname]);

  // Escape is the reflex for "give me the normal screen back", and it is the
  // way out for anyone who cannot see or reach the restore button.
  useEffect(() => {
    if (!isImmersive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsImmersive(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isImmersive]);

  /*
   * While the drawer covers the page it owns the keyboard: Escape puts it
   * away and hands focus back to the button that opened it, and Tab is kept
   * inside the drawer so the focus ring cannot wander into content the
   * backdrop is visually hiding.
   */
  useEffect(() => {
    if (!isMobile || !isOpenMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpenMobile(false);
        document.querySelector<HTMLElement>('button[aria-label="Open menu"]')?.focus();
        return;
      }
      if (e.key !== 'Tab') return;
      const drawer = document.getElementById('main-sidebar');
      if (!drawer) return;
      const focusables = Array.from(drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!drawer.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobile, isOpenMobile]);

  return (
    <div className="min-h-screen bg-transparent flex flex-col relative w-full overflow-x-clip">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[var(--z-toast)] focus:px-4 focus:py-2 focus:bg-teal-700 focus:text-white focus:rounded-lg focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
        Skip to main content
      </a>
      {!isImmersive && (
        <Sidebar
          isCollapsed={isCollapsed}
          onToggle={onToggle}
          isMobile={isMobile}
          isOpenMobile={isOpenMobile}
          onCloseMobile={() => setIsOpenMobile(false)}
          onEnterImmersive={() => setIsImmersive(true)}
        />
      )}
      <div
        className="min-h-screen flex flex-col relative w-full"
        style={{
          // In immersive mode there is no menu down the left, so the space it
          // was being held open for is given back to the page.
          paddingLeft: (isMobile || isImmersive) ? '0px' : (isCollapsed ? 'var(--layout-sidebar-collapsed-width)' : 'var(--layout-sidebar-width)'),
          zIndex: 'var(--z-content)',
          transitionProperty: 'padding-left',
          transitionDuration: 'var(--layout-transition-duration)',
          transitionTimingFunction: 'var(--layout-transition-ease)'
        }}
      >
        {!isImmersive && (
          <Header
            isCollapsed={isCollapsed}
            isMobile={isMobile}
            onOpenMobile={() => setIsOpenMobile(true)}
            isOpenMobile={isOpenMobile}
            onEnterImmersive={() => setIsImmersive(true)}
          />
        )}
        <main
          // The bottom space used to be 100px "to clear the phone dock", but the
          // footer follows this box and now carries its own dock clearance, so
          // this is only the breath between the page and the footer.
          className="flex-1 px-[var(--layout-shell-padding)] pb-12 lg:pb-16 max-w-[var(--layout-content-max-width)] mx-auto w-full relative z-[var(--z-content)]"
          role="main"
          id="main-content"
          // Focusable by script (after a change of page, or the skip link)
          // but never a Tab stop. The page itself is not a control, so the
          // two-band focus ring is not drawn around all of it: an inline
          // style is the one thing that outranks the unlayered :focus-visible
          // rule in index.css. Every control inside keeps its ring.
          tabIndex={-1}
          style={{
            // The top offset exists only to clear the fixed header. With the
            // header gone it would be a band of empty space at the top of the
            // page, which is the opposite of what this mode is for.
            paddingTop: isImmersive ? 'calc(var(--layout-safe-area) + 1.5rem)' : 'var(--layout-main-offset-top)',
            outline: 'none',
            boxShadow: 'none',
          }}
        >
          <Breadcrumbs />
          <Outlet />
        </main>

        {/* Lights up the passage under a finger on touch screens; pointer
            devices are handled by :hover in index.css. Renders nothing. */}
        <ReadingHighlight />
        <ListenButton key={location.pathname} />

        {/* Mobile bottom navigation dock */}
        {!isImmersive && <MobileNavDock />}
        
        {/* Footer */}
        {/*
          Spacing and colour, both set from measurements.
          - Bottom: on a phone or tablet the fixed dock (about 95px from the
            screen's foot) and the round Settings button above it (its top
            edge about 162px up) are drawn OVER whatever is at the very end of
            the page. The footer's last lines used to end 48px from the bottom,
            so they sat underneath them and could not be read or tapped
            ("2026" and the company name measured 1.4:1 and 1.7:1 on the dark
            dock glass). 11rem lifts the last line clear of both. From the lg
            breakpoint there is no dock and Settings sits at the top right, so
            the footer ends normally.
          - Top: 8rem (128px) of empty band above the columns, on top of the
            page's own bottom space, was too much; the columns now start under
            a clear rule instead.
          - Ground: 90% white (it was 80%, which let the grey wallpaper show
            through as a flat haze), with slate-700 text on it.
        */}
        <footer className="px-[var(--layout-shell-padding)] pt-10 lg:pt-12 pb-[calc(11rem+env(safe-area-inset-bottom,0px))] lg:pb-12 border-t border-slate-300 bg-white/90 backdrop-blur-3xl relative z-[var(--z-content)] overflow-hidden">
          <div className="max-w-[var(--layout-content-max-width)] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,0.88fr)_minmax(0,0.64fr)_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-12 gap-y-10 xl:gap-x-6 mb-12">
              <div className={FOOTER_COLUMN}>
                {/* The same brand lockup as the sidebar, so the name is set one
                    way across the site. It used to be a single 24px line that
                    wrapped at 1440px, leaving "Osteopathy &" dangling over
                    "Wellbeing @CT6". */}
                <div className="flex min-h-11 items-center">
                  <BrandLockup layout="horizontal" size={44} tone="onLight" replayIntroOnClick />
                </div>
                {/* The same list of services as the Treatments page: hypnotherapy
                    (Alexandra) used to be missing from this one. */}
                <p className="text-slate-700 text-base leading-relaxed">
                  Osteopathy, acupuncture, massage, foot care and hypnotherapy on the High Street in Herne Bay. Committed to your long-term health and mobility.
                </p>
                {/* Only profiles with a real address appear. An icon that
                    announces "Opening Instagram…" and then does nothing is
                    worse than no icon. */}
                {SOCIAL_LINKS.some((s) => s.url) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {/* Each network in its own mark, with its name beside it.
                        Both used to be the same lightning bolt with no words,
                        so nobody could tell Facebook from YouTube. */}
                    {SOCIAL_LINKS.filter((s) => s.url).map((social) => {
                      const Mark = social.label === 'Facebook' ? Facebook : social.label === 'YouTube' ? Youtube : ExternalLink;
                      return (
                        <a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer me"
                          className="min-h-11 px-4 rounded-xl bg-white border border-slate-200 flex items-center justify-center gap-2 text-slate-700 hover:bg-teal-700 hover:border-teal-700 hover:text-white transition-all shadow-sm focus-visible:outline-teal-500"
                          aria-label={`${social.label}: visit our page — opens in a new tab`}
                        >
                          <Mark size={18} aria-hidden="true" />
                          <span className="text-sm font-bold">{social.label}</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Level-2 headings: they sit straight under each page's h1 in
                  the outline, and a level-4 there skipped two levels for
                  anyone moving by heading. The classes set the look, so
                  nothing on screen changes. */}
              <div className={FOOTER_COLUMN}>
                <h2 className={FOOTER_HEADING}>Navigation</h2>
                <nav className="max-md:grid max-md:grid-cols-2 max-md:gap-x-4 flex flex-col -my-2">
                  {/* Every page in the menu is here too (the footer is where
                      people look on a phone, and the dock has no room for
                      Questions), read from the one shared navigation list so a
                      page has the same name here as in the menu. */}
                  {NAV_PAGES.map((link) => (
                    <Link key={link.path} to={link.path} className="text-slate-700 hover:text-teal-800 font-medium transition-colors flex items-center gap-2 group min-h-11 lg:min-h-10 py-1.5 -ml-1.5">
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className={FOOTER_COLUMN}>
                <h2 className={FOOTER_HEADING}>The Clinic</h2>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="mt-0.5 text-teal-800 shrink-0"><MapPin size={20} /></div>
                    <address className="text-slate-700 text-sm leading-relaxed not-italic">
                      <span className="font-bold text-slate-900 block mb-1">{CLINIC.name}</span>
                      {CLINIC.address.line1}<br />
                      {CLINIC.address.town}, {CLINIC.address.county} {CLINIC.address.postcode}
                    </address>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-3 text-teal-800 shrink-0"><Phone size={20} /></div>
                    <div className="text-slate-700 text-sm leading-relaxed flex flex-col items-start min-w-0">
                      <a href={`tel:${CLINIC.telephoneLink}`} className="font-bold text-slate-900 hover:text-teal-800 transition-colors inline-flex items-center min-h-[44px]">
                        {CLINIC.telephone}
                      </a>
                      <a href={`mailto:${CLINIC.email}`} className="hover:text-teal-800 transition-colors [overflow-wrap:anywhere] inline-flex items-center min-h-[44px]">
                        {/* A break may fall before the @ - never inside the name. */}
                        <span>{CLINIC.email.split('@')[0]}<wbr />@{CLINIC.email.split('@')[1]}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className={FOOTER_COLUMN}>
                <h2 className={FOOTER_HEADING}>Opening Hours</h2>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="mt-0.5 text-teal-800 shrink-0"><Clock size={20} /></div>
                    <dl className="text-slate-700 text-sm leading-relaxed space-y-1 flex-1">
                      {CLINIC.openingHours.map((slot) => (
                        <div key={slot.days} className="flex gap-3 justify-between">
                          <dt className="font-medium text-slate-800">{slot.days}</dt>
                          <dd>{slot.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-0.5 text-teal-800 shrink-0"><ShieldCheck size={20} /></div>
                    <div className="text-slate-700 text-sm leading-relaxed">
                      <span className="font-bold text-slate-900 block mb-1">Registered osteopaths</span>
                      Regulated by the {CLINIC.regulator.name} ({CLINIC.regulator.abbreviation}).
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Two rows on a wide screen, in the order they are read: the legal
                line across the top, then the clinical note on the left with the
                policy links on the right, both on one line. The three groups
                used to sit side by side with their lines centred against each
                other, so nothing shared a baseline and the policy names broke
                onto two lines each. */}
            {/* The safety statement and the legal/policy links are exactly what
                a cautious patient looks for, and they used to be the faintest
                text on the page: 10–11px, weight 900, wide caps, the disclaimer
                also italic. Now 14px, sentence case, weight 500, slate-700, no
                italic, each link in a 44px-high tap area. */}
            <div className="pt-8 border-t border-slate-300 grid gap-x-8 gap-y-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center text-sm font-medium text-slate-700">
              {/* "BCA Registered" claimed the British Chiropractic Association
                  for an osteopathy practice. The regulator is the GOsC. */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:col-span-2">
                <span>© {new Date().getFullYear()} {CLINIC.legalName}</span>
                <span className="hidden md:block w-1 h-1 bg-slate-400 rounded-full" aria-hidden="true" />
                <span>Company no. {CLINIC.companyNumber}</span>
                <span className="hidden md:block w-1 h-1 bg-slate-400 rounded-full" aria-hidden="true" />
                <a
                  href={CLINIC.regulator.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-11 hover:text-teal-800 transition-colors focus-visible:outline-teal-500"
                >
                  {CLINIC.regulator.abbreviation} regulated
                </a>
              </div>
              <div className="text-sm text-slate-700 font-medium max-w-md lg:max-w-none">
                *Clinical diagnosis requires in-person assessment.
              </div>
              {/* Linked when the document exists; otherwise a plain request
                  route, rather than a button that pops a message and stops. */}
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                {GOVERNANCE_DOCS.map((doc) =>
                  doc.url ? (
                    <a
                      key={doc.title}
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-11 whitespace-nowrap hover:text-teal-800 transition-colors focus-visible:outline-teal-500"
                    >
                      {doc.title}
                    </a>
                  ) : (
                    <Link
                      key={doc.title}
                      to="/contact"
                      className="inline-flex items-center min-h-11 whitespace-nowrap hover:text-teal-800 transition-colors focus-visible:outline-teal-500"
                      title={`${doc.title} — request a copy from the clinic`}
                    >
                      {doc.title}
                    </Link>
                  )
                )}
              </div>
              {/* The licence of the 3D skeleton asks for this line, in these words. */}
              <p className="lg:col-span-2 font-normal">
                3D skeleton made from{' '}
                <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal-800">{BODY_CREDIT.text}</a>.
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] -mr-32 -mb-32" />
          {/* The mark, watermarked into the foot of the page. */}
          <EmblemWatermark className="absolute -bottom-16 right-10 w-72 h-72 text-slate-900 hidden md:block" opacity={4} />
          <SpineMotif className="absolute top-10 left-6 w-16 h-[300px] text-slate-900 hidden lg:block" opacity={4} />
        </footer>

      </div>

      {/*
        The way out of immersive mode. It has to live outside the content
        column and sit above everything, because the bar it replaces is gone.
        Kept quiet until it is wanted: faint by default, fully opaque on
        hover or keyboard focus.
      */}
      {isImmersive && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setIsImmersive(false)}
          className="fixed top-4 right-4 flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-950/70 hover:bg-slate-950/90 text-white backdrop-blur-xl border border-white/15 shadow-2xl opacity-40 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-teal-400 transition-opacity cursor-pointer"
          style={{
            zIndex: 'var(--z-toast)',
            top: 'calc(1rem + var(--layout-safe-area))',
          }}
          aria-label="Show menus"
          title="Show the menus again (Esc)"
        >
          <Eye size={18} />
          <span className="text-[0.8125rem] font-bold  ">Show menus</span>
        </motion.button>
      )}
    </div>
  );
};
/** True once `showing` has been false for `ms`: long enough to fade, and then gone whatever happens. */
function useGoneAfter(showing: boolean, ms: number): boolean {
  const [gone, setGone] = useState(!showing);
  useEffect(() => {
    if (showing) {
      setGone(false);
      return;
    }
    const timer = setTimeout(() => setGone(true), ms);
    return () => clearTimeout(timer);
  }, [showing, ms]);
  return gone && !showing;
}

function AppContent() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  // The brand film opens the app, then hands over to the entry door.
  // Shown once per VISIT: a session cookie is shared by every tab and ends
  // when the browser closes, so a new tab no longer replays it (founder,
  // 2026-09-27). Change to useState(true) to play it on every load.
  const [showIntroVideo, setShowIntroVideo] = useState(() => {
    try {
      return !seenThisVisit('ct6-intro-film-seen');
    } catch {
      return true;
    }
  });
  /*
   * The door follows the film's rule. It used to live only in memory, so
   * after the film had been remembered, EVERY full load - a refresh, or a
   * patient following a link to a treatment - put "Enter to begin" back in
   * front of the page they asked for. Measured: refresh -> door, deep link
   * in the same tab -> door. The comment above gave the reason this must not
   * happen; the door simply never obeyed it.
   */
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !seenThisVisit('ct6-entrance-seen');
    } catch {
      return true;
    }
  });
  const completeEntrance = () => {
    try {
      markSeenThisVisit('ct6-entrance-seen');
    } catch { /* private mode - just carry on */ }
    setShowIntro(false);
  };
  const location = usePageChange(preloaderFor);
  const filmGone = useGoneAfter(showIntroVideo, 1200);
  const doorGone = useGoneAfter(showIntro, 1800);

  // The door is fetched while the film plays, so it is there the moment the film ends.
  useEffect(() => {
    if (showIntroVideo && showIntro) IntroPage.preload().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * True only while the film is showing because the visitor pressed the
   * emblem to play it again. On arrival the film yields to any request for
   * less movement (device, "Reduce movement", or "Page movement and film"
   * off) and goes straight to the door; a film the visitor has asked for by
   * name plays - otherwise the emblem's "Play the introduction film again"
   * would do nothing at all for exactly those visitors.
   */
  const [introRequested, setIntroRequested] = useState(false);

  const completeIntroVideo = () => {
    try {
      markSeenThisVisit('ct6-intro-film-seen');
    } catch { /* private mode — just carry on */ }
    setShowIntroVideo(false);
    setIntroRequested(false);
  };

  // The emblem in the header and the footer plays the opening film again.
  useEffect(() => {
    const replay = () => {
      setIntroRequested(true);
      setShowIntroVideo(true);
    };
    window.addEventListener(REPLAY_INTRO_EVENT, replay);
    return () => window.removeEventListener(REPLAY_INTRO_EVENT, replay);
  }, []);

  return (
    <AnalyticsProvider>
      <ToastProvider>
        <SettingsProvider>
          <CommandProvider>
            <PageContextBridgeProvider>
            {/* On a first visit the site is covered from its very first frame:
                while the film's or the door's code is on its way, the opening
                splash simply stays up (EntranceCover). A film asked for by
                pressing the emblem fades in over the page, so it needs none.

                ONE BOUNDARY EACH, never shared. When the door's code was still
                arriving, the boundary they shared reset everything inside it:
                the film, half faded, forgot it was leaving and came back to
                full strength over the whole site, for good (2026-12-23, live).
                The timers are the backstop: whatever an animation does,
                neither can outstay its welcome. */}
            <EntranceGuard onFail={completeIntroVideo}>
              <Suspense fallback={showIntroVideo && !introRequested ? <EntranceCover onTimeUp={completeIntroVideo} /> : null}>
                {!filmGone && (
                  <AnimatePresence>
                    {showIntroVideo && <IntroVideo key="intro-film" requested={introRequested} onComplete={completeIntroVideo} />}
                  </AnimatePresence>
                )}
              </Suspense>
            </EntranceGuard>
            <EntranceGuard onFail={completeEntrance}>
              <Suspense fallback={!showIntroVideo && showIntro ? <EntranceCover onTimeUp={completeEntrance} /> : null}>
                {!doorGone && (
                  <AnimatePresence>
                    {!showIntroVideo && showIntro && <IntroPage onComplete={completeEntrance} />}
                  </AnimatePresence>
                )}
              </Suspense>
            </EntranceGuard>
            <PageMeta />
            <StaticBackground />
            <SeaBackground />
            <VideoBackground />
            <WallpaperCanvas />
            <SettingsPanel />
            <Suspense fallback={
              /*
               * A page's code arrives in well under a second on any normal
               * connection. A full-screen blocking overlay for that is heavier
               * than the wait it covers - and it whited out a dark estate. A
               * thread of light along the top edge says "working" without
               * taking the site away from the visitor.
               */
              <div
                className="fixed top-0 inset-x-0 z-[9999] h-[3px] overflow-hidden pointer-events-none"
                role="status"
                aria-label="Loading page"
              >
                <div className="route-progress h-full w-1/3 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_12px_rgba(45,212,191,0.9)]" />
              </div>
            }>
              <Routes location={location}>
              <Route element={<Layout isCollapsed={isSidebarCollapsed} onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />}>
                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                <Route path="/treatments" element={<PageWrapper><TreatmentsPage /></PageWrapper>} />
                <Route path="/treatments/:id" element={<PageWrapper><TreatmentDetailPage /></PageWrapper>} />
                <Route path="/dashboard" element={<PageWrapper><DashboardPage /></PageWrapper>} />
                <Route path="/practitioners" element={<PageWrapper><PractitionersPage /></PageWrapper>} />
                <Route path="/practitioners/:id" element={<PageWrapper><PractitionerDetailPage /></PageWrapper>} />
                <Route path="/gallery" element={<PageWrapper><GalleryPage /></PageWrapper>} />
                <Route path="/resources" element={<PageWrapper><ResourcesPage /></PageWrapper>} />
                <Route path="/locations" element={<PageWrapper><LocationsPage /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                <Route path="/faq" element={<PageWrapper><FaqPage /></PageWrapper>} />
                <Route path="*" element={
                  <PageWrapper>
                    {/* One shared block for all three "not found" states. The
                        numeral used to be text-[12rem] slate-100 on a 60%-white
                        card — clipped on a phone and almost invisible; it is now
                        clamp(5rem,26vw,10rem) in teal-700 on a near-white card. */}
                    <NotFoundBlock heading="Page not found" ctaTo="/" ctaLabel="Back to the home page">
                      We cannot find that page. It may have moved. Use the menu, or go back to the home page.
                    </NotFoundBlock>
                  </PageWrapper>
                } />
              </Route>
            </Routes>
          </Suspense>
          <Screensaver onDismiss={() => {}} />
          </PageContextBridgeProvider>
          </CommandProvider>
        </SettingsProvider>
      </ToastProvider>
    </AnalyticsProvider>
  );
}

/*
 * "Seen this visit" for the opening film and the door. A session cookie (no
 * expiry, first-party, never sent anywhere but this site) is what every tab of
 * one browser visit shares; it is strictly necessary for the page to behave
 * as asked, so it needs no consent banner - but the cookie policy should name
 * it: ct6-intro-film-seen, ct6-entrance-seen. The old per-tab flag still counts.
 */
function seenThisVisit(key: string): boolean {
  try {
    if (document.cookie.split('; ').includes(`${key}=1`)) return true;
    return sessionStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}
function markSeenThisVisit(key: string) {
  try { document.cookie = `${key}=1; path=/; SameSite=Lax`; } catch { /* blocked - carry on */ }
  try { sessionStorage.setItem(key, 'true'); } catch { /* private mode - carry on */ }
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
