import BodyStage from '../components/BodyStage';
import SlowBreath from '../components/SlowBreath';
import { useCalm } from '../hooks/useCalm';
import type { BodyPlace } from '../data/painMap';
import { BODY_CREDIT } from '../constants';
import type { BodyView } from '../lib/bodyEngine';
import PageTop from '../components/PageTop';
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  TrendingUp, 
  CalendarCheck, 
  Target, 
  Award, 
  Clock, 
  ShieldCheck, 
  ChevronRight, 
  Zap, 
  CheckCircle2, 
  Sliders, 
  AlertTriangle, 
  Stethoscope, 
  HeartPulse,
  Cpu,
  RefreshCw, 
  Terminal,
  Printer,
  Info,
  Brain,
  Sparkles,
  ClipboardList,
  Copy
} from 'lucide-react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Area, 
  AreaChart 
} from 'recharts';
import { cn } from '../lib/utils';
import { useAnalytics } from '../context/AnalyticsContext';
import { useToast } from '../components/ToastSystem';
import { CLINIC } from '../data/clinic';
import { PRACTITIONERS } from '../data';
import { BOOKING_URL } from '../constants';
import { GALLERY_IMAGES } from '../data/images';
import { VIDEOS } from '../data/resources';
import StageDialog, { STAGE_TITLES } from '../components/StageDialog';
import VisitSheet, { VISIT_PRINT_CSS, visitSheetText, type VisitSheetData } from '../components/VisitSheet';

const URGENT_ADVICE = 'If pain is severe or getting worse, or comes with numbness, weakness or a fever, call the clinic or NHS 111 rather than waiting for your next visit.';

interface AuditData {
  overallHealth: number;
  architecturalInsights: string[];
  nextStepRoadmap: string[];
  upgradeReview: string;
}

const NECK_VIEW: BodyView = { at: [0, 9.1, 0.6], tall: 12, yaw: -0.75 };
// The figure's chin meets its chest at about 52 degrees; the rest of a full look down comes from the back, which stays still here.
const NOD = 0.65;
const NECK: readonly BodyPlace[] = ['neck'];

export default function DashboardPage() {
  const calm = useCalm();
  const { trackClick } = useAnalytics();
  const { showToast } = useToast();

  // Daily Exercise Tracking State
  const [exercises, setExercises] = useState([
    { id: 'ex1', title: 'Cervical Retraction (Isometric)', sets: '3 sets of 10s', completed: false },
    { id: 'ex2', title: 'Levator Scapulae Active Soft Stretch', sets: '2 sets of 30s', completed: false },
    { id: 'ex3', title: 'Thoracic Extension mobilisation', sets: '12 slow reps', completed: false },
    { id: 'ex4', title: 'Decompression Breathwork Cycle', sets: '5 slow minutes', completed: false },
  ]);

  /*
   * The sample chart. Eight weeks of an EXAMPLE neck recovery, not anyone's
   * record. Ticking the practice checklist moves the last week, so a visitor
   * can see how a chart like this works. Week 8 starts at its no-ticks values
   * (it used to start higher, so the first tick made the numbers WORSE while
   * a toast announced progress). Derived from the checklist, not stored, so
   * resetting the checklist resets the chart too.
   */
  const completedCount = exercises.filter(ex => ex.completed).length;
  const chartData = useMemo(() => {
    const weeks = [
      { week: 'Wk 1', painLevel: 8, mobility: 30, strength: 25 },
      { week: 'Wk 2', painLevel: 6, mobility: 45, strength: 35 },
      { week: 'Wk 3', painLevel: 5, mobility: 55, strength: 45 },
      { week: 'Wk 4', painLevel: 4, mobility: 65, strength: 55 },
      { week: 'Wk 5', painLevel: 3, mobility: 75, strength: 65 },
      { week: 'Wk 6', painLevel: 2, mobility: 85, strength: 75 },
      { week: 'Wk 7', painLevel: 1, mobility: 90, strength: 85 },
      { week: 'Wk 8', painLevel: 1, mobility: 92, strength: 90 },
    ];
    const last = weeks.length - 1;
    weeks[last] = {
      ...weeks[last],
      mobility: Math.min(92 + completedCount * 2, 100),
      strength: Math.min(90 + completedCount * 2, 100),
      painLevel: completedCount > 2 ? 0 : 1,
    };
    return weeks;
  }, [completedCount]);

  // Biomechanical ROM Simulator States
  const [romNeckFlexion, setRomNeckFlexion] = useState(65); // degrees (optimal ~45-80)
  const [romNeckRotation, setRomNeckRotation] = useState(55); // degrees (optimal ~70-90)
  const [painLevel, setPainLevel] = useState(4); // 0-10 scale
  /* Which sliders the visitor has really moved. Until then the position is only
     where the slider happens to start, never shown or printed as their reading. */
  const UNTOUCHED = { down: false, turn: false, pain: false };
  const [touched, setTouched] = useState(UNTOUCHED);
  const [figureMoves, setFigureMoves] = useState(false); // not on a device that shows its still picture
  const touch = (which: 'down' | 'turn' | 'pain') => setTouched((t) => (t[which] ? t : { ...t, [which]: true }));
  const allTouched = touched.down && touched.turn && touched.pain;
  const mine = {
    down: touched.down ? romNeckFlexion : null,
    turn: touched.turn ? romNeckRotation : null,
    pain: touched.pain ? painLevel : null,
  };
  /*
   * A finger that lands on a slider while scrolling moves it before the browser
   * takes the gesture for scrolling. That was never a reading, so it is undone.
   */
  const before = useRef<{ value: number; set: boolean } | null>(null);
  const slides = (which: 'down' | 'turn' | 'pain', value: number, set: (value: number) => void) => ({
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => { set(Number(e.target.value)); touch(which); },
    onPointerDown: () => { before.current = { value, set: touched[which] }; },
    onPointerUp: () => { before.current = null; touch(which); },
    onPointerCancel: () => {
      const was = before.current;
      before.current = null;
      if (!was) return;
      set(was.value);
      setTouched((t) => ({ ...t, [which]: was.set }));
    },
  });
  const clearReadings = () => {
    setRomNeckFlexion(65);
    setRomNeckRotation(55);
    setPainLevel(4);
    setTouched(UNTOUCHED);
    setSaid('Your readings are cleared.');
    // The button that was pressed has just gone, so the keyboard goes back to the first slider.
    document.getElementById('neck-looking-down')?.focus();
  };

  // UPGRADE 1: Interactive Milestone States
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);
  // One steady function: the pop-up's Back button hangs on it.
  const closeMilestone = useCallback(() => setSelectedMilestone(null), []);

  // UPGRADE 5: Sound Synthesizer function
  const playAcousticPing = useCallback((freq: number, duration: number, type: 'sine' | 'square' | 'triangle' | 'sawtooth' = 'sine') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio playback blocked by browser policy — fail silently
    }
  }, []);

  /*
   * THE VISIT SHEET. State holds only the date it was made and the patient's
   * own words. Readings and ticks are always read live, so the sheet on screen,
   * the printed one and the copied note cannot say different things.
   */
  const [sheetDate, setSheetDate] = useState<string | null>(null);
  const [words, setWords] = useState('');
  const [tidy, setTidy] = useState(false);
  const [copied, setCopied] = useState(false);
  // What a screen reader hears when the result is already beside the button.
  const [said, setSaid] = useState('');
  const sheetTitle = React.useRef<HTMLHeadingElement>(null);
  const makeButton = React.useRef<HTMLButtonElement>(null);
  const [showSheet, setShowSheet] = useState(0);
  // Take the visitor to the sheet: on a phone it opens below the buttons.
  useEffect(() => {
    if (!showSheet || !sheetTitle.current) return;
    sheetTitle.current.focus({ preventScroll: true });
    if (window.matchMedia('(min-width: 1024px)').matches) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('still-pages');
    sheetTitle.current.closest('[data-visit-sheet]')?.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
  }, [showSheet]);

  // System Audit Live State
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditData | null>(null);

  // ==========================================
  // PT Prescription & SOAP draft states
  // ==========================================
  const [isPrescribing, setIsPrescribing] = useState(false);
  const [isAiPrescribedMode, setIsAiPrescribedMode] = useState(false);

  const handleRestoreDefaultExercises = () => {
    trackClick("Restore Default Exercises");
    setExercises([
      { id: 'ex1', title: 'Cervical Retraction (Isometric)', sets: '3 sets of 10s', completed: false },
      { id: 'ex2', title: 'Levator Scapulae Active Soft Stretch', sets: '2 sets of 30s', completed: false },
      { id: 'ex3', title: 'Thoracic Extension mobilisation', sets: '12 slow reps', completed: false },
      { id: 'ex4', title: 'Decompression Breathwork Cycle', sets: '5 slow minutes', completed: false },
    ]);
    setIsAiPrescribedMode(false);
    setSaid('The example routine is back.');
  };

  /** Both buttons open the same sheet; "Tidy up" also sets the words out as a list. */
  const openSheet = (asList: boolean) => {
    trackClick(asList ? "Tidy up my notes" : "Make visit summary");
    setTidy(asList);
    setCopied(false);
    setSheetDate(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
    setShowSheet((n) => n + 1);
    setSaid('Your summary is ready. It stays on this device, and nothing has been sent anywhere.');
  };
  const clearSheet = () => {
    setSheetDate(null);
    setCopied(false);
    setSaid("Summary cleared. Press 'Make my summary' to build it again.");
    makeButton.current?.focus();
  };

  // Ticking a row. The sample chart follows from `exercises` (see chartData),
  // so nothing here reaches into other state from inside an updater.
  const handleToggleExercise = useCallback((id: string) => {
    trackClick("Toggle Rehab Exercise Checkbox");
    const willBeTicked = !exercises.find(ex => ex.id === id)?.completed;
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, completed: !ex.completed } : ex));
    // Said, not shown: the tick is already in front of whoever pressed it, and
    // on a phone the message covered the very rows being ticked.
    setSaid(willBeTicked
      ? "Ticked off. The last week of the sample chart moves with your ticks. Nothing is saved."
      : "Tick taken off.");
  }, [exercises, trackClick]);

  // Musculoskeletal rating formulas
  const calculatedBioScore = useMemo(() => Math.round(((romNeckFlexion / 80) * 45) + ((romNeckRotation / 90) * 45) - (painLevel * 5) + 10), [romNeckFlexion, romNeckRotation, painLevel]);
  const bioScoreLimit = useMemo(() => Math.max(10, Math.min(calculatedBioScore, 100)), [calculatedBioScore]);

  // The advice to ring does not wait for the other two sliders.
  const highPain = touched.pain && painLevel >= 7;
  const advice = useMemo(() => {
    if (highPain) {
      return { status: "High discomfort", desc: `That is a high score. ${URGENT_ADVICE}`, color: "text-red-700", border: "border-red-500/20", bg: "bg-red-500/5" };
    }
    if (!allTouched) {
      return { status: "Not set yet", desc: "Move all three sliders to see your score. If a slider already sits in the right place, just press it.", color: "text-slate-700", border: "border-slate-200", bg: "bg-white" };
    }
    if (bioScoreLimit < 55) {
      return { status: "Some stiffness", desc: "Your neck is not moving as far as it could. Keep to the movements your practitioner gave you, and mention these numbers at your next appointment.", color: "text-amber-700", border: "border-amber-500/20", bg: "bg-amber-500/5" };
    }
    if (painLevel > 3) {
      return { status: "Moving well, but sore", desc: "These numbers say your neck moves well and still hurts. Keep to the movements your practitioner gave you, and mention both at your next appointment.", color: "text-amber-700", border: "border-amber-500/20", bg: "bg-amber-500/5" };
    }
    return { status: "Moving comfortably", desc: "Your neck is moving well and pain is low. Keep up the exercises you were given, and ask before adding anything new.", color: "text-teal-800", border: "border-teal-500/20", bg: "bg-teal-500/5" };
  }, [highPain, allTouched, bioScoreLimit, painLevel]);

  /*
   * The visitor's own three slider positions, drawn as dials beside the
   * sliders. Each dial fills by the same "value out of the scale's top" the
   * slider already prints (65° / 80°, 55° / 90°, 4 / 10). No new number, no
   * grade, no target: it is the sliders again, as a picture. Class names are
   * written out whole (never built from a variable) so Tailwind keeps them.
   */
  const readingDials = [
    { key: 'down', label: 'Looking down', shown: `${romNeckFlexion}°`, scale: 'of 80°', pct: (romNeckFlexion / 80) * 100, ring: 'stroke-teal-700', text: 'text-teal-800', set: touched.down },
    { key: 'turn', label: 'Turning your head', shown: `${romNeckRotation}°`, scale: 'of 90°', pct: (romNeckRotation / 90) * 100, ring: 'stroke-teal-700', text: 'text-teal-800', set: touched.turn },
    { key: 'pain', label: 'How much it hurts', shown: `${painLevel}`, scale: 'of 10', pct: (painLevel / 10) * 100, ring: 'stroke-red-600', text: 'text-red-700', set: touched.pain },
  ];
  const sheet: VisitSheetData | null = sheetDate
    ? { date: sheetDate, ...mine, ticked: exercises.filter((ex) => ex.completed), exercises: exercises.length, words, tidy }
    : null;
  const copySheet = async () => {
    if (!sheet) return;
    trackClick('Copy visit note');
    const text = visitSheetText(sheet);
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers, and pages not on https.
      const box = document.createElement('textarea');
      box.value = text;
      box.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(box);
      box.select();
      ok = document.execCommand('copy');
      box.remove();
    }
    setCopied(ok);
    if (ok) setSaid('Your note is copied. Paste it into an email or a message.');
    else showToast('This browser would not copy the note. You can still print it, or select the words on the sheet.', 'error');
  };

  /*
   * Device check. Real checks only - the server audit this once called was
   * removed.
   *
   * "The clinic website answered" used to fetch /api/health, which only exists
   * while the site's own Node server runs. Served as plain files (as it is on
   * the host) that address is a 404, so every visitor was told the website did
   * not answer while reading it. It now fetches robots.txt: a file every build
   * writes, which the service worker neither precaches nor routes, so a Yes
   * means the website really answered over the network just now.
   *
   * /api/health is still asked, but only to say whether the CONTACT FORM can
   * send, as a tip with the phone number - it is not a device matter and never
   * counts against the score.
   */
  const fetchWithTimeout = async (url: string, ms = 8000) => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), ms);
    try {
      return await fetch(url, { cache: 'no-store', signal: controller.signal });
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleRunSystemAudit = async () => {
    trackClick("Run Live System Audit");
    setIsAuditing(true);

    const checks: [string, boolean][] = [];
    try { checks.push(['The clinic website answered', (await fetchWithTimeout('/robots.txt')).ok]); }
    catch { checks.push(['The clinic website answered', false]); }
    let canSave = false;
    try { localStorage.setItem('ct6-check', '1'); canSave = localStorage.getItem('ct6-check') === '1'; localStorage.removeItem('ct6-check'); } catch { /* blocked */ }
    checks.push(['This device can remember your settings', canSave]);
    checks.push(['This device is online', navigator.onLine]);

    // The contact form posts to the site's own server. 'yes' only when that
    // server says a delivery address is set (contactReady); 'unknown' when it
    // runs but does not say; 'no' when it is not there at all.
    let contactForm: 'yes' | 'no' | 'unknown' = 'no';
    try {
      const res = await fetchWithTimeout('/api/health');
      const isJson = (res.headers.get('content-type') || '').includes('application/json');
      if (res.ok && isJson) {
        const body = await res.json();
        contactForm = body?.contactReady === true ? 'yes' : body?.contactReady === false ? 'no' : 'unknown';
      }
    } catch { /* not reachable: the form cannot send either */ }
    const contactTip =
      contactForm === 'yes'
        ? 'The contact form can send messages to the clinic at the moment.'
        : contactForm === 'no'
          ? `Messages from the contact form cannot be sent at the moment. Call ${CLINIC.telephone} or email ${CLINIC.email} instead.`
          : `If a message from the contact form does not send, call ${CLINIC.telephone} or email ${CLINIC.email} instead.`;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setAuditResult({
      overallHealth: Math.round((checks.filter(([, ok]) => ok).length / checks.length) * 100),
      architecturalInsights: checks.map(([name, ok]) => `${ok ? 'Yes' : 'No'}: ${name.toLowerCase()}.`),
      nextStepRoadmap: [
        contactTip,
        'Text too small? The Settings cog can make it larger.',
        reduced ? 'Reduced motion is on, so the page keeps movement to a minimum.' : 'Prefer less movement on screen? Turn on reduced motion in Settings.',
        'Nothing you type or set on this page is sent to the clinic.',
      ],
      upgradeReview: checks.every(([, ok]) => ok)
        ? 'Everything this page needs is working on your device.'
        : `Something above said No. The page will still work, but if anything looks wrong, call the clinic on ${CLINIC.telephone}.`,
    });
    setIsAuditing(false);
    setSaid(`Check finished. ${checks.filter(([, ok]) => ok).length} of ${checks.length} checks passed.`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Header Section */}
      <PageTop
        icon={Activity}
        eyebrow="Patient tools — a preview"
        title={<>Recovery <span className="text-teal-300">tools</span></>}
        lead="Try the self-help tools we're building: log daily exercises, track movement and discomfort, and put together a summary sheet to bring to your appointment."
      />

      {/* Honesty notice — this page has no login, so nothing on it can be anyone's personal record */}
      <section aria-label="Sample data notice" className="!mt-8">
        <div className="flex flex-wrap lg:flex-nowrap items-start sm:items-center gap-4 p-6 rounded-[2rem] bg-teal-50 border border-teal-200 shadow-sm">
          <Info size={22} className="text-teal-700 shrink-0" aria-hidden="true" />
          <p className="flex-1 min-w-[14rem] text-base text-slate-700 font-medium leading-relaxed">
            A preview of the tools we're building — the numbers below are <span className="font-bold">sample data, not your record</span>.
            Nothing you try here is saved or sent anywhere, so play with the sliders and checklists freely, then print the summary to bring to your visit.
          </p>
          <dl className="flex gap-3 shrink-0 max-sm:w-full">
            {[['Example phase', 'Active rehab'], ['Example goal', '78% done']].map(([name, value]) => (
              <div key={name} className="flex-1 rounded-2xl bg-white border border-teal-200 px-4 py-3">
                <dt className="text-[0.8125rem] font-semibold text-slate-600 whitespace-nowrap">{name}</dt>
                <dd className="text-base font-bold text-slate-900 whitespace-nowrap">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Progress Chart Module */}
      <section className="space-y-6" role="region" aria-label="Sample progress data — a preview, not a personal record">
        <div className="flex items-center gap-3 ml-4">
            <TrendingUp size={24} className="text-teal-300" aria-hidden="true" />
            <h2 className="text-3xl font-display font-bold text-slate-50 tracking-tight">Health Progress</h2>
            <span className="text-[0.8125rem] font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">Sample data</span>
        </div>
        
        <div className="bg-white/95 backdrop-blur-3xl p-5 sm:p-8 lg:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] border border-white/60 relative overflow-hidden group crystal-glass holographic-border">
            <div className="absolute inset-0 neural-grid opacity-[0.03] pointer-events-none mix-blend-screen mix-blend-lighten z-0"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50/50 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none group-hover:bg-teal-100/50 transition-colors z-0"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative z-10 font-sans">
               {/* Left Controls/Stats */}
               <div className="lg:col-span-1 flex flex-col justify-between space-y-8">
                  <div className="space-y-4">
                      <h3 className="text-xl font-bold text-slate-900">Neck recovery (sample)</h3>
                      <p className="text-sm text-slate-600 font-light leading-relaxed">
                          An example of how eight weeks of neck recovery might look. It is not your record. Ticking an exercise below moves the last week of this example so you can see how a chart like this works. It does not measure you.
                      </p>
                  </div>

                  <div className="space-y-4">
                     {[
                         { label: "Movement", val: `${chartData[chartData.length - 1].mobility}%`, desc: 'Week 8 of the sample chart', color: "text-emerald-700" },
                         { label: "Pain", val: `${chartData[chartData.length - 1].painLevel}/10`, desc: "Week 8 of the sample chart", color: "text-teal-700" },
                     ].map((stat, i) => (
                         <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100/80 shadow-sm hover:shadow-lg transition-all cursor-default">
                             <div>
                                 <div className="text-[0.8125rem] font-semibold text-slate-600 mb-1">{stat.label}</div>
                                 <div className="text-xs text-slate-600 font-medium">{stat.desc}</div>
                             </div>
                             <div className={cn("text-xl font-bold", stat.color)}>{stat.val}</div>
                         </div>
                     ))}
                  </div>
               </div>

               {/* Right Chart */}
               <div className="lg:col-span-3 min-w-0">
                   {/* The key says which side of the chart each line is read from. */}
                   <ul aria-label="Key to the sample chart" className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-slate-800">
                      {[
                        { name: 'Movement', scale: '%, left', colour: 'var(--chart-teal)', dash: undefined },
                        { name: 'Strength', scale: '%, left', colour: 'var(--chart-blue)', dash: undefined },
                        { name: 'Pain', scale: '0 to 10, right', colour: 'var(--chart-red)', dash: '5 4' },
                      ].map((k) => (
                        <li key={k.name} className="flex items-center gap-2.5">
                          <svg width="28" height="8" aria-hidden="true" className="shrink-0"><line x1="2" x2="26" y1="4" y2="4" stroke={k.colour} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={k.dash} /></svg>
                          <span><span className="font-semibold">{k.name}</span> <span className="text-slate-600">({k.scale})</span></span>
                        </li>
                      ))}
                   </ul>
                   <div className="text-slate-600 h-[320px] sm:h-[380px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 12, right: 0, left: 0, bottom: 4 }}>
                            <defs>
                                <linearGradient id="colorMobility" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorStrength" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid yAxisId="percent" strokeDasharray="3 3" vertical={false} stroke="var(--chart-line)" />
                            {/* Tick labels are slate-700 (#334155). They were slate-500, which
                                read 4.0 to 4.4 to 1 on the pale teal wash behind the chart. */}
                            <XAxis dataKey="week" stroke="#94a3b8" tick={{ fill: 'var(--chart-ink)', fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} dy={8} />
                            <YAxis yAxisId="percent" width={40} domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} stroke="#94a3b8" tick={{ fill: 'var(--chart-ink)', fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} />
                            {/* Pain is scored out of 10. On the percent scale its line lay flat along the floor. */}
                            <YAxis yAxisId="pain" orientation="right" width={32} domain={[0, 10]} ticks={[0, 2, 4, 6, 8, 10]} stroke="var(--chart-red)" tick={{ fill: 'var(--chart-red-ink)', fontSize: 13, fontWeight: 600 }} axisLine={false} tickLine={false} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '16px', border: 'none', background: 'var(--card-bg)', color: 'var(--chart-ink)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                                itemStyle={{ fontWeight: 600, color: 'var(--chart-ink)' }}
                            />
                            <Area type="monotone" yAxisId="percent" dataKey="mobility" stroke="var(--chart-teal)" strokeWidth={3} fillOpacity={1} fill="url(#colorMobility)" name="Movement, sample (%)" activeDot={{ r: 6, fill: "var(--chart-teal)", stroke: "#fff", strokeWidth: 2 }} />
                            <Area type="monotone" yAxisId="percent" dataKey="strength" stroke="var(--chart-blue)" strokeWidth={3} fillOpacity={1} fill="url(#colorStrength)" name="Strength, sample (%)" activeDot={{ r: 6, fill: "var(--chart-blue)", stroke: "#fff", strokeWidth: 2 }} />
                            <Line type="monotone" yAxisId="pain" dataKey="painLevel" stroke="var(--chart-red)" strokeWidth={3} strokeLinecap="round" strokeDasharray="5 6" name="Pain, sample (0-10)" dot={false} activeDot={{ r: 4 }} />
                        </AreaChart>
                   </ResponsiveContainer>
                   </div>
               </div>
            </div>
                      {/* Treatment Milestones */}
             <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-center justify-between mb-6">
                   <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                     <Target size={18} className="text-teal-500" /> Stages of recovery (example)
                   </h4>
                   <span className="text-[0.8125rem] font-bold text-slate-600  ">Tap a card to see what each stage means</span>
                </div>
                {/*
                  * These cards used to grade the visitor: a tick for "Full Range
                  * of Motion" once the sliders passed 75° and 85°, "Pre-approved"
                  * discharge when the pain slider fell below 3. Nothing on a web
                  * page may approve discharge or set targets from what a visitor
                  * types, so every card is now just an example stage. They are
                  * real buttons, so a keyboard can open them too.
                  */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                   {STAGE_TITLES.map((m, i) => (
                         <button
                           type="button"
                           key={i}
                           aria-haspopup="dialog"
                           onClick={() => { setSelectedMilestone(i); playAcousticPing(440, 0.08, 'triangle'); }}
                           className="w-full text-left flex flex-col gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-teal-50/30 border border-transparent hover:border-teal-100 hover:shadow-md cursor-pointer transition-all duration-300 relative group"
                         >
                            <span className="flex items-center gap-3 w-full">
                               <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[0.8125rem] font-black bg-teal-700 text-white">
                                   <span className="text-[0.8125rem] font-mono">{i + 1}</span>
                               </span>
                               <span className="h-0.5 flex-1 rounded-full bg-slate-200" />
                            </span>
                            <span className="block">
                               <span className="block font-bold text-sm text-slate-900 group-hover:text-teal-700 transition-colors">{m}</span>
                               <span className="block text-[0.8125rem] font-semibold mt-1 text-slate-600">
                                 Example stage
                               </span>
                            </span>
                         </button>
                   ))}
                </div>

                <StageDialog
                  stage={selectedMilestone}
                  onClose={closeMilestone}
                  readings={mine}
                  ticked={completedCount}
                  exercises={exercises.length}
                />
             </div>
        </div>
      </section>

      {/* NEW SECTION: Range of Motion (ROM) Simulator & Daily Rehab Tracker */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Daily Exercise & Log Tracker */}
        <div className="lg:col-span-5 bg-white/95 backdrop-blur-3xl crystal-glass rounded-[2rem] sm:rounded-[3rem] border border-slate-100 p-5 sm:p-8 shadow-premium flex flex-col justify-between">
          <div className="flex flex-1 flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <HeartPulse className="text-teal-600 animate-pulse" size={24} />
                <h3 className="text-2xl font-bold text-slate-900 font-display">Daily Rehab Checklist</h3>
              </div>
              <span className="text-[0.8125rem] font-semibold bg-teal-50 text-teal-800 border border-teal-500/20 px-3 py-1 rounded-full whitespace-nowrap">
                {completedCount} of {exercises.length} done
              </span>
            </div>
            
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Tick each exercise when you have done it. This is a practice list: your ticks move the last week of the sample chart above, and nothing is saved.
            </p>

            {/*
              * Real checkboxes for a keyboard and a screen reader: each row is
              * a button with role="checkbox", so Tab reaches it, Space or
              * Enter ticks it, and its ticked state is announced.
              */}
            <div className="space-y-3" role="group" aria-label="Practice exercise list">
              {exercises.map((ex) => (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={ex.completed}
                  key={ex.id}
                  onClick={() => handleToggleExercise(ex.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group",
                    ex.completed
                      ? "bg-teal-50/40 border-teal-500/30 text-slate-900"
                      : "bg-white hover:bg-slate-50 border-slate-100 text-slate-600"
                  )}
                >
                  <span className="flex items-center gap-4">
                    <span className={cn(
                      "w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors duration-300",
                      ex.completed
                        ? "bg-teal-500 border-teal-500 text-white"
                        : "border-slate-500 group-hover:border-teal-600"
                    )} aria-hidden="true">
                      {ex.completed && <CheckCircle2 size={14} />}
                    </span>
                    <span className="block">
                      <span className={cn("block text-xs md:text-sm font-bold", ex.completed ? "line-through text-slate-600" : "text-slate-800")}>{ex.title}</span>
                      <span className="block text-[0.8125rem] text-slate-600 mt-0.5">{ex.sets}</span>
                    </span>
                  </span>
                  <ChevronRight size={16} aria-hidden="true" className={cn("text-slate-300 transition-all", ex.completed ? "text-teal-500" : "group-hover:translate-x-1")} />
                </button>
              ))}
            </div>

            {/* The last row asks for slow breathing; here is something to breathe with. It also fills
                what was a plain gap when this card is stretched to the height of the one beside it. */}
            <SlowBreath className="flex-1" />
          </div>

          {/* AI Prescription Suite Action (Upgrade) */}
          <div className="mt-6 border-t border-slate-100 pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <Sparkles size={13} className="text-teal-700" /> Your own exercises
                </h4>
                <p className="text-[0.8125rem] text-slate-600 font-light mt-0.5">
                  The routine above is an example. Your practitioner will give you exercises that suit you.
                </p>
              </div>
              {isAiPrescribedMode && (
                <button 
                  onClick={handleRestoreDefaultExercises}
                  className="text-[0.8125rem] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Reset Routine
                </button>
              )}
            </div>
            
            <Link
              to="/contact"
              onClick={() => trackClick("Ask for own exercises")}
              className="w-full min-h-12 py-2 px-3 text-center rounded-xl text-[0.8125rem] font-semibold cursor-pointer flex items-center justify-center gap-2 border transition-all bg-teal-700 text-white hover:bg-teal-800 border-transparent shadow-lg shadow-teal-500/10 focus-inset"
            >
              <Sparkles size={13} />
              Ask the clinic for your exercises
            </Link>
          </div>

          <div className="mt-8 p-4 bg-teal-500/5 rounded-2xl border border-teal-500/10 flex items-center gap-4">
            <Award className="text-teal-600 shrink-0" size={24} />
            <p className="text-[0.8125rem] text-slate-600 font-medium font-sans">
              Keep to the exercises your practitioner gives you, and ask before adding new ones.
            </p>
          </div>
        </div>

        {/* Biomechanical ROM & Pain Joint Simulator */}
        <div className="@container lg:col-span-7 bg-white/95 backdrop-blur-3xl crystal-glass rounded-[2rem] sm:rounded-[3rem] border border-slate-100 p-5 sm:p-8 shadow-premium space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Sliders className="text-teal-700" size={24} />
              <h3 className="text-2xl font-bold text-slate-900 font-display">How far your neck moves</h3>
            </div>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Move the sliders to show roughly how far your neck moves and how much it hurts today. This is not a test, and nothing is sent to the clinic.
            </p>

            {/* The clinic's figure copies the two sliders. Until a slider is touched it looks straight ahead. */}
            <div className="sea-quiet relative overflow-hidden rounded-[1.5rem] h-64 sm:h-80 text-white">
              <div className="body-stage absolute inset-0">
                <BodyStage home={NECK_VIEW} still={calm} ribbon={false} lit={touched.pain && painLevel > 0 ? NECK : undefined} headTurn={touched.turn ? romNeckRotation : 0} headNod={touched.down ? romNeckFlexion * NOD : 0} onState={(s) => setFigureMoves(s === 'live')} />
              </div>
              {figureMoves && <p className="absolute left-4 top-3 text-sm font-semibold">{touched.down || touched.turn ? 'Moving as you set it' : 'Move a slider and watch'}</p>}
            </div>
            <p className="!mt-2 text-right text-xs text-slate-700">
              Real bones: <a href={BODY_CREDIT.source} target="_blank" rel="noopener noreferrer" title={BODY_CREDIT.text} className="underline underline-offset-2 hover:text-teal-800">BodyParts3D, CC BY 4.0</a>
            </p>

            {/* Slider Interfaces */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="neck-looking-down" className="font-bold text-slate-700">Looking down</label>
                  <span className="text-base tabular-nums text-teal-800 font-bold whitespace-nowrap shrink-0">{touched.down ? <>{romNeckFlexion}° <span className="text-sm text-slate-600">/ 80°</span></> : <span className="text-slate-600">Not set yet</span>}</span>
                </div>
                <input
                  type="range"
                  id="neck-looking-down"
                  aria-valuetext={touched.down ? `${romNeckFlexion} degrees of 80` : 'not set yet'}
                  min="20"
                  max="80"
                  {...slides('down', romNeckFlexion, setRomNeckFlexion)}
                  className={cn("w-full h-2 bg-slate-100 rounded-lg cursor-pointer", touched.down ? "accent-teal-700" : "accent-slate-500")}
                />
                <div className="flex justify-between text-[0.8125rem] font-bold text-slate-600 ">
                  <span>Stiff (20°)</span>
                  <span>Full (80°)</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="neck-turning" className="font-bold text-slate-700">Turning your head</label>
                  <span className="text-base tabular-nums text-teal-800 font-bold whitespace-nowrap shrink-0">{touched.turn ? <>{romNeckRotation}° <span className="text-sm text-slate-600">/ 90°</span></> : <span className="text-slate-600">Not set yet</span>}</span>
                </div>
                <input
                  type="range"
                  id="neck-turning"
                  aria-valuetext={touched.turn ? `${romNeckRotation} degrees of 90` : 'not set yet'}
                  min="30"
                  max="90"
                  {...slides('turn', romNeckRotation, setRomNeckRotation)}
                  className={cn("w-full h-2 bg-slate-100 rounded-lg cursor-pointer", touched.turn ? "accent-teal-700" : "accent-slate-500")}
                />
                <div className="flex justify-between text-[0.8125rem] font-bold text-slate-600 ">
                  <span>Stiff (30°)</span>
                  <span>Full (90°)</span>
                </div>
              </div>

              <div className="md:col-span-2 space-y-4 pt-2">
                <div className="flex justify-between items-center text-sm">
                  <label htmlFor="pain-score" className="font-bold text-slate-700">How much it hurts (0-10)</label>
                  <span className="text-base tabular-nums text-red-700 font-bold whitespace-nowrap shrink-0">{touched.pain ? <>{painLevel} <span className="text-sm text-slate-600">/ 10</span></> : <span className="text-slate-600">Not set yet</span>}</span>
                </div>
                <input
                  type="range"
                  id="pain-score"
                  aria-valuetext={touched.pain ? `${painLevel} out of 10` : 'not set yet'}
                  min="0"
                  max="10"
                  {...slides('pain', painLevel, setPainLevel)}
                  className={cn("w-full h-2 bg-slate-100 rounded-lg cursor-pointer", touched.pain ? "accent-red-500" : "accent-slate-500")}
                />
                <div className="flex justify-between text-[0.8125rem] font-bold text-slate-600 ">
                  <span className="text-teal-700">None (0)</span>
                  <span className="text-amber-800">Tolerable (5)</span>
                  <span className="text-red-700">Severe (10)</span>
                </div>
              </div>

              {/*
                * A "ROM Vision Calibration" panel stood here. It opened the
                * camera, showed a crosshair, and measured nothing at all -
                * the angles it "calibrated" came from the sliders above.
                * Asking a patient for their camera on a medical site in
                * exchange for theatre is not a feature, so it is gone.
                * (This note was once bare JSX text, so visitors saw it
                * printed on the page; it is a real comment now.)
                */}

            </div>
          </div>

          {/*
            * Your three readings as dials. This card is stretched to the height
            * of the checklist beside it, which used to leave a plain gap of about
            * 250px between the sliders and the movement score. This panel takes
            * that space (flex-1) and uses it to draw the same three numbers the
            * sliders already show - nothing measured, nothing graded, no advice.
            * The rings are decoration (aria-hidden); the numbers beside them are
            * ordinary text.
            */}
          <div
            role="group"
            aria-label="Your three slider readings, drawn as dials"
            className="flex-1 flex flex-col justify-center gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h4 className="text-sm font-semibold text-slate-800">Your readings at a glance</h4>
              {touched.down || touched.turn || touched.pain ? (
                <button type="button" onClick={clearReadings} className="min-h-11 -my-2 sm:px-3 sm:-mr-3 rounded-lg text-sm font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950">
                  Clear my readings
                </button>
              ) : (
                <p className="text-sm font-medium text-slate-600">Your sliders, drawn as dials. Not saved.</p>
              )}
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-6">
              {readingDials.map((d) => {
                const fill = d.set ? Math.max(0, Math.min(100, d.pct)) : 0;
                return (
                  <div key={d.key} className="flex flex-col items-center text-center">
                    <div className="relative w-full max-w-[96px] aspect-square">
                      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true" focusable="false">
                        <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className="stroke-slate-200" />
                        {fill > 0 && (
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            strokeWidth="9"
                            strokeLinecap="round"
                            pathLength={100}
                            strokeDasharray="100"
                            style={{ strokeDashoffset: 100 - fill }}
                            className={cn(d.ring, "transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none")}
                          />
                        )}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {d.set ? (
                          <>
                            <span className={cn("font-display font-black text-xl sm:text-2xl leading-none", d.text)}>{d.shown}</span>
                            <span className="mt-0.5 text-[0.8125rem] font-bold leading-none text-slate-600">{d.scale}</span>
                          </>
                        ) : (
                          <span className="text-[0.8125rem] font-semibold text-slate-600">Not set</span>
                        )}
                      </div>
                    </div>
                    <span className="mt-2 text-xs font-bold leading-snug text-slate-700">{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Metric Outputs */}
          <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-center p-6 bg-slate-50 border border-slate-100 rounded-2xl shadow-inner font-sans">
            <div className="@lg:col-span-5 flex flex-col justify-center items-center text-center p-3 border-b @lg:border-b-0 @lg:border-r border-slate-200">
              <span className="text-[0.8125rem] font-semibold text-slate-600 ">Movement score</span>
              {allTouched ? (
                <span className={cn("text-5xl font-display font-black my-2", bioScoreLimit > 70 ? "text-emerald-700" : bioScoreLimit > 45 ? "text-amber-700" : "text-red-700")}>
                  {bioScoreLimit}%
                </span>
              ) : (
                <span className="my-3 text-base font-semibold text-slate-700">Shown once all three are set</span>
              )}
              <span className="text-sm font-bold text-slate-600 ">A guide, not a diagnosis</span>
            </div>

            {/*
              * A live region: when the pain score crosses into "High
              * discomfort", a screen reader hears the call-the-clinic-or-111
              * line too, not just a sighted visitor.
              */}
            <div className="@lg:col-span-7 @lg:pl-3">
              <div className="space-y-2" role="status" aria-live="polite">
                <div className="flex items-center gap-2">
                  {(highPain || allTouched)
                    ? <AlertTriangle size={18} aria-hidden="true" className={cn("shrink-0", highPain ? "text-red-700" : "text-amber-700")} />
                    : <Info size={18} aria-hidden="true" className="shrink-0 text-teal-700" />}
                  <span className={cn("text-base font-semibold", advice.color)}>{advice.status}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{advice.desc}</p>
              </div>
              {/* Always on show; with a high score it moves into the advice above. */}
              {!highPain && <p className="mt-2 text-sm text-slate-700 leading-relaxed">{URGENT_ADVICE}</p>}
            </div>
          </div>
        </div>
      </section>

      {/*
        * SUMMARY SHEET to print and bring to an appointment.
        * This was "Pre-Visit Telehealth Triage Report Exporter": it claimed
        * the data was synchronised, encrypted ("End-to-End Crypt Key
        * Activated") and that the therapist was "pre-briefed", and it showed a
        * random reference number. None of that was true - the clinic offers no
        * telehealth and nothing here is ever sent. It now says what it does.
        */}
      <section className="sea-quiet rounded-[2rem] sm:rounded-[3rem] text-white p-5 sm:p-10 xl:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-base font-semibold text-teal-200">
              <Printer size={18} aria-hidden="true" /> Print for your visit
            </p>
            <h3 className="mt-3 text-4xl xl:text-5xl font-display font-medium leading-[1.08] text-white tracking-tight text-balance">
              A summary to bring to your appointment
            </h3>
            <p className="mt-5 text-slate-100 leading-relaxed text-lg">
              Puts your slider readings, your pain score, the exercises you ticked and your notes on one sheet you can print and bring with you. It stays on this device, and nothing is sent to the clinic.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base text-slate-100">
              <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-teal-300" aria-hidden="true" /> Stays on this device</li>
              <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-teal-300" aria-hidden="true" /> Nothing is sent anywhere</li>
            </ul>

            <div className="mt-8 border-t border-white/20 pt-8">
              <h4 className="text-2xl font-display font-medium text-white tracking-tight">Notes for your visit</h4>
              <p className="mt-2 text-base text-slate-100 leading-relaxed">
                Write down what you have noticed, in your own words. "Tidy up my notes" sets them out as a short, tidy list you can bring to your appointment. It is a draft for you to check, not a medical record.
              </p>
              <label htmlFor="soap-symptoms" className="mt-5 mb-2 block text-base font-semibold text-white">What you have noticed</label>
              <textarea
                id="soap-symptoms"
                value={words}
                onChange={(e) => { setWords(e.target.value); setCopied(false); }}
                rows={5}
                className="w-full min-h-36 resize-y rounded-2xl border-2 border-slate-300 bg-[#fbfdfc] p-4 text-[1.0625rem] leading-relaxed text-slate-900 placeholder:text-slate-600"
                placeholder="For example: stiff neck in the mornings, worse after driving..."
              />
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => openSheet(true)}
                  className="min-h-14 rounded-2xl border border-white/40 bg-slate-950/40 px-3 text-base font-semibold whitespace-nowrap text-white transition-colors hover:bg-slate-950/70 flex items-center justify-center gap-2"
                >
                  <Sparkles size={18} aria-hidden="true" /> Tidy up my notes
                </button>
                <button
                  type="button"
                  ref={makeButton}
                  onClick={() => openSheet(false)}
                  className="min-h-14 rounded-2xl bg-teal-300 px-3 text-base font-semibold whitespace-nowrap text-slate-950 transition-colors hover:bg-teal-200 flex items-center justify-center gap-2"
                >
                  <ClipboardList size={20} aria-hidden="true" /> Make my summary
                </button>
              </div>
            </div>
          </div>

          <div data-visit-sheet className="min-w-0 scroll-mt-24">
            {sheet ? (
              <div className="popup-rise">
                <div className="mb-4 flex flex-wrap gap-3">
                  {/* Prints the sheet only: see the print copy at the foot of this page. */}
                  <button
                    type="button"
                    onClick={() => { trackClick("Print visit summary"); window.print(); }}
                    className="min-h-12 flex-1 rounded-xl bg-teal-300 px-4 text-base font-semibold text-slate-950 transition-colors hover:bg-teal-200 flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Printer size={18} aria-hidden="true" /> Print my summary
                  </button>
                  <button
                    type="button"
                    onClick={copySheet}
                    className="min-h-12 flex-1 rounded-xl border border-white/40 bg-slate-950/40 px-4 text-base font-semibold text-white transition-colors hover:bg-slate-950/70 flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {copied ? <CheckCircle2 size={18} className="text-teal-300" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy my note'}
                  </button>
                  <button
                    type="button"
                    onClick={clearSheet}
                    className="min-h-12 rounded-xl border border-white/40 px-5 text-base font-semibold text-white transition-colors hover:bg-slate-950/40"
                  >
                    Clear
                  </button>
                </div>
                <div id="visit-sheet" className="rounded-2xl bg-[#fbfdfc] p-5 sm:p-8 shadow-2xl">
                  <VisitSheet data={sheet} titleRef={sheetTitle} />
                </div>
                <p className="mt-3 text-base text-slate-100">This is a draft. Check it before you share it. It changes as you move the sliders or edit your notes.</p>
              </div>
            ) : (
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/30 p-8 text-center">
                <ClipboardList className="text-teal-200" size={36} strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-4 max-w-xs text-base text-slate-100 leading-relaxed">
                  Your sheet will appear here. Write what you have noticed, then press "Make my summary".
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      <p role="status" className="sr-only">{said}</p>

      {/* NEW SECTION: AI Systems Diagnostic & Technical Audit Hub */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 ml-4">
            <Cpu size={24} className="text-teal-300 animate-pulse" aria-hidden="true" />
            <h2 className="text-3xl font-display font-bold text-slate-50 tracking-tight">Does this page work on your device?</h2>
        </div>

        {/* A solid dark panel, not a see-through one: this section used to be
            40% slate over the page wallpaper, so the grey words inside sat on a
            ground that changed from one spot to the next (down to 3.7:1 on a
            phone). Solid, the ground is the same everywhere. */}
        <div className="bg-slate-900 p-5 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-premium border border-slate-800 relative overflow-hidden group">
          <div className="absolute inset-0 neural-grid opacity-[0.05] pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 relative z-10">
            <div className="space-y-4 max-w-2xl">
              <h3 className="text-2xl font-bold text-white font-display">Device check</h3>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {/* There is no server-agent node and no LLM core. What this
                    button really does is check the things the browser can
                    actually check, which is worth saying plainly. */}
                Runs the checks this page can genuinely make from your browser: whether the
                clinic website answers, whether this device can remember your settings, and
                whether you are online. It also looks at whether the contact form can send
                messages, and gives you the clinic's phone number and email in case it cannot.
              </p>
            </div>

            <button
              onClick={handleRunSystemAudit}
              disabled={isAuditing}
              className="h-16 w-full lg:w-auto px-10 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-semibold text-[0.8125rem] shadow-lg shadow-teal-500/20 active:scale-95 transition-all flex items-center justify-center gap-3 group shrink-0 border border-teal-400/20 cursor-pointer"
            >
              <RefreshCw className={cn(isAuditing ? "animate-spin" : "group-hover:rotate-180 transition-transform")} size={16} />
              {isAuditing ? "Checking..." : "Run the check"}
            </button>
          </div>

          <AnimatePresence>
            {auditResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="mt-8 pt-8 border-t border-slate-800 space-y-8 overflow-hidden font-sans"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  
                  {/* Cyber Health Score */}
                  <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center flex flex-col justify-center items-center">
                    <span className="text-[0.8125rem] font-semibold text-slate-400">Checks passed</span>
                    <span className="text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-300 my-3">
                      {auditResult.overallHealth}%
                    </span>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[0.8125rem] font-semibold  ">
                      <Terminal size={10} /> Done
                    </div>
                  </div>

                  {/* Clinical Insights */}
                  <div className="md:col-span-3 space-y-4">
                    <h4 className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                      <Terminal size={14} /> What the check found
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {auditResult.architecturalInsights.map((insight, idx) => (
                        <div key={idx} className="p-5 bg-white/5 border border-white/10 rounded-2xl relative">
                          
                          <p className="text-xs text-slate-300 leading-relaxed font-light">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-slate-400 flex items-center gap-2">
                    <Target size={14} /> Tips
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {auditResult.nextStepRoadmap.map((step, idx) => (
                      <div key={idx} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl relative">
                        
                        <p className="text-xs text-slate-400 leading-relaxed font-light">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-950/20 border border-teal-900/50 p-6 rounded-2xl space-y-2">
                  <h4 className="text-sm font-semibold text-teal-300 flex items-center gap-2">
                    <ShieldCheck size={14} /> Summary
                  </h4>
                  <p className="text-xs leading-relaxed text-teal-200 font-light font-sans">
                    {auditResult.upgradeReview}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Up Next & Recommended */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
          <div className="bg-slate-50 rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10 border border-slate-100 hover:shadow-xl transition-all">
              <div className="flex items-center gap-3 mb-8">
                  <CalendarCheck size={24} className="text-teal-700" />
                  <h3 className="text-2xl font-bold text-slate-900 font-display">Upcoming Appointments</h3>
              </div>
              
              {/*
                * Two appointments used to sit here - "14:00 with Dr. Sarah
                * Jenkins", "09:30 with Tom Barnes". Neither clinician works at
                * this practice, and neither booking existed. This preview has
                * no link to the booking system, so the only honest thing it
                * can show is that it has nothing to show.
                */}
              <div className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-100 shadow-sm text-center space-y-4">
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                      This preview doesn't connect to the booking diary, so your real
                      appointments aren't shown here.
                  </p>
                  <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold transition-colors"
                  >
                      <CalendarCheck size={14} /> Check or book online
                  </a>
              </div>
          </div>
          
          <div className="bg-slate-50 rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10 border border-slate-100 hover:shadow-xl transition-all font-sans">
              <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <Zap size={24} className="text-amber-700" />
                    <h3 className="text-2xl font-bold text-slate-900 font-display">Where to go next</h3>
                  </div>
              </div>
              
              <div className="space-y-4">
                  {[
                      /*
                       * These were "Watch: Phase 3 Core Stability", "Complete:
                       * Daily Mobility Form" and "Read: Return to Running
                       * Protocol" — a prescribed plan, on cards that looked
                       * clickable and did nothing, for a patient nobody had
                       * assessed. Every row below goes somewhere that exists.
                       */
                      { title: 'Watch the clinic films', type: 'Video', dur: `${VIDEOS.length} to choose from`, href: '/resources', color: 'bg-teal-50 text-teal-800' },
                      { title: 'Read the patient guides', type: 'Guides', dur: `${GALLERY_IMAGES.length} illustrated`, href: '/gallery', color: 'bg-blue-50 text-blue-700' },
                      { title: 'Questions before your visit', type: 'Answers', dur: 'Common ones', href: '/faq', color: 'bg-teal-50 text-teal-700' },
                  ].map((act, i) => (
                      <Link
                          key={i}
                          to={act.href}
                          onClick={() => trackClick(`Where to go next: ${act.title}`)}
                          className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 sm:gap-4 group cursor-pointer hover:border-teal-200 hover:shadow-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-600"
                      >
                          <div className="min-w-0 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                             <div className={cn("px-3 py-1.5 rounded-lg text-[0.8125rem] font-semibold  ", act.color)}>{act.type}</div>
                             <h4 className="font-bold text-slate-800 group-hover:text-teal-800 transition-colors">{act.title}<span className="sm:hidden block mt-0.5 text-sm font-medium text-slate-600">{act.dur}</span></h4>
                          </div>
                          <div className="flex items-center gap-4">
                             <span className="max-sm:hidden text-sm text-slate-600 font-medium whitespace-nowrap">{act.dur}</span>
                             <ChevronRight size={18} className="text-slate-400 group-hover:text-teal-700 group-hover:translate-x-1 transition-all" />
                          </div>
                      </Link>
                  ))}
              </div>
          </div>
      </section>

      {/*
        * THE PRINT COPY of the visit summary. "Print" used to print the whole
        * page - sidebar, charts, dark panels, footer - over many sheets, and
        * the notes' words only as far as the page happened to show them. This
        * plain black-on-white copy is portalled straight into <body>, so the
        * print rule can hide every other child of <body> (#root and every
        * overlay) and paper gets this sheet alone. Invisible on screen. It
        * exists only while a summary does, so an ordinary Ctrl+P on this page
        * without a summary still prints the page as before.
        */}
      {sheet && typeof document !== 'undefined' && createPortal(
        <div id="visit-summary-print" className="hidden" aria-hidden="true">
          <style>{VISIT_PRINT_CSS}</style>
          <VisitSheet data={sheet} />
        </div>,
        document.body
      )}

    </div>
  );
}
