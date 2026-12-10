import React, { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useToast } from '../components/ToastSystem';
import { useSettings } from '../context/SettingsContext';
import { 
  Calendar, Users, Phone, BookOpen, Clock, MapPin, Activity, Sparkles,
  ChevronRight, ShieldCheck, Zap, ArrowRight, TrendingUp, Brain, Award,
  Video, FileText, Smartphone, CheckCircle2, ScanFace, MousePointerClick, ExternalLink,
  Stethoscope, MessageSquare, Star
} from 'lucide-react';
import { cn } from '../lib/utils';
import { TREATMENTS, PRACTITIONERS } from '../data';
import { BOOKING_URL, CLINIC } from '../constants';
import { REVIEWS, REVIEWS_SOURCE } from '../data/reviews';
import { VIDEOS } from '../data/resources';
import { GALLERY_IMAGES } from '../data/images';

/* The days the clinic is open, read from its own hours: "Monday to Saturday". */
const OPEN_DAYS = CLINIC.openingHours.filter((s) => s.hours !== 'Closed');
const FIRST_OPEN_DAY = OPEN_DAYS[0]?.days.split(' – ')[0] ?? '';
const LAST_OPEN_DAY = OPEN_DAYS[OPEN_DAYS.length - 1]?.days.split(' – ').pop() ?? '';

/* Shown on each home treatment card. Only things true of EVERY treatment,
   all read from the clinic's details - nothing about results. */
const TREATMENT_FACTS = [
  { icon: Calendar, text: 'Book online' },
  { icon: Phone, text: `Or call ${CLINIC.telephone}` },
  { icon: MapPin, text: `${CLINIC.address.line1}, ${CLINIC.address.town}` },
  { icon: Clock, text: `Open ${FIRST_OPEN_DAY} to ${LAST_OPEN_DAY}` },
];

export default function HomePage() {
  const { showToast } = useToast();
  // The endless loops on this page (the floating review, the glowing orbs,
  // the scroll cue) stop when the device asks for less motion, or the
  // visitor turns on the site's own "reduce motion" setting, or turns off
  // "Page movement and film" - the same three signals the rest of the site
  // obeys. The settings only add a CSS class and a MotionConfig, and neither
  // stops an opacity loop, so they are checked here. The review in
  // particular is text people are reading; it must be able to hold still.
  const deviceCalm = useReducedMotion();
  const { settings } = useSettings();
  const calm = !!deviceCalm || !!settings.reduceMotion || settings.animationsEnabled === false;
  // A still target with no duration, rather than removing `animate`: taking
  // the prop away does not reliably halt a loop that is already running, so
  // switching the setting on mid-visit settles each piece back to rest.
  const STILL = { duration: 0 };
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  // Reveal animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
  };

  return (
    <div className="space-y-32 max-w-7xl mx-auto pb-16">

      {/* Hero Section - Elevated Cinematic */}
      <section ref={heroRef} className="relative rounded-[4rem] overflow-hidden min-h-[850px] flex flex-col justify-center p-8 sm:p-16 sm:pb-36 lg:p-20 lg:pb-36 xl:p-32 xl:pb-40 text-white shadow-glow-teal group holographic-border">
        <motion.div 
           style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
           className="absolute inset-0 z-0 bg-slate-900 overflow-hidden"
        >
          {/* A stock photograph. The alt may describe what the picture shows,
              but it may not claim these are our rooms or our patients. */}
          <motion.img
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.92 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1706353399656-210cca727a33?auto=format&fit=crop&q=85&w=2400"
            alt="Osteopath giving hands-on treatment in a clinic room"
            fetchPriority="high"
            decoding="async"
            width={2400}
            height={1350}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[40s] ease-linear"
          />
          <div className="absolute inset-0 neural-grid opacity-[0.15] mix-blend-screen mix-blend-lighten pointer-events-none"></div>
          {/* The left-to-right wash is what keeps the headline legible, so it stays
              strong. The full-width top/bottom washes were stacked on top of it and
              between them the photograph was crushed to near-black — softened so the
              treatment room is actually visible. */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/15 to-transparent"></div>
          
          {/* Film grain. The tile is inlined (.noise-tile, below) because a
              third-party demo host is not a dependency first paint may take. */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none noise-tile"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-5xl space-y-12">
          <motion.div
             variants={staggerContainer}
             initial="hidden"
             animate="show"
          >
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 mb-10">
               <span className="px-6 py-2.5 rounded-full bg-teal-500/15 backdrop-blur-xl border border-teal-400/25 text-teal-100 text-[11px] font-black tracking-[0.4em] inline-flex items-center gap-3 shadow-[0_0_20px_rgba(20,184,166,0.2)] uppercase">
                 <Sparkles size={14} className="text-teal-300 animate-pulse" /> Herne Bay · since {CLINIC.establishedYear}
               </span>
            </motion.div>
            
            {/* "Transformative." is the longest word here and at text-6xl it ran off
                the right edge of a 375px phone. Scaled from the viewport so the word
                always fits, capped at the old desktop size. */}
            <motion.h1 variants={fadeInUp} className="text-[clamp(2.5rem,8vw,8rem)] font-display font-medium tracking-tighter leading-[0.85] text-white mb-10 drop-shadow-2xl">
              Precise. Clinical. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500 animate-gradient-x drop-shadow-sm">Transformative.</span>
            </motion.h1>
            
            <motion.div variants={fadeInUp} className="relative inline-block">
               <p className="text-xl md:text-3xl text-slate-200 max-w-2xl leading-relaxed font-light border-l-[6px] border-teal-500 pl-8 drop-shadow-sm">
                 Osteopathy, acupuncture, massage, foot care and hypnotherapy in Herne Bay, from qualified practitioners. Our osteopaths are registered with the General Osteopathic Council.
               </p>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-center sm:items-start gap-6 pt-8"
          >
            <div className="w-full sm:w-auto flex flex-col items-center gap-2">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-inset calm-cta sm:whitespace-nowrap w-full sm:w-auto min-h-[4.5rem] px-12 py-6 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xl transition-all shadow-[0_0_40px_rgba(20,184,166,0.3)] hover:shadow-[0_0_60px_rgba(20,184,166,0.5)] hover:-translate-y-1.5 active:scale-[0.98] flex items-center justify-center gap-4 group cinematic-glow"
                aria-label="Book Assessment — opens our booking system in a new tab"
              >
                <Calendar size={22} className="group-hover:rotate-12 transition-transform" />
                Book Assessment
                <ExternalLink size={16} className="opacity-70" aria-hidden="true" />
              </a>
              <span className="text-[11px] text-slate-200 font-medium tracking-wide">
                Opens our secure booking system in a new tab
              </span>
            </div>
            <Link to="/treatments" className="sm:whitespace-nowrap w-full sm:w-auto min-h-[4.5rem] px-12 py-6 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/10 text-white font-bold text-xl transition-all hover:border-white/30 flex items-center justify-center gap-4 group/btn shadow-[0_8px_32px_0_rgba(255,255,255,0.05)]">
              Our Treatments <ChevronRight size={18} className="opacity-50 group-hover/btn:translate-x-1 group-hover/btn:opacity-100 transition-all" />
            </Link>
          </motion.div>
        </div>

        {/* Dynamic Light Trails Effect */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none overflow-hidden hidden lg:block mix-blend-screen">
           <div className="absolute top-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-teal-500/80 to-transparent blur-[2px] animate-pulse shadow-[0_0_20px_rgba(20,184,166,1)]"></div>
           <div className="absolute top-1/2 right-24 w-[2px] h-96 bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent blur-[4px] animate-pulse shadow-[0_0_40px_rgba(16,185,129,1)]" style={{ animationDelay: '1s' }}></div>
           <div className="absolute bottom-1/4 right-12 w-px h-48 bg-gradient-to-b from-transparent via-teal-400/60 to-transparent blur-[2px] animate-pulse shadow-[0_0_20px_rgba(45,212,191,1)]" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hidden sm:flex pointer-events-none"
        >
           <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-200">Scroll to Explore</span>
           <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
             <motion.div
                animate={calm ? { y: 0 } : { y: [0, 48] }}
                transition={calm ? STILL : { duration: 1.5, ease: "linear", repeat: Infinity }}
                className="w-full h-1/2 bg-teal-400 blur-[2px]"
             />
           </div>
        </motion.div>
      </section>

      {/* Quick Access Grid - Supreme Glassmorphism */}
      <motion.section 
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {[
          { label: "Book Online", icon: Calendar, href: BOOKING_URL, external: true, color: "bg-teal-700 border-teal-500 text-white shadow-[0_0_40px_rgba(20,184,166,0.2)]", sub: "Opens in a new tab", desc: "Book an appointment at the Herne Bay clinic.", hoverColor: "group-hover:bg-teal-800" },
          { label: "Our Treatments", icon: Stethoscope, path: "/treatments", color: "bg-slate-900 border-slate-700 text-white shadow-xl", sub: "What We Offer", desc: "Osteopathy, acupuncture, massage, foot care, hypnotherapy.", hoverColor: "group-hover:bg-slate-800" },
          { label: "Meet the Team", icon: Users, path: "/practitioners", color: "bg-white/95 backdrop-blur-3xl border-white/40 text-slate-900 shadow-premium", sub: "Who You Will See", desc: "Each practitioner's training and interests.", hoverColor: "group-hover:bg-white" },
          { label: "Recovery Tools", icon: Activity, path: "/dashboard", color: "bg-white/95 backdrop-blur-3xl border-white/40 text-slate-900 shadow-premium", sub: "A Preview", desc: "A look at the tools we are building.", hoverColor: "group-hover:bg-white" }
        ].map((action, i) => {
          const cardClass = cn(
            "p-8 rounded-[2.5rem] border transition-all duration-700 group flex flex-col justify-between min-h-64 h-full relative overflow-hidden block",
            action.color,
            action.hoverColor
          );
          const inner = (
            <>
               <div className="absolute inset-0 neural-grid opacity-[0.03] pointer-events-none mix-blend-screen mix-blend-lighten z-0"></div>
               {/* Animated sweep overlay */}
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
               
               <div className="relative z-10 flex flex-col h-full justify-between transform group-hover:translate-y-[-4px] transition-transform duration-500">
                 <div>
                   <div className={cn(
                     "w-14 h-14 rounded-[1.2rem] flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 duration-500 shadow-lg",
                     action.color.includes('bg-white') ? "bg-teal-50 text-teal-700 border border-teal-100/50" : "bg-white/10 text-white border border-white/20 backdrop-blur-md"
                   )}>
                     <action.icon size={28} aria-hidden="true" />
                   </div>
                   {/* h2, not h4: these four are the page's main choices and sit
                       directly under the h1. The classes set the size, so the
                       level change is invisible and only helps screen readers. */}
                   <h2 className="font-display font-bold text-2xl tracking-tight leading-tight mb-2 drop-shadow-sm">{action.label}</h2>
                   {/* Solid white, not 90%: on the teal card 90% white was 4.45:1,
                       a hair under the 4.5:1 floor. */}
                   <p className={cn("text-[11px] font-black uppercase tracking-[0.2em]", action.color.includes('bg-teal') || action.color.includes('bg-slate') ? "text-white" : "text-teal-700")}>{action.sub}</p>
                 </div>
                 {/*
                   * These cards are translucent, so the colour behind the text
                   * is the card blended with the dark page - rgb(159,162,170)
                   * for the pale ones - not the page and not white. Measured
                   * against that real backdrop, grey-500 came out at 1.86:1
                   * and the 60% white at 3.01:1, both well under the 4.5:1
                   * floor. Grey-800 gives 5.73:1 and 90% white 4.76:1 - but on the
                   * teal card 90% white measured 4.45:1, so the dark cards use
                   * solid white. The card now grows to hold the whole sentence
                   * (it used to be clipped to one line of "See what we treat,
                   * then") instead of cutting it off.
                   */}
                 <p className={cn("text-sm font-medium relative z-10 mt-4", action.color.includes('bg-white') ? "text-slate-800" : "text-white")}>{action.desc}</p>
               </div>
               
               {/* Background Decoration */}
               <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl group-hover:scale-[2] transition-transform duration-[1.5s] ease-out"></div>

               {/* The external (booking) card carries a new-tab mark at rest, so
                   a visitor can see it leaves the site before they tap it. */}
               {action.external && (
                 <span aria-hidden="true" className="absolute top-8 right-8 z-20 text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all">
                   <ExternalLink size={18} />
                 </span>
               )}
            </>
          );
          return (
            <motion.div key={i} variants={fadeInUp} className="h-full">
              {action.external ? (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                  aria-label={`${action.label} — opens our booking system in a new tab`}
                >
                  {inner}
                </a>
              ) : (
                <Link to={action.path!} className={cardClass}>
                  {inner}
                </Link>
              )}
            </motion.div>
          );
        })}
      </motion.section>

      {/* How treatment works. A calm dark panel, like "What we treat" below.
          The heading and the lead paragraph used to sit straight on the
          wallpaper behind a skewed pale polygon, so their ground ran from
          white to near-black down the page and measured 1.0:1 at worst. On a
          solid panel the ground never changes. The three steps are an ordered
          list sized by their own words (they were stretched to 540px with the
          text in the top half), with a connector between them on a wide screen
          and a visible "Step n" label everywhere. The big 01/02/03 are
          decoration only, hidden from screen readers. */}
      <section aria-labelledby="how-treatment-works" className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] bg-slate-950 text-white p-5 sm:p-12 xl:p-16 shadow-2xl holographic-border">
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 neural-grid opacity-20 mix-blend-screen"></div>
          <div className="absolute -left-40 -top-40 w-[560px] h-[560px] bg-teal-500/15 rounded-full blur-[160px]"></div>
          <div className="absolute -bottom-48 -right-32 w-[520px] h-[520px] bg-blue-600/10 rounded-full blur-[160px]"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-16 xl:items-end">
           <motion.div
             initial={{ opacity: 0, y: 24 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="xl:col-span-7 space-y-6"
           >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-200 rounded-full border border-teal-400/30">
                 <MousePointerClick size={14} aria-hidden="true" />
                 <span className="text-[11px] font-black uppercase tracking-[0.3em]">The CT6 Standard</span>
              </div>
              <h2 id="how-treatment-works" className="text-4xl sm:text-5xl xl:text-6xl font-display font-medium tracking-tight text-white leading-[1.1]">How <span className="underline decoration-teal-300 underline-offset-8">treatment</span> works.</h2>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, y: 24 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.1 }}
             className="xl:col-span-5 space-y-8"
           >
              <p className="text-lg sm:text-xl text-slate-300 font-light leading-relaxed">
                We look for what is actually causing the problem, treat that, and show you how to keep it settled — rather than easing the symptoms for a day.
              </p>
              {/* Resources holds the films, a written guide and common
                  questions. The full set of illustrated guides is on the
                  Gallery page, which the "Illustrated Guides" tile below
                  links to. */}
              <Link to="/resources" className="focus-inset inline-flex items-center gap-3 px-8 py-4 bg-white text-slate-950 hover:bg-teal-50 rounded-2xl text-xs font-black uppercase tracking-widest group shadow-xl shadow-slate-950/40 hover:-translate-y-1 transition-all">
                 Guides, films and answers <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
           </motion.div>
        </div>

        <ol role="list" className="relative z-10 mt-12 xl:mt-16 grid grid-cols-1 xl:grid-cols-3 gap-5 xl:gap-10 items-start">
           {[
             {
               step: "01",
               title: "Assessment",
               desc: "A full case history and a hands-on examination, to find what is actually behind the pain.",
               icon: ScanFace
             },
             {
               step: "02",
               title: "Treatment",
               desc: "Hands-on treatment matched to what the assessment found, with exercises that suit you.",
               icon: Zap
             },
             {
               step: "03",
               title: "Keeping It Settled",
               // "ensure the issue never returns" is a promise no clinician can
               // keep, and one a regulator would take a dim view of.
               desc: "Final stage work on the movement habits behind the problem, so you leave with a plan for keeping it settled.",
               icon: ShieldCheck
             }
           ].map((m, i, all) => (
             <motion.li
                key={m.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="group relative flex flex-col p-6 xl:p-8 rounded-[2rem] xl:rounded-[2.5rem] bg-slate-900/80 border border-slate-700/60 hover:border-teal-400/40 hover:bg-slate-900 transition-colors duration-500"
             >
                {/* Decoration: the big numeral sits in the bottom corner, clipped
                    to the card, and is hidden from screen readers. */}
                <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[inherit] pointer-events-none">
                   <div className="absolute -bottom-5 right-2 text-8xl font-display font-black text-white/5 group-hover:text-teal-300/10 transition-colors select-none tracking-tighter leading-none">{m.step}</div>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-4">
                   <div className="w-14 h-14 rounded-2xl bg-teal-500/15 text-teal-300 border border-teal-400/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                      <m.icon size={24} aria-hidden="true" />
                   </div>
                   <span className="text-[11px] font-black uppercase tracking-[0.25em] text-teal-300">Step {i + 1}</span>
                </div>
                <h3 className="relative z-10 mt-8 min-h-[2.6em] text-2xl font-bold text-white tracking-tight">{m.title}</h3>
                <div className="relative z-10 mt-4 w-6 h-1 bg-teal-400 rounded-full"></div>
                <p className="relative z-10 mt-4 text-base text-slate-300 leading-relaxed">{m.desc}</p>

                {/* A connector to the next step, where the cards sit side by side. */}
                {i < all.length - 1 && (
                  <span aria-hidden="true" className="hidden xl:flex absolute top-11 -right-9 z-20 w-8 h-8 items-center justify-center rounded-full bg-slate-950 border border-teal-400/40 text-teal-300">
                    <ChevronRight size={16} />
                  </span>
                )}
             </motion.li>
           ))}
        </ol>
      </section>

      {/* Real-Time Health Insights - Holographic Frame */}
      <section className="bg-white/95 backdrop-blur-3xl crystal-glass rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] p-6 sm:p-12 xl:p-16 shadow-[0_20px_60px_-15px_rgba(31,38,135,0.1)] border border-white/80 relative overflow-hidden holographic-border">
        <div className="absolute inset-0 neural-grid opacity-[0.03] pointer-events-none mix-blend-screen mix-blend-lighten z-0"></div>
        <div className="absolute -top-[50%] -left-[10%] w-[120%] h-[200%] bg-gradient-to-br from-teal-500/5 via-transparent to-blue-500/5 pointer-events-none z-0 transform -rotate-12 blur-3xl"></div>
        
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="xl:col-span-5 space-y-10 order-2 xl:order-1"
            >
                <div className="space-y-6">
                  <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-teal-50 text-teal-800 font-bold text-[11px] uppercase tracking-[0.3em] border border-teal-100 shadow-sm">
                    <TrendingUp size={16} /> At a Glance
                  </span>
                  <h2 className="text-5xl md:text-6xl font-display font-medium text-slate-900 tracking-tight leading-[1.1]">
                    The clinic, <br/> <span className="relative inline-block"><span className="relative z-10 text-slate-950">at a glance.</span><div className="absolute bottom-2 left-0 right-0 h-4 bg-teal-300/40 -z-0 -rotate-2"></div></span>
                  </h2>
                  <p className="text-xl text-slate-600 font-light leading-relaxed max-w-md drop-shadow-sm">
                    Qualified practitioners, genuine reviews, opening hours and where to find us — the essentials, before you book.
                  </p>
                </div>

                {/* Three plain figures, read from the data files. There used to
                    be three progress bars here, each animating to the SAME 90%
                    whatever the number (5.0, 56, 2012) in teal, emerald and blue
                    — a scale that does not exist, and two colours used nowhere
                    else on the site. Plain numerals are honest and quicker to
                    read. Values still come from REVIEWS_SOURCE and
                    CLINIC.establishedYear, never typed here, so this card cannot
                    drift from every other page. */}
                <div className="bg-white/95 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-sm">
                    <div className="grid grid-cols-3 gap-4 sm:gap-6">
                      {[
                        { label: "Google rating", value: REVIEWS_SOURCE.rating },
                        { label: "Reviews", value: String(REVIEWS_SOURCE.count) },
                        { label: "Practising since", value: String(CLINIC.establishedYear) }
                      ].map((stat, i) => (
                        <div key={i} className="flex flex-col">
                           <span className="font-display font-semibold text-slate-900 text-4xl sm:text-5xl leading-none tracking-tight tabular-nums">{stat.value}</span>
                           <span className="mt-3 text-[13px] font-bold uppercase tracking-[0.1em] text-slate-700 leading-snug">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 h-px w-full bg-gradient-to-r from-teal-500/50 via-slate-200 to-transparent"></div>
                </div>

                <Link to="/practitioners" className="focus-inset inline-flex items-center gap-4 bg-slate-950 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-teal-700 hover:-translate-y-1 transition-all shadow-[0_10px_30px_rgba(15,23,42,0.2)] group">
                    Meet the Practitioners <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                </Link>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="xl:col-span-7 order-1 xl:order-2 grid grid-cols-1 min-[480px]:grid-cols-2 gap-6 pb-8 xl:pb-0 relative"
            >
               {/* Decorative grid lines */}
               <div className="absolute inset-0 hidden min-[480px]:grid grid-cols-2 gap-6 pointer-events-none" aria-hidden="true">
                  <div className="border-r-2 border-b-2 border-slate-100 rounded-br-[3rem] w-full h-full opacity-50"></div>
                  <div className="border-b-2 border-slate-100 w-full h-full opacity-50"></div>
               </div>

               {[
                 { icon: Award, label: "Regulated", val: "GOsC Registered", desc: "General Osteopathic Council." },
                 { icon: ShieldCheck, label: "Insurance", val: "Check your policy", desc: "Many insurers cover osteopathy." },
                 { icon: Clock, label: "Open", val: "Mon–Sat", desc: `Weekdays ${CLINIC.openingHours[0].hours}, Saturday ${CLINIC.openingHours[1].hours}.` },
                 { icon: MapPin, label: "Location", val: CLINIC.address.town, desc: `${CLINIC.address.line1}, ${CLINIC.address.postcode}.` }
               ].map((item, i) => (
                 <div key={i} className="bg-white/95 backdrop-blur-sm border border-slate-100 p-6 sm:p-8 rounded-[2.5rem] hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] hover:border-teal-100 hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute -right-12 -top-12 w-32 h-32 bg-slate-50 rounded-full group-hover:scale-150 group-hover:bg-teal-50/50 transition-all duration-700 -z-10"></div>
                    <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-[1.2rem] shadow-sm flex items-center justify-center text-slate-800 mb-6 group-hover:scale-110 group-hover:bg-teal-700 group-hover:text-white transition-all duration-500 group-hover:border-transparent">
                      <item.icon size={26} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="text-[11px] font-black uppercase tracking-[0.25em] text-teal-800 mb-2">{item.label}</p>
                    <h3 className="font-display font-medium text-2xl text-slate-900 mb-2">{item.val}</h3>
                    <p className="text-sm text-slate-600 font-medium">{item.desc}</p>
                 </div>
               ))}
            </motion.div>
        </div>
        
        {/* Background Aura */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply"></div>
      </section>

      {/* Specialists Spotlight - Elevated. The heading block is a dark panel
          (its lead paragraph used to be grey on the wallpaper, 2.2:1), and
          "View Profile" is a solid pill rather than 10px grey text on the
          wallpaper (2.7:1). The photographs sit on a solid slate base so the
          chip and role over them are judged against a predictable ground. */}
      <section className="space-y-10 relative">
        <div className="absolute -left-32 top-1/2 w-[500px] h-[500px] bg-slate-100/50 rounded-full blur-[140px] -z-10 pointer-events-none"></div>

        <div className="relative z-10 overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] bg-slate-950 text-white p-6 sm:p-12 lg:p-16 shadow-2xl holographic-border">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute inset-0 neural-grid opacity-20 mix-blend-screen"></div>
              <div className="absolute -right-32 -top-32 w-[520px] h-[520px] bg-teal-500/15 rounded-full blur-[140px]"></div>
            </div>
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="space-y-6 max-w-3xl"
              >
                <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-teal-500/10 text-teal-200 border border-teal-400/30 rounded-full text-[11px] font-black uppercase tracking-[0.3em]">
                  <Users size={16} className="text-teal-300" aria-hidden="true" /> The Team
                </div>
                <h2 className="text-5xl sm:text-6xl font-display font-medium text-white tracking-tight leading-[1.05]">Meet the team.</h2>
                <p className="text-xl sm:text-2xl text-slate-300 font-light leading-relaxed">Qualified practitioners, each with their own specialism — from osteopathy to foot care. Our osteopaths are registered with the General Osteopathic Council.</p>
              </motion.div>
              <Link to="/practitioners" className="shrink-0 self-start lg:self-auto px-10 py-5 bg-white border border-white text-slate-950 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-teal-50 transition-all shadow-premium flex items-center gap-3 group">
                See all practitioners <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
              </Link>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {PRACTITIONERS.slice(0, 4).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
              className="group relative"
            >
               <Link to={`/practitioners/${p.id}`} className="block">
                  <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden mb-6 bg-slate-900 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.15)] group-hover:shadow-[0_25px_50px_-12px_rgba(20,184,166,0.3)] transition-all duration-700">
                      <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s] ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700"></div>

                      <div className="absolute bottom-8 left-8 right-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                         {/* The first specialism the clinic publishes for this
                           * person. This chip used to glue the first word of the
                           * role to "Specialist", inventing titles nobody holds
                           * ("Principal Specialist", "Foot Specialist"). Solid
                           * dark and 11px, so it reads on any photograph. */}
                         <div className="px-3 py-1.5 bg-slate-950/90 border border-teal-300/30 text-[11px] font-black uppercase tracking-wider rounded-xl inline-block mb-3 shadow-lg">
                            <span className="text-teal-200">{p.specialisations?.[0] ?? p.role}</span>
                         </div>
                         <h3 className="text-3xl font-display font-medium text-white mb-2">{p.name}</h3>
                         <p className="text-[11px] text-slate-200 font-bold uppercase tracking-[0.15em] leading-snug">{p.role}</p>
                      </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                     <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-950 border border-white/10 text-[11px] font-black text-white uppercase tracking-widest group-hover:bg-teal-700 transition-colors duration-500">View Profile</span>
                     <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 -rotate-45 group-hover:rotate-0">
                        <ArrowRight size={16} aria-hidden="true" />
                     </div>
                  </div>
               </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Advanced Treatment Modules - Dark Cinematic. The panel's side padding
          was 96px, which left each of the four cards about 130px of text
          column beside its photograph: "OR CALL 01227 366473" and "MONDAY TO
          SATURDAY" were cut off at the card edge. The photograph now sits on
          top of the card and the facts wrap to the card's own width. */}
      <section className="bg-slate-950 rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] p-5 sm:p-12 lg:p-16 text-white relative overflow-hidden holographic-border shadow-2xl">
        {/* Animated Background Layers */}
        <div className="absolute inset-0 z-0 opacity-30">
           <div className="absolute inset-0 neural-grid opacity-40 mix-blend-screen pointer-events-none"></div>
           <motion.div
             animate={calm ? { scale: 1, opacity: 0.3 } : { scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
             transition={calm ? STILL : { duration: 15, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-1/2 left-1/4 w-[1000px] h-[1000px] bg-teal-500/20 rounded-full blur-[200px]"
           />
           <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[160px]"></div>
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10">
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="max-w-4xl mb-16 space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-teal-500/10 backdrop-blur-md rounded-full border border-teal-500/20 text-teal-300 text-[11px] font-black uppercase tracking-[0.4em] shadow-[0_0_20px_rgba(20,184,166,0.15)]">
              <Activity size={16} className="animate-pulse" /> What we treat
            </div>
            {/* Was "Engineered for Your Total Structural Resilience." —
                engineering jargon that also implied an outcome. The brand
                hero line at the top of the page is unchanged. */}
            <h2 className="text-6xl md:text-8xl font-display font-medium leading-[0.9] tracking-tighter drop-shadow-lg">
              Find the treatment <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-300">that suits you</span>.
            </h2>
            <p className="text-2xl text-slate-300 font-light leading-relaxed max-w-2xl border-l-4 border-teal-500/30 pl-6">
              From acute back pain to sports injuries, treatment is matched to what is
              actually causing the problem — assessed on the day, adjusted as you improve.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TREATMENTS.slice(0, 4).map((t, i) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="group relative flex flex-col bg-slate-900/40 backdrop-blur-2xl border border-slate-700/50 rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden hover:bg-slate-800/80 hover:border-teal-500/30 transition-all duration-700 shadow-lg hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              >
                  <div className="h-44 sm:h-52 overflow-hidden shrink-0 relative">
                      <div className="absolute inset-0 bg-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-overlay z-10"></div>
                      <img src={t.image} alt={t.title} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                  </div>
                  <div className="p-6 sm:p-10 space-y-6 flex-1 flex flex-col justify-between relative z-20 min-w-0">
                      <div>
                          <div className="flex justify-between items-start gap-3 mb-4">
                             <h3 className="min-w-0 text-2xl sm:text-3xl font-display font-medium text-white group-hover:text-teal-400 transition-colors tracking-tight">{t.title}</h3>
                             {/* Was "Module 1" - software language. Now says
                                 where this sits in the full list of treatments. */}
                             <span className="shrink-0 px-3 py-1 bg-slate-950/50 rounded-lg text-teal-300 text-[11px] font-black uppercase tracking-[0.2em] border border-slate-800 shadow-inner"><span className="sr-only">Treatment </span>{i + 1} of {TREATMENTS.length}</span>
                          </div>
                          <p className="text-slate-400 text-sm font-light leading-relaxed mb-6 group-hover:text-slate-300 transition-colors">{t.desc}</p>
                          {/* These used to tick off "Clinical Assessment",
                            * "Targeted Rehab", "Digital Plan" and "Support Hub"
                            * on every card, massages included. There is no
                            * digital plan or support hub, and rehab is not what
                            * a relaxing massage offers. What is listed now is
                            * true of every treatment, read from the clinic's
                            * own details. */}
                          {/* Sentence case at 13px, one fact per row below sm and
                              two columns above, so the phone number and opening
                              days — the facts a patient scrolls here for — are no
                              longer 10px tracked caps clipped at the card edge. */}
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pb-2">
                             {TREATMENT_FACTS.map((item, idx) => (
                               <li key={idx} className="flex items-start gap-2.5 text-[13px] font-medium text-slate-200 leading-snug">
                                  <item.icon size={14} className="shrink-0 mt-0.5 text-teal-400" aria-hidden="true" /> <span className="min-w-0">{item.text}</span>
                               </li>
                             ))}
                          </ul>
                      </div>
                      <Link to={`/treatments/${t.id}`} className="mt-6 inline-flex items-center justify-between w-full p-4 bg-white/5 rounded-2xl border border-white/5 text-xs font-black uppercase tracking-widest text-white group-hover:bg-teal-500 group-hover:text-slate-950 group-hover:border-teal-400 transition-all duration-500">
                        <span>Read about this treatment</span>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-slate-950 group-hover:text-teal-400 transition-colors">
                            <ArrowRight size={14} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                        </div>
                      </Link>
                  </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 pt-12 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-6">
             <div className="flex items-center gap-10 p-6 bg-slate-900/50 rounded-[2.5rem] border border-slate-800/50 backdrop-blur-md">
                <div className="flex -space-x-4">
                   {/* Each face looked clickable and went nowhere; now each
                       opens that practitioner's profile. */}
                   {PRACTITIONERS.slice(0, 5).map((p) => (
                     <Link key={p.id} to={`/practitioners/${p.id}`} aria-label={p.name} className="relative rounded-full hover:scale-110 hover:z-10 focus-visible:z-10 transition-transform">
                       <img src={p.image} alt="" loading="lazy" decoding="async" width={56} height={56} className="block w-14 h-14 rounded-full border-2 border-slate-900 object-cover shadow-xl" />
                     </Link>
                   ))}
                </div>
                <div className="pr-6">
                   <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">One team</p>
                   <p className="text-xs text-slate-300 font-light tracking-wide">{PRACTITIONERS.length} practitioners, all at the Herne Bay clinic.</p>
                </div>
             </div>
             <Link to="/treatments" className="px-10 py-6 bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 text-white font-black uppercase tracking-[0.2em] text-sm rounded-[2rem] hover:bg-white hover:text-slate-950 transition-all shadow-xl shadow-slate-950/50 active:scale-95 leading-snug flex items-center gap-4 group">
                Browse Full Clinical Menu <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
             </Link>
          </div>
        </div>
      </section>

      {/* Patient Education & Resources. A light panel like "At a glance": the
          heading, its teal highlight and the lead paragraph used to sit on the
          wallpaper (the highlight at 1.7:1, the paragraph at 2.7:1), and the
          pale tiles below had nothing to stand out against. The four tiles
          now run across the full width of the panel as their own row, so
          each one has room for its words (they were squeezed to ~220px beside
          the heading, five lines of text apiece). */}
      <section className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] bg-white text-slate-900 p-6 sm:p-12 lg:p-16 shadow-[0_20px_60px_-15px_rgba(31,38,135,0.12)] border border-white/80 holographic-border">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[140px]"></div>
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-teal-300/15 rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
            <div className="space-y-8">
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[11px] uppercase tracking-[0.3em] shadow-sm">
                  <BookOpen size={16} className="text-teal-700" aria-hidden="true" /> Guides & films
                </div>
                {/* Sized so "what's going on." always fits on ONE line in its column
                    (it needs ~6.8px of width per px of type): at 375px and at a
                    1280px window it used to wrap, leaving "on." alone with the
                    underline stranded beneath it. */}
                <h2 className="text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[3.25rem] 2xl:text-6xl font-display font-medium text-slate-900 leading-[1.05] tracking-tight">
                  Understand <br/>
                  <span className="relative">
                    <span className="relative z-10 text-teal-700">what's going on</span>
                    <svg aria-hidden="true" className="absolute w-full h-4 -bottom-1 left-0 text-teal-200 -z-0" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 10 Q50 20 100 10" fill="none" stroke="currentColor" strokeWidth="8"/></svg>
                  </span>.
                </h2>
                <p className="text-xl sm:text-2xl text-slate-600 font-light leading-relaxed max-w-xl">
                  Understanding what is going on helps. Watch, read and look things up at home — free, and at your own pace.
                </p>
            </div>

            <Link to="/resources" className="inline-flex items-center gap-4 px-10 py-5 bg-slate-900 hover:bg-teal-700 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all shadow-xl hover:-translate-y-1 group">
              Guides, films and answers <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" aria-hidden="true" />
            </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative flex items-center justify-center"
        >
           {/* The review sits on a clean dark glass card with a large decorative
             * quotation mark. It used to float over the clinic's emblem
             * artwork, which showed as two repeated logos above the quote. It
             * was also a stock photo of masked surgeons before that, captioned
             * "Specialist Consulting", with a real patient's review over it -
             * as if that were the patient, or the clinic. An osteopathy and
             * massage clinic does not do surgery. */}
           <motion.figure
             animate={calm ? { y: 0 } : { y: [0, -8, 0] }}
             transition={calm ? STILL : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
             className="relative w-full max-w-xl overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] bg-gradient-to-br from-slate-800 via-slate-900 to-teal-950 border border-white/10 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.55)] p-8 sm:p-12"
           >
              <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-teal-400/15 rounded-full blur-[80px]"></div>
                <div className="absolute -left-16 -bottom-20 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]"></div>
              </div>

              <div className="relative z-10 flex items-start justify-between gap-4">
                 <span aria-hidden="true" className="block h-14 text-[8rem] leading-[0.85] font-display font-black text-teal-400/60 select-none">“</span>
                 <div className="flex items-center gap-2 pt-1" role="img" aria-label={`Google rating ${REVIEWS_SOURCE.rating} out of 5 from ${REVIEWS_SOURCE.count} reviews`}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-amber-400 fill-amber-400 drop-shadow-md" aria-hidden="true" />)}
                 </div>
              </div>

              {/* A real Google review. This card used to carry a quote from
                  "Richard James, Post-Operative Rehab" — a patient who does
                  not exist, praising the software rather than the treatment.
                  Inventing a testimonial for a healthcare practice is not a
                  placeholder, it is a false claim, so it is sourced now and
                  links out to the listing it came from. */}
              <blockquote className="relative z-10 mt-6">
                <p className="text-white text-xl sm:text-2xl font-display font-medium leading-relaxed">
                  “{REVIEWS[6].quote}”
                </p>
              </blockquote>
              <figcaption className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center gap-4">
                 <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 border-2 border-white/40 flex items-center justify-center text-slate-950 font-black text-sm shadow-lg">
                    {REVIEWS[6].author.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                 </div>
                 <div>
                    <p className="text-white text-base font-bold">{REVIEWS[6].author}</p>
                    <a
                      href={REVIEWS_SOURCE.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-300 hover:text-teal-200 text-[11px] font-black uppercase tracking-[0.2em] mt-0.5 inline-flex items-center gap-1.5 transition-colors"
                    >
                      {REVIEWS_SOURCE.label} <ExternalLink size={11} aria-hidden="true" />
                    </a>
                 </div>
              </figcaption>
           </motion.figure>
        </motion.div>
        </div>

        <div className="relative z-10 mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
           {/* The first two open the page they describe. The last two have
               no page of their own, so they no longer lift or show a hand
               cursor - they used to look clickable and do nothing. Counts
               are read from the data, never typed. */}
           {[
             { icon: Video, title: "Short Films", count: `${VIDEOS.length} films`, desc: "What osteopaths do, and the treatments on offer.", path: "/resources" },
             { icon: FileText, title: 'Illustrated Guides', count: `${GALLERY_IMAGES.length} illustrated guides`, desc: "Illustrated guides to common problems, like sciatica.", path: "/gallery" },
             { icon: Stethoscope, title: "Self-Care Advice", count: "From your practitioner", desc: "What to do between appointments, shown to you in clinic." },
             { icon: Smartphone, title: "Works on Your Phone", count: "Any device", desc: "The guides, films and answers above, wherever you are." }
           ].map((item, i) => {
             const linked = !!item.path;
             const body = (
               <>
                <div className={cn("shrink-0 w-14 h-14 rounded-[1.2rem] bg-white flex items-center justify-center text-teal-700 shadow-sm border border-teal-100 transition-all duration-500", linked && "group-hover:bg-teal-700 group-hover:text-white")}>
                  <item.icon size={26} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className={cn("font-bold text-[17px] text-slate-900 transition-colors tracking-tight", linked && "group-hover:text-teal-700")}>{item.title}</h3>
                  <div className="flex items-center gap-2 mb-1.5">
                     <div className="shrink-0 w-1 h-1 rounded-full bg-teal-600"></div>
                     <p className="text-[11px] font-black text-teal-800 uppercase tracking-[0.15em] whitespace-nowrap">{item.count}</p>
                  </div>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{item.desc}</p>
                </div>
               </>
             );
             return linked ? (
               <motion.div key={i} whileHover={{ y: -5 }} className="h-full">
                 <Link
                   to={item.path!}
                   className="relative flex flex-col gap-5 group p-6 rounded-3xl bg-slate-50 hover:bg-white border border-slate-200/70 hover:border-teal-200 hover:shadow-md transition-all h-full"
                 >
                   {body}
                   {/* Only the linked tiles carry this arrow, so a visitor can
                       see at rest which tiles open a page and which are plain
                       information. */}
                   <span aria-hidden="true" className="absolute top-5 right-5 text-teal-700 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                     <ArrowRight size={18} />
                   </span>
                 </Link>
               </motion.div>
             ) : (
               <div key={i} className="flex flex-col gap-5 p-6 rounded-3xl bg-slate-50 border border-slate-200/70">
                 {body}
               </div>
             );
           })}
        </div>
      </section>

      {/* Clinic Locations & Contact - Premium Layout. "Where to find us" is a
          light panel: its heading and lead paragraph used to sit on a pale
          fade over the wallpaper (the heading at 1.4:1, the paragraph at
          1.0:1), and the one clinic card filled half the row and left the
          other half empty. Now the words sit beside the card. */}
      <section id="contact" className="space-y-16 relative">
        <div className="relative overflow-hidden rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] bg-white text-slate-900 p-6 sm:p-12 lg:p-16 shadow-[0_20px_60px_-15px_rgba(31,38,135,0.12)] border border-white/80 holographic-border">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-32 -left-24 w-[480px] h-[480px] bg-teal-300/15 rounded-full blur-[120px]"></div>
            <div className="absolute -bottom-40 -right-24 w-[520px] h-[520px] bg-blue-400/10 rounded-full blur-[140px]"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-16 items-center">
            <div className="xl:col-span-5 text-center xl:text-left space-y-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-slate-700 font-bold text-xs uppercase tracking-[0.4em] shadow-sm">
                  <MapPin size={16} className="text-teal-700" aria-hidden="true" /> Clinical Reach
                </span>
                <h2 className="text-5xl md:text-6xl font-display font-medium text-slate-900 tracking-tight leading-tight">Where to <br/>find us.</h2>
                <p className="text-xl text-slate-600 font-light leading-relaxed max-w-md mx-auto xl:mx-0 text-balance">
                  One clinic, on the High Street in Herne Bay.
                </p>
            </div>

            <div className="xl:col-span-7 grid grid-cols-1 gap-8">
            {[
              {
                id: "herne-bay",
                location: `${CLINIC.address.town} (${CLINIC.address.postcode.split(' ')[0]})`,
                address: `${CLINIC.address.line1}, ${CLINIC.address.postcode}`,
                mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${CLINIC.address.line1} ${CLINIC.address.town} ${CLINIC.address.postcode}`)}`,
                phone: CLINIC.telephone,
                features: ["Osteopathy", "Acupuncture", "Sports Massage", "Foot Care", "Hypnotherapy"]
              }
            ].map((clinic, i) => (
              <motion.div
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.2 }}
                 className="isolate bg-slate-50 border border-slate-200 rounded-[2.5rem] sm:rounded-[3rem] p-6 sm:p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[0_30px_60px_-15px_rgba(20,184,166,0.18)] hover:border-teal-200 transition-all duration-500 group relative overflow-hidden"
              >
                  <div className="absolute -right-24 -top-24 w-64 h-64 bg-white rounded-full group-hover:scale-[2] group-hover:bg-teal-50 transition-transform duration-[1.5s] -z-10 ease-out"></div>

                  <div className="flex justify-between items-start mb-8">
                      <div className="w-20 h-20 rounded-[2rem] bg-slate-900 text-white flex items-center justify-center group-hover:bg-teal-700 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl border-4 border-white">
                          <MapPin size={32} aria-hidden="true" />
                      </div>
                      <span className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-[11px] font-black uppercase tracking-[0.2em] rounded-full shadow-sm">Our Clinic</span>
                  </div>
                  <h3 className="text-3xl font-display font-medium text-slate-900 mb-3 tracking-tight">{clinic.location}</h3>
                  {/* The address opens the clinic's place on Google Maps, and the
                      number below dials it — both large enough to tap. */}
                  <a
                    href={clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-inset inline-flex w-fit items-center gap-2 min-h-11 text-slate-600 hover:text-teal-700 font-medium text-lg mb-8 transition-colors"
                  >
                    {clinic.address}
                    <ExternalLink size={14} className="shrink-0 opacity-60" aria-hidden="true" />
                  </a>

                  <div className="space-y-5 mb-10 p-6 bg-white rounded-[2rem] border border-slate-200">
                      <div className="flex items-start gap-4 text-base text-slate-700 font-medium">
                          <div className="p-2 bg-slate-50 rounded-xl shadow-sm shrink-0"><Clock size={18} className="text-teal-700" aria-hidden="true" /></div>
                          <ul className="flex-1 space-y-1.5">
                            {CLINIC.openingHours.map((s) => (
                              <li key={s.days} className="flex justify-between gap-4">
                                <span>{s.days}</span>
                                <span className="font-semibold text-slate-900">{s.hours}</span>
                              </li>
                            ))}
                          </ul>
                      </div>
                      <div className="flex items-center gap-4 text-base text-slate-900 font-bold">
                          <div className="p-2 bg-slate-50 rounded-xl shadow-sm shrink-0"><Phone size={18} className="text-teal-700" aria-hidden="true" /></div>
                          <a
                            href={`tel:${CLINIC.telephoneLink}`}
                            className="focus-inset inline-flex items-center min-h-11 hover:text-teal-700 transition-colors"
                            aria-label={`Call the clinic on ${clinic.phone}`}
                          >
                            {clinic.phone}
                          </a>
                      </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 px-2">
                      {clinic.features.map((f, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-xs font-black text-slate-700 uppercase tracking-widest">
                            <CheckCircle2 size={14} className="text-teal-600 shrink-0" aria-hidden="true" /> {f}
                        </div>
                      ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                    {/* Said "Dialing … clinical intake" and dialled nothing. */}
                    <Link
                      to="/contact"
                      className="flex-1 py-5 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-bold uppercase tracking-widest text-base transition-all shadow-[0_10px_20px_rgba(20,184,166,0.2)] hover:-translate-y-1 flex items-center justify-center gap-3 group/btn"
                    >
                      Contact Us <Phone size={16} className="group-hover/btn:rotate-12 transition-transform" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/locations"
                      className="flex-1 py-5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-900 rounded-2xl font-bold uppercase tracking-widest text-base transition-all flex items-center justify-center gap-3 group/btn"
                    >
                      Full Details <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
              </motion.div>
            ))}
            </div>
          </div>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-slate-950 rounded-[2.5rem] sm:rounded-[3rem] lg:rounded-[4rem] p-6 sm:p-12 xl:p-20 grid grid-cols-1 xl:grid-cols-12 items-center gap-10 xl:gap-16 relative overflow-hidden border border-slate-800 shadow-2xl holographic-border"
        >
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 neural-grid opacity-20 mix-blend-screen pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3"></div>
            </div>

            <div className="relative z-10 space-y-10 xl:col-span-7">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-300 font-black text-[11px] uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(20,184,166,0.1)]">
                   <MessageSquare size={14} aria-hidden="true" /> Not Sure Yet?
                </div>
                <h3 className="text-5xl md:text-6xl font-display font-medium text-white leading-[1.05] tracking-tight">Talk to us first.</h3>
                <p className="text-xl text-slate-300 font-light leading-relaxed">
                  Not sure which treatment you need, or whether we can help? Ask us before you book — a quick question is always welcome.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                    <Link to="/contact" className="focus-inset bg-white text-slate-950 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest border border-transparent hover:bg-teal-50 transition-all flex items-center gap-3 shadow-xl hover:-translate-y-1">
                       Ask us a question <MessageSquare size={18} className="text-teal-700" aria-hidden="true" />
                    </Link>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white hover:text-slate-950 hover:border-white transition-all shadow-lg flex items-center gap-3 hover:-translate-y-1"
                      aria-label="Book an appointment — opens our booking system in a new tab"
                    >
                       Book an Appointment <Calendar size={18} aria-hidden="true" />
                    </a>
                </div>
            </div>
            {/* The picture is a stock photograph and says nothing about the clinic,
              * so it stays decorative (empty alt). It used to be a small, grey,
              * 70%-opacity thumbnail squeezed to about 170px wide. It now takes
              * its share of the panel, in colour with a teal wash, and carries
              * a solid caption with the clinic's real number so it has a job. */}
            <div className="relative z-10 xl:col-span-5">
                <div className="relative aspect-[4/5] sm:aspect-[5/4] xl:aspect-[4/5] w-full max-w-md mx-auto xl:max-w-none rounded-[2rem] sm:rounded-[3rem] overflow-hidden bg-slate-900 shadow-[0_30px_70px_rgba(0,0,0,0.55)] border border-white/15 ring-1 ring-teal-400/25 group">
                    <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover opacity-90 saturate-[0.85] group-hover:saturate-100 group-hover:scale-105 transition-all duration-1000 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-700/40 via-transparent to-slate-950/50"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent"></div>
                    <div className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6 flex items-center gap-4 p-3 sm:p-4 rounded-2xl bg-slate-950/90 border border-white/15 shadow-xl">
                        <div className="shrink-0 w-11 h-11 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300">
                            <Phone size={20} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-300">Prefer to talk?</p>
                            <a href={`tel:${CLINIC.telephoneLink}`} className="focus-inset text-white text-lg font-bold hover:text-teal-200 transition-colors inline-flex items-center min-h-[44px]">{CLINIC.telephone}</a>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
      </section>

      {/* Supreme CTA Banner - Final Masterpiece */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative rounded-[5rem] overflow-hidden p-12 sm:p-24 lg:p-32 text-center bg-slate-950 border border-slate-800 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] group holographic-border"
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950">
           <div className="absolute inset-0 opacity-[0.15] noise-tile mix-blend-overlay"></div>
           <div className="absolute inset-0 neural-grid opacity-[0.15] mix-blend-screen pointer-events-none"></div>
           
           {/* Animated glowing orbs */}
           <motion.div
             animate={calm ? { x: 0, y: 0, scale: 1 } : { x: [0, 50, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
             transition={calm ? STILL : { duration: 15, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -top-48 -right-48 w-[800px] h-[800px] bg-teal-600/20 rounded-full blur-[180px]"
           />
           <motion.div
             animate={calm ? { x: 0, y: 0, scale: 1 } : { x: [0, -50, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
             transition={calm ? STILL : { duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
             className="absolute -bottom-48 -left-48 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[160px]"
           />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-16">
          <div className="space-y-10">
              <span className="inline-flex items-center gap-3 px-8 py-3 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 text-teal-300 text-[11px] font-black uppercase tracking-[0.4em] shadow-[0_0_30px_rgba(20,184,166,0.15)]">
                 <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></div> Book When You Are Ready
              </span>
              <h2 className="text-6xl md:text-8xl lg:text-[7rem] font-display font-medium text-white tracking-tighter leading-[0.85] drop-shadow-2xl">
                Ready when <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-300 to-teal-500 animate-gradient-x drop-shadow-sm">you are.</span>
              </h2>
              <p className="text-2xl lg:text-3xl text-slate-300 mx-auto font-light leading-relaxed max-w-3xl drop-shadow-md">
                Book an assessment at the clinic on Herne Bay High Street, and find out what is actually going on.
              </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-6">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto h-24 px-16 bg-teal-500 text-slate-950 rounded-[3rem] font-black text-xl uppercase tracking-widest shadow-[0_0_60px_rgba(20,184,166,0.3)] hover:shadow-[0_0_80px_rgba(20,184,166,0.5)] hover:bg-teal-400 hover:-translate-y-2 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-5 border border-teal-300/50"
              aria-label="Book an appointment — opens our booking system in a new tab"
            >
              Book an appointment <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
            </a>
            <Link to="/contact" className="w-full sm:w-auto h-24 px-14 bg-white/5 backdrop-blur-3xl text-white border border-white/15 hover:border-white/30 rounded-[3rem] font-bold text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-5 group shadow-2xl hover:-translate-y-1">
              Talk to us first <MessageSquare size={26} className="text-teal-400 group-hover:rotate-12 transition-transform opacity-80 group-hover:opacity-100" />
            </Link>
          </div>

          <div className="pt-16 flex flex-col sm:flex-row items-center justify-center gap-12 lg:gap-20 border-t border-white/10">
             <div className="flex flex-col items-center gap-3">
                {/* Read from the clinic's own hours. This used to be typed as
                  * "08:00 - 20:00, Mon - Fri" and left out Saturday morning. */}
                <span className="text-white font-display font-medium text-3xl tracking-tight">{CLINIC.openingHours[0].hours}</span>
                <span className="text-teal-300 text-[11px] uppercase tracking-[0.25em] font-black text-center">{CLINIC.openingHours[0].days} · {CLINIC.openingHours[1].days} {CLINIC.openingHours[1].hours}</span>
             </div>
             <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
             <div className="flex flex-col items-center gap-3">
                <span className="text-white font-display font-medium text-3xl tracking-tight">{CLINIC.address.postcode}</span>
                <span className="text-teal-300 text-[11px] uppercase tracking-[0.25em] font-black">{CLINIC.address.town} {CLINIC.address.line1.replace(/^\d+\s/, "")}</span>
             </div>
             <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
             <div className="flex flex-col items-center gap-3">
                <span className="text-white font-display font-medium text-3xl tracking-tight">GOsC</span>
                <span className="text-teal-300 text-[11px] uppercase tracking-[0.25em] font-black">Registered Osteopaths</span>
             </div>
          </div>
        </div>
      </motion.section>

    </div>
  );
}
