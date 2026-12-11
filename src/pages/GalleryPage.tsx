import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { m, AnimatePresence, useReducedMotion, type PanInfo } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Maximize2,
  Camera,
  ArrowDown,
  ArrowRight,
  CalendarDays,
  MapPin,
  Images,
  GraduationCap
} from 'lucide-react';
import galleryHeroBg from '../assets/gallery/gallery-hero-background.webp';
import {
  GALLERY_EVENTS,
  ALL_GALLERY_PHOTOS,
  GALLERY_HIGHLIGHTS,
  type GalleryPhoto
} from '../data/galleryData';

const DECK_INTERVAL_MS = 4500;

/**
 * Hero "photo deck": polaroid cards fanned around a centre card.
 * Active card is front-centre, neighbours fan left/right, the rest wait behind.
 * Autoplays (pauses on hover/focus/hidden tab), supports swipe, arrows, dots and click-to-open.
 */
function HeroPhotoDeck({ photos, onOpen }: { photos: GalleryPhoto[]; onOpen: (index: number) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = photos.length;
  const draggedRef = useRef(false);

  const go = useCallback((dir: 1 | -1) => setActive((a) => (a + dir + count) % count), [count]);

  // Autoplay
  useEffect(() => {
    if (reduceMotion || paused || count < 2) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(1);
    }, DECK_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [active, paused, reduceMotion, go, count]);

  // Relative slot of each photo: 0 = centre, -1 = left, 1 = right, others = back
  const slotOf = (i: number) => {
    let rel = (i - active + count) % count;
    if (rel > count / 2) rel -= count;
    return rel;
  };

  const layoutFor = (rel: number) => {
    if (rel === 0) return { x: '0%', y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 };
    if (rel === -1) return { x: '-58%', y: 18, rotate: -9, scale: 0.84, opacity: 0.9, zIndex: 20 };
    if (rel === 1) return { x: '58%', y: 18, rotate: 9, scale: 0.84, opacity: 0.9, zIndex: 20 };
    return { x: '0%', y: -14, rotate: rel > 0 ? 4 : -4, scale: 0.72, opacity: 0.45, zIndex: 10 };
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // Keep the flag briefly so the click fired at the end of a swipe is ignored
    window.setTimeout(() => { draggedRef.current = false; }, 0);
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-5xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Gallery highlights"
    >
      {/* Ambient backdrop: blurred colour wash from the active photo (cross-fades) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-6 h-[340px] sm:h-[420px] lg:h-[480px] [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,black,transparent)]">
        <AnimatePresence initial={false}>
          <m.img
            key={photos[active]?.id}
            src={photos[active]?.thumb}
            width={photos[active]?.width}
            height={photos[active]?.height}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.9, ease: 'easeOut' }}
            className="absolute inset-0 h-full w-full scale-110 object-cover blur-3xl saturate-150"
          />
        </AnimatePresence>
      </div>

      {/* Stage */}
      <div className="relative mx-auto h-[300px] w-full sm:h-[380px] lg:h-[440px]">
        {/* Dashed orbit motif + soft floor shadow */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[86%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-brand/25" />
        <div aria-hidden="true" className="absolute bottom-2 left-1/2 h-10 w-[60%] -translate-x-1/2 rounded-[100%] bg-navy/15 blur-2xl" />

        {photos.map((photo, i) => {
          const rel = slotOf(i);
          const isActive = rel === 0;
          const isSide = Math.abs(rel) === 1;
          return (
            <m.button
              key={photo.id}
              type="button"
              aria-label={isActive ? `${photo.alt}. Open full size` : `Show photo ${i + 1} of ${count}`}
              aria-current={isActive ? 'true' : undefined}
              tabIndex={isActive || isSide ? 0 : -1}
              onClick={() => {
                if (draggedRef.current) return;
                if (isActive) onOpen(i);
                else setActive(i);
              }}
              onDragStart={() => { draggedRef.current = true; }}
              initial={false}
              animate={layoutFor(rel)}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }}
              drag={isActive && !reduceMotion ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={isActive ? onDragEnd : undefined}
              className="group absolute left-1/2 top-1/2 w-[240px] -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-pan-y rounded-2xl bg-white p-2.5 pb-11 text-left shadow-[0_24px_60px_-20px_rgba(11,37,69,0.45)] ring-1 ring-slate-900/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-[#0c1a2e] dark:ring-white/10 sm:w-[320px] sm:p-3 sm:pb-12 lg:w-[400px]"
              style={{ marginLeft: 0 }}
            >
              {/* Washi-tape strip */}
              <span
                aria-hidden="true"
                className={`absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rounded-sm bg-[#BFE8FA]/80 shadow-sm backdrop-blur-[2px] sm:w-24 ${i % 2 ? 'rotate-[4deg]' : '-rotate-[5deg]'}`}
              />
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                <img
                  src={photo.thumb}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  draggable={false}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {isActive && (
                  <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 size={14} aria-hidden="true" />
                  </span>
                )}
              </span>
              <span className="absolute inset-x-3 bottom-3 flex items-center justify-between sm:bottom-3.5">
                <span className="min-w-0 truncate font-orbitron text-[10px] font-bold uppercase tracking-widest text-navy dark:text-white">
                  {photo.tag ?? `Moment ${String(i + 1).padStart(2, '0')}`}
                </span>
                <span className="font-orbitron text-[10px] font-bold tracking-widest text-slate-400">
                  {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </span>
            </m.button>
          );
        })}
      </div>

      {/* Controls: glass bar with prev / thumbnails (with autoplay progress) / next */}
      <div className="mt-9 flex justify-center">
        <div className="flex items-center gap-2 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-[0_12px_32px_-14px_rgba(11,37,69,0.35)] backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-navy transition-colors duration-200 hover:bg-navy hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:text-white"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2" role="group" aria-label="Choose photo">
            {photos.map((photo, i) => {
              const isActive = i === active;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative h-9 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 sm:h-10 sm:w-14 ${isActive ? 'ring-2 ring-brand' : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0'}`}
                >
                  <img src={photo.thumb} width={photo.width} height={photo.height} alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
                  {isActive && (
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-black/25">
                      <span
                        key={`${active}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-brand"
                        style={
                          reduceMotion || paused
                            ? { width: '100%' }
                            : { animation: `galleryDeckProgress ${DECK_INTERVAL_MS}ms linear forwards` }
                        }
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <span aria-hidden="true" className="hidden min-w-[52px] text-center font-orbitron text-[11px] font-bold tracking-widest text-slate-500 sm:block dark:text-slate-400">
            <span className="text-navy dark:text-white">{String(active + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-navy text-white transition-colors duration-200 hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">Photo {active + 1} of {count}</p>
    </div>
  );
}


/* ------------------------------------------------------------------ */
/* Bento layout: choose tile spans per breakpoint so the grid has no   */
/* gaps while respecting each photo's natural shape as far as possible */
/* ------------------------------------------------------------------ */
type TileSpan = { c: 1 | 2 | 3 | 4; r: 1 | 2 };

/** Simulates CSS `grid-auto-flow: row dense` and returns the number of empty cells. */
const countGridHoles = (spans: TileSpan[], cols: number): number => {
  const filled = new Set<string>();
  let maxRow = 0;
  for (const { c, r } of spans) {
    const w = Math.min(c, cols);
    for (let row = 0; ; row++) {
      let placed = false;
      for (let col = 0; col + w <= cols; col++) {
        let fits = true;
        for (let i = 0; i < r && fits; i++) for (let j = 0; j < w && fits; j++) if (filled.has(`${row + i}:${col + j}`)) fits = false;
        if (fits) {
          for (let i = 0; i < r; i++) for (let j = 0; j < w; j++) filled.add(`${row + i}:${col + j}`);
          maxRow = Math.max(maxRow, row + r);
          placed = true;
          break;
        }
      }
      if (placed) break;
    }
  }
  return maxRow * cols - filled.size;
};

/** Candidate spans per photo with a "shape compromise" cost (0 = natural fit). */
const tileOptions = (p: GalleryPhoto, index: number, cols: number): Array<{ span: TileSpan; cost: number }> => {
  const ratio = p.width / p.height;
  if (index === 0) {
    // Feature tile is normally 2×2; a full-width banner is a fallback that small,
    // same-shaped sets (e.g. four landscape photos on a 3-column grid) need to avoid a gap.
    if (cols <= 2) return [{ span: { c: cols >= 2 ? 2 : 1, r: 2 }, cost: 0 }];
    return [{ span: { c: 2, r: 2 }, cost: 0 }, { span: { c: cols as TileSpan['c'], r: 2 }, cost: 6 }];
  }
  if (ratio < 0.9) return [{ span: { c: 1, r: 2 }, cost: 0 }, { span: { c: 1, r: 1 }, cost: 3 }];
  if (ratio > 1.25) return [{ span: { c: 1, r: 1 }, cost: ratio > 1.6 ? 1 : 0 }, { span: { c: 2, r: 1 }, cost: ratio > 1.6 ? 0 : 2 }];
  return [{ span: { c: 1, r: 1 }, cost: 0 }];
};

const layoutCache = new Map<string, TileSpan[]>();

/** Best gap-free span assignment (exhaustive for small events, greedy fallback for large ones). */
const computeTileSpans = (eventId: string, photos: GalleryPhoto[], cols: number): TileSpan[] => {
  const key = `${eventId}:${cols}`;
  const cached = layoutCache.get(key);
  if (cached) return cached;

  const options = photos.map((p, i) => tileOptions(p, i, cols));
  const combos = options.reduce((n, o) => n * o.length, 1);
  let best: TileSpan[] = options.map((o) => o[0].span);

  if (combos <= 20000) {
    let bestScore = Infinity;
    const choice: number[] = new Array(options.length).fill(0);
    for (let n = 0; n < combos; n++) {
      // decode n into a mixed-radix choice vector
      let rem = n;
      for (let i = 0; i < options.length; i++) {
        choice[i] = rem % options[i].length;
        rem = Math.floor(rem / options[i].length);
      }
      const spans = choice.map((ci, i) => options[i][ci].span);
      const cost = choice.reduce((sum, ci, i) => sum + options[i][ci].cost, 0);
      const score = countGridHoles(spans, cols) * 10 + cost;
      if (score < bestScore) {
        bestScore = score;
        best = spans;
        if (score === 0) break;
      }
    }
  }

  layoutCache.set(key, best);
  return best;
};

/** Literal class names (so Tailwind generates them) for each breakpoint's spans. */
const SPAN_CLASSES = {
  base: { c1: 'col-span-1', c2: 'col-span-2', c3: 'col-span-2', c4: 'col-span-2', r1: 'row-span-1', r2: 'row-span-2' },
  sm: { c1: 'sm:col-span-1', c2: 'sm:col-span-2', c3: 'sm:col-span-3', c4: 'sm:col-span-3', r1: 'sm:row-span-1', r2: 'sm:row-span-2' },
  lg: { c1: 'lg:col-span-1', c2: 'lg:col-span-2', c3: 'lg:col-span-3', c4: 'lg:col-span-4', r1: 'lg:row-span-1', r2: 'lg:row-span-2' },
} as const;

const spanClassFor = (bp: keyof typeof SPAN_CLASSES, span: TileSpan) =>
  `${SPAN_CLASSES[bp][`c${span.c}` as const]} ${SPAN_CLASSES[bp][span.r === 2 ? 'r2' : 'r1']}`;

export function GalleryPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{ list: GalleryPhoto[]; index: number } | null>(null);

  const visibleEvents = useMemo(
    () => (filter === 'all' ? GALLERY_EVENTS : GALLERY_EVENTS.filter((e) => e.id === filter)),
    [filter]
  );
  const visiblePhotos = useMemo(() => visibleEvents.flatMap((e) => e.photos), [visibleEvents]);

  const openLightbox = useCallback((list: GalleryPhoto[], index: number) => setLightbox({ list, index }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const stepLightbox = useCallback((dir: 1 | -1) => {
    setLightbox((lb) => (lb ? { ...lb, index: (lb.index + dir + lb.list.length) % lb.list.length } : lb));
  }, []);

  // Lightbox keyboard navigation & body lock
  useEffect(() => {
    if (!lightbox) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox, closeLightbox, stepLightbox]);

  const current = lightbox ? lightbox.list[lightbox.index] : null;

  return (
    <div className="w-full flex flex-col bg-[#F7FAFC] dark:bg-ink-800 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Ambient Lighting & Subtle Grid Texture */}
      <div 
        className="absolute inset-0 bg-grid-brand bg-[size:40px_40px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute w-[700px] h-[700px] bg-brand/7 dark:bg-brand/10 rounded-full blur-[170px] -top-20 left-1/4 -translate-x-1/2 pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute w-[600px] h-[600px] bg-brand-light/6 dark:bg-brand-light/8 rounded-full blur-[160px] top-96 right-0 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* ========================================================================= */}
      {/* 1. HERO: EDITORIAL HEADER + FANNED POLAROID PHOTO DECK                    */}
      {/* ========================================================================= */}
      <section
        aria-labelledby="gallery-heading"
        className="relative isolate w-full overflow-hidden border-b border-slate-200/80 px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:px-8 dark:border-white/10"
      >
        {/* Background artwork + veils (keeps the decorative side polaroids, calms the centre) */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none select-none">
          <img
            src={galleryHeroBg}
            width={1024}
            height={576}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            draggable={false}
          />
          <div className="absolute inset-0 bg-white/25 dark:bg-ink-800/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_50%_22%,rgba(255,255,255,0.9),transparent_75%)] dark:bg-[radial-gradient(ellipse_40%_35%_at_50%_22%,rgba(6,14,26,0.9),transparent_75%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F7FAFC] to-transparent dark:from-ink-800" />
        </div>

        {/* Header */}
        <div className="relative mx-auto max-w-3xl text-center">
          <m.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white/90 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0077A8] shadow-sm backdrop-blur-sm dark:bg-ink-600/90 dark:text-brand-light"
          >
            <Camera size={13} aria-hidden="true" />
            Our Gallery
          </m.span>

          <m.h1
            id="gallery-heading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-montserrat text-4xl font-extrabold leading-[1.1] tracking-tight text-navy dark:text-white sm:text-5xl lg:text-[54px]"
          >
            Moments That{' '}
            <span className="bg-gradient-to-r from-brand to-navy bg-clip-text text-transparent dark:from-brand-light dark:to-white">
              Bring Technology to Life
            </span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg"
          >
            Real moments from our interactions, collaborations, learning sessions and technology-driven engagements.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => document.getElementById('gallery-archive')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-navy px-7 font-orbitron text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_10px_26px_-8px_rgba(11,37,69,0.6)] transition-colors duration-200 hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto"
            >
              Browse All Photos
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="group inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-navy/20 bg-white/85 px-7 text-xs font-bold uppercase tracking-wider text-navy backdrop-blur transition-colors duration-200 hover:border-brand hover:text-[#0077A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto dark:border-white/25 dark:bg-white/5 dark:text-white"
            >
              Work With Us
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </m.div>
        </div>

        {/* Photo deck */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 sm:mt-14"
        >
          <HeroPhotoDeck photos={GALLERY_HIGHLIGHTS} onOpen={(i) => openLightbox(GALLERY_HIGHLIGHTS, i)} />
        </m.div>

      </section>

      {/* ========================================================================= */}
      {/* 2. INTRO + AT-A-GLANCE STATS                                              */}
      {/* ========================================================================= */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="text-center lg:col-span-6 lg:text-left">
            <span className="font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0077A8] dark:text-brand-light">
              Real moments · Real people · Real work
            </span>
            <h2 className="mt-3 font-montserrat text-3xl font-extrabold tracking-tight text-navy dark:text-white sm:text-4xl">
              Inside SHM, on campus &amp; at the office
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600 dark:text-slate-300 lg:mx-0">
              From recruitment drives and hands-on technology sessions on campus to celebrations with our own team — these are the moments that shape how we work together.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            {[
              { icon: GraduationCap, value: GALLERY_EVENTS.filter((e) => e.kind === 'campus').length, label: 'Campuses visited' },
              { icon: Sparkles, value: GALLERY_EVENTS.filter((e) => e.kind === 'celebration').length, label: 'Team events' },
              { icon: CalendarDays, value: GALLERY_EVENTS.length, label: 'Events covered' },
              { icon: Images, value: ALL_GALLERY_PHOTOS.length, label: 'Moments captured' },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_-18px_rgba(11,37,69,0.35)] dark:border-white/10 dark:bg-white/5"
              >
                <Icon size={20} className="text-brand" aria-hidden="true" />
                <dd className="mt-3 font-montserrat text-3xl font-extrabold text-navy dark:text-white">{value}</dd>
                <dt className="mt-0.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. EVENT ARCHIVE: FILTER TABS + EVENT STORIES + MASONRY GRIDS             */}
      {/* ========================================================================= */}
      <section
        id="gallery-archive"
        aria-labelledby="gallery-archive-heading"
        className="relative z-10 mx-auto w-full max-w-7xl scroll-mt-24 border-t border-slate-200/80 px-4 py-14 sm:px-6 sm:py-20 lg:px-8 dark:border-white/10"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0077A8] dark:text-brand-light">
            <Camera size={13} aria-hidden="true" />
            Photo Archive
          </span>
          <h2 id="gallery-archive-heading" className="mt-4 font-montserrat text-3xl font-extrabold tracking-tight text-navy dark:text-white sm:text-4xl">
            Events &amp; Moments
          </h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-slate-600 dark:text-slate-300">
            Browse every moment, or filter by event.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex justify-center">
          <div role="tablist" aria-label="Filter by event" className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-slate-200/80 bg-white p-1.5 shadow-sm dark:border-white/10 dark:bg-white/5">
            {[{ id: 'all', label: 'All Events', count: ALL_GALLERY_PHOTOS.length }, ...GALLERY_EVENTS.map((e) => ({ id: e.id, label: e.label, count: e.photos.length }))].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    active
                      ? 'bg-navy text-white shadow-[0_6px_18px_-6px_rgba(11,37,69,0.6)]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Events */}
        <div className="mt-12 space-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleEvents.map((event) => (
              <m.article
                key={event.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-labelledby={`event-${event.id}-title`}
              >
                {/* Event story header: solid text panel + properly framed cover photo */}
                {(() => {
                  const festive = event.kind === 'celebration';
                  const cover = event.photos.find((ph) => ph.id === event.cover) ?? event.photos[0];
                  const accent = festive ? 'text-[#FCD34D]' : 'text-[#7DD8FF]';
                  return (
                    <div
                      className={`relative grid grid-cols-1 overflow-hidden rounded-3xl text-white lg:grid-cols-12 ${
                        festive
                          ? 'bg-gradient-to-br from-[#5A1220] via-[#6E1B1B] to-[#7A2E10] shadow-[0_24px_60px_-28px_rgba(120,30,20,0.75)]'
                          : 'bg-gradient-to-br from-navy via-[#0D2E55] to-[#0F3A66] shadow-[0_24px_60px_-28px_rgba(11,37,69,0.7)]'
                      }`}
                    >
                      {/* Cover photo */}
                      <figure className="relative aspect-[16/9] sm:aspect-[21/9] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[360px]">
                        <img
                          src={cover.thumb}
                          srcSet={`${cover.thumb} ${Math.round(cover.width * Math.min(1, 960 / Math.max(cover.width, cover.height)))}w, ${cover.image} ${cover.width}w`}
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          width={cover.width}
                          height={cover.height}
                          className="absolute inset-0 h-full w-full object-cover"
                          style={{ objectPosition: event.coverPosition ?? '50% 50%' }}
                        />
                        {event.photos.length === 1 && (
                          <button
                            type="button"
                            onClick={() => openLightbox(visiblePhotos, visiblePhotos.findIndex((v) => v.id === cover.id))}
                            aria-label={`${cover.caption} — ${event.label}. Open full size`}
                            className="group absolute inset-0 z-10 flex cursor-pointer items-end justify-end p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                          >
                            <span className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-navy shadow-md transition-colors duration-200 group-hover:bg-white">
                              <Maximize2 size={14} aria-hidden="true" />
                              View photo
                            </span>
                          </button>
                        )}
                        {/* Fade into the text panel: bottom edge on mobile, left edge on desktop */}
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r ${festive ? 'from-[#6E1B1B]' : 'from-[#0D2E55]'} via-transparent to-transparent lg:via-30%`}
                        />
                      </figure>

                      {/* Text panel */}
                      <div className="relative p-6 sm:p-8 lg:order-1 lg:col-span-6 lg:p-10">
                        {festive && (
                          <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[#F59E0B]/20 blur-3xl" />
                        )}
                        <span
                          className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-orbitron text-[11px] font-bold uppercase tracking-widest ${
                            festive ? 'border-[#FCD34D]/45 bg-[#F59E0B]/20 text-[#FDE68A]' : 'border-[#5FD0FF]/40 bg-brand/15 text-[#7DD8FF]'
                          }`}
                        >
                          {festive ? <Sparkles size={13} aria-hidden="true" /> : <GraduationCap size={13} aria-hidden="true" />}
                          {event.label}
                        </span>

                        <h3
                          id={`event-${event.id}-title`}
                          className="relative mt-4 text-balance font-montserrat text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl"
                        >
                          {event.title}
                        </h3>

                        <dl className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/90">
                          {event.date && (
                            <div className="flex items-center gap-1.5">
                              <dt className="sr-only">Date</dt>
                              <CalendarDays size={15} className={accent} aria-hidden="true" />
                              <dd className="font-semibold">{event.date}</dd>
                            </div>
                          )}
                          {event.location && (
                            <div className="flex items-center gap-1.5">
                              <dt className="sr-only">Location</dt>
                              <MapPin size={15} className={accent} aria-hidden="true" />
                              <dd className="font-semibold">{event.location}</dd>
                            </div>
                          )}
                          <div className="flex items-center gap-1.5">
                            <dt className="sr-only">Photos</dt>
                            <Images size={15} className={accent} aria-hidden="true" />
                            <dd className="font-semibold">{event.photos.length} photos</dd>
                          </div>
                        </dl>

                        <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{event.summary}</p>

                        <ul className="relative mt-5 flex flex-wrap gap-2">
                          {event.highlights.map((h) => (
                            <li key={h} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })()}

                {/* Bento grid: row-ordered (matches the viewer), feature tile + orientation-aware spans */}
                {event.photos.length > 1 && (
                <ul className="mt-6 grid grid-flow-row-dense grid-cols-2 auto-rows-[150px] gap-3 sm:auto-rows-[190px] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[210px] lg:grid-cols-4">
                  {event.photos.map((p, idx) => {
                    const listIndex = visiblePhotos.findIndex((v) => v.id === p.id);
                    const featured = idx === 0;
                    const xs = computeTileSpans(event.id, event.photos, 2)[idx];
                    const sm = computeTileSpans(event.id, event.photos, 3)[idx];
                    const lg = computeTileSpans(event.id, event.photos, 4)[idx];
                    const span = `${spanClassFor('base', xs)} ${spanClassFor('sm', sm)} ${spanClassFor('lg', lg)}`;
                    const wide = lg.c === 2 && !featured;
                    // Real thumbnail width (thumbs are ≤960px on the long edge) for an accurate srcset
                    const thumbW = Math.round(p.width * Math.min(1, 960 / Math.max(p.width, p.height)));
                    const sizes = featured
                      ? '(min-width: 1024px) 50vw, (min-width: 640px) 66vw, 100vw'
                      : wide
                        ? '(min-width: 1024px) 50vw, (min-width: 640px) 33vw, 50vw'
                        : '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw';
                    return (
                      <li key={p.id} className={`relative ${span}`}>
                        <button
                          type="button"
                          onClick={() => openLightbox(visiblePhotos, listIndex)}
                          aria-label={`${p.caption} — ${event.label}. Open full size`}
                          className={`group absolute inset-0 block cursor-pointer overflow-hidden rounded-2xl bg-slate-200 text-left shadow-[0_10px_30px_-18px_rgba(11,37,69,0.45)] ring-1 ring-slate-900/5 transition-shadow duration-300 ${event.kind === 'celebration' ? 'hover:shadow-[0_22px_44px_-18px_rgba(217,119,6,0.5)]' : 'hover:shadow-[0_22px_44px_-18px_rgba(0,168,232,0.45)]'} focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:bg-slate-800 dark:ring-white/10`}
                        >
                          <img
                            src={p.thumb}
                            srcSet={`${p.thumb} ${thumbW}w, ${p.image} ${p.width}w`}
                            sizes={sizes}
                            alt={p.alt}
                            width={p.width}
                            height={p.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#061428]/85 via-[#061428]/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                          {featured && (
                            <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 font-orbitron text-[10px] font-bold uppercase tracking-widest shadow-sm sm:left-4 sm:top-4 ${event.kind === 'celebration' ? 'bg-[#F59E0B] text-[#3B0A12]' : 'bg-brand text-[#04223F]'}`}>
                              Featured
                            </span>
                          )}

                          <span className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${featured ? 'p-4 sm:p-6' : 'p-3 sm:p-4'}`}>
                            <span className="min-w-0">
                              <span className={`block font-orbitron text-[9px] font-bold uppercase tracking-widest sm:text-[10px] ${event.kind === 'celebration' ? 'text-[#FCD34D]' : 'text-[#7DD8FF]'}`}>
                                {String(idx + 1).padStart(2, '0')} · {event.label}
                              </span>
                              <span className={`mt-0.5 block font-bold leading-snug text-white line-clamp-2 ${featured ? 'text-base sm:text-xl' : 'text-xs sm:text-sm'}`}>
                                {p.caption}
                              </span>
                            </span>
                            <span aria-hidden="true" className="hidden h-9 w-9 shrink-0 translate-y-1 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100 sm:flex">
                              <Maximize2 size={15} />
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                )}
              </m.article>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FULLSCREEN PHOTO LIGHTBOX                                              */}
      {/* ========================================================================= */}
      {/* Rendered into <body> so it sits above the fixed navbar and floating widgets */}
      {typeof document !== 'undefined' && createPortal(
      <AnimatePresence>
          {lightbox && current && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={`${current.caption} — photo ${lightbox.index + 1} of ${lightbox.list.length}`}
              className="fixed inset-0 z-[100] flex select-none flex-col bg-[#030a14]/95 backdrop-blur-md"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-orbitron text-[11px] font-bold tracking-widest">
                  {String(lightbox.index + 1).padStart(2, '0')} / {String(lightbox.list.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  aria-label="Close viewer"
                >
                  <X size={20} />
                </button>
              </div>
  
              {/* Image */}
              <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 sm:px-24">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }}
                  className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:left-6"
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={22} />
                </button>
  
                <AnimatePresence mode="wait" initial={false}>
                  <m.img
                    key={current.id}
                    src={current.image}
                  width={current.width}
                  height={current.height}
                    alt={current.alt}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
                  />
                </AnimatePresence>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); stepLightbox(1); }}
                className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:right-6"
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* Caption */}
            <div className="px-4 py-5 text-center text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
              {current.tag && (
                <span className="font-orbitron text-[10px] font-bold uppercase tracking-widest text-[#7DD8FF]">{current.tag}</span>
              )}
              <p className="mt-1 text-base font-bold sm:text-lg">{current.caption}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* 5. CALL TO ACTION SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F7FAFC] via-white to-[#F7FAFC] dark:from-ink-800 dark:via-ink-600 dark:to-ink-800 border-t border-slate-200/80 dark:border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand/10 border border-brand/30 text-brand text-xs font-bold font-orbitron tracking-widest uppercase mb-4">
            <Sparkles size={13} className="text-brand" />
            <span>PARTNER WITH US</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy dark:text-white tracking-tight mb-3 font-montserrat">
            Have a project or idea in mind?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl mx-auto mb-8">
            Let’s build something meaningful together.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="group cursor-pointer px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-deep hover:from-[#00b4f0] hover:to-brand-deeper shadow-brand-glow transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Get Free Consultation</span>
              <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
