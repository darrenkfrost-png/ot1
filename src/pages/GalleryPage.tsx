import PageTop from '../components/PageTop';
import { GALLERY_IMAGES } from '../data/images';
import { VIDEOS } from '../data/resources';
import { motion, AnimatePresence } from 'motion/react';
import { useMemo, useState, useCallback, useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, Download, Home, Play, Sparkles, Maximize2, RotateCw } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useToast } from '../components/ToastSystem';
import { useAnalytics } from '../context/AnalyticsContext';
import { CLINIC } from '../data/clinic';
import { useScrollLock, useBackToClose } from '../components/ui/dialogControls';

/*
 * WHAT EACH GUIDE IS ABOUT, IN WORDS.
 *
 * The guides are pictures of text. A screen reader used to announce them as
 * "Open patient guide 1 of 42, Open patient guide 2 of 42…", so a blind or
 * partially sighted patient had no way to tell the sciatica guides from the
 * headache ones. Each subject below was read off the guide itself by looking
 * at it — its real subject, not its printed headline, because several print
 * production labels ("Headline:", "Hero Illustration") that must never become
 * a control's name. A guide restored later without a line here falls back to
 * its number, so nothing breaks; add its subject when it comes back.
 *
 * These name the subject only. A text version of what each guide SAYS needs
 * the clinic to approve the medical wording first.
 */
const GUIDE_TOPICS: Record<string, string> = {
  '/images/gallery-02.webp': 'Sciatica: three common causes',
  '/images/gallery-03.webp': 'Understanding sciatica',
  '/images/gallery-05.webp': 'The path of the sciatic nerve',
  '/images/gallery-06.webp': 'The sciatic nerve through the hip and leg',
  '/images/gallery-07.webp': 'Sciatica: its three main causes and how each is treated',
  '/images/gallery-08.webp': 'How a compressed spine irritates the sciatic nerve',
  '/images/gallery-09.webp': 'Sciatica: warning signs and self-help',
  '/images/gallery-11.webp': 'Sciatica: its three main causes, in a table',
  '/images/gallery-13.webp': 'Neck-related headaches, tennis elbow and heel pain',
  '/images/gallery-14.webp': 'Headaches that start in the neck',
  '/images/gallery-15.webp': 'Plantar fasciitis: heel and arch pain',
  '/images/gallery-16.webp': "Tennis elbow and golfer's elbow",
  '/images/gallery-17.webp': 'Headaches that start in the neck',
  '/images/gallery-18.webp': 'Arch and heel pain',
  '/images/gallery-19.webp': 'Headaches that start in the neck',
  '/images/gallery-22.webp': 'Head posture and neck-related headaches',
  '/images/gallery-24.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-25.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-26.webp': 'Knee pain: easing pressure on the joint',
  '/images/gallery-28.webp': 'Sports massage for active people',
  '/images/gallery-29.webp': 'Hip, pelvic and back changes in pregnancy',
  '/images/gallery-31.webp': 'Jaw pain (TMJ)',
  '/images/gallery-33.webp': 'Rib pain and breathing',
  '/images/gallery-35.webp': 'Ankle sprains and balance',
  '/images/gallery-37.webp': 'Knee pain in growing young athletes',
  '/images/gallery-38.webp': 'Long-lasting pain and a sensitive nervous system',
  '/images/gallery-40.webp': 'Long-lasting pain and a sensitive nervous system',
  '/images/gallery-41.webp': 'Wear and tear in the hip (osteoarthritis)',
  '/images/gallery-42.webp': 'How your treatment is chosen with you',
  '/images/gallery-44.webp': 'Neck strain from screens and desk work',
  '/images/gallery-45.webp': 'Sitting well: the pelvis at a desk',
  '/images/gallery-46.webp': 'Neck strain from screens and desk work',
  '/images/gallery-47.webp': 'Massage for muscle tension from stress',
  '/images/gallery-49.webp': 'Sleeping positions and a pillow between the knees',
  '/images/gallery-50.webp': "The clinic's approach to recovery",
  '/images/gallery-51.webp': 'Spinal stenosis: a narrowed spinal canal',
  '/images/gallery-52.webp': 'Piriformis syndrome: a hip muscle and the sciatic nerve',
  '/images/gallery-53.webp': 'A slipped (herniated) disc',
  '/images/gallery-54.webp': 'Sciatica: how lying, sitting and standing change it',
  '/images/gallery-55.webp': 'Sciatica: the different kinds of symptoms',
  '/images/gallery-56.webp': 'The sciatic nerve, the largest nerve in the body',
  '/images/gallery-57.webp': 'Sciatica: similar symptoms, different causes',
};

const GUIDE_PLACES = [
  { label: 'Back and sciatica', words: /sciati|spine|spinal|disc\b|\bback\b/i },
  { label: 'Neck and headaches', words: /neck|headache/i },
  { label: 'Hip and knee', words: /\bhip\b|knee|pelvi/i },
  { label: 'Foot and ankle', words: /heel|arch|ankle|plantar/i },
  { label: 'Arm, jaw and ribs', words: /elbow|jaw|\brib\b/i },
  { label: 'Long-lasting pain', words: /long-lasting/i },
  { label: 'Everyday life', words: /desk|sleep|sitting|pregnancy|stress|active people|athletes/i },
  { label: 'Your treatment', words: /treatment is chosen|approach|massage/i },
].filter(({ words }) => GALLERY_IMAGES.some((src) => words.test(GUIDE_TOPICS[src] ?? '')));

const guideTopic = (src: string, index: number) =>
  GUIDE_TOPICS[src] ?? `Patient guide ${index + 1}`;

/*
 * Several subjects appear on more than one guide (three on neck headaches,
 * three on knee pain, two on long-lasting pain, two on desk-work neck strain).
 * Shown with the same caption they look like duplicates. This numbers the
 * repeats — "… (1 of 3)" — computed from the shown list so the count is always
 * right. Guides with a one-off subject, or none, keep their plain caption.
 */
const guideLabel = (() => {
  const counts: Record<string, number> = {};
  GALLERY_IMAGES.forEach((src) => {
    const topic = GUIDE_TOPICS[src];
    if (topic) counts[topic] = (counts[topic] ?? 0) + 1;
  });
  const seen: Record<string, number> = {};
  const labels = new Map<string, string>();
  GALLERY_IMAGES.forEach((src, i) => {
    const topic = GUIDE_TOPICS[src];
    const base = guideTopic(src, i);
    if (topic && counts[topic] > 1) {
      seen[topic] = (seen[topic] ?? 0) + 1;
      labels.set(src, `${base} (${seen[topic]} of ${counts[topic]})`);
    } else {
      labels.set(src, base);
    }
  });
  return (src: string, index: number) => labels.get(src) ?? guideTopic(src, index);
})();

/* Hand a download to the browser. */
function triggerDownload(url: string, name: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const downloadName = (index: number) => `osteopathy-wellbeing-ct6-patient-guide-${index + 1}`;

/* If the canvas compositing cannot run, still save the raw artwork rather than
   failing the download altogether. */
function downloadRaw(href: string, index: number) {
  const extension = href.split('.').pop()?.split('?')[0] || 'webp';
  triggerDownload(href, `${downloadName(index)}.${extension}`);
}

/*
 * Paint a clinic footer strip beneath the guide and save that, so a guide
 * pinned up at a surgery or sent to a friend carries the practice's own name,
 * address, phone and web address — the correct ones, read from CLINIC, never
 * the wrong address some withheld guides once printed. Drawn below the artwork,
 * never over it. Everything is same-origin, so the canvas is not tainted; if
 * anything fails, the raw artwork is saved instead.
 */
function downloadWithStrip(href: string, index: number) {
  const art = new Image();
  art.onload = () => {
    const emblem = new Image();
    emblem.onload = () => compose(emblem);
    emblem.onerror = () => compose(null);
    emblem.src = '/video/emblem-close.jpg';

    function compose(mark: HTMLImageElement | null) {
      try {
        const w = art.naturalWidth || 788;
        const artH = art.naturalHeight || 1400;
        const stripH = Math.round(w * 0.2);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = artH + stripH;
        const ctx = canvas.getContext('2d');
        if (!ctx) { downloadRaw(href, index); return; }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(art, 0, 0, w, artH);
        ctx.fillStyle = '#0f172a'; // slate-900
        ctx.fillRect(0, artH, w, stripH);
        const pad = Math.round(stripH * 0.16);
        let textX = pad;
        if (mark) {
          const em = stripH - pad * 2;
          ctx.drawImage(mark, pad, artH + pad, em, em);
          textX = pad * 2 + em;
        }
        ctx.textBaseline = 'top';
        const f1 = Math.round(stripH * 0.17);
        const f2 = Math.round(stripH * 0.13);
        let y = artH + pad;
        ctx.fillStyle = '#ffffff';
        ctx.font = `600 ${f1}px Inter, system-ui, sans-serif`;
        ctx.fillText(CLINIC.name, textX, y);
        y += Math.round(f1 * 1.35);
        ctx.fillStyle = '#e2e8f0'; // slate-200
        ctx.font = `400 ${f2}px Inter, system-ui, sans-serif`;
        ctx.fillText(CLINIC.addressLine, textX, y);
        y += Math.round(f2 * 1.35);
        ctx.fillText(`${CLINIC.telephone}  ·  ${CLINIC.website}`, textX, y);
        canvas.toBlob((blob) => {
          if (!blob) { downloadRaw(href, index); return; }
          const url = URL.createObjectURL(blob);
          triggerDownload(url, `${downloadName(index)}.png`);
          setTimeout(() => URL.revokeObjectURL(url), 2000);
        }, 'image/png');
      } catch {
        downloadRaw(href, index);
      }
    }
  };
  art.onerror = () => downloadRaw(href, index);
  art.src = href;
}

/*
 * The clinic's own film, read from the list of films rather than typed here.
 *
 * This section used to be a "Virtual Clinic Tour" whose button opened a Google
 * Drive file that is a still picture (a patient guide, "56.png"), beside a
 * stock photograph of a Spanish hospital corridor captioned as the tour. There
 * has never been a tour film. Until the clinic supplies one, the section shows
 * a real film from the practice's own YouTube channel and says so.
 */
const clinicFilm = VIDEOS[1];
const clinicFilmEmbed = `https://www.youtube-nocookie.com/embed/${clinicFilm.youtubeId}?rel=0`;

/*
 * Keyboard focus for a pop-up window.
 *
 * Opening a guide with Enter used to leave focus on the tile behind the dark
 * overlay, so Tab walked through every hidden tile before reaching Close, and
 * closing dropped focus to the top of the page. This moves focus into the
 * window when it opens, keeps Tab inside it (the same pattern as the phone
 * menu drawer in App.tsx), and hands focus back to whatever opened it.
 * Focus that escapes by another route, such as out of the film player, is
 * brought back too.
 */
function useDialogFocus(open: boolean, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () =>
      Array.from(
        ref.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
    const frame = requestAnimationFrame(() => focusables()[0]?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!ref.current?.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) focusables()[0]?.focus();
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
      if (opener && document.contains(opener)) opener.focus();
    };
  }, [open, ref]);
}

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { showToast } = useToast();
  const { trackClick } = useAnalytics();

  /*
   * Choose by where it hurts. Each button matches the guide's real subject (the
   * words above, read off the guides themselves), a guide can sit under two of
   * them, and a button is only offered when a guide stands behind it.
   */
  const [place, setPlace] = useState('All guides');
  const filteredImages = useMemo(() => {
    const words = GUIDE_PLACES.find((g) => g.label === place)?.words;
    return words ? GALLERY_IMAGES.filter((src) => words.test(GUIDE_TOPICS[src] ?? '')) : GALLERY_IMAGES;
  }, [place]);

  const [isFilmOpen, setIsFilmOpen] = useState(false);

  const guideDialogRef = useRef<HTMLDivElement>(null);
  const filmDialogRef = useRef<HTMLDivElement>(null);
  useDialogFocus(selectedIndex !== null, guideDialogRef);
  useDialogFocus(isFilmOpen, filmDialogRef);

  // While any pop-up is open: lock the page behind it (no scrolling away) and
  // let the phone Back gesture close it instead of leaving the site.
  const anyDialogOpen = selectedIndex !== null || isFilmOpen;

  /*
   * Some of the artwork was saved on its side, so it opens portrait when the
   * content is landscape. Rotation is per-image and resets when you move on,
   * so turning one does not leave the next one crooked.
   */
  const [rotation, setRotation] = useState(0);

  const rotate = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setRotation((current) => (current + 90) % 360);
  }, []);

  const close = useCallback(() => {
    setSelectedIndex(null);
    setIsFilmOpen(false);
    setRotation(0);
  }, []);

  useScrollLock(anyDialogOpen);
  useBackToClose(anyDialogOpen, close);

  const next = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setRotation(0);
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_IMAGES.length));
  }, []);

  const prev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setRotation(0);
    setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length));
  }, []);

  const download = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    // Save the artwork with a clinic details strip composited beneath it, so a
    // shared guide can always be traced back to the practice.
    downloadWithStrip(GALLERY_IMAGES[selectedIndex], selectedIndex);
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      /* Escape must also reach the film, which opens without a
         selected guide — the arrow keys stay lightbox-only. */
      if (e.key === 'Escape' && (selectedIndex !== null || isFilmOpen)) {
        close();
        return;
      }
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'r' || e.key === 'R') rotate();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, isFilmOpen, close, next, prev, rotate]);

  return (
    <div className="max-w-7xl mx-auto space-y-10 md:space-y-14 pb-6">

      {/*
        * THE PAGE HERO - one pattern on Gallery, Resources, Locations, Contact
        * and Questions. The headline, the eyebrow and the lead used to sit
        * straight on the wallpaper, whose ground runs from near-black to pale
        * grey in patches, so the same words read at 1.7:1 in one place and
        * 6:1 in the next (teal-600 "guides" measured 1.68:1). A solid dark
        * panel makes the ground the same everywhere, so every colour on it
        * can be chosen once and trusted.
        */}
      <PageTop
        icon={Sparkles}
        eyebrow="Guides & film"
        title={<>Patient <span className="text-teal-300">guides</span></>}
        lead="Illustrated guides to the problems we treat, and a short film from the clinic."
      />

      <div className="space-y-8">
        <div className="rounded-[2rem] bg-[#fbfdfc] p-5 sm:p-7 shadow-lg">
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-slate-950">Which part of you is it about?</h2>
          <div role="group" aria-label="Show guides by part of the body" className="mt-4 flex flex-wrap gap-2.5">
            {['All guides', ...GUIDE_PLACES.map((g) => g.label)].map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={place === label}
                onClick={() => { setPlace(label); trackClick(`Guides: ${label}`); }}
                className={`min-h-11 px-4 rounded-xl text-base font-semibold transition-colors ${place === label ? 'bg-teal-700 text-white' : 'bg-white text-slate-800 border border-slate-300 hover:border-teal-600 hover:text-teal-800'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-base text-slate-700">
            {filteredImages.length === 1 ? '1 guide' : `${filteredImages.length} guides`}{place === 'All guides' ? '' : ` about: ${place.toLowerCase()}`}
          </p>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {/* One card, not a tile with a caption floating below it: the
              picture sits on top and the subject on a solid dark footer inside
              the same rounded shape, so each guide reads as a single object.
              The footer is opaque, so it stays readable whatever the moving
              wallpaper behind it is doing. */}
          {filteredImages.map((src) => (
            <motion.figure
              layout
              key={src}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex flex-col rounded-[2rem] shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] hover:shadow-premium transition-shadow border border-white/60 crystal-glass"
            >
            <div
              /*
               * These are portrait guides, not square photographs. A square
               * tile cropped away the top and bottom of every one - which is
               * where their headings and conclusions live.
               */
              className="aspect-[788/1400] overflow-hidden cursor-pointer relative group rounded-t-[2rem]"
              onClick={() => setSelectedIndex(GALLERY_IMAGES.indexOf(src))}
              /* A tile that only answers the mouse shuts out everyone on a
                 keyboard; role="button" + tabIndex puts it in the tab order,
                 and Enter/Space have to be wired by hand on a div. */
              role="button"
              tabIndex={0}
              aria-label={`Open guide: ${guideLabel(src, GALLERY_IMAGES.indexOf(src))}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(GALLERY_IMAGES.indexOf(src));
                }
              }}
            >
              <img src={src} alt="" loading="lazy" decoding="async" width={788} height={1400} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/30 transition-all duration-500 flex items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100 flex items-center justify-center text-white">
                  <Maximize2 size={20} />
                </div>
              </div>
            </div>
            {/* The subject in words, so a patient can choose by reading, not
                only by squinting at a thumbnail. Hidden from screen readers
                because the tile above already says it. Repeated subjects are
                numbered so the duplicates can be told apart. */}
            <figcaption aria-hidden="true" className="grow rounded-b-[2rem] bg-slate-950 px-4 pt-3 pb-4 text-sm font-medium leading-snug text-white">
              {guideLabel(src, GALLERY_IMAGES.indexOf(src))}
            </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      <motion.section 
        initial={{ y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px 20% 0px' }}
        className="bg-slate-900 rounded-[2.5rem] md:rounded-[3rem] p-7 sm:p-12 md:p-16 lg:p-20 text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-16 holographic-border shadow-glow-teal"
      >
        <div className="relative z-10 flex-1 space-y-6 md:space-y-8">
           <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight leading-tight">A film from the clinic</h2>
           <p className="text-lg text-slate-200 font-light leading-relaxed">
             The practice's own short film about the treatments it offers, from its YouTube channel.
           </p>
           <button
             onClick={() => {
                setIsFilmOpen(true);
                trackClick("Clinic Film Started");
             }}
             className="focus-inset px-8 sm:px-10 py-5 bg-teal-700 hover:bg-teal-800 text-white rounded-2xl font-bold flex items-center gap-3 transition-all shadow-xl shadow-teal-500/10 group active:scale-95"
           >
             Watch the clinic's film <Play size={20} className="group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
        {/* A real button, so the picture answers a keyboard as well as a
            mouse. The picture is the film's own thumbnail from YouTube. */}
        <button
          type="button"
          onClick={() => {
             setIsFilmOpen(true);
             trackClick("Clinic Film Thumbnail Clicked");
          }}
          aria-label={`Play the clinic's film: ${clinicFilm.title}`}
          className="focus-inset relative flex-1 w-full aspect-video rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group cursor-pointer bg-slate-950"
        >
          <img src={`https://i.ytimg.com/vi/${clinicFilm.youtubeId}/hqdefault.jpg`} loading="lazy" decoding="async" width={480} height={360} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" alt="" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <Play size={32} fill="white" className="ml-1" />
            </div>
          </div>
        </button>
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
      </motion.section>

      {/* The pop-ups are rendered through a portal to <body>, not left inside
          <main>. Inside main (its own z-10 stacking context) their z-90 was
          capped below the z-50 header and z-60 menu, so the Close, Download,
          Rotate and counter controls were drawn underneath the header and the
          phone could not reach them. On <body> they rise above all of it. */}
      {typeof document !== 'undefined' && createPortal(
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            key="guide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            ref={guideDialogRef}
            className="fixed inset-0 z-[var(--z-modal)] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Patient guide ${selectedIndex + 1} of ${GALLERY_IMAGES.length}: ${guideLabel(GALLERY_IMAGES[selectedIndex], selectedIndex)}`}
          >
            {/* One top bar: the page counter on the left, the controls on the
                right, clear of a phone's notch via the safe-area inset. */}
            <div
              className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between gap-2 px-4 pb-4"
              style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
            >
              <div className="text-white font-mono text-sm tracking-widest bg-slate-900/60 px-3 py-1 rounded-full">
                {selectedIndex + 1} / {GALLERY_IMAGES.length}
              </div>
              <div className="flex items-center gap-1">
                <button
                  aria-label={`Rotate this guide (currently ${rotation} degrees)`}
                  title="Rotate — or press R"
                  className="text-white hover:text-teal-400 p-2 transition"
                  onClick={rotate}
                >
                  <RotateCw size={28} />
                </button>
                <button aria-label="Download this guide" className="text-white hover:text-teal-400 p-2 transition" onClick={download}><Download size={28} /></button>
                <button aria-label="Close guide" className="text-white hover:text-teal-400 p-2 transition" onClick={close}><X size={28} /></button>
              </div>
            </div>

            <button aria-label="Previous guide" className="absolute left-4 text-white hover:text-teal-400 p-2 md:p-6 transition-transform hover:scale-110" onClick={prev}><ChevronLeft size={48} /></button>
            <button aria-label="Next guide" className="absolute right-4 text-white hover:text-teal-400 p-2 md:p-6 transition-transform hover:scale-110" onClick={next}><ChevronRight size={48} /></button>

            <motion.img
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              /* Rotation goes through motion, not an inline style: motion owns
                 the transform on this element and would overwrite it. */
              animate={{ scale: 1, opacity: 1, rotate: rotation }}
              transition={{ rotate: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
              src={GALLERY_IMAGES[selectedIndex]}
              alt={`${CLINIC.name} patient guide: ${guideLabel(GALLERY_IMAGES[selectedIndex], selectedIndex)}`}
              width={788}
              height={1400}
              /*
               * A rotated element keeps its original layout box, so at 90 or
               * 270 degrees the picture would spill off the screen unless the
               * limits are swapped: its width is now bound by the height of
               * the viewport, and vice versa.
               */
              className={cn(
                'object-contain shadow-2xl border border-white/5 rounded-lg',
                rotation % 180 === 0 ? 'max-w-full max-h-full' : 'max-w-[88vh] max-h-[88vw]'
              )}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}

        {isFilmOpen && (
          <motion.div
            key="clinic-film"
            ref={filmDialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[var(--z-modal)] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="The clinic's film"
          >
            <button
              aria-label="Close the film"
              className="absolute right-6 text-white hover:text-teal-400 p-2 transition-all hover:rotate-90"
              style={{ top: 'max(1.5rem, env(safe-area-inset-top))' }}
              onClick={close}
            >
              <X size={32} />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-5xl aspect-video bg-black rounded-[3rem] overflow-hidden shadow-glow-teal border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
               {/* nocookie, as on the Resources page: a patient should not be
                   tracked by a video host just for watching the clinic's film. */}
               <iframe
                 src={clinicFilmEmbed}
                 className="w-full h-full"
                 allow="autoplay; encrypted-media; picture-in-picture"
                 allowFullScreen
                 title={clinicFilm.title}
               />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </div>
  );
}
