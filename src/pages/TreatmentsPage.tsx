import { matchTreatments } from '../utils/careSearch';
import PageTop, { TopFact } from '../components/PageTop';
import { useMemo, useRef } from 'react';
import { TREATMENTS, PRACTITIONERS, type Treatment } from '../data';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useToast } from '../components/ToastSystem';
import { 
  ChevronRight, 
  Home, 
  Search, 
  Sparkles, 
  Info, 
  CheckCircle2, 
  Calendar,
  Zap,
  ShieldCheck,
  Heart,
  Clock,
  Activity,
  Users,
  Star,
  ExternalLink,
  ArrowDown,
  ArrowRight,
  Phone,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { inAddress, useAddressFilters } from '../hooks/useAddressFilters';
import { Logo } from '../components/Logo';
import { BOOKING_URL, CLINIC } from '../constants';
import { REVIEWS, REVIEWS_SOURCE } from '../data/reviews';
import { TreatmentMotif } from '../components/AnatomyMotif';
import { Photo } from '../components/Photo';
import BodyJourney from '../components/journey/BodyJourney';
import { useCalm } from '../hooks/useCalm';
import BodyPicker, { placeOptions } from '../components/BodyPicker';
import { BODY_PLACES, PAIN_MAP, type BodyPlace } from '../data/painMap';
import { EmptyState } from '../components/ui/EmptyState';

// The treatment cards' fade-in. Each card animates itself when it scrolls into
// view, so a card that remounts after a filter change (tap Footcare, then
// Acupuncture) still fades in. The grid used to run one staggered animation
// through parent variants, which only reached the cards that mounted with it,
// so any card remounting after the first filter sat at opacity 0 and the page
// looked empty.
const CARD_HIDDEN = { y: 30 };
const CARD_SHOWN = { opacity: 1, y: 0 };
const CARD_VIEWPORT = { once: true, margin: '0px 0px 20% 0px' };

// Acupuncture and Hypnotherapy used to hide together under "Wellness", a word
// nobody looking for acupuncture would guess. Each now has its own tab, as on
// the Practitioners page, and a tab that would match nothing is dropped, so an
// empty tab cannot appear.
const inCategory = (t: Treatment, cat: string) => {
  if (cat === 'All') return true;
  if (cat === 'Massage') return t.title.includes('Massage') || t.id.includes('massage');
  return t.id === cat.toLowerCase();
};
const CATEGORIES = ['All', 'Osteopathy', 'Massage', 'Acupuncture', 'Hypnotherapy', 'Footcare']
  .filter((cat) => TREATMENTS.some((t) => inCategory(t, cat)));

const HURTS = placeOptions(BODY_PLACES);

export default function TreatmentsPage() {
  // Kept in the address, so Back from a treatment brings back the same list.
  const { params, text: searchQuery, type: setSearchQuery, settle, change } = useAddressFilters();
  const activeCategory = CATEGORIES.find((cat) => inAddress(cat) === params.get('show')) ?? 'All';
  const setActiveCategory = (cat: string) => change({ show: cat === 'All' ? null : inAddress(cat) });
  const { showToast } = useToast();

  const still = useCalm();
  // "Where does it hurt?" - the front page can send somebody here with the place already chosen.
  const hurts = PAIN_MAP.find((place) => place.id === params.get('hurts')) ?? null;
  const bodyPanel = useRef<HTMLElement>(null);
  const listTop = useRef<HTMLDivElement>(null);
  const glideTo = (el: HTMLElement | null) => el?.scrollIntoView({
    block: 'start',
    behavior: document.documentElement.classList.contains('still-pages') || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  const choosePlace = (place: BodyPlace | null) => {
    // A new question to the whole list, so an earlier tab or search cannot hide its answer.
    change(place ? { hurts: place, show: null, q: null } : { hurts: null });
  };

  // The header photograph is the osteopathy treatment's own image, read from the
  // data rather than repeated as a URL here — so when that photo is self-hosted
  // (it now lives in /images/treatments) this banner follows, and the clinic's
  // retired WordPress uploads folder cannot leave it broken.
  const headerImage = (TREATMENTS.find((t) => t.id === 'osteopathy') ?? TREATMENTS[0]).image;

  const filteredTreatments = useMemo(() => {
    // The search reads each treatment's own lists from the clinic too, as the
    // header search does: "sciatica" used to find nothing here while the
    // header found Osteopathy.
    // The same patient's-own-words matching as the header search, best match first.
    return matchTreatments(searchQuery, TREATMENTS).map((m) => m.item).filter((t) => inCategory(t, activeCategory));
  }, [searchQuery, activeCategory]);

  // Nothing is hidden: the treatments the clinic names for that place come first, the rest follow as before.
  const shownTreatments = useMemo(() => {
    if (!hurts) return filteredTreatments;
    const first = hurts.options.map((o) => o.treatment).filter((t) => filteredTreatments.includes(t));
    return [...first, ...filteredTreatments.filter((t) => !first.includes(t))];
  }, [filteredTreatments, hurts]);
  const namesFirst = hurts?.options.filter((o) => filteredTreatments.includes(o.treatment)).map((o) => o.treatment.title) ?? [];

  // One place to recover a no-match search: clears both the search box and the
  // active category chip, as the Practitioners page does.
  const clearFilters = () => {
    change({ show: null, q: null, hurts: null });
  };

  // 14 treatments in three columns leave the last row two cards wide and a
  // hole beside them. A final "talk it through" card takes whatever is left of
  // the row, at both the two- and three-column layouts, so the grid always
  // ends square. (Whole class names, so Tailwind sees each one.)
  // (Three columns start at 1360px, not lg: with the sidebar open, 1024-1359px
  // leaves only ~740-1080px, and three columns there made cards under ~320px
  // wide, which clipped or wrapped the button and broke the titles to three
  // lines. Wide layouts on this page all switch at the same 1360px.)
  const helpSpanLg = ['min-[1360px]:col-span-3', 'min-[1360px]:col-span-2', 'min-[1360px]:col-span-1'][filteredTreatments.length % 3];
  // (The two-column rules are capped with max-[1360px] on purpose: Tailwind 4
  // writes min-[1360px] variants BEFORE md: ones, so an uncapped md: rule would
  // beat the three-column one at the same specificity.)
  const helpSpanMd = filteredTreatments.length % 2 === 0 ? 'md:max-[1360px]:col-span-2' : 'md:max-[1360px]:col-span-1';

  return (
    <div className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6">

      {/* Padding, corner radius and the lead paragraph step down on a phone:
          at p-12 the text column was about 247px wide and the lead ran to ten
          lines of 24px type. */}
      <PageTop
        icon={Sparkles}
        eyebrow="What we offer"
        title={<>Our <span className="text-teal-300">treatments</span></>}
        lead="Osteopathy, massage, acupuncture, foot care and hypnotherapy, under one roof on Herne Bay High Street."
        image={headerImage}
      >
        {/* Only the osteopaths are GOsC-registered; this also sits over massage,
            foot care and hypnotherapy, so it says whose. */}
        <TopFact icon={ShieldCheck}>GOsC-registered osteopaths</TopFact>
        <TopFact icon={Zap}>Book online any time</TopFact>
      </PageTop>

      <div className="space-y-8">
        {/* The tabs and the search box are stacked, tabs first. Side by side
            they never fitted: six tabs need ~920px and the 400px search box
            another 430, and the content column (beside the sidebar) is never
            wider than ~1280px, so the last tab or two always dropped onto a
            second line of their own. Stacked, the tabs have the whole row. */}
        <div className="bg-[#fbfdfc] p-2 sm:p-3 rounded-[2rem] sm:rounded-[3rem] shadow-lg">
        <BodyPicker
          ref={bodyPanel}
          title="Where does it hurt?"
          intro="Press a place, and the treatments that fit it come to the front."
          options={HURTS}
          value={hurts?.id ?? null}
          onChange={choosePlace}
          className="rounded-[1.6rem] sm:rounded-[2.35rem] scroll-mt-24"
        >
          <p role="status" className="text-base sm:text-lg text-white">
            {hurts && namesFirst.length === 0 && (
              <><span className="font-semibold text-[#ffd9cb]">{hurts.label}:</span> your tab or search below is hiding the treatments that fit.</>
            )}
            {hurts && namesFirst.length > 0 && (
              <><span className="font-semibold text-[#ffd9cb]">{hurts.label}:</span> {namesFirst.length > 1 ? `${namesFirst.slice(0, -1).join(', ')} and ${namesFirst[namesFirst.length - 1]} now come first.` : `${namesFirst[0]} now comes first.`}</>
            )}
            {!hurts && 'All the treatments are listed below.'}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-6">
            {hurts && namesFirst.length === 0 && (
              <button type="button" onClick={() => change({ show: null, q: null })} className="inline-flex items-center gap-2 min-h-11 text-base font-semibold text-teal-200 hover:text-white underline underline-offset-4 decoration-teal-300/60">
                Show them all
              </button>
            )}
            {hurts && namesFirst.length > 0 && (
              <button type="button" onClick={() => glideTo(listTop.current)} className="inline-flex items-center gap-2 min-h-11 text-base font-semibold text-teal-200 hover:text-white underline underline-offset-4 decoration-teal-300/60">
                See them <ArrowDown size={17} aria-hidden="true" />
              </button>
            )}
            <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex items-center gap-2 min-h-11 text-base font-semibold text-teal-200 hover:text-white underline underline-offset-4 decoration-teal-300/60">
              <Phone size={16} aria-hidden="true" /> Not sure? Ring {CLINIC.telephone}
            </a>
          </div>
        </BodyPicker>
        <div className="flex flex-col gap-5 px-3 pt-5 pb-4 sm:px-4 sm:pb-4">
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={cn(
                  "px-5 sm:px-7 py-3.5 sm:py-4 rounded-2xl text-base font-semibold transition-all",
                  activeCategory === cat
                    ? "bg-teal-700 text-white shadow-2xl shadow-teal-500/30 ring-4 ring-teal-500/10"
                    : "bg-white text-slate-800 border border-slate-300 hover:border-teal-600 hover:text-teal-700 shadow-sm"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:max-w-lg group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-700 transition-colors pointer-events-none" size={20} aria-hidden="true" />
            <input
              type="search"
              enterKeyHint="search"
              aria-label="Search treatments"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={settle}
              className="w-full pl-14 pr-14 py-4 rounded-2xl bg-white focus:bg-white border-2 border-slate-200 focus:border-teal-600 outline-none transition-all shadow-sm text-sm text-slate-900 placeholder:text-slate-500 focus:ring-8 focus:ring-teal-500/5 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-xl text-slate-500 hover:text-teal-700 hover:bg-teal-50 transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        </div>

        <motion.div
          layout
          ref={listTop}
          onPointerDownCapture={settle}
          className="grid grid-cols-1 md:max-[1360px]:grid-cols-2 min-[1360px]:grid-cols-3 gap-8 scroll-mt-28"
        >
          {shownTreatments.map((t) => {
            const words = hurts?.options.find((o) => o.treatment === t)?.words;
            return (
            <motion.div
              layout
              key={t.id}
              className="h-full"
              initial={CARD_HIDDEN}
              whileInView={CARD_SHOWN}
              viewport={CARD_VIEWPORT}
            >
              <Link to={`/treatments/${t.id}`} state={hurts ? { place: hurts.id } : undefined} className="depth-card block group h-full">
                <div className="relative bg-white rounded-[2.5rem] p-7 border border-slate-100 shadow-sm shadow-slate-200/50 hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-2 hover:border-teal-100 transition-all duration-500 h-full flex flex-col overflow-hidden">
                  {/* The region this treatment concerns, faint behind the card
                      and a little clearer when you hover it. */}
                  <TreatmentMotif
                    treatmentId={t.id}
                    className="absolute -right-4 bottom-2 w-40 h-52 text-teal-900 opacity-100 group-hover:scale-105 transition-transform duration-700"
                    opacity={6}
                  />
                  {/* The clinic's own words for the place that was pressed, across the top of the card. */}
                  {words && hurts && (
                    <p className="relative -mx-7 -mt-7 mb-6 px-7 pt-5 pb-4 bg-[#ffeee6] border-b border-[#ffcdb9] text-base leading-snug text-slate-900">
                      <span className="block text-sm font-semibold text-[#8a3517]">{hurts.label}</span>
                      {words.join(' · ')}
                    </p>
                  )}
                  <div className="aspect-[16/10] rounded-[2rem] overflow-hidden mb-8 relative">
                    <Photo src={t.image} alt={t.title} label={t.title} className="group-hover:scale-110 transition-transform duration-1000 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                       <span className="text-white text-sm font-bold bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">Learn More</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4 px-2">
                    {/* Two lines tall from the tablet layout up, so a one-line
                        title ("Swedish Massage") and a two-line one
                        ("Therapeutic Full-Body & Back Massage") start their
                        descriptions at the same height across a row. */}
                    <div className="flex items-start justify-between gap-2 md:min-h-[3.5rem]">
                      <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors tracking-tight">{t.title}</h3>
                      <div className="w-7 h-7 shrink-0 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
                         <ChevronRight size={16} />
                      </div>
                    </div>
                    {/* The whole description shows: each is only 73–168
                        characters, and line-clamp-3 used to cut about eight of
                        them mid-word ("at ease durin…"). Cards already stretch
                        to equal height (h-full + flex-1). */}
                    <p className="text-slate-600 leading-relaxed font-light text-base">{t.desc}</p>
                  </div>
                  {/* The whole card is the link; this is its visible footer
                      action, so it reads as something to press. A 15px label and
                      an always-visible arrow in a 40px tile (touch users never
                      get the hover that used to reveal it), aligned to the card's
                      text edge. */}
                  <div className="pt-6 mt-6 border-t border-slate-100 px-2">
                    <span className="flex w-full items-center justify-between gap-3">
                      <span className="text-[15px] font-semibold text-teal-800 group-hover:text-teal-900 transition-colors">Read about this treatment</span>
                      <span className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center transition-all duration-300 group-hover:bg-teal-700 group-hover:border-teal-700 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-900/20">
                        <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
            );
          })}
          {filteredTreatments.length > 0 && (
            <motion.div
              layout
              key="help-card"
              className={cn('h-full', helpSpanMd, helpSpanLg)}
              initial={CARD_HIDDEN}
              whileInView={CARD_SHOWN}
              viewport={CARD_VIEWPORT}
            >
              <div className="@container h-full">
                <div className="relative h-full overflow-hidden rounded-[2.5rem] bg-slate-950 border border-white/10 p-7 sm:p-8 text-white flex flex-col justify-center gap-6 @min-[720px]:flex-row @min-[720px]:items-center @min-[720px]:justify-between">
                  <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-teal-500/20 blur-[90px] pointer-events-none" aria-hidden="true"></div>
                  <div className="relative z-10 space-y-3 max-w-xl">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-teal-300 text-[0.8125rem] font-semibold  ">
                      <Phone size={14} aria-hidden="true" /> Not sure which one?
                    </span>
                    <h3 className="text-2xl font-display font-bold tracking-tight">Talk it through with us first</h3>
                    <p className="text-slate-300 font-light leading-relaxed">
                      Ring the clinic before you book and we will say plainly which treatment fits.
                    </p>
                  </div>
                  <div className="relative z-10 flex flex-col @min-[480px]:flex-row @min-[720px]:flex-col gap-3 shrink-0">
                    <a
                      href={`tel:${CLINIC.telephoneLink}`}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-teal-700 text-white font-bold hover:bg-teal-600 transition-colors whitespace-nowrap"
                    >
                      <Phone size={16} aria-hidden="true" /> {CLINIC.telephone}
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white font-bold hover:bg-white/15 transition-colors whitespace-nowrap group/ask"
                    >
                      Ask a practitioner <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover/ask:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
        {/* Said aloud to screen readers whenever a tab or the search changes
            the list; before, only the picture changed. */}
        <p role="status" className="sr-only">
          {filteredTreatments.length === 1 ? '1 treatment shown' : `${filteredTreatments.length} treatments shown`}
        </p>
        {filteredTreatments.length === 0 && (
          <EmptyState
            icon={Search}
            message="No treatments match that search."
            onClear={clearFilters}
            clearLabel="Show all treatments"
          />
        )}
      </div>

      <BodyJourney still={still} />

      {/* Expanded Quick Stats for Treatments */}
      {/* On a phone each figure is a short row (icon, then the figure and its
          label) instead of a 250px tile, so the four of them take about 440px
          rather than over 1000px before the first treatment appears. */}
      <section className="grid grid-cols-1 sm:max-[1200px]:grid-cols-2 min-[1200px]:grid-cols-4 gap-4 sm:gap-8">
        {/*
          Every figure here can be checked. It previously read 99% patient
          retention, a 94.2% success rate and 12+ specialists — none of which
          came from anywhere, and the last of which contradicted the practice's
          own team page. The counts are counted and the rating comes from the
          one place it lives, so no page can drift out of step with another.
        */}
        {[
          { label: "Google rating", val: REVIEWS_SOURCE.rating, sub: `from ${REVIEWS_SOURCE.count} reviews`, icon: Heart },
          { label: "Practising since", val: `${CLINIC.establishedYear}`, sub: "in Herne Bay", icon: Clock },
          { label: "Treatments", val: `${TREATMENTS.length}`, sub: "from osteopathy to footcare", icon: Activity },
          { label: "Practitioners", val: `${PRACTITIONERS.length}`, sub: "at one clinic", icon: Users }
        ].map((stat, i) => (
          <div key={i} className="relative bg-white p-5 sm:max-[1200px]:p-6 min-[1200px]:p-8 rounded-[2rem] min-[1200px]:rounded-[2.5rem] border border-slate-100 shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] crystal-glass holographic-border flex flex-row min-[1200px]:flex-col items-center gap-4 min-[1200px]:gap-0 text-left min-[1200px]:text-center group hover:-translate-y-2 transition-all overflow-hidden">
             <div className="absolute inset-0 neural-grid opacity-[0.03] pointer-events-none mix-blend-screen mix-blend-lighten z-0"></div>
             <div className="relative z-10 shrink-0 w-12 h-12 min-[1200px]:w-14 min-[1200px]:h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-700 min-[1200px]:mb-6 group-hover:bg-teal-700 group-hover:text-white transition-all duration-500 shadow-sm border border-teal-100/50">
               <stat.icon size={24} />
             </div>
             <div className="relative z-10 min-w-0 min-[1200px]:contents">
             <div className="relative z-10 text-3xl font-display font-bold text-slate-900 mb-1">{stat.val}</div>
             <div className="relative z-10 text-[0.8125rem] font-semibold text-teal-700 mb-1">{stat.label}</div>
             <div className="relative z-10 text-xs text-slate-600 font-light">{stat.sub}</div>
             </div>
          </div>
        ))}
      </section>

      {/* This heading, its lead and the "leave a review" note used to sit
          straight on the wallpaper, whose ground runs from near-black to light
          grey behind them, so teal-600 and slate-300/400 text read at under 2:1
          in places. It now sits on a deliberate dark panel (as the "Need
          assistance choosing?" panel below does), so the ground is known and
          the text can be light. The white review cards are unchanged. */}
      <section className="depth-panel relative overflow-hidden bg-slate-950 rounded-[2.5rem] md:rounded-[4rem] p-6 sm:max-[1360px]:p-10 min-[1360px]:p-16 space-y-12 md:space-y-16 text-white">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[34rem] h-64 rounded-full bg-teal-500/10 blur-[110px] pointer-events-none" aria-hidden="true"></div>
        <div className="relative z-10 text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-teal-300 font-bold text-sm  ">Patient Voices</span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-slate-50 tracking-tight">What patients <span className="text-teal-300">actually said.</span></h2>
          <p className="text-lg text-slate-200 font-light leading-relaxed">
            Unedited, from our{' '}
            <a
              href={REVIEWS_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-300 font-medium underline underline-offset-4 decoration-teal-300/50 hover:decoration-teal-300 hover:text-teal-200 transition-colors focus-visible:outline-teal-500"
            >
              {REVIEWS_SOURCE.label}
            </a>
            .
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-1 md:max-[1360px]:grid-cols-2 min-[1360px]:grid-cols-3 gap-6 md:gap-8">
          {/* Real reviews from the practice's Google listing, in the reviewers'
              own words. The invented ones that were here read like marketing
              because they were written as marketing. The author line is pinned
              to the foot of each card (mt-auto), so it sits at the same height
              across the row whatever the length of the quote. */}
          {REVIEWS.slice(0, 3).map((item, i) => (
            <div key={i} className={cn("p-7 sm:p-8 bg-white rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-premium transition-all flex flex-col gap-6 relative overflow-hidden group", i === 2 && "md:max-[1360px]:col-span-2")}>
               <div className="flex items-center gap-2" aria-hidden="true">
                 {[...Array(5)].map((_, j) => <Star key={j} size={14} className="fill-amber-400 text-amber-400" />)}
               </div>
               <p className="text-slate-700 italic font-light leading-relaxed">"{item.quote}"</p>
               <div className="flex items-center gap-4 pt-4 mt-auto min-h-[4.5rem]">
                 <div className="w-12 h-12 shrink-0 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center font-bold text-teal-800 text-sm" aria-hidden="true">
                   {item.author[0]}
                 </div>
                 <div>
                   <h3 className="font-bold text-slate-900 text-sm">{item.author}</h3>
                   <p className="text-[0.8125rem] text-slate-600  ">Google review</p>
                 </div>
               </div>
            </div>
          ))}
        </div>

        {/* Somewhere for a patient to add their own, rather than only ever
            reading other people's. */}
        <div className="relative z-10 text-center">
          <a
            href={REVIEWS_SOURCE.writeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold text-sm hover:border-teal-300 hover:text-teal-700 hover:shadow-premium transition-all focus-visible:outline-teal-500"
          >
            <Star size={16} className="fill-amber-400 text-amber-400" aria-hidden="true" />
            Been treated here? Leave a review
            <ExternalLink size={13} className="text-slate-500" aria-hidden="true" />
          </a>
          <p className="mt-3 text-xs text-slate-300">Opens Google in a new tab</p>
        </div>
      </section>

      {/* Padding, radius and the column gap step down so the two columns are not
          squeezed: at p-24 + gap-24 each column was ~400px, the heading broke
          into three lines and the two buttons wrapped their own labels inside
          narrow boxes. */}
      <section className="depth-panel sea-quiet p-7 sm:p-12 lg:p-16 rounded-[2rem] md:rounded-[3rem] text-white relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 min-[1360px]:grid-cols-[1.1fr_0.9fr] gap-12 min-[1360px]:gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium tracking-tight leading-tight">Need assistance <span className="text-teal-300">choosing?</span></h2>
              {/* There is no triage team and no free 15-minute consultation to
                  honour — a promised freebie is a bill the clinic never agreed
                  to pay. What genuinely exists is a phone that gets answered. */}
              <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                Not sure which treatment fits? Ring the clinic on{' '}
                <a href={`tel:${CLINIC.telephoneLink}`} className="text-teal-300 font-medium underline underline-offset-4 decoration-teal-300/50 hover:decoration-teal-300 focus-visible:outline-teal-400">
                  {CLINIC.telephone}
                </a>{' '}
                and talk it through with us before you book anything.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { title: "Talk it through first", desc: "Ring before you book and we will say plainly which treatment fits — or whether we are the right people to help at all." },
                // These two sit over all the treatments, so they must hold for
                // massage, foot care and hypnotherapy too. "Physical diagnosis
                // … for all new patients" and plans "around your workspace" did
                // not: massage therapists and hypnotherapists do not diagnose,
                // and the clinic never describes workspace plans.
                { title: "Your first visit", desc: "Your practitioner starts by asking what brings you in, then treats you in the same visit where that is right for you." },
                { title: "A plan that suits you", desc: "Your practitioner agrees with you what happens next, and why." }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 sm:gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-teal-300 flex items-center justify-center shrink-0 group-hover:bg-teal-700 group-hover:text-white transition-all" aria-hidden="true">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-xl mb-1 tracking-tight">{item.title}</h3>
                    <p className="text-sm text-slate-300 font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Two equal buttons that sit side by side when there is room for
                both whole, and stack at full width when there is not. */}
            <div className="pt-4 sm:pt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 sm:py-5 bg-teal-700 text-white rounded-2xl font-bold text-base sm:text-lg hover:bg-teal-600 transition-all shadow-2xl shadow-teal-900/40 active:scale-95 flex items-center justify-center gap-3 group whitespace-nowrap"
                aria-label="Book an assessment — opens our booking system in a new tab"
              >
                Book an assessment <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </a>
              {/* There is no clinic guide PDF. This used to claim, in a success
                  message, that one was downloading. The patient guides do exist,
                  so it points at those instead. */}
              <Link
                to="/gallery"
                className="px-8 py-4 sm:py-5 bg-white/5 text-white rounded-2xl font-bold text-base sm:text-lg border border-white/15 hover:bg-white/10 transition-all flex items-center justify-center gap-3 group whitespace-nowrap"
              >
                Read the Patient Guides <ChevronRight size={22} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="relative w-full">
            {/* A solid-ish slate ground (it was white at 5% over a photograph,
                so the quote sat on whatever the picture happened to be). */}
            <div className="relative p-6 sm:p-8 bg-slate-950/85 backdrop-blur-3xl border border-white/10 rounded-[2rem] sm:rounded-[2.5rem]">
              <div className="flex items-center gap-3 mb-4">
                 <Heart className="text-teal-300 fill-teal-300" size={24} aria-hidden="true" />
                 <span className="text-white font-bold text-sm  ">Patient Spotlight</span>
              </div>
              <p className="text-white text-base sm:text-lg font-medium italic leading-relaxed">"{REVIEWS[5].quote}"</p>
              <div className="mt-4 text-teal-300 font-bold text-sm  ">— {REVIEWS[5].author}, Google review</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Clinical Pathway Finder - New Interactive Module */}
      {/* A deep teal ground with light text (it was bright teal-600 with
          near-black text and a white second line). White on teal-600 is only
          3.7:1 and fell to 2.8:1 under the bright blob, and the dark lead
          paragraph fell to 1.06:1 where the fixed phone bar's shadow darkens
          the section. Light text on a dark ground can only get better when
          something darkens it. */}
      <section className="depth-panel bg-gradient-to-br from-teal-800 via-teal-800 to-teal-700 rounded-[2.5rem] md:rounded-[4rem] p-7 sm:p-12 md:p-20 text-white relative overflow-hidden group">
         {/* Film grain from the shared .noise-tile rule in index.css, a tile
             drawn locally. It used to be fetched from grainy-gradients.vercel.app,
             a stranger's demo site, which sent every visitor's IP address there
             and would have broken if that site went away. */}
         <div className="absolute inset-0 noise-tile opacity-10 pointer-events-none"></div>
         <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
            {/* This was a "Clinical Pathway Finder" promising that "our algorithm will
                suggest the most efficient treatment protocol". There was no algorithm —
                the button pointed at the AI page, which no longer exists. Replaced with
                the thing that actually happens: you ask, a practitioner answers. */}
            <div className="inline-flex items-center gap-3 px-5 sm:px-6 py-2 bg-teal-950/50 backdrop-blur-md rounded-full border border-white/30 text-white text-[0.8125rem] font-semibold">
               <Activity size={18} aria-hidden="true" /> Not sure where to start?
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium tracking-tighter leading-tight">Not sure which one <br/><span className="text-teal-100">you need? Just ask.</span></h2>
            <p className="text-lg sm:text-xl md:text-2xl font-normal text-white leading-relaxed">
               Tell us what hurts and how long it has been going on. A practitioner will tell you
               whether we can help — and say so plainly if we cannot.
            </p>
            <div className="pt-4 sm:pt-8">
               <Link to="/contact" className="inline-flex items-center justify-center gap-3 h-16 sm:h-20 px-8 sm:px-16 bg-white text-teal-900 rounded-[2rem] sm:rounded-[2.5rem] font-semibold text-lg hover:-translate-y-2 transition-all shadow-3xl hover:bg-teal-50 group">
                  Ask a practitioner <ChevronRight size={22} aria-hidden="true" className="group-hover:translate-x-2 transition-transform" />
               </Link>
            </div>
         </div>
         <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-[120px] group-hover:scale-125 transition-transform duration-[5s] pointer-events-none"></div>
         <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/40 rounded-full blur-[120px] group-hover:scale-120 transition-transform duration-[7s] pointer-events-none"></div>
      </section>

      {/*
        The pricing here was invented: a £65 assessment, £55 follow-up and £85
        intensive, plus "Recovery" and "Longevity" bundles at £310 and £600 with
        savings against prices that never existed. A patient could have budgeted
        on those, or arrived expecting to pay £55. The practice does not publish
        fees on its own site, so this now says where to get them.
      */}
      <section className="py-12 md:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6 bg-white rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-premium p-7 sm:p-12 md:p-16">
          <span className="text-teal-700 font-bold text-sm  ">Fees</span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-slate-900 tracking-tight">
            What it costs
          </h2>
          <p className="text-lg text-slate-700 font-light leading-relaxed">
            Fees depend on the treatment and the length of the appointment. Ring the clinic
            on{' '}
            <a href={`tel:${CLINIC.telephoneLink}`} className="text-teal-700 font-semibold underline underline-offset-4 decoration-1 hover:text-teal-800 focus-visible:outline-teal-500">
              {CLINIC.telephone}
            </a>{' '}
            and we will tell you exactly what your appointment will cost before you book —
            no obligation, and no surprises when you arrive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-teal-700 text-white font-bold hover:bg-teal-800 transition-all shadow-lg shadow-teal-500/25 focus-visible:outline-teal-400"
              aria-label="Book an appointment — opens our booking system in a new tab"
            >
              <Calendar size={18} /> Book an appointment
            </a>
            <a
              href={`tel:${CLINIC.telephoneLink}`}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-50 text-slate-700 font-bold border border-slate-200 hover:border-teal-300 hover:text-teal-700 transition-all focus-visible:outline-teal-500"
            >
              <Phone size={18} aria-hidden="true" /> Ask about fees
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
