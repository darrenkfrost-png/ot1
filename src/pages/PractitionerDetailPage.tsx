import { useParams, Link, Navigate } from 'react-router-dom';
import { PRACTITIONERS, treatmentsFor } from '../data';
import { BOOKING_URL, CLINIC } from '../constants';
import { reviewsForPractitioner } from '../data/reviews';
import { Award, Stethoscope, Mail, Phone, CheckCircle2, ChevronRight, Home, Calendar, MapPin, Star, ShieldCheck, Briefcase, Users, Quote, Building2, Compass, Route } from 'lucide-react';
import { motion } from 'motion/react';
import { useAnalytics } from '../context/AnalyticsContext';
import { Photo } from '../components/Photo';

/*
 * Addresses the clinic's own website uses that differ from ours. Its page for
 * Alexandra is /practitioners/alexandra-gibson-2/ (the plain address redirects
 * there), so that is the link in Google results and people's bookmarks. It
 * used to land on "Practitioner Not Found"; it now goes to her page.
 * A Map, not an object, so an id like "constructor" can never match.
 */
const LEGACY_IDS = new Map<string, string>([
  ['alexandra-gibson-2', 'alexandra-gibson'],
]);

export default function PractitionerDetailPage() {
  const { id = '' } = useParams();
  const { trackClick } = useAnalytics();
  const practitioner = PRACTITIONERS.find(p => p.id === id);

  const currentId = LEGACY_IDS.get(id);
  if (!practitioner && currentId && PRACTITIONERS.some(p => p.id === currentId)) {
    return <Navigate to={`/practitioners/${currentId}`} replace />;
  }

  if (!practitioner) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 py-20 relative bg-white/95 backdrop-blur-3xl crystal-glass rounded-[3rem] border border-white/60 shadow-premium overflow-hidden">
        <div className="absolute inset-0 neural-grid opacity-20 pointer-events-none mix-blend-screen" />
        <div className="relative">
          {/* Decoration: hidden from screen readers, and the one main heading
              is the h1 below. It was slate-100 on a 60% white card over the
              dark wallpaper (about 2.4:1); the card is now near-white like the
              site's other cards and the numeral is teal-700 (about 5:1). */}
          <p aria-hidden="true" className="text-[8rem] sm:text-[10rem] font-display font-black text-teal-700 leading-none select-none px-4">404</p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
          </div>
        </div>
        <div className="space-y-4 relative z-10 px-6">
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Practitioner Not Found</h1>
          {/* slate-500 was too faint here; slate-900 is not. */}
          <p className="text-slate-900 max-w-md mx-auto text-lg">
            We could not find that page. The link may be out of date or mistyped. Everyone who works at the clinic is on the team page, or you can call us on{' '}
            <a href={`tel:${CLINIC.telephoneLink}`} className="font-bold underline underline-offset-4 whitespace-nowrap">{CLINIC.telephone}</a>.
          </p>
        </div>
        <Link 
          to="/practitioners" 
          className="group flex items-center gap-3 px-8 py-4 bg-teal-700 text-white rounded-2xl font-bold shadow-xl shadow-teal-900/20 hover:bg-teal-800 hover:-translate-y-1 transition-all active:scale-[0.98] z-10 relative"
        >
          {/* Said "Back to Team" under a house icon: it goes to the team page
              (not back, and not home), so it now says where it goes. */}
          <Users size={20} aria-hidden="true" />
          See the whole team
        </Link>
      </div>
    );
  }

  // Only osteopaths are on the GOsC register — a massage therapist or
  // reflexologist is not, and implying otherwise would be misleading.
  const isOsteopath = /osteopath/i.test(practitioner.role);

  const firstName = practitioner.name.split(' ')[0];
  const reviews = reviewsForPractitioner(practitioner);
  const gives = treatmentsFor(practitioner.id);
  const others = PRACTITIONERS.filter((p) => p.id !== practitioner.id);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10"
    >

      {/* On a phone the photo and contact card stack first, so the name came
          after them. Show it first there; the real h1 below stays for screen
          readers and becomes visible from md up. */}
      <div className="md:hidden" aria-hidden="true">
        {/* The name and role sit on a dark panel (as they do from md up), not
            straight on the wallpaper, whose ground runs from near-black to
            pale grey: teal-300 text needs a dark one under it. */}
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-6 shadow-lg holographic-border">
          <div className="relative text-4xl font-display font-medium text-white mb-2 tracking-tight">{practitioner.name}</div>
          <div className="relative text-xl text-teal-300 font-light tracking-tight">{practitioner.role}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-4 space-y-8">
          <motion.div 
            initial={false}
            animate={{ scale: 1, opacity: 1 }}
            className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-premium border border-slate-100"
          >
            <Photo src={practitioner.image} alt={practitioner.name} label={practitioner.name} loading="eager" fetchPriority="high" />
          </motion.div>
          
          <div className="md:sticky md:top-28">
          <motion.div 
            initial={{ y: 20 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white/95 backdrop-blur-3xl crystal-glass p-7 md:p-6 xl:p-8 rounded-[2.5rem] border border-white/60 shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] space-y-6 holographic-border"
          >
            {/* Role first, then the letters after the name: the same order as
                the title above, the team cards and the Credentials panel, so
                every place reads name, role, qualifications. */}
            <div className="flex items-center gap-4 md:max-xl:flex-col md:max-xl:items-start md:max-xl:gap-3 text-slate-700 relative z-10">
              <div className="p-3 bg-teal-50 text-teal-700 rounded-xl">
                <Stethoscope size={20} aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-[0.8125rem] text-slate-600 font-bold  ">Role</span>
                <span className="font-semibold text-slate-900">{practitioner.role}</span>
              </div>
            </div>

            {/* Not every practitioner publishes their qualification letters.
                Where none are on record, saying nothing is the only honest
                option — a stand-in title would be a claim we can't back. */}
            {practitioner.qualifications && (
              <>
                <div className="w-full h-px bg-slate-200 relative z-10" />

                <div className="flex items-center gap-4 md:max-xl:flex-col md:max-xl:items-start md:max-xl:gap-3 text-slate-700 relative z-10">
                  <div className="p-3 bg-teal-50 text-teal-700 rounded-xl">
                    <Award size={20} aria-hidden="true" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[0.8125rem] text-slate-600 font-bold  ">Qualifications</span>
                    <span className="font-semibold text-slate-900">{practitioner.qualifications}</span>
                  </div>
                </div>
              </>
            )}

            {/* There is no message portal — the practice is reached the way
                any patient reaches it: the front desk phone and the clinic
                inbox. Both routes below are real. */}
            <div className="space-y-3 relative z-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick(`Book Practitioner Card: ${practitioner.name}`)}
                aria-label="Book online — opens our booking system in a new tab"
                className="w-full flex items-center justify-center gap-2.5 px-3 py-4 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-semibold transition-all shadow-lg shadow-teal-600/20 active:scale-[0.98]"
              >
                <Calendar size={18} aria-hidden="true" className="shrink-0 md:hidden xl:block" />
                <span>Book online</span>
              </a>
              <a
                href={`tel:${CLINIC.telephoneLink}`}
                onClick={() => trackClick(`Call About Practitioner: ${practitioner.name}`)}
                className="w-full flex items-center justify-center gap-2.5 px-3 py-4 leading-snug text-center bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-800 rounded-xl font-semibold transition-all shadow-sm active:scale-[0.98] cursor-pointer"
              >
                <Phone size={18} aria-hidden="true" className="shrink-0 md:hidden xl:block" />
                <span className="text-center leading-snug">Call <span className="whitespace-nowrap">{CLINIC.telephone}</span></span>
              </a>
              <a
                href={`mailto:${CLINIC.email}?subject=${encodeURIComponent(`Enquiry for ${practitioner.name}`)}`}
                onClick={() => trackClick(`Email About Practitioner: ${practitioner.name}`)}
                className="w-full flex items-center justify-center gap-2.5 px-3 py-4 leading-snug text-center bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-800 rounded-xl font-semibold transition-all shadow-sm active:scale-[0.98] cursor-pointer"
              >
                <Mail size={18} aria-hidden="true" className="shrink-0 md:hidden xl:block" />
                <span>Email about {practitioner.name.split(' ')[0]}</span>
              </a>
            </div>
          </motion.div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-12">
          {/* The real h1: read aloud on every size, drawn from md up (a phone
              shows the copy above the photo instead). "not-sr-only" also sets
              margin: 0, which cancelled this column's space-y gap, so the
              role line used to touch the About card. The gap is padding on an
              inner box now, which that reset leaves alone. The name and role
              sit on a dark panel rather than straight on the wallpaper. */}
          <div className="sr-only md:not-sr-only">
            <div className="md:pb-8">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 px-10 py-8 shadow-lg holographic-border">
                <h1 className="relative text-5xl md:text-6xl font-display font-medium text-white mb-3 tracking-tight">{practitioner.name}</h1>
                <p className="relative text-2xl text-teal-300 font-light tracking-tight">{practitioner.role}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/95 backdrop-blur-3xl crystal-glass p-7 sm:p-10 rounded-[2.5rem] border border-white/60 shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] group relative overflow-hidden holographic-border"
            >
              <div aria-hidden="true" className="absolute top-0 right-0 p-8 opacity-[0.03] scale-150 text-teal-600 pointer-events-none group-hover:scale-125 transition-transform duration-[2000ms]">
                <Stethoscope size={120} />
              </div>
              {/* teal-800: the lit edge tints the top-left of this card pale
                  teal, and teal-700 on that measured 4.2:1 (4.5 needed). */}
              <h2 className="relative z-10 text-sm font-semibold text-teal-800 mb-6 flex items-center gap-2">
                <span aria-hidden="true" className="block w-2 h-2 rounded-full bg-teal-600 animate-pulse"></span>
                About
              </h2>
              <div className="text-slate-700 leading-relaxed space-y-5 text-lg sm:text-xl font-light relative z-10">
                <p>{practitioner.bio}</p>
              </div>
            </motion.section>

            <div className="grid xl:grid-cols-2 gap-6 md:gap-8">
                {practitioner.philosophy && (
                    <motion.section
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm"
                    >
                    <h3 className="text-2xl font-display font-semibold text-slate-900 mb-6 tracking-tight flex items-center gap-3">
                        <span aria-hidden="true" className="w-10 h-10 shrink-0 flex items-center justify-center bg-teal-50 text-teal-700 rounded-xl"><Compass size={20} /></span>
                        Core philosophy
                    </h3>
                    <p className="text-slate-700 leading-relaxed font-light text-lg">{practitioner.philosophy}</p>
                    </motion.section>
                )}
                {practitioner.approach && (
                    <motion.section
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 }}
                      className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm"
                    >
                    <h3 className="text-2xl font-display font-semibold text-slate-900 mb-6 tracking-tight flex items-center gap-3">
                        <span aria-hidden="true" className="w-10 h-10 shrink-0 flex items-center justify-center bg-teal-50 text-teal-700 rounded-xl"><Route size={20} /></span>
                        Approach
                    </h3>
                    <p className="text-slate-700 leading-relaxed font-light text-lg">{practitioner.approach}</p>
                    </motion.section>
                )}
            </div>

            {/* Read from the same matches as "who provides this" on each treatment's page. */}
            {gives.length > 0 && (
              <section aria-labelledby="gives-heading" className="relative overflow-hidden sea-quiet text-white p-6 sm:p-10 rounded-[2.5rem]">
                <h2 id="gives-heading" className="text-2xl font-display font-semibold tracking-tight">Treatments with {firstName}</h2>
                <ul className="mt-6 flex flex-wrap gap-4 sm:gap-6">
                  {gives.map((t) => (
                    <li key={t.id} className="w-full sm:w-auto sm:flex-1 sm:min-w-36 sm:max-w-64">
                      <Link to={`/treatments/${t.id}`} className="group flex sm:flex-col items-center sm:items-stretch gap-4 sm:gap-0 h-full rounded-[1.5rem] bg-white text-slate-900 overflow-hidden focus-visible:outline-white">
                        <span className="block w-28 sm:w-full h-24 sm:h-36 shrink-0 overflow-hidden">
                          <Photo src={t.image} alt="" label={t.title} className="group-hover:scale-105 transition-transform duration-700" />
                        </span>
                        <span className="flex flex-1 items-center justify-between gap-2 pr-4 sm:p-4 font-semibold leading-snug group-hover:text-teal-800">
                          {t.title}
                          <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-teal-700" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {practitioner.caseStudies && practitioner.caseStudies.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-900 p-7 sm:p-10 rounded-[2.5rem] text-slate-100 shadow-lg"
              >
                <h3 className="text-2xl font-display font-semibold text-white mb-8 tracking-tight">Clinical Outcomes</h3>
                <ul className="space-y-6">
                  {practitioner.caseStudies.map((cs, i) => (
                    <li key={i} className="flex gap-4 text-slate-200 leading-relaxed text-lg font-light">
                      <div className="mt-1.5 p-1 shrink-0 self-start rounded-full bg-teal-500/20 text-teal-300">
                         <CheckCircle2 size={16} aria-hidden="true" />
                      </div>
                      {cs}
                    </li>
                  ))}
                </ul>
              </motion.section>
            )}

            {/* Every card on this page now uses the one heading style — the
                Outfit 2xl sentence-case heading with a 20px icon in a 40px
                tile, as the Credentials panel does. The two wide-tracked all-
                caps headings that wrapped to two lines, and the "P"/"A"
                monograms that simply repeated the first letter of the word
                beside them, are gone. */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 md:gap-8">
              {practitioner.specialisations && practitioner.specialisations.length > 0 && (
                <section className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-display font-semibold text-slate-900 mb-6 tracking-tight flex items-center gap-3">
                    <span aria-hidden="true" className="w-10 h-10 shrink-0 flex items-center justify-center bg-teal-50 text-teal-700 rounded-xl"><ShieldCheck size={20} /></span>
                    Core specialisations
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {practitioner.specialisations.map((spec, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-50 text-slate-700 font-bold rounded-xl text-sm border border-slate-200">
                        {spec}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {practitioner.services && practitioner.services.length > 0 && (
                <section className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <h2 className="text-2xl font-display font-semibold text-slate-900 mb-6 tracking-tight flex items-center gap-3">
                    <span aria-hidden="true" className="w-10 h-10 shrink-0 flex items-center justify-center bg-teal-50 text-teal-700 rounded-xl"><CheckCircle2 size={20} /></span>
                    Clinical services
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {practitioner.services.map((service, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                        <span aria-hidden="true" className="w-6 h-6 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={12} />
                        </span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            {/*
              This was a "Professional Timeline" listing three jobs — Senior
              Practitioner here since 2020, Clinical Osteopath at "London
              Health", Junior Associate at "Kent Medical". It was hardcoded, so
              every practitioner was shown the same career, and none of it was
              real. Inventing an employment history for a named, regulated
              healthcare professional is a false claim about that person.

              What replaces it is only what the practice actually publishes:
              the role, the letters after their name, and who regulates them.
            */}
            <section className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-display font-semibold text-slate-900 mb-8 tracking-tight flex items-center gap-3">
                <span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Briefcase size={20} />
                </span>
                Credentials
              </h2>
              <dl className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                  <dt className="text-[0.8125rem] font-bold text-teal-800 sm:w-40 shrink-0">Role</dt>
                  <dd className="text-lg font-bold text-slate-800">{practitioner.role}</dd>
                </div>
                {practitioner.qualifications && (
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                    <dt className="text-[0.8125rem] font-bold text-teal-800 sm:w-40 shrink-0">Qualifications</dt>
                    <dd className="text-lg font-bold text-slate-800">{practitioner.qualifications}</dd>
                  </div>
                )}
                {isOsteopath && (
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                    <dt className="text-[0.8125rem] font-bold text-teal-800 sm:w-40 shrink-0">Regulated by</dt>
                    <dd className="text-base text-slate-700 font-light leading-relaxed">
                      <a
                        href={CLINIC.regulator.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-slate-800 hover:text-teal-800 underline decoration-teal-700/40 underline-offset-4 transition-colors focus-visible:outline-teal-500"
                      >
                        {CLINIC.regulator.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <span className="block text-sm mt-1">
                        Every osteopath in the UK must be registered with the {CLINIC.regulator.abbreviation} by law. You can check the register yourself.
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* Reviews that name this practitioner, and reviews about the
                clinic as a whole, are kept apart and labelled. They used to be
                one list under "Patient Experiences", so the hypnotherapist's
                page showed a stranger's shoulder-injury review as if she had
                treated it. See reviewsForPractitioner in data/reviews.ts. */}
            {/* The two review sections now look different on purpose. Reviews
                that name this practitioner are the main event: a solid teal
                panel, white cards with a teal top edge and a quote mark.
                Reviews about the clinic as a whole are the quieter second
                list: a plain white panel with a clinic icon and a thin rule
                beside each quote, no cards and no quote mark. */}
            {reviews.named.length > 0 && (
              <section aria-labelledby="named-reviews-heading" className="bg-teal-50 p-7 sm:p-10 rounded-[2.5rem] border border-teal-200 shadow-sm">
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-8">
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-teal-800 mb-2">Reviews that name {firstName}</p>
                    <h2 id="named-reviews-heading" className="text-2xl font-display font-semibold text-slate-900 tracking-tight">Patient Experiences</h2>
                  </div>
                  <div aria-hidden="true" className="flex gap-1 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {reviews.named.map((testimonial, i) => (
                    <figure key={i} className="bg-white p-7 rounded-[1.75rem] shadow-sm border border-teal-100 border-t-4 border-t-teal-600 flex flex-col">
                      <Quote aria-hidden="true" size={28} className="text-teal-600 mb-4 shrink-0" />
                      <blockquote className="flex-1">
                        <p className="text-slate-800 text-lg leading-relaxed">{testimonial.quote}</p>
                      </blockquote>
                      <figcaption className="mt-5 text-sm font-bold text-slate-900  ">— {testimonial.author}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {reviews.general.length > 0 && (
              <section aria-labelledby="general-reviews-heading" className="bg-white p-7 sm:p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="w-10 h-10 shrink-0 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <Building2 size={20} />
                  </span>
                  <div>
                    <h2 id="general-reviews-heading" className="text-xl font-display font-semibold text-slate-900 tracking-tight">What patients say about the clinic</h2>
                    <p className="mt-2 text-base text-slate-700 leading-relaxed">
                      These reviews are about the clinic as a whole and do not name {firstName}.
                    </p>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-1 xl:grid-cols-2 gap-x-10 gap-y-8">
                  {reviews.general.map((testimonial, i) => (
                    <figure key={i} className="border-l-2 border-slate-300 pl-5">
                      <blockquote>
                        <p className="text-slate-700 font-light italic leading-relaxed">"{testimonial.quote}"</p>
                      </blockquote>
                      <figcaption className="mt-3 text-sm font-bold text-slate-700  ">— {testimonial.author}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <div className="bg-slate-900 p-8 sm:p-12 rounded-[2.5rem] text-center space-y-8 relative overflow-hidden holographic-border crystal-glass border border-slate-800">
               <div className="absolute inset-0 neural-grid opacity-20 mix-blend-screen pointer-events-none z-0"></div>
               <div className="relative z-10 space-y-6">
                <h2 className="text-3xl font-display font-medium text-white tracking-tight">
                  Start Your Recovery with {practitioner.name.split(' ')[0]}
                </h2>
                <p className="text-slate-300 max-w-md mx-auto font-light">
                  Book a direct session or initial assessment to begin your tailored health journey today.
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick(`Book Practitioner: ${practitioner.name}`)}
                  className="w-full sm:w-auto px-12 py-5 bg-teal-700 text-white rounded-2xl font-bold text-lg hover:bg-teal-800 transition-all shadow-xl shadow-teal-900/40 active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-3 group"
                  /* Starts with the words on the button, so a voice-control
                     user who says "click Book Now" reaches it (WCAG 2.5.3). */
                  aria-label={`Book Now with ${practitioner.name} — opens our booking system in a new tab`}
                >
                  Book Now
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
               </div>
               <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Press a face and it grows into the portrait on that person's page (usePageChange
          finds it by its address, so keep the full picture here, never a smaller copy). */}
      <nav aria-labelledby="others-heading" className="relative overflow-hidden sea-quiet text-white rounded-[2.5rem] py-8 sm:py-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-6 sm:px-10">
          <h2 id="others-heading" className="text-2xl font-display font-semibold tracking-tight">Meet the rest of the team</h2>
          <Link to="/practitioners" className="min-h-11 inline-flex items-center text-base font-semibold text-teal-200 hover:text-white underline underline-offset-4 decoration-teal-300/60">See everyone</Link>
        </div>
        <ul className="mt-4 flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-proximity scroll-px-6 sm:scroll-px-10 px-6 sm:px-10 py-3">
          {others.map((p) => (
            <li key={p.id} className="snap-start shrink-0 w-40 lg:w-auto lg:flex-1">
              <Link to={`/practitioners/${p.id}`} className="group block rounded-[1.5rem] focus-visible:outline-white">
                <span className="block aspect-[4/5] rounded-[1.5rem] overflow-hidden border border-white/20">
                  <Photo src={p.image} alt="" label={p.name} className="group-hover:scale-105 transition-transform duration-700" />
                </span>
                <span className="mt-3 block font-semibold leading-snug group-hover:text-teal-200">{p.name}</span>
                <span className="mt-1 block text-sm text-teal-100">{p.role}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </motion.div>
  );
}
