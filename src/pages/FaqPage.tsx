import PageTop from '../components/PageTop';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, HelpCircle, ShieldCheck, Calendar, ExternalLink, AlertTriangle, Phone } from 'lucide-react';
import { FAQS, FaqItem } from '../data/faq';
import QuestionFinder from '../components/QuestionFinder';
import type { BodyPlace } from '../data/painMap';
import { BOOKING_URL, CLINIC } from '../constants';
import { useAnalytics } from '../context/AnalyticsContext';
import PrintButton from '../components/PrintButton';
import { askFrom, faqId, matchLines } from '../utils/careSearch';
import { isEmergency } from '../utils/urgentWords';
import { useCalm } from '../hooks/useCalm';

const CATEGORY_ORDER: FaqItem['category'][] = [
  'Getting started',
  'Your appointment',
  'Safety & regulation',
  'Treatments',
];

const topicId = (category: string) => `faq-${category.replace(/\W+/g, '-').toLowerCase()}`;

/* Only the places an answer itself names. Most name none, so nothing is lit. */
const NAMED: { q: RegExp; places: BodyPlace[] }[] = [
  { q: /^What kinds of problems/, places: ['back', 'neck', 'head'] },
  { q: /while pregnant/, places: ['back', 'hips'] },
];
const NONE: BodyPlace[] = [];

type SearchSite = typeof import('../data/searchIndex').searchSite;

export default function FaqPage() {
  const { trackClick } = useAnalytics();
  const calm = useCalm();

  /*
   * TYPE YOUR QUESTION. The list below narrows to the ones that hold the words.
   * The site's own search decides what counts as urgent and mends a misspelling,
   * so this box can never be less careful than the one in the header. If it
   * cannot be fetched, the plain word match and the emergency list still work.
   */
  const [typed, setTyped] = useState('');
  const [site, setSite] = useState<SearchSite | null>(null);
  const asked = useRef(false);
  const reach = useCallback(() => {
    if (asked.current) return;
    asked.current = true;
    import('../data/searchIndex').then((m) => setSite(() => m.searchSite), () => { asked.current = false; });
  }, []);
  const query = typed.trim();
  const { shown, urgent } = useMemo(() => {
    if (query.length < 2) return { shown: null, urgent: false };
    const rows = site?.(query).rows ?? [];
    const ask = askFrom(query);
    const found = new Set(rows.filter((row) => row.href.startsWith('/faq#')).map((row) => row.href.slice(5)));
    FAQS.forEach((f) => { if (matchLines([{ text: f.q, where: 'title' }, { text: f.a, where: 'page' }], ask)) found.add(faqId(f.q)); });
    return { shown: found, urgent: isEmergency(query) || rows.some((row) => row.kind === 'urgent') };
  }, [query, site]);
  const count = shown?.size ?? 0;
  const says = !shown ? '' : urgent ? 'Please read the urgent advice first.' : count ? `${count} ${count === 1 ? 'question mentions' : 'questions mention'} “${query}”.` : `No question here mentions “${query}”.`;

  /** The question opened last, while it is still open. An answer filtered out of sight lights nothing. */
  const [open, setOpen] = useState<string | null>(null);
  const lit = (open && (!shown || shown.has(faqId(open))) && NAMED.find((n) => n.q.test(open))?.places) || NONE;

  const toTopic = (id: string) => {
    setTyped('');
    // After the full list is back on the page.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const heading = document.getElementById(id);
      heading?.scrollIntoView({ block: 'start', behavior: calm ? 'instant' : 'smooth' });
      heading?.focus({ preventScroll: true });
    }));
  };

  /*
   * A link to one question (/faq#will-treatment-hurt, from the header search)
   * opens that question and puts the visitor on it. usePageChange scrolls when
   * the page itself changes; this also covers choosing another question while
   * already here, and arriving straight from a saved link.
   */
  const { hash, key } = useLocation();
  useEffect(() => {
    const chosen = hash && document.getElementById(hash.slice(1));
    if (!(chosen instanceof HTMLDetailsElement)) return;
    setTyped('');
    chosen.hidden = false;
    chosen.open = true;
    chosen.scrollIntoView({ block: 'start', behavior: 'instant' });
    // After the frame has moved focus to the new page, move it on to the question.
    const timer = setTimeout(() => chosen.querySelector('summary')?.focus({ preventScroll: true }), 0);
    return () => clearTimeout(timer);
  }, [hash, key]);

  /*
   * Search engines read this to show questions directly in results. It is built
   * from the same source as the visible answers, so the two cannot drift apart -
   * marking up text that is not on the page is a guidelines violation as well as
   * a lie to the reader.
   */
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const urgentAdvice = (
    <aside data-urgent className="rounded-[2rem] border border-amber-200 bg-amber-50 p-7 flex gap-5">
        <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={22} aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="font-bold text-amber-900">If symptoms are urgent, do not wait for an appointment</h2>
          <p className="text-sm text-amber-900 leading-relaxed">
            Loss of bladder or bowel control, numbness around the saddle area, sudden severe leg
            weakness, or back pain with fever or unexplained weight loss all need emergency
            assessment. Go to A&amp;E or call 999.
          </p>
        </div>
      </aside>
  );

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* THE PAGE HERO - the same panel, eyebrow, headline and lead as Gallery,
          Resources, Locations and Contact. On a solid dark ground every colour
          here is chosen once and holds everywhere; straight on the wallpaper
          the teal-600 words measured 1.7:1 and the lead 4.1:1. */}
      <PageTop
        icon={HelpCircle}
        eyebrow="Before you book"
        title={<>Questions people ask <span className="text-teal-300">before their first visit.</span></>}
        lead="Straight answers about what osteopathy is, what happens in an appointment, and how the profession is regulated. If your question is not here, ask us — we would rather answer it than have you guess."
      />

      <div className="grid gap-8 xl:grid-cols-[23rem_minmax(0,1fr)] xl:items-start xl:gap-10">
        <QuestionFinder
          value={typed}
          onChange={setTyped}
          onReach={reach}
          says={says}
          topics={CATEGORY_ORDER.map((category) => ({ id: topicId(category), label: category, count: FAQS.filter((f) => f.category === category).length }))}
          onTopic={toTopic}
          lit={lit}
        />
        <div className="min-w-0 space-y-10 md:space-y-12">
          {urgent && urgentAdvice}
          {shown && !count && !urgent && (
            <div className="rounded-[2rem] bg-slate-900 p-7 text-white sm:p-9">
              <h2 className="text-2xl font-display font-medium tracking-tight">That one is not answered here yet</h2>
              <p className="mt-2 max-w-lg leading-relaxed text-slate-200">Try a different word, or ask the clinic. All {FAQS.length} questions come back when you clear the box.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${CLINIC.telephoneLink}`} className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-2xl bg-teal-700 px-6 font-bold text-white hover:bg-teal-800"><Phone size={18} aria-hidden="true" /> Call {CLINIC.telephone}</a>
                <Link to="/contact" className="inline-flex min-h-12 items-center rounded-2xl border border-white/40 px-6 font-bold text-white hover:bg-white/10">Send a message</Link>
              </div>
            </div>
          )}

      {CATEGORY_ORDER.map((category) => {
        const items = FAQS.filter((f) => f.category === category);
        const onShow = shown ? items.filter((f) => shown.has(faqId(f.q))).length : items.length;
        if (!items.length) return null;
        return (
          <section key={category} hidden={!onShow} className="space-y-5" aria-labelledby={topicId(category)}>
            {/* The category heading: a readable title on its own dark chip, not
                11px teal letters laid straight on the wallpaper (1.7:1 to 3:1
                depending on the patch behind them). Same chip, same size, for
                all four categories; the count is read from the list itself. */}
            <div className="inline-flex max-w-full items-center gap-3 rounded-full bg-slate-900 py-2.5 pl-4 pr-5 shadow-lg">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-teal-400"></span>
              <h2
                id={topicId(category)}
                tabIndex={-1}
                className="scroll-mt-[calc(var(--layout-header-height)+2rem)] outline-none text-lg md:text-xl font-display font-semibold tracking-tight text-white"
              >
                {category}
              </h2>
              <span className="text-xs font-medium text-slate-300">
                {onShow} {onShow === 1 ? 'question' : 'questions'}
              </span>
            </div>

            <div className="space-y-3">
              {items.map((item) => (
                /* <details> keeps every answer in the page for search engines and
                   gives keyboard and screen-reader behaviour for free. */
                <details
                  key={item.q}
                  id={faqId(item.q)}
                  hidden={!!shown && !shown.has(faqId(item.q))}
                  className="faq-item group scroll-mt-[calc(var(--layout-header-height)+1rem)] bg-white rounded-[1.75rem] border border-slate-100 shadow-sm hover:shadow-premium transition-shadow overflow-hidden"
                  onToggle={(e) => {
                    const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                    setOpen((was) => (isOpen ? item.q : was === item.q ? null : was));
                    if (isOpen) trackClick(`FAQ: ${item.q}`);
                  }}
                >
                  <summary className="focus-inset cursor-pointer list-none px-7 py-6 flex items-start justify-between gap-6 font-bold text-slate-900 rounded-[1.75rem]">
                    <h3 className="text-base md:text-lg leading-snug">{item.q}</h3>
                    <ChevronRight
                      size={20}
                      className="shrink-0 mt-0.5 text-teal-700 transition-transform duration-300 group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-7 pb-7 pt-1.5">
                    <p className="text-slate-600 leading-relaxed font-light">{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        );
      })}

          {!urgent && urgentAdvice}
        </div>
      </div>

      <section className="rounded-[2.5rem] bg-slate-900 text-white p-7 sm:p-10 md:p-14 flex flex-col md:flex-row md:items-center gap-8 justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-teal-300 text-sm font-bold  ">
            {/* Said "Registered practice". Registration belongs to people, not
                the practice: the osteopaths are on the GOsC register (the
                hypnotherapist is registered separately, with the NCH). */}
            <ShieldCheck size={16} aria-hidden="true" /> GOsC-registered osteopaths
          </div>
          <h2 className="text-3xl font-display font-medium tracking-tight">Still deciding?</h2>
          <p className="text-slate-300 font-light max-w-md leading-relaxed">
            Book an assessment and you will get an honest answer about whether we can help — including
            if the answer is someone else.
          </p>
        </div>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackClick('FAQ Book Online')}
          className="shrink-0 inline-flex items-center justify-center gap-3 px-9 py-5 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition-all active:scale-[0.98] shadow-lg shadow-teal-500/25 focus-visible:outline-teal-400"
          /* Starts with the words on the button, so a voice-control user who
             says "click Book online" reaches it (WCAG 2.5.3). */
          aria-label="Book online — opens our booking system in a new tab"
        >
          <Calendar size={20} />
          Book online
          <ExternalLink size={14} className="opacity-70" aria-hidden="true" />
        </a>
      </section>

      <div className="no-print flex justify-center">
        <PrintButton onPrint={() => trackClick('FAQ: Print page')} />
      </div>
    </motion.div>
  );
}
