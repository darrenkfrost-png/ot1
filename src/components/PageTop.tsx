import React from 'react';
import type { LucideIcon } from 'lucide-react';

/*
 * THE TOP OF EVERY PAGE. One panel, so the pages read as one family: the same
 * sea and the same ribbon of light as the front page, the page's own title,
 * one line saying what is here, and room for a picture on the right.
 * It is still (no movement), and everything on it sits on a dark ground.
 */

const STRANDS = Array.from({ length: 5 }, (_, i) => ({
  d: `M${-30 - i * 8} ${330 - i * 6} C ${120 + i * 14} ${210 - i * 16}, ${150 + i * 22} ${20 + i * 12}, ${330 + i * 6} ${120 + i * 9} S ${470 - i * 9} ${330 - i * 14}, 660 ${70 + i * 22}`,
  width: [7, 3, 1.6, 4, 1.2][i],
  opacity: [0.34, 0.26, 0.3, 0.14, 0.24][i],
}));

interface PageTopProps {
  icon: LucideIcon;
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  /** A real picture from the clinic's site, faded into the panel. Decoration, so it has no description. */
  image?: string;
  /** Short facts or the page's one main button. */
  children?: React.ReactNode;
}

const PageTop: React.FC<PageTopProps> = ({ icon: Icon, eyebrow, title, lead, image, children }) => (
  <header className="hero-sea sea-top @container relative isolate overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] text-white px-6 py-9 sm:p-12 lg:px-16 lg:py-16">
    <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
      {image && (
        /* The picture itself fades to nothing, so there is no edge to see where it begins. */
        <img
          src={image}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-25 [mask-image:linear-gradient(180deg,#000,transparent_85%)] @min-[600px]:w-3/5 @min-[600px]:opacity-40 @min-[600px]:[mask-image:linear-gradient(90deg,transparent,#000_60%)] @min-[960px]:w-[54%] @min-[960px]:opacity-75"
        />
      )}
      {!image && (
        <svg viewBox="0 0 620 360" preserveAspectRatio="xMaxYMid slice" fill="none" stroke="var(--sea-light)" strokeLinecap="round" className="absolute inset-y-0 right-0 h-full w-full sm:w-3/4 lg:w-3/5 max-sm:opacity-50 [mask-image:linear-gradient(90deg,transparent,#000_45%)]">
          {STRANDS.map((s) => <path key={s.d} d={s.d} strokeWidth={s.width} strokeOpacity={s.opacity} />)}
        </svg>
      )}
    </div>
    <div className="max-w-2xl">
      <p className="flex items-center gap-2 text-base font-semibold text-teal-200">
        <Icon size={18} aria-hidden="true" /> {eyebrow}
      </p>
      <h1 className="mt-3 sm:mt-4 text-[2.6rem] sm:text-6xl font-display font-medium text-white tracking-tight leading-[1.04] text-balance">{title}</h1>
      <p className="mt-4 sm:mt-5 text-lg sm:text-xl text-slate-100 leading-relaxed text-pretty">{lead}</p>
      {children && <div className="mt-6 sm:mt-8 flex flex-wrap gap-3">{children}</div>}
    </div>
  </header>
);

/** A short fact under a page's title. */
export const TopFact: React.FC<{ icon: LucideIcon; children: React.ReactNode }> = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-2.5 min-h-11 px-4 rounded-xl bg-slate-950/45 border border-white/20 text-sm sm:text-base font-semibold text-white">
    <Icon size={18} className="text-teal-200" aria-hidden="true" /> {children}
  </span>
);

export default PageTop;
