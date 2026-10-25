import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, Navigation, Shield, MapPin, Clock, Phone, Mail, ChevronRight } from 'lucide-react';
import { BOOKING_URL, CLINIC } from '../constants';
import { REVIEWS_SOURCE } from '../data/reviews';
import { useAnalytics } from '../context/AnalyticsContext';

/*
 * One clinic, because there is one clinic.
 *
 * This page previously advertised three: a Canterbury centre, a Harley Street
 * studio in Marylebone, and a Whitstable practice — with telephone numbers that
 * counted upwards (123456, 987654) and email addresses on a domain the practice
 * does not own. A patient could have driven to any of them and found nothing.
 */
/*
 * Directions come from the address record, not a hand-typed string, so the
 * pin can never point somewhere the letterhead does not.
 */
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${CLINIC.address.line1} ${CLINIC.address.town} ${CLINIC.address.postcode}`
)}`;

/*
 * An email address that may wrap after the @ but never inside a word. <wbr>
 * offers a break without adding a character, so copying the address still
 * gives exactly the address. (It used to break anywhere: "wellbei / ng.co.uk".)
 */
function EmailText({ email }: { email: string }) {
  const at = email.indexOf('@');
  if (at < 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

const LOCATIONS = [
  {
    id: 'herne-bay',
    name: CLINIC.name,
    address: CLINIC.addressLine,
    phone: CLINIC.telephone,
    phoneLink: CLINIC.telephoneLink,
    email: CLINIC.email,
    /* Kept as rows, one per opening time, so each can sit on its own line.
       Joined into one string with " | " it wrapped mid-sentence, leaving a
       stray bar at the end of a line. The words are still CLINIC's own. */
    hours: CLINIC.openingHours,
    /*
     * The practice's own emblem artwork. This was a stock photograph of a hospital
     * reception with a Spanish sign ("PISO 1 … Banco de Sangre"), captioned as
     * the clinic — a patient looking for 180 High Street would never find that
     * building. The clinic's own website has no photograph of the premises, so
     * the emblem stands in until the clinic supplies one of the front door.
     */
    image: '/video/emblem-close.jpg',
    tags: ['Osteopathy', 'Acupuncture', 'Sports Massage', 'Footcare', 'Hypnotherapy']
  }
];

export default function LocationsPage() {
  const { trackClick } = useAnalytics();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-12 md:space-y-16"
    >
      {/* THE PAGE HERO - the same panel, eyebrow, headline and lead as Gallery,
          Resources, Contact and Questions. Straight on the wallpaper the teal
          eyebrow measured 3.3:1 and the lead 4.1:1; on a solid dark ground
          both clear 9:1 wherever the page is scrolled to. */}
      <header className="relative overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] bg-slate-900 p-7 sm:p-10 md:p-14 text-white shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 text-teal-300 font-bold text-xs uppercase tracking-[0.3em]">
            <MapPin size={16} aria-hidden="true" /> Herne Bay, Kent
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium text-white tracking-tight leading-[1.05]">Find the Clinic</h1>
          <p className="max-w-2xl text-pretty text-lg md:text-xl text-slate-200 font-light leading-relaxed">
            One clinic, on Herne Bay High Street. Here is how to find us, and when we are open.
          </p>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] -mr-32 -mt-32"></div>
      </header>

      {/* One clinic, so one wide card: picture beside the details on a big
          screen. In a three-column grid it filled the left third and left
          two thirds of the page empty. */}
      <div className="grid grid-cols-1 gap-8">
        {LOCATIONS.map((loc, i) => (
          <motion.div
            key={loc.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-[2.5rem] md:rounded-[3rem] border border-slate-100 shadow-premium hover:shadow-2xl transition-all overflow-hidden flex flex-col xl:flex-row"
          >
            <div className="relative aspect-video xl:aspect-auto xl:w-5/12 xl:min-h-[26rem] shrink-0 overflow-hidden">
              <img src={loc.image} alt={`${loc.name} emblem`} loading="lazy" decoding="async" width={1280} height={720} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              {/* Solid dark chips: the emblem behind them is mid-grey, and white
                  text on a see-through white chip over it would be hard to read. */}
              <div className="absolute top-6 left-6 right-6 flex flex-wrap gap-2">
                {loc.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-950/85 text-white text-[11px] font-black uppercase tracking-widest rounded-lg border border-white/20">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-7 sm:p-10 md:p-12 flex-1 flex flex-col space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2">{loc.name}</h2>
                <div className="flex gap-2 text-slate-600 font-medium text-sm">
                  <MapPin size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                  <span>{loc.address}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <div className="flex items-start gap-3 text-slate-600 text-sm">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center text-teal-700">
                    <Clock size={16} aria-hidden="true" />
                  </div>
                  <dl className="flex-1 max-w-xs space-y-1 pt-1">
                    {loc.hours.map((slot) => (
                      <div key={slot.days} className="flex justify-between gap-4">
                        <dt className="font-medium text-slate-900">{slot.days}</dt>
                        <dd>{slot.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center text-teal-700">
                    <Phone size={16} aria-hidden="true" />
                  </div>
                  {/* A tap on a phone rings the clinic, from the page that is
                      literally called "Find the Clinic". */}
                  <a
                    href={`tel:${loc.phoneLink}`}
                    onClick={() => trackClick(`Call: ${loc.name}`)}
                    className="font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 hover:text-teal-700 hover:decoration-teal-700 transition-colors"
                  >
                    {loc.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-600 text-sm">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center text-teal-700">
                    <Mail size={16} aria-hidden="true" />
                  </div>
                  {/* Breaks after the @ if it must, never in the middle of a
                      word ("wellbei / ng.co.uk"). */}
                  <a
                    href={`mailto:${loc.email}`}
                    className="inline-block min-w-0 break-words font-semibold text-slate-900 underline underline-offset-4 decoration-slate-300 hover:text-teal-700 hover:decoration-teal-700 transition-colors"
                  >
                    <EmailText email={loc.email} />
                  </a>
                </div>
              </div>

              <div className="pt-6 mt-auto">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick(`Get Directions: ${loc.name}`)}
                  className="w-full xl:w-fit xl:px-10 flex items-center justify-center gap-3 py-4 bg-slate-950 text-white rounded-2xl font-bold transition-all hover:bg-teal-700 group/btn"
                >
                  <Navigation size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-6 pb-10 sm:p-12 md:p-16 lg:p-20 relative overflow-hidden group">
        {/*
          * This panel once promised "AI and voice-guided diagnostic hubs" and a
          * "100% Certified Spaces" figure — none of which exist. What is true:
          * the osteopaths are GOsC-registered (the other practitioners are not
          * GOsC professions, so the badge names the osteopaths only),
          * appointments book online any time, and the phone is answered during
          * opening hours. Everything below is read from CLINIC and
          * REVIEWS_SOURCE so it stays true.
          */}
        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 items-center">
           <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-[11px] font-black uppercase tracking-widest">
                <Shield size={14} aria-hidden="true" /> {CLINIC.regulator.abbreviation}-registered osteopaths
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight">
                Questions before <br />
                <span className="text-teal-300">your first visit?</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed max-w-md">
                Appointments can be booked online at any time. If you would rather talk it
                through first, call us on{' '}
                <a href={`tel:${CLINIC.telephoneLink}`} className="text-white underline underline-offset-4 hover:text-teal-300">
                  {CLINIC.telephone}
                </a>{' '}
                during opening hours or email{' '}
                <a href={`mailto:${CLINIC.email}`} className="inline-block max-w-full text-white underline underline-offset-4 break-words hover:text-teal-300">
                  <EmailText email={CLINIC.email} />
                </a>{' '}
                and we will help you choose the right appointment.
              </p>
              <div className="flex flex-wrap gap-4">
                 {/* A real link, not a script: it can be long-pressed or
                     middle-clicked, and noopener keeps the booking site from
                     getting a handle on this tab. */}
                 <a
                   href={BOOKING_URL}
                   target="_blank"
                   rel="noopener noreferrer"
                   onClick={() => trackClick('Locations: Book Online')}
                   aria-label="Book online — opens our booking system in a new tab"
                   className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-bold hover:bg-teal-500 transition-all flex items-center gap-2"
                 >
                    <Globe size={18} /> Book Online
                 </a>
                 {/* This was href="#/faq". The site uses real addresses, so
                     that only added "#/faq" to this page's address and nothing
                     happened. */}
                 <Link
                   to="/faq"
                   className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center gap-2"
                 >
                    Common Questions <ChevronRight size={18} />
                 </Link>
              </div>
           </div>
           <div className="relative">
              {/* Decoration only. This was a stock photograph of an empty
                  operating theatre, and the clinic does no surgery. The dark
                  field of the practice's own emblem takes its place. */}
              <div className="aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/10">
                 <img src="/video/emblem-field.jpg" loading="lazy" decoding="async" width={1280} height={720} className="w-full h-full object-cover opacity-50" alt="" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              </div>
              <a
                href={REVIEWS_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -bottom-6 -left-3 sm:-left-6 bg-teal-700 p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl text-white block hover:bg-teal-800 transition-colors"
              >
                 <div className="text-4xl font-bold mb-1">{REVIEWS_SOURCE.rating}</div>
                 {/* Full-strength white: at 80% opacity this small label on
                     teal-700 fell to about 4.1:1. */}
                 <div className="text-[11px] uppercase font-black tracking-widest">{REVIEWS_SOURCE.count} {REVIEWS_SOURCE.label}</div>
              </a>
           </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-150 duration-1000"></div>
      </div>
    </motion.div>
  );
}
