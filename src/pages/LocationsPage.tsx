import PageTop from '../components/PageTop';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, Navigation, Shield, MapPin, Clock, Phone, Mail, ChevronRight } from 'lucide-react';
import { BOOKING_URL, CLINIC } from '../constants';
import { DIRECTIONS_URL } from '../data/clinic';
import { REVIEWS_SOURCE } from '../data/reviews';
import { useAnalytics } from '../context/AnalyticsContext';
import OpeningHours from '../components/OpeningHours';
import PrintButton from '../components/PrintButton';
import FirstVisit from '../components/FirstVisit';
import { CopyAddress, DoorNumber, WeekOfLight } from '../components/FindUs';
import { CLINIC_FACTS, factOrAsk } from '../data/clinicFacts';

/*
 * One clinic, because there is one clinic.
 *
 * This page previously advertised three: a Canterbury centre, a Harley Street
 * studio in Marylebone, and a Whitstable practice — with telephone numbers that
 * counted upwards (123456, 987654) and email addresses on a domain the practice
 * does not own. A patient could have driven to any of them and found nothing.
 */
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
      initial={false}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6"
    >
      {/* THE PAGE HERO - the same panel, eyebrow, headline and lead as Gallery,
          Resources, Contact and Questions. Straight on the wallpaper the teal
          eyebrow measured 3.3:1 and the lead 4.1:1; on a solid dark ground
          both clear 9:1 wherever the page is scrolled to. */}
      <PageTop
        icon={MapPin}
        eyebrow="Herne Bay, Kent"
        title="Find the Clinic"
        lead="One clinic, on Herne Bay High Street. Here is how to find us, and when we are open."
      />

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
            className="group bg-white rounded-[2rem] md:rounded-[3rem] shadow-premium hover:shadow-2xl transition-all overflow-hidden flex flex-col xl:flex-row"
          >
            <div className="relative flex flex-col bg-[#02141a] xl:w-5/12 shrink-0 overflow-hidden">
              {/* The door number, large enough to read from a car. There is no
                  photograph of the front door yet, and a stock one would send
                  people looking for the wrong building, so this is drawn and says so. */}
              <DoorNumber />
              <div className="relative -mt-20 sm:-mt-36 xl:-mt-20 flex flex-1 flex-col justify-end gap-6 px-7 pb-7 sm:px-10 sm:pb-10">
                <p className="text-white">
                  <span className="block font-display font-medium text-4xl sm:text-5xl xl:text-[2.75rem] tracking-tight">{CLINIC.address.line1}</span>
                  <span className="block mt-2 text-xl text-teal-100">{CLINIC.address.town}, {CLINIC.address.postcode}</span>
                </p>
                {/* The one thing most people come here for, so it sits with the address, first on a phone. */}
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick(`Get Directions: ${loc.name}`)}
                  className="w-full sm:w-fit xl:w-full sm:px-10 min-h-14 flex items-center justify-center gap-3 py-4 bg-teal-700 text-white text-lg rounded-2xl font-bold transition-all hover:bg-teal-800 group/btn"
                >
                  <Navigation size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  Get Directions
                </a>
                <CopyAddress />
                <div className="flex flex-wrap gap-2">
                  {loc.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-950/85 text-white text-[0.8125rem] font-semibold rounded-lg border border-white/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-[0.8125rem] text-teal-100">Illustration</p>
              </div>
            </div>

            <div className="p-7 sm:p-10 md:p-12 flex-1 flex flex-col space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 group-hover:text-teal-700 transition-colors mb-2">{loc.name}</h2>
                <div className="flex gap-2 text-slate-700 font-medium text-base">
                  <MapPin size={16} className="shrink-0 text-teal-700" aria-hidden="true" />
                  <span>{loc.address}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-50">
                <WeekOfLight />
                <div className="flex items-start gap-3 text-slate-600 text-sm sm:text-base">
                  <div className="w-8 h-8 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center text-teal-700">
                    <Clock size={16} aria-hidden="true" />
                  </div>
                  <div className="flex-1 max-w-sm pt-1">
                    <OpeningHours />
                    <p className="mt-2 text-sm text-slate-600">These are the usual hours. Bank holidays are not listed here, so ring first.</p>
                  </div>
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

              {/* Read from the confirmed-facts register: until the clinic answers, "ring to ask". */}
              <dl className="grid gap-x-8 gap-y-4 border-t border-slate-100 pt-6 text-base sm:grid-cols-2">
                {(['parking', 'stepFreeAccess'] as const).map((k) => (
                  <div key={k}>
                    <dt className="font-semibold text-slate-900">{CLINIC_FACTS[k].question}</dt>
                    <dd className="mt-1 text-slate-600">{factOrAsk(k)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-6 pb-10 sm:p-12 md:p-16 lg:p-20 relative overflow-clip group">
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-[0.8125rem] font-semibold  ">
                <Shield size={14} aria-hidden="true" /> {CLINIC.regulator.abbreviation}-registered osteopaths
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight">
                Questions before <br />
                <span className="text-teal-300">your first visit?</span>
              </h2>
              <p className="text-slate-300 text-base sm:text-lg font-light leading-relaxed max-w-md">
                Appointments can be booked online at any time. If you would rather talk it
                through first, call us on{' '}
                <a href={`tel:${CLINIC.telephoneLink}`} className="whitespace-nowrap text-white underline underline-offset-4 hover:text-teal-300">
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
           <div>
              <FirstVisit />
              <a
                href={REVIEWS_SOURCE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center gap-5 bg-teal-700 px-6 py-5 sm:px-8 rounded-[2rem] text-white hover:bg-teal-800 transition-colors"
              >
                 <div className="text-4xl font-bold">{REVIEWS_SOURCE.rating}</div>
                 {/* Full-strength white: at 80% opacity this small label on
                     teal-700 fell to about 4.1:1. */}
                 <div className="text-[0.8125rem] font-semibold ">{REVIEWS_SOURCE.count} {REVIEWS_SOURCE.label}</div>
              </a>
           </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] -mr-48 -mt-48 transition-transform group-hover:scale-150 duration-1000"></div>
      </div>

      <div className="no-print flex justify-center">
        <PrintButton onPrint={() => trackClick('Locations: Print page')} />
      </div>
    </motion.div>
  );
}
