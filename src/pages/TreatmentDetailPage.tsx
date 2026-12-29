import { useParams, useLocation, Link } from 'react-router-dom';
import { TREATMENTS, practitionersFor } from '../data';
import { BOOKING_URL, CLINIC } from '../constants';
import {
  ChevronRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Star,
  Zap,
  Waves,
  RefreshCcw,
  Activity,
  Phone,
  Calendar
} from 'lucide-react';
import { REVIEWS, REVIEWS_SOURCE } from '../data/reviews';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useId } from 'react';
import { cn } from '../lib/utils';
import { useAnalytics } from '../context/AnalyticsContext';
import { TreatmentMotif } from '../components/AnatomyMotif';
import { useToast } from '../components/ToastSystem';
import { Photo } from '../components/Photo';
import BodyPicker, { placeOptions } from '../components/BodyPicker';
import { PAIN_MAP, type BodyPlace } from '../data/painMap';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();
  return (
    <div className="border-b border-slate-100 last:border-0 py-4">
      {/* aria-expanded tells a screen reader whether the answer is showing;
          before, only the colour and the chevron said so. */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? answerId : undefined}
        className="w-full flex items-center justify-between text-left group transition-all"
      >
        <span className={cn("font-semibold transition-colors", isOpen ? "text-teal-700" : "text-slate-800")}>{question}</span>
        <div className={cn("transition-transform duration-300", isOpen ? "rotate-180 text-teal-700" : "text-slate-500 group-hover:text-slate-700")} aria-hidden="true">
          <ChevronRight size={18} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={answerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="py-4 text-slate-600 font-light leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function TreatmentDetailPage() {
  const { id } = useParams();
  const cameFor = (useLocation().state as { place?: BodyPlace } | null)?.place;
  const { trackClick } = useAnalytics();
  const { showToast } = useToast();
  const t = TREATMENTS.find(item => item.id === id);
  // Kept with the treatment it was pressed on, so moving to another one starts with the whole body.
  const [chosen, setChosen] = useState<{ on: string; place: BodyPlace | null } | null>(null);

  if (!t) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 py-20 relative bg-white/95 backdrop-blur-3xl crystal-glass rounded-[3rem] border border-white/60 shadow-premium overflow-hidden">
        <div className="absolute inset-0 neural-grid opacity-20 pointer-events-none mix-blend-screen" />
        {/* "404" is a large watermark, not a heading: the page's one h1 is the
            "Treatment not found" line below, so a screen reader hears what happened rather than
            a number. The card was white at 60%, which over the dark wallpaper
            turned mid-grey and left the grey text under 2:1; it is now solid
            enough for the text to read, and the numeral is teal-700 (about
            5:1) rather than a faint slate-200, as on the practitioner page. */}
        <div className="relative" aria-hidden="true">
          <p className="text-[8rem] sm:text-[10rem] font-display font-black text-teal-700 leading-none select-none drop-shadow-sm px-4">404</p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
        <div className="space-y-4 relative z-10 px-6">
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Treatment not found</h1>
          <p className="text-slate-600 max-w-md mx-auto font-light text-lg">
            We couldn't find that treatment. It may have been renamed or moved.
          </p>
        </div>
        {/* Says where it goes. It used to read "Back to Treatments" beside a
            house icon, though it never went home, and someone arriving from an
            old search link has no treatments page to go "back" to. */}
        <Link
          to="/treatments"
          className="group flex items-center gap-3 px-8 py-4 bg-teal-700 text-white rounded-2xl font-bold shadow-xl shadow-teal-900/20 hover:bg-teal-800 hover:-translate-y-1 transition-all active:scale-[0.98] z-10 relative"
        >
          See all our treatments
          <ArrowRight size={20} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    );
  }

  // Both come from this treatment's own data, so the Hypnotherapy page no
  // longer says it is for sports injuries, or names two osteopaths as the
  // people who give it. (Plain values, not hooks: safe below the early return.)
  const clinicList = t.conditions ?? t.whoFor;
  const providers = practitionersFor(t.id);
  const isOsteopathy = t.id === 'osteopathy';
  // Only the places whose words are on this treatment's own list (see painMap).
  const helps = PAIN_MAP.flatMap(({ id: place, label, options }) => options.filter((o) => o.treatment.id === t.id).map((o) => ({ place, label, words: o.words })));
  // Somebody who pressed "Knees" on the way here finds the knees already showing.
  const only = helps.length === 1 ? helps[0].place : null;
  const place = only ?? (chosen?.on === t.id ? chosen.place : helps.find((h) => h.place === cameFor)?.place ?? null);
  const here = helps.find((h) => h.place === place);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10"
    >

      {/* On a phone the banner was a 21:9 strip with 48px of padding, so a long
          title ("Hypnotherapy") was cut off at the edge, and the page carried a
          second 16px of side padding on top of the shell's, which left the
          cards 32px in from the breadcrumb above. The banner is now taller and
          the title smaller on a phone, and the extra padding is gone at every
          width so the page lines up with the breadcrumb and /treatments. */}
      {/* On a phone the banner grows to fit the title instead of being a fixed
          21:9 strip, where a long heading ("Therapeutic Full-Body & Back
          Massage") was cut off above the strip and only clipped further at
          150% text. The title now sits in the flow on a tall minimum-height
          box, so it always lands on the dark foot of the gradient; from sm up
          it is the 21:9 banner again with the title overlaid. */}
      <div className="relative rounded-[2rem] sm:rounded-[3rem] overflow-hidden min-h-[12rem] sm:min-h-0 sm:aspect-[21/9] shadow-3xl holographic-border group">
        <Photo src={t.image} alt={t.title} label={t.title} loading="eager" fetchPriority="high" className="absolute inset-0 group-hover:scale-105 transition-transform duration-[30s]" />
        <div className="absolute inset-0 neural-grid opacity-30 mix-blend-screen pointer-events-none z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent z-20"></div>
        <div className="relative z-30 flex min-h-[12rem] items-end p-6 sm:absolute sm:inset-0 sm:min-h-0 sm:p-12">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-medium text-white tracking-tight text-balance break-words max-w-full">{t.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
           <section className="bg-white/95 backdrop-blur-3xl crystal-glass p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-white/40 shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] overflow-hidden relative">
            {/* The part of the body this treatment is about, sitting quietly
                behind the text: a spine for osteopathy, a leg for sports
                massage, a foot for footcare. */}
            <TreatmentMotif
              treatmentId={t.id}
              className="absolute -right-6 -top-6 w-56 h-72 text-teal-900"
              opacity={7}
            />
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 mb-8 tracking-tight flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center" aria-hidden="true">
                  <Sparkles size={20} />
                </div>
                About the Treatment
              </h2>
              {t.sessionFocus && (
                <div className="mb-8 p-6 bg-slate-900 rounded-3xl border border-white/10 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <Activity size={18} className="text-teal-300" aria-hidden="true" />
                    <span className="text-[0.8125rem] font-semibold text-teal-300">Session Focus</span>
                  </div>
                  <p className="text-lg font-display font-medium leading-tight">{t.sessionFocus}</p>
                </div>
              )}
              <div className="text-slate-700 leading-relaxed space-y-6 text-base sm:text-lg font-light whitespace-pre-line">
                {t.content}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50/50 rounded-full blur-3xl -mr-32 -mt-32"></div>
          </section>

          {/* On a phone the booking card sits at the very foot of the page, so
              the next step is offered here too, straight after the overview.
              Hidden from lg up, where the sticky sidebar carries it. */}
          <div className="lg:hidden grid grid-cols-2 gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("Book Assessment Clicked")}
              aria-label="Book online — opens our booking system in a new tab"
              className="flex items-center justify-center gap-2 py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98]"
            >
              <Calendar size={16} aria-hidden="true" /> Book online
            </a>
            <a
              href={`tel:${CLINIC.telephoneLink}`}
              className="flex items-center justify-center gap-2 py-4 bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-800 rounded-2xl font-bold text-sm transition-all"
            >
              <Phone size={16} aria-hidden="true" /> Call
            </a>
          </div>

          {helps.length > 0 && (
            <BodyPicker
              title="Where on the body"
              intro={helps.length > 1 ? 'Press a place to see the words on this page that fit it.' : 'The words on this page that fit here.'}
              options={placeOptions(helps.map((h) => h.place))}
              value={place}
              onChange={(next) => setChosen({ on: t.id, place: next })}
              lightAll
              className="rounded-[2rem] sm:rounded-[3rem] scroll-mt-24"
            >
              <p role="status" className="min-h-14 text-lg leading-snug text-white">
                {here ? <><span className="block text-base font-semibold text-[#ffd9cb]">{here.label}</span>{here.words.join(' · ')}</> : 'Not sure which place fits? Ring the clinic and ask.'}
              </p>
            </BodyPicker>
          )}

          {t.techniques && (
            <section className="space-y-6 bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10">
              {/* It sat straight on the wallpaper (slate-900 on dark on every
                  massage page, then slate-50, which still depends on how light
                  the patch of wallpaper behind it is). A solid dark panel, like
                  the aftercare and "Who provides" panels, makes the ground
                  known, so the heading can simply be white. */}
              <h2 className="text-2xl font-display font-semibold text-white tracking-tight flex items-center gap-3">
                <div className="w-8 h-8 shrink-0 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center" aria-hidden="true">
                   <Zap size={16} />
                </div>
                Key Techniques
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {t.techniques.map((tech, idx) => (
                  <motion.div 
                    initial={{ x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx} 
                    className="p-5 bg-white border border-slate-100 rounded-2xl flex items-center gap-4 hover:shadow-premium transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0" aria-hidden="true">
                      <Waves size={18} />
                    </div>
                    <span className="text-slate-700 font-medium">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </section>
          )}

          {t.aftercare && (
            <section className="bg-slate-950 p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] text-white overflow-hidden relative">
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-display font-semibold mb-8 tracking-tight flex items-center gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-white/10 text-teal-300 flex items-center justify-center" aria-hidden="true">
                    <RefreshCcw size={20} />
                  </div>
                  Aftercare & Recovery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {t.aftercare.map((item, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="w-6 h-6 rounded-full border border-teal-500/30 flex items-center justify-center text-teal-300 shrink-0 group-hover:bg-teal-500 group-hover:text-slate-950 transition-colors" aria-hidden="true">
                        <CheckCircle2 size={14} />
                      </div>
                      <p className="text-slate-300 text-sm font-light leading-relaxed group-hover:text-white transition-colors">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-10 pt-8 border-t border-white/10 flex items-center gap-4 text-sm font-semibold text-teal-300">
                   <ShieldCheck size={14} aria-hidden="true" /> Agreed with you at each visit
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] -mr-48 -mb-48"></div>
            </section>
          )}

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/95 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-slate-100 space-y-6">
              <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-2">
                <Users size={20} className="text-teal-700" aria-hidden="true" />
                Who is this for?
              </h3>
              {/* This used to be one fixed list on every treatment ("Chronic
                  back & neck pain, Sports related injuries…"), so Hypnotherapy
                  and Footcare claimed to be for sports injuries. It now shows
                  the clinic's own list for this treatment, word for word, and
                  where the clinic gives none it says to ring rather than guess. */}
              {clinicList && clinicList.length > 0 ? (
                <>
                  <p className="text-slate-600 font-light leading-relaxed">
                    What the clinic lists for {t.title}:
                  </p>
                  <ul className="space-y-3">
                    {clinicList.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Not on the list, or not sure? Ring the clinic on{' '}
                    <a href={`tel:${CLINIC.telephoneLink}`} className="text-teal-800 font-semibold underline underline-offset-4 decoration-1 hover:text-teal-950">
                      {CLINIC.telephone}
                    </a>
                    .
                  </p>
                </>
              ) : (
                <p className="text-slate-600 font-light leading-relaxed">
                  Not sure whether {t.title} suits you? Ring the clinic on{' '}
                  <a href={`tel:${CLINIC.telephoneLink}`} className="text-teal-800 font-semibold underline underline-offset-4 decoration-1 hover:text-teal-950">
                    {CLINIC.telephone}
                  </a>
                  {' '}and talk it through before you book.
                </p>
              )}
            </div>
            {/* The two cards share a row, so this one is as tall as the (often much
                longer) list beside it. It is a column now, with the regulator
                line pinned to the foot behind a rule, so the extra height reads
                as a deliberate panel rather than an empty teal block. */}
            <div className="bg-teal-700 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] text-white shadow-xl shadow-teal-900/10 flex flex-col gap-6">
              <h3 className="text-xl font-display font-bold flex items-center gap-2">
                <ShieldCheck size={20} className="text-teal-100" aria-hidden="true" />
                Clinical Approach
              </h3>
              <p className="text-white font-light leading-relaxed">
                Each session is shaped around what you need, and your practitioner explains what they are doing and why.
              </p>
              {/* The spare height between the sentence and the regulator line,
                  when the card is stretched beside a long list, carries this
                  treatment's own drawing (spine, leg, foot or emblem) instead
                  of nothing. It holds no text, so contrast is unaffected. */}
              <div className="drawn-by-light relative flex-1 min-h-44 xl:min-h-64" aria-hidden="true">
                <TreatmentMotif treatmentId={t.id} className="absolute inset-0 m-auto h-full max-h-80 w-auto max-w-full text-white" opacity={75} />
              </div>
              {/* "Regulated Practice" used to sit on every treatment, massage,
                  foot care and hypnotherapy included. Only osteopathy is
                  regulated by law (the practitioner pages apply the same rule),
                  so only the osteopathy page names the regulator. */}
              <div className="pt-6 border-t border-white/20 flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center" aria-hidden="true">
                  <Stethoscope size={24} />
                </div>
                {isOsteopathy ? (
                  <div>
                    <div className="text-sm font-bold text-teal-50">Regulated by</div>
                    <div className="text-lg font-semibold">{CLINIC.regulator.name}</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-sm font-bold text-teal-50">Training</div>
                    <div className="text-lg font-semibold">Set out on each practitioner's page</div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="bg-white p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] border border-slate-100 shadow-sm shadow-slate-200/20">
            <h2 className="text-2xl sm:text-3xl font-display font-semibold text-slate-900 mb-8 tracking-tight flex items-center gap-3">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center" aria-hidden="true">
                <HelpCircle size={20} />
              </div>
              Common questions
            </h2>
            <div className="space-y-2">
              {/* Durations vary by treatment and are the clinic's to quote, not
                  this page's to guess — the fee box beside this says the same. */}
              <FAQItem
                question="How long does a session take?"
                answer="It depends on the treatment. The length of your appointment is confirmed when you book, so you will know exactly how long to set aside before you arrive."
              />
              {/* These answers render on every treatment, hypnotherapy and foot
                  care included, and agree with the FAQ page (src/data/faq.ts).
                  "Does it hurt?" used to talk about "manipulation" on the
                  Hypnotherapy page and left out the soreness afterwards that
                  the FAQ page mentions. */}
              <FAQItem
                question="What should I wear for treatment?"
                answer="Comfortable clothing you can move in is ideal. For some treatments you may be asked to remove some outer clothing. You are entitled to ask for a chaperone, to bring someone with you, or to wear shorts and a vest top instead — just say so when you book or when you arrive."
              />
              <FAQItem
                question="Do I need a GP referral?"
                answer="No. You can book with us directly, without a GP referral. If your care is being paid for through private medical insurance, your insurer may still need a referral before they will agree to cover it, so it is worth checking your policy first."
              />
              <FAQItem
                question="Does the treatment hurt?"
                answer="It depends on the treatment. Hands-on work on tight or sore areas can be briefly uncomfortable, and mild soreness for a day or so afterwards is common. Tell your practitioner at any point if something is too much, and the treatment will be adapted."
              />
            </div>
          </section>

          {/* A dark panel, as the aftercare and reviews panels are. The heading
              and "View All" used to sit straight on the wallpaper, whose ground
              runs from near-black to light grey, so "View All" in teal-600 read
              at 2.1:1 in places. */}
          <section className="space-y-6 bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <h2 className="text-2xl font-display font-semibold text-white tracking-tight">Who provides this treatment</h2>
              <Link to="/practitioners" className="group/all inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-teal-300/40 text-teal-200 hover:bg-teal-300/10 hover:border-teal-300 font-bold text-sm transition-colors">
                View All <ChevronRight size={16} aria-hidden="true" className="transition-transform group-hover/all:translate-x-1" />
              </Link>
            </div>
            {/* This used to show the first two practitioners — the two
                osteopaths — on every treatment, so Footcare and Hypnotherapy
                named the wrong people. practitionersFor (src/data) matches the
                team's own roles and specialisations. Where neither the clinic's
                site nor this one says who gives a treatment, say so plainly. */}
            {providers.length === 0 ? (
              <p className="p-6 bg-white rounded-[2rem] border border-slate-100 text-slate-700 leading-relaxed">
                Ring the clinic on{' '}
                <a href={`tel:${CLINIC.telephoneLink}`} className="text-teal-800 font-semibold underline underline-offset-4 decoration-1 hover:text-teal-950">
                  {CLINIC.telephone}
                </a>{' '}
                to ask who offers this treatment.
              </p>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {providers.map((p) => (
                <Link key={p.id} to={`/practitioners/${p.id}`} className="flex items-center gap-5 sm:gap-6 p-5 sm:p-6 bg-white rounded-[2rem] border border-slate-100 hover:shadow-premium transition-all group">
                   <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden shrink-0 shadow-inner">
                      <Photo src={p.image} alt={p.name} label={p.name} className="group-hover:scale-110 transition-transform duration-500" />
                   </div>
                   {/* Name and role at the top, "View profile" pinned to the
                       foot, so the link sits at the same height on both cards
                       even when one role runs to two lines. */}
                   <div className="self-stretch min-w-0 flex flex-col">
                      <h3 className="font-bold text-slate-900 group-hover:text-teal-700 transition-colors tracking-tight">{p.name}</h3>
                      <p className="text-sm text-slate-600 font-medium mt-1">{p.role}</p>
                      <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-teal-700 group-hover:text-teal-800">
                        View profile <ArrowRight size={12} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                      </span>
                   </div>
                </Link>
              ))}
            </div>
            )}
          </section>

          <section className="bg-slate-900 p-6 sm:p-12 rounded-[2rem] sm:rounded-[3.5rem] relative overflow-hidden group">
            {/* Real reviews only. The "Robert Davidson" whose success story
                lived here was never a patient — he was written. These two are
                from the practice's Google listing, in the reviewers' own words,
                and name no individual practitioner, so this block — which
                renders on every treatment — misattributes nothing. */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                 <h2 className="text-2xl sm:text-3xl font-display font-medium text-white tracking-tight leading-tight">What patients said</h2>
                 {[REVIEWS[6], REVIEWS[8]].map((review, i) => (
                   <div key={i} className="space-y-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {[...Array(5)].map((_, j) => <Star key={j} size={12} className="fill-amber-400 text-amber-400" />)}
                      </div>
                      <p className="text-slate-200 font-light italic leading-relaxed">"{review.quote}"</p>
                      <div className="text-sm text-slate-300 font-bold ">— {review.author}, Google review</div>
                   </div>
                 ))}
              </div>
              <a
                href={REVIEWS_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="sea-quiet border border-white/15 focus-inset rounded-[2rem] p-8 flex flex-col items-start justify-center min-h-56 text-white"
              >
                <span className="font-display font-medium text-7xl leading-none tracking-tight">{REVIEWS_SOURCE.rating}</span>
                <span className="mt-3 text-lg text-teal-100">{REVIEWS_SOURCE.count} {REVIEWS_SOURCE.label}</span>
                <span className="mt-4 text-base font-semibold underline underline-offset-4">Read them on Google</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm shadow-slate-200/20 sticky top-32">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3 tracking-tight">Your first appointment</h3>
                {/* "Fee: Ask when you book" and "Length: Varies by treatment"
                    said nothing new (the invented £55.00 and 60 minutes are long
                    gone). One sentence now carries the same meaning, and it
                    agrees with the FAQ answers above. */}
                <p className="text-slate-600 font-light leading-relaxed">
                  Fees and appointment lengths are confirmed when you book.
                </p>
              </div>

              <div className="h-px bg-slate-200" />

              <div className="space-y-4">
                {/* Only what every first appointment truly involves. This block
                    renders for every treatment, so anything listed here must
                    hold for footcare and hypnotherapy as much as for osteopathy
                    — the old "Biomechanical Analysis" and "Exercise Guidance
                    Pack" did not, and nor did "Hands-on treatment": hypnotherapy
                    is a talking therapy. Treatment follows only where it is
                    appropriate, as the FAQ page says. */}
                <h3 className="text-sm font-bold text-slate-600  ">What's Included</h3>
                <ul className="space-y-3">
                  {[
                    'Time to talk through what you need',
                    'Treatment in the same visit, where it is appropriate',
                    'Advice to take home'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                      <CheckCircle2 size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Two equal next steps rather than one. Both are real links,
                  like every other booking control (see App.tsx): a scripted
                  window.open was announced as a plain button, could be stopped
                  by pop-up blockers, and handed the booking site a handle on
                  this tab. */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick("Book Assessment Clicked")}
                  aria-label="Book online — opens our booking system in a new tab"
                  className="flex items-center justify-center gap-2 py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98]"
                >
                  <Calendar size={16} aria-hidden="true" /> Book online
                </a>
                <a
                  href={`tel:${CLINIC.telephoneLink}`}
                  onClick={() => trackClick("Call About Treatment Clicked")}
                  className="flex items-center justify-center gap-2 py-4 bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-800 rounded-2xl font-bold text-sm transition-all"
                >
                  <Phone size={16} aria-hidden="true" /> Call
                </a>
              </div>
              {/* A cancellation policy is a contract term. Until the clinic
                  states one, this page must not invent one for it. */}
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
