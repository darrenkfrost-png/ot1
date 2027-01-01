import BodyPicker, { type BodyOption } from '../components/BodyPicker';
import PageTop from '../components/PageTop';
import { GALLERY_IMAGES, isWideGuide, smallImage } from '../data/images';
import { GUIDE_PLACES, GUIDE_TOPICS } from '../data/guideTopics';
import { VIDEOS } from '../data/resources';
import { motion, AnimatePresence } from 'motion/react';
import { Fragment, useMemo, useState, useCallback, useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, Download, Home, Play, Sparkles, Maximize2, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { useAddressFilters } from '../hooks/useAddressFilters';
import { useToast } from '../components/ToastSystem';
import { useAnalytics } from '../context/AnalyticsContext';
import { CLINIC } from '../data/clinic';
import { useScrollLock, useBackToClose } from '../components/ui/dialogControls';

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
        ctx.fillStyle = '#06303a'; // the site's deep sea
        ctx.fillRect(0, artH, w, stripH);
        const pad = Math.round(stripH * 0.16);
        let textX = pad;
        if (mark) {
          const em = stripH - pad * 2;
          // The emblem's picture is wide, so its middle square is cut to a circle, never squeezed.
          const side = Math.min(mark.naturalWidth, mark.naturalHeight);
          ctx.save();
          ctx.beginPath();
          ctx.arc(pad + em / 2, artH + pad + em / 2, em / 2, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(mark, (mark.naturalWidth - side) / 2, (mark.naturalHeight - side) / 2, side, side, pad, artH + pad, em, em);
          ctx.restore();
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
        ctx.fillText(`${CLINIC.telephone}  ·  ${CLINIC.website.replace(/^https?:\/\//, '')}`, textX, y);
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

const ALL = 'All guides';
const VIEWER_BUTTON = 'flex items-center justify-center shrink-0 w-12 h-12 rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-teal-200 transition-colors focus-visible:outline-teal-300';
/** Every guide once, under the first place that fits it; anything that fits none goes at the end and is never dropped. */
const CHAPTERS = (() => {
  const left = new Set<string>(GALLERY_IMAGES);
  const take = (fits: (src: string) => boolean) => GALLERY_IMAGES.filter((src) => left.has(src) && fits(src) && left.delete(src));
  return [...GUIDE_PLACES.map(({ label, words }) => ({ label: label as string, guides: take((src) => words.test(GUIDE_TOPICS[src] ?? '')) })), { label: 'More guides', guides: take(() => true) }].filter((c) => c.guides.length);
})();
const GUIDE_CHOICES: BodyOption[] = [{ label: ALL, lit: [], look: null }, ...GUIDE_PLACES].map(({ label, lit, look }) => ({ id: label, label, lit, look }));

export default function GalleryPage() {
  // /gallery?guide=57b opens on that guide (the shelf on Patient Resources links here).
  const [selectedIndex, setSelectedIndex] = useState<number | null>(() => {
    const at = GALLERY_IMAGES.indexOf(`/images/gallery-${new URLSearchParams(window.location.search).get('guide')}.webp`);
    return at < 0 ? null : at;
  });
  const { showToast } = useToast();
  const { trackClick } = useAnalytics();

  /*
   * Choose by where it hurts. Each button matches the guide's real subject (the
   * words above, read off the guides themselves), a guide can sit under two of
   * them, and a button is only offered when a guide stands behind it.
   */
  // The choice lives in the address, so Back, a refresh and the search box all agree about it.
  const { params, change } = useAddressFilters();
  const asked = params.get('part');
  const place = GUIDE_PLACES.some((g) => g.label === asked) ? asked! : ALL;
  const filteredImages = useMemo(() => {
    const words = GUIDE_PLACES.find((g) => g.label === place)?.words;
    // With no place chosen, in the order the chapters show them, so Next goes to the guide beside it.
    return words ? GALLERY_IMAGES.filter((src) => words.test(GUIDE_TOPICS[src] ?? '')) : CHAPTERS.flatMap((c) => c.guides);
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
  const [larger, setLarger] = useState(false);

  const rotate = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLarger(false);
    setRotation((current) => (current + 90) % 360);
  }, []);

  const close = useCallback(() => {
    setSelectedIndex(null);
    setIsFilmOpen(false);
    setLarger(false);
    setRotation(0);
  }, []);

  useScrollLock(anyDialogOpen);
  useBackToClose(anyDialogOpen, close);

  /*
   * Next and Previous walk through the guides on show, so somebody who chose
   * "Foot and ankle" is never led off into headaches. selectedIndex stays the
   * guide's place in the full list, because its name and download depend on it.
   */
  const step = useCallback((by: 1 | -1) => {
    setRotation(0);
    setSelectedIndex((now) => {
      if (now === null) return null;
      const at = filteredImages.indexOf(GALLERY_IMAGES[now]);
      return GALLERY_IMAGES.indexOf(filteredImages[(at + by + filteredImages.length) % filteredImages.length]);
    });
  }, [filteredImages]);

  /* Larger: the guide at its full size, moved about by scrolling. The choice is
     kept from one guide to the next, for somebody who needs it every time. */
  const stage = useRef<HTMLDivElement>(null);
  // The spot that was tapped comes to the middle; from the button it is the top, centred.
  const spot = useRef({ x: 0.5, y: 0 });
  const resize = useCallback((e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const onGuide = e.currentTarget instanceof HTMLImageElement && r.width > 0 && r.height > 0;
    spot.current = onGuide ? { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height } : { x: 0.5, y: 0 };
    setRotation(0);
    setLarger((was) => !was);
  }, []);
  useEffect(() => {
    const box = stage.current;
    box?.scrollTo({ left: spot.current.x * box.scrollWidth - box.clientWidth / 2, top: spot.current.y * box.scrollHeight - box.clientHeight / 2, behavior: 'instant' });
    spot.current = { x: 0.5, y: 0 };
    if (larger) stage.current?.focus({ preventScroll: true });
  }, [larger, selectedIndex]);

  // One finger, clearly sideways, and never while a larger guide is being moved about.
  const finger = useRef<{ x: number; y: number } | null>(null);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => { finger.current = e.touches.length === 1 && !larger ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; },
    onTouchEnd: (e: React.TouchEvent) => {
      const from = finger.current;
      finger.current = null;
      if (!from || filteredImages.length < 2) return;
      const x = e.changedTouches[0].clientX - from.x;
      const y = e.changedTouches[0].clientY - from.y;
      if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) step(x < 0 ? 1 : -1);
    },
  };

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
      // A larger guide uses the arrow keys to move about.
      if (e.key === 'ArrowRight' && !larger) step(1);
      if (e.key === 'ArrowLeft' && !larger) step(-1);
      if (e.key === 'r' || e.key === 'R') rotate();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, isFilmOpen, close, step, rotate, larger]);

  /* One card, not a tile with a caption floating below it: the
              picture sits on top and the subject on a solid dark footer inside
              the same rounded shape, so each guide reads as a single object.
              The footer is opaque, so it stays readable whatever the moving
              wallpaper behind it is doing. */
  const tile = (src: string) => (
            <motion.figure
              layout
              key={src}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="guide-tile h-full"
            >
            <div className="depth-card h-full flex flex-col rounded-[2rem] shadow-[0_8px_32px_0_rgba(6,48,58,0.07)] hover:shadow-premium transition-shadow border border-white/60 crystal-glass">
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
              {/* A wide guide would lose both its sides in a tall tile, so it
                  is shown whole, over a soft copy of itself. */}
              {isWideGuide(src) && (
                <img src={smallImage(src)} alt="" loading="lazy" decoding="async" width={1400} height={788} className="absolute inset-0 w-full h-full object-cover blur-xl scale-125 opacity-60" />
              )}
              <img
                src={smallImage(src)}
                srcSet={`${smallImage(src)} 480w, ${src} ${isWideGuide(src) ? 1400 : 788}w`}
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                alt=""
                loading="lazy"
                decoding="async"
                width={isWideGuide(src) ? 1400 : 788}
                height={isWideGuide(src) ? 788 : 1400}
                className={cn(
                  'relative w-full h-full transition-transform duration-700',
                  isWideGuide(src) ? 'object-contain group-hover:scale-105' : 'object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110',
                )}
              />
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
            </div>
            </motion.figure>
  );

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
        <BodyPicker
          title="Which part of you is it about?"
          intro="Press one to see only those guides."
          options={GUIDE_CHOICES}
          value={place}
          onChange={(next) => { change({ part: next && next !== ALL ? next : null }); trackClick(`Guides: ${next ?? ALL}`); }}
          className="rounded-[2rem] sm:rounded-[3rem]"
        >
          <p role="status" className="text-lg text-white">
            {filteredImages.length === 1 ? '1 guide' : `${filteredImages.length} guides`}{place === ALL ? '' : ` about: ${place.toLowerCase()}`}
          </p>
        </BodyPicker>

        {place === ALL ? (
          <div className="space-y-12 md:space-y-16">
            {CHAPTERS.map((c, n) => (
              <section key={c.label} aria-labelledby={`chapter-${n}`} data-chapter={c.label}>
                <div className="mb-5 flex items-center gap-4 rounded-3xl bg-[#052c35] px-5 py-3">
                  <h2 id={`chapter-${n}`} className="font-display text-2xl font-medium tracking-tight text-white md:text-4xl">{c.label}</h2>
                  <span aria-hidden="true" className="h-px grow bg-gradient-to-r from-teal-300 to-transparent" />
                  <span className="shrink-0 text-base text-teal-100">{c.guides.length === 1 ? '1 guide' : `${c.guides.length} guides`}</span>
                </div>
                {/* On a phone each chapter is one row to swipe; from a tablet up it is a wall. */}
                <div className="guide-row -mx-4 flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:p-0 lg:grid-cols-4">
                  {c.guides.map((src) => <Fragment key={src}>{tile(src)}</Fragment>)}
                </div>
              </section>
            ))}
          </div>
        ) : (
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          {filteredImages.map(tile)}
        </motion.div>
        )}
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
            className="fixed inset-0 z-[var(--z-modal)] bg-slate-950 flex flex-col text-white"
            role="dialog"
            aria-modal="true"
            aria-label={`Patient guide: ${guideLabel(GALLERY_IMAGES[selectedIndex], selectedIndex)}`}
          >
            {/* Rows, not layers: name and controls, then the guide, then (on a
                phone) the arrows. Nothing lies over the words being read. */}
            <div
              className="shrink-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 sm:px-6 pb-2"
              style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
            >
              <p aria-live="polite" className="min-w-0 flex-1 basis-40 leading-snug">
                <span className="block font-semibold line-clamp-2">{guideLabel(GALLERY_IMAGES[selectedIndex], selectedIndex)}</span>
                <span className="block text-sm text-teal-100">
                  {filteredImages.indexOf(GALLERY_IMAGES[selectedIndex]) + 1} of {filteredImages.length}{place === ALL ? '' : `, ${place}`}
                </span>
              </p>
              <div className="ml-auto flex items-center gap-1 sm:gap-2">
                <button type="button" aria-pressed={larger} aria-label="Larger" title="Larger" className={cn(VIEWER_BUTTON, 'sm:w-auto sm:px-4 gap-2 font-semibold', larger && 'bg-teal-300 text-slate-950 hover:bg-white hover:text-slate-950')} onClick={resize}>
                  {larger ? <ZoomOut size={22} aria-hidden="true" /> : <ZoomIn size={22} aria-hidden="true" />}
                  <span className="hidden sm:inline">Larger</span>
                </button>
                <button type="button" aria-label={`Turn this guide (now at ${rotation} degrees)`} title="Turn, or press R" className={VIEWER_BUTTON} onClick={rotate}><RotateCw size={22} aria-hidden="true" /></button>
                <button type="button" aria-label="Download this guide" title="Download" className={VIEWER_BUTTON} onClick={download}><Download size={22} aria-hidden="true" /></button>
                <button type="button" aria-label="Close guide" title="Close" className={VIEWER_BUTTON} onClick={close}><X size={24} aria-hidden="true" /></button>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex items-stretch md:gap-4 md:px-4" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
              {filteredImages.length > 1 && (
                <button type="button" aria-label="Previous guide" className={cn(VIEWER_BUTTON, 'hidden md:flex self-center w-14 h-14')} onClick={() => step(-1)}><ChevronLeft size={32} aria-hidden="true" /></button>
              )}
              <div
                ref={stage}
                tabIndex={larger ? 0 : -1}
                role={larger ? 'region' : undefined}
                aria-label={larger ? 'The guide, larger. Scroll to move around it.' : undefined}
                {...swipe}
                onClick={(e) => { if (e.target === e.currentTarget && !larger) close(); }}
                className={cn(
                  '[container-type:size] flex-1 min-w-0 grid place-items-center focus-visible:outline-teal-300 focus-visible:-outline-offset-4',
                  larger ? 'overflow-auto overscroll-contain' : 'overflow-hidden place-content-center px-3 md:px-0'
                )}
              >
                <motion.img
                  key={selectedIndex}
                  initial={{ scale: 0.96, opacity: 0 }}
                  /* Rotation goes through motion, not an inline style: motion owns
                     the transform on this element and would overwrite it. */
                  animate={{ scale: 1, opacity: 1, rotate: rotation }}
                  transition={{ rotate: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                  src={GALLERY_IMAGES[selectedIndex]}
                  alt={`${CLINIC.name} patient guide: ${guideLabel(GALLERY_IMAGES[selectedIndex], selectedIndex)}`}
                  width={isWideGuide(GALLERY_IMAGES[selectedIndex]) ? 1400 : 788}
                  height={isWideGuide(GALLERY_IMAGES[selectedIndex]) ? 788 : 1400}
                  /*
                   * Bound by the room it has (cq units measure the box above). A
                   * turned picture keeps its original layout box, so at 90 or 270
                   * degrees its width is bound by the room's height, and vice versa.
                   */
                  className={cn(
                    'rounded-lg',
                    larger ? 'max-w-none cursor-zoom-out' : 'object-contain cursor-zoom-in',
                    !larger && (rotation % 180 === 0 ? 'w-auto h-auto max-w-full max-h-[100cqh]' : 'w-auto h-auto max-w-[100cqh] max-h-[100cqw]')
                  )}
                  onClick={resize}
                />
              </div>
              {filteredImages.length > 1 && (
                <button type="button" aria-label="Next guide" className={cn(VIEWER_BUTTON, 'hidden md:flex self-center w-14 h-14')} onClick={() => step(1)}><ChevronRight size={32} aria-hidden="true" /></button>
              )}
            </div>

            <div className="shrink-0 flex items-center justify-between gap-3 px-4 pt-2 md:pt-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
              {filteredImages.length > 1 && (
                <button type="button" aria-label="Previous guide" className={cn(VIEWER_BUTTON, 'md:hidden')} onClick={() => step(-1)}><ChevronLeft size={26} aria-hidden="true" /></button>
              )}
              {/* A wide guide on an upright phone is only as wide as the phone. */}
              <p className="flex-1 text-center text-sm text-teal-50 md:hidden">
                {larger ? 'Drag to move around the guide.' : isWideGuide(GALLERY_IMAGES[selectedIndex]) ? 'A wide guide. Tap it to read it larger.' : 'Tap the guide to read it larger.'}
              </p>
              {filteredImages.length > 1 && (
                <button type="button" aria-label="Next guide" className={cn(VIEWER_BUTTON, 'md:hidden')} onClick={() => step(1)}><ChevronRight size={26} aria-hidden="true" /></button>
              )}
            </div>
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
