import { Link, useLocation } from 'react-router-dom';
import { Phone, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAnalytics } from '../context/AnalyticsContext';
import { useSettings } from '../context/SettingsContext';
import { BOOKING_URL, CLINIC } from '../constants';
import { NAV_PAGES, DOCK_PAGE_IDS } from '../data/navigation';
import { motion } from 'motion/react';

/*
 * The phone bottom dock — the main navigation on a phone.
 *
 * Labels and sizing, measured. They used to be 9px, weight 900, uppercase,
 * wide-tracked and then scaled to 90% (about 8px rendered), and "TEAM" sat hard
 * against "CALL" so the two read as one phrase. Now: 12px in rem (so Settings >
 * Text size scales them), weight 600, sentence case taken from the one shared
 * navigation list (so the team page is called the same thing here as in the
 * menu), each cell a 56px tap target, and Call has its own outlined pill set
 * apart by a divider.
 *
 * Colour is read off the rendered pixels. The dock is firm glass (90%) over the
 * page, so the ground under the labels is near-black; slate-200 reads about 8:1
 * on it and teal-300 is clear too.
 *
 * At 150% text size the labels used to pile on top of one another (TREATMENTS
 * over CALL). From a 1.25 multiplier the dock becomes two rows — the three
 * pages above, Call and Book below — so the enlarged words each have a row to
 * themselves.
 */
export default function MobileNavDock() {
  const location = useLocation();
  const { trackClick } = useAnalytics();
  const { settings } = useSettings();

  // The dock shows three pages, named and iconed from the shared list.
  const navItems = DOCK_PAGE_IDS
    .map((id) => NAV_PAGES.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const twoRow = (settings.fontSizeMultiplier || 1) >= 1.25;

  const NavCell = ({ item }: { item: typeof navItems[number] }) => {
    const isActive =
      location.pathname === item.path ||
      (item.path !== '/' && location.pathname.startsWith(item.path));
    const Icon = item.icon;
    return (
      <Link
        to={item.path}
        className={cn(
          'flex flex-col items-center justify-center min-w-0 min-h-14 py-1.5 px-1 rounded-2xl transition-all relative',
          isActive ? 'text-teal-400 font-semibold' : 'text-slate-200 hover:text-white'
        )}
        onClick={() => trackClick(`Mobile Dock Nav: ${item.label}`)}
      >
        <Icon size={19} className={cn('transition-transform duration-300 shrink-0', isActive ? 'scale-110 text-teal-400' : '')} />
        <span className="text-xs font-semibold tracking-tight mt-1 text-center leading-tight truncate max-w-full">{item.label}</span>
        {isActive && (
          <motion.div
            layoutId="dock-active-indicator"
            className="absolute -bottom-0.5 w-1 h-1 bg-teal-400 rounded-full"
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          />
        )}
      </Link>
    );
  };

  /* Call clinic — its own outlined pill so it reads as an action, not a fourth
     page. The pulsing "Voice AI" mic that used to sit here fired an event
     nothing listened for; on a phone the useful thing is dialling the clinic. */
  const callButton = (
    <a
      href={`tel:${CLINIC.telephoneLink}`}
      onClick={() => trackClick('Mobile Dock Call Clinic')}
      aria-label={`Call the clinic on ${CLINIC.telephone}`}
      className="flex flex-col items-center justify-center min-h-14 px-2 rounded-2xl border border-teal-400/40 text-teal-300 hover:text-teal-200 hover:border-teal-300/60 hover:bg-white/5 transition-all cursor-pointer group"
    >
      <Phone size={19} className="group-hover:scale-110 transition-all" />
      <span className="text-xs font-semibold tracking-tight mt-1 text-center">Call</span>
    </a>
  );

  /* Book Now — a real link, not a scripted window.open: long-press,
     middle-click and open-in-new-tab all behave. */
  const bookButton = (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick('Mobile Dock Book Now')}
      aria-label="Book an appointment — opens our booking system in a new tab"
      className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 px-3 min-h-14 rounded-2xl font-bold text-xs tracking-tight shadow-lg shadow-teal-500/20 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer border border-teal-400/20 whitespace-nowrap"
    >
      <Calendar size={15} className="animate-pulse shrink-0" />
      <span>Book</span>
    </a>
  );

  return (
    <div className="fixed bottom-4 left-3 right-3 sm:left-4 sm:right-4 z-[51] lg:hidden">
      <div className="bg-slate-950/90 backdrop-blur-3xl crystal-glass border border-white/10 rounded-[2rem] py-2.5 px-2.5 shadow-premium-lg max-w-lg mx-auto relative overflow-hidden holographic-border">
        {/* Fine gold/teal holographic line sweep */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-teal-500/55 to-transparent" />

        {twoRow ? (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-3 gap-1">
              {navItems.map((item) => <NavCell key={item.path} item={item} />)}
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-2">
              {callButton}
              {bookButton}
            </div>
          </div>
        ) : (
          <div className="flex items-stretch gap-1">
            <div className="grid grid-cols-3 flex-1 min-w-0 gap-0.5">
              {navItems.map((item) => <NavCell key={item.path} item={item} />)}
            </div>
            {/* The divider that sets the pages apart from the actions. */}
            <div className="w-px self-stretch bg-white/15 shrink-0 mx-1" />
            <div className="flex items-stretch gap-1.5 shrink-0">
              {callButton}
              {bookButton}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
