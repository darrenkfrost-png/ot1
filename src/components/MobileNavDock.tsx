import { Link, useLocation } from 'react-router-dom';
import { Home, HeartPulse, Users, Phone, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAnalytics } from '../context/AnalyticsContext';
import { BOOKING_URL, CLINIC } from '../constants';
import { motion } from 'motion/react';

export default function MobileNavDock() {
  const location = useLocation();
  const { trackClick } = useAnalytics();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Treatments', path: '/treatments', icon: HeartPulse },
    { label: 'Team', path: '/practitioners', icon: Users },
  ];

  /*
   * Colour and size, both measured on the rendered pixels. The dock is glass
   * over whatever page is behind it, and at 80% it let a teal rim and the
   * wallpaper through, so the ground under the labels ran from rgb(34,59,69)
   * to rgb(52,56,70) - and slate-400 labels at an effective 8px (9px, then
   * scaled to 90%) read 3.5 to 4.4:1 on it. Now: a firmer glass (90%), slate-200
   * labels (about 8:1 on that ground), the active teal kept, and a true 10px
   * with no scaling. Wider labels cost room, so below 360px the divider and the
   * Book button's icon step aside rather than letting Team and Call overlap
   * (they did at 320px).
   */
  return (
    <div className="fixed bottom-4 left-3 right-3 sm:left-4 sm:right-4 z-[51] lg:hidden">
      <div className="bg-slate-950/90 backdrop-blur-3xl crystal-glass border border-white/10 rounded-[2rem] py-2.5 px-2.5 max-[360px]:px-2 shadow-premium-lg flex items-center justify-between gap-1 max-w-lg mx-auto relative overflow-hidden holographic-border">
        {/* Fine gold/teal holographic line sweep */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-teal-500/55 to-transparent"></div>

        {/* Bottom Dock Navigation Items */}
        <div className="flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center min-w-11 py-1.5 px-2 max-[360px]:px-1 rounded-2xl transition-all relative",
                  isActive ? "text-teal-400 font-bold" : "text-slate-200 hover:text-white"
                )}
                onClick={() => trackClick(`Mobile Dock Nav: ${item.label}`)}
              >
                <item.icon size={19} className={cn("transition-transform duration-300", isActive ? "scale-110 text-teal-400" : "")} />
                <span className="text-[10px] font-bold uppercase tracking-wide mt-1 text-center">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="dock-active-indicator"
                    className="absolute -bottom-0.5 w-1 h-1 bg-teal-400 rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Sleek separator line */}
        <div className="w-[1px] h-8 bg-white/10 shrink-0 mx-1 max-[360px]:hidden"></div>

        {/* Action button collection */}
        <div className="flex items-center gap-1 flex-1 min-w-0 justify-end">
          {/* This was a pulsing "Voice AI" mic that fired an open-voice-consultation
              event nothing listens for any more — the loudest control in the dock did
              nothing at all. On a phone, the useful thing is dialling the clinic. */}
          <a
            href={`tel:${CLINIC.telephoneLink}`}
            onClick={() => trackClick("Mobile Dock Call Clinic")}
            aria-label={`Call the clinic on ${CLINIC.telephone}`}
            className="flex flex-col items-center justify-center py-2 px-1.5 rounded-2xl text-teal-400 hover:text-teal-300 transition-all hover:bg-white/5 cursor-pointer relative group shrink-0"
          >
            <Phone size={19} className="group-hover:scale-110 transition-all text-teal-400" />
            <span className="text-[10px] font-bold uppercase tracking-wide mt-1 text-center text-teal-400">Call</span>
          </a>

          {/* Book Now persistent Call To Action. A real link, not a scripted
              window.open: long-press, middle-click and open-in-new-tab all
              behave, and pop-up blockers have nothing to object to. */}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("Mobile Dock Book Now")}
            aria-label="Book an appointment — opens our booking system in a new tab"
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-400 hover:to-teal-500 text-slate-950 px-3 max-[360px]:px-2.5 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-teal-500/20 active:scale-95 transition-all text-center flex items-center justify-center gap-2 cursor-pointer border border-teal-400/20 flex-1 max-w-[130px] whitespace-nowrap"
          >
            <Calendar size={13} className="animate-pulse max-[360px]:hidden" />
            <span>Book</span>
          </a>
        </div>
      </div>
    </div>
  );
}
