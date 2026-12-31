import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Phone, type LucideIcon } from 'lucide-react';
import { CLINIC } from '../constants';
import { NAV_PAGES } from '../data/navigation';

const ELSEWHERE = ['/treatments', '/practitioners', '/locations'];

/**
 * ONE "page not found" block for the three places a dead link can land: the
 * site-wide 404, a missing treatment id and a missing practitioner id.
 *
 * The site-wide one used to draw its numeral at text-[12rem] (192px) in
 * slate-100 on a 60%-white card over the dark wallpaper — so on a 375px phone
 * the first and last "4" were clipped and the whole thing was nearly invisible
 * (about 2.4:1). The detail pages used 8–10rem in teal-700. This renders one
 * form everywhere: the numeral at clamp(5rem, 26vw, 10rem) in teal-700 (the
 * audited colour, about 5:1) on a near-white card, so it fits every phone and
 * reassures rather than alarms the visitor who has hit a broken link.
 */
interface NotFoundBlockProps {
  /** The one main heading, in plain words. */
  heading: string;
  /** A sentence or two of reassurance. */
  children: React.ReactNode;
  /** Where the recovery button goes and what it says. */
  ctaTo: string;
  ctaLabel: string;
  ctaIcon?: LucideIcon;
}

export const NotFoundBlock: React.FC<NotFoundBlockProps> = ({
  heading,
  children,
  ctaTo,
  ctaLabel,
  ctaIcon: CtaIcon = Home,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 sm:space-y-10 py-12 sm:py-20 relative bg-white/95 backdrop-blur-3xl crystal-glass rounded-[2rem] sm:rounded-[4rem] holographic-border shadow-premium mt-12 mx-4 sm:mx-0 overflow-hidden">
      <div className="absolute inset-0 neural-grid opacity-20 pointer-events-none mix-blend-screen" />
      {/* The big "404" is decoration; the h1 below is the page's one heading. */}
      <div className="relative" aria-hidden="true">
        <p className="text-[clamp(5rem,26vw,10rem)] font-display font-black text-teal-700 leading-none select-none drop-shadow-sm px-4">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 max-w-full bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
        </div>
      </div>
      <div className="space-y-4 relative z-10 px-6">
        <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">{heading}</h1>
        <p className="text-slate-800 max-w-md mx-auto text-lg">{children}</p>
      </div>
      <Link
        to={ctaTo}
        className="group mx-5 flex items-center justify-center gap-3 px-6 sm:px-10 py-4 sm:py-5 bg-teal-700 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-teal-900/20 hover:bg-teal-800 hover:-translate-y-1 transition-all active:scale-[0.98] cinematic-glow z-10 relative"
      >
        <CtaIcon size={20} className="shrink-0" aria-hidden="true" />
        {ctaLabel}
        <ChevronRight size={20} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
      </Link>
      <nav aria-label="Other places to go" className="relative z-10 flex flex-wrap justify-center gap-3 px-5">
        {NAV_PAGES.filter((p) => ELSEWHERE.includes(p.path) && p.path !== ctaTo).map((p) => (
          <Link key={p.path} to={p.path} className="inline-flex min-h-12 items-center rounded-2xl border border-slate-300 bg-white px-5 font-semibold text-slate-900 transition-colors hover:border-teal-700 hover:text-teal-800">
            {p.label}
          </Link>
        ))}
        <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-2xl border border-slate-300 bg-white px-5 font-semibold text-slate-900 transition-colors hover:border-teal-700 hover:text-teal-800">
          <Phone size={18} aria-hidden="true" /> Call {CLINIC.telephone}
        </a>
      </nav>
    </div>
  );
};

export default NotFoundBlock;
