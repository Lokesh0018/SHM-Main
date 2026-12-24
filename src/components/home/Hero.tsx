import { Component, lazy, Suspense, useEffect, useRef, useState, useCallback, type ReactNode } from 'react';
import { scrollToLazyAnchor } from '../common/LazySection';
import { m, useReducedMotion, useScroll, useTransform, useMotionValue, animate } from 'framer-motion';
import { Button } from '../ui/Button';
import { Magnet } from '../ui/Magnet';
import { ArrowRight, Globe, GraduationCap, Sparkles, Cpu, Lock, Activity, Zap, ShieldCheck } from 'lucide-react';

const CAPABILITIES = [
  { icon: Cpu, label: 'Digital Solutions' },
  { icon: Lock, label: 'Cyber Security' },
  { icon: Sparkles, label: 'AI Systems' },
  { icon: Globe, label: 'Cloud Engineering' }
] as const;

/** Calm ease-out used for every entrance so the hero moves as one system. */
const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

// Tiny event bridge to the lazily loaded globe (keeps three.js out of the main bundle)
const HERO_RIPPLE_EVENT = 'hero-sphere-ripple';
const rippleFrom = (x: number, y: number) => () =>
  window.dispatchEvent(new CustomEvent(HERO_RIPPLE_EVENT, { detail: { x, y, z: 0.55 } }));

const EarthCanvas = lazy(() => import('../3d/EarthCanvas').then(mod => ({ default: mod.EarthCanvas })));

/**
 * Keeps a WebGL failure (no GPU, blocked context, crawler renderer) inside the globe:
 * it shows the static globe instead of taking the whole page to the route error screen.
 */
class GlobeBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const HERO_STATES = [
  {
    id: 'business',
    label: 'For Businesses',
    titleLine1: 'Enterprise Software &',
    titleLine2: 'AI Solutions',
    desc: 'SHM Technologies engineers secure, scalable software solutions for modern businesses, from enterprise platforms and AI systems to cloud applications built for long-term growth.',
    type: 'business'
  },
  {
    id: 'internship',
    label: 'For Students',
    titleLine1: 'Build Your Future With',
    titleLine2: 'SHM Technologies',
    desc: 'Build real-world technology experience with SHM Technologies through hands-on internships, practical projects, and opportunities to learn from industry-focused development teams.',
    type: 'internship'
  }
];

/** Internship applications are handled on the separate SHM internship site. */
const INTERNSHIP_URL = 'https://shmtechnologies.in';

/**
 * Synchronized Hero Narrative Component
 * Coordinates character-by-character typewriter title, auto-dismissing cursor, 
 * matching description, and synchronized CTA buttons.
 */
function SynchronizedHeroNarrative({
  handleScrollTo
}: {
  handleScrollTo: (id: string) => void;
}) {
  const [stateIndex, setStateIndex] = useState(0);
  const [typedLine1, setTypedLine1] = useState('');
  const [typedLine2, setTypedLine2] = useState('');
  const [activeLine, setActiveLine] = useState<1 | 2 | null>(1);
  const [showCursor, setShowCursor] = useState(true);
  const [showBody, setShowBody] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isPaused = isHovered || hasFocus;
  const reduceMotion = useReducedMotion();

  // Live copies of the typed text so the eraser can start from whatever is on screen.
  const typedRef = useRef({ line1: '', line2: '' });
  typedRef.current = { line1: typedLine1, line2: typedLine2 };
  // Lets a switch stop an in-progress typing run.
  const cancelTypingRef = useRef<() => void>(() => {});
  const isFirstRunRef = useRef(true);

  // Switching: body fades out -> headline erases backwards (line 2, then line 1) -> new state types in.
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
  }, []);
  const goTo = useCallback((next: number) => {
    if (next === stateIndex) return;
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    cancelTypingRef.current();
    setShowBody(false);

    if (reduceMotion) {
      setStateIndex(next);
      return;
    }

    let line1 = typedRef.current.line1;
    let line2 = typedRef.current.line2;
    const ERASE_MS = 14;

    const eraseLine1 = () => {
      if (line1.length > 0) {
        line1 = line1.slice(0, -1);
        setTypedLine1(line1);
        switchTimerRef.current = setTimeout(eraseLine1, ERASE_MS);
      } else {
        switchTimerRef.current = setTimeout(() => setStateIndex(next), 90);
      }
    };
    const eraseLine2 = () => {
      if (line2.length > 0) {
        line2 = line2.slice(0, -1);
        setTypedLine2(line2);
        switchTimerRef.current = setTimeout(eraseLine2, ERASE_MS);
      } else {
        setActiveLine(1);
        switchTimerRef.current = setTimeout(eraseLine1, 60);
      }
    };

    // Let the description/CTAs fade first, then bring the caret back and erase
    switchTimerRef.current = setTimeout(() => {
      setShowCursor(true);
      if (line2.length > 0) {
        setActiveLine(2);
        eraseLine2();
      } else {
        setActiveLine(1);
        eraseLine1();
      }
    }, 240);
  }, [stateIndex, reduceMotion]);

  useEffect(() => {
    // Accessibility: Respect prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedLine1(HERO_STATES[stateIndex].titleLine1);
      setTypedLine2(HERO_STATES[stateIndex].titleLine2);
      setActiveLine(null);
      setShowCursor(false);
      setShowBody(true);
      return;
    }

    let isMounted = true;
    let charIndex1 = 0;
    let charIndex2 = 0;
    let timer: ReturnType<typeof setTimeout>;
    cancelTypingRef.current = () => {
      isMounted = false;
      clearTimeout(timer);
    };
    // Natural rhythm: small random variance per keystroke
    const keyDelay = () => 26 + Math.random() * 18;

    const currentState = HERO_STATES[stateIndex];

    // Reset states at beginning of each phase
    setTypedLine1('');
    setTypedLine2('');
    setActiveLine(1);
    setShowCursor(true);
    setShowBody(false);

    const typeLine1 = () => {
      if (!isMounted) return;
      if (charIndex1 < currentState.titleLine1.length) {
        charIndex1++;
        setTypedLine1(currentState.titleLine1.slice(0, charIndex1));
        timer = setTimeout(typeLine1, keyDelay());
      } else {
        // Line 1 finished -> short natural pause -> switch to Line 2
        if (isMounted) {
          setActiveLine(2);
          timer = setTimeout(typeLine2, 120);
        }
      }
    };

    const typeLine2 = () => {
      if (!isMounted) return;
      if (charIndex2 < currentState.titleLine2.length) {
        charIndex2++;
        setTypedLine2(currentState.titleLine2.slice(0, charIndex2));
        timer = setTimeout(typeLine2, keyDelay());
      } else {
        // Line 2 finished -> title complete
        if (isMounted) {
          setActiveLine(null);
          // Dismiss cursor smoothly
          timer = setTimeout(() => {
            if (isMounted) {
              setShowCursor(false);
              // Reveal matching description and CTA buttons
              setShowBody(true);
            }
          }, 240);
        }
      }
    };


    // First load waits for the entrance; later switches start right after the erase
    timer = setTimeout(typeLine1, isFirstRunRef.current ? 350 : 120);
    isFirstRunRef.current = false;

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [stateIndex]);

  const currentState = HERO_STATES[stateIndex];

  return (
    <div
      className="flex flex-col select-text"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHasFocus(false);
      }}
    >
      {/* ========================================================================= */}
      {/* 1. SYNCHRONIZED TYPEWRITER HEADING                                        */}
      {/* ========================================================================= */}
      <div className="relative mb-6">
        {/* Invisible Ghost Heading: Reserves max bounding box for 0 layout shift */}
        <div
          className="font-space-grotesk text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.05] text-transparent select-none pointer-events-none invisible"
          aria-hidden="true"
        >
          <span>Enterprise Software &</span>
          <br />
          <span className="inline-block mt-1">Next-Gen AI Solutions</span>
        </div>

        {/* Active Typewriter Layer */}
        <h1
          className="font-space-grotesk text-[2.5rem] sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.05] text-text-primary absolute inset-0 z-10 text-left pointer-events-none"
          aria-label={`${currentState.titleLine1} ${currentState.titleLine2}`}
        >
          {/* Line 1 */}
          <span>{typedLine1}</span>
          {showCursor && activeLine === 1 && (
            <span
              className="inline-block w-[3px] h-[0.8em] rounded-full bg-accent-cyan ml-1.5 align-baseline animate-caret"
              aria-hidden="true"
            />
          )}

          {/* Line 2 */}
          {(activeLine === 2 || activeLine === null || typedLine2.length > 0) && (
            <>
              <br />
              <span className={`inline-block mt-1 pb-1 hero-gradient-text ${!showCursor && !reduceMotion ? 'hero-sheen' : ''}`}>
                {typedLine2}
              </span>
              {showCursor && activeLine === 2 && (
                <span
                  className="inline-block w-[3px] h-[0.8em] rounded-full bg-accent-cyan ml-1.5 align-baseline animate-caret"
                  aria-hidden="true"
                />
              )}
            </>
          )}
        </h1>
      </div>

      {/* ========================================================================= */}
      {/* 2. STATIC DOMAIN PILLS                                                    */}
      {/* ========================================================================= */}
      <ul className="flex flex-wrap items-center gap-2 text-xs font-medium mb-7" aria-label="Core capabilities">
        {CAPABILITIES.map(({ icon: Icon, label }, i) => (
          <m.li
            key={label}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.05, ease: EASE_OUT_QUINT }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/70 backdrop-blur-sm border border-border text-text-secondary"
          >
            <Icon size={12} className="text-accent-cyan" aria-hidden="true" /> {label}
          </m.li>
        ))}
      </ul>

      {/* ========================================================================= */}
      {/* 3. SYNCHRONIZED DESCRIPTION & CTA BUTTONS                                 */}
      {/* ========================================================================= */}
      {/* Both variants share one grid cell, so the block is always as tall as the
          longer description: nothing below it moves when the text changes. Only
          opacity animates (no layout, no movement), and the inactive variant is inert. */}
      <div className="grid w-full max-w-xl">
        {HERO_STATES.map((st) => {
          const isActive = st.id === currentState.id;
          const visible = isActive && showBody;
          return (
            <m.div
              key={st.id}
              className={`[grid-area:1/1] w-full flex flex-col ${visible ? '' : 'pointer-events-none'}`}
              aria-hidden={!isActive}
              inert={!isActive}
              initial={false}
              animate={
                visible
                  ? { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT_QUINT } }
                  : { opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }
              }
            >
              {/* Description */}
              {/* grow: buttons sit at the bottom of the shared cell, so they keep the same position in both variants */}
              <p className="grow text-base sm:text-lg text-text-secondary mb-8 max-w-[34rem] leading-relaxed">
                {st.desc}
              </p>

              {/* State CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                {st.type === 'business' ? (
                  <>
                    <Magnet strength={12}>
                      <Button
                        variant="accent"
                        size="lg"
                        onClick={() => handleScrollTo('contact')}
                        className="group gap-2 shadow-glow-cyan hover:shadow-xl relative overflow-hidden"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
                        />
                        <span>Request Proposal</span>
                        <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
                      </Button>
                    </Magnet>

                    <Magnet strength={10}>
                      <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => handleScrollTo('contact')}
                        className="dark:bg-white/5 dark:hover:bg-white/10 dark:text-white dark:border-white/20 dark:hover:border-white/40"
                      >
                        Book Consultation
                      </Button>
                    </Magnet>
                  </>
                ) : (
                  <Magnet strength={12}>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => window.open(INTERNSHIP_URL, '_blank', 'noopener,noreferrer')}
                      aria-label="Apply for Internship (opens shmtechnologies.in in a new tab)"
                      className="group gap-2 shadow-glow-cyan hover:shadow-xl dark:bg-accent-cyan dark:border-accent-cyan dark:text-[#040914]"
                    >
                      <GraduationCap size={16} aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:-rotate-6" />
                      <span>Apply for Internship</span>
                      <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1" />
                    </Button>
                  </Magnet>
                )}
              </div>
            </m.div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 4. AUDIENCE SWITCHER: visible control + time-to-next indicator           */}
      {/* ========================================================================= */}
      {HERO_STATES.length > 1 && (
      <div className="mt-6 flex items-center gap-6" role="group" aria-label="Choose who this is for">
        {HERO_STATES.map((st, i) => {
          const active = i === stateIndex;
          const runTimer = active && showBody && !reduceMotion;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={active}
              className="group min-h-11 py-2 text-left cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span
                className={`block font-space-grotesk text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  active ? 'text-text-primary' : 'text-text-muted group-hover:text-text-secondary'
                }`}
              >
                {st.label}
              </span>
              <span className="mt-2 block h-[2px] w-24 sm:w-28 overflow-hidden rounded-full bg-border" aria-hidden="true">
                {active && (
                  <span
                    key={`${stateIndex}-${runTimer}`}
                    className={`block h-full w-full origin-left rounded-full bg-accent-cyan ${
                      runTimer ? 'animate-hero-progress' : reduceMotion ? '' : 'scale-x-0'
                    }`}
                    style={runTimer ? { animationPlayState: isPaused ? 'paused' : 'running' } : undefined}
                    onAnimationEnd={runTimer ? () => goTo((i + 1) % HERO_STATES.length) : undefined}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
      )}
    </div>
  );
}

/** Counts up to the target once, shortly after the badge appears. */
function CountUp({ to, from, delay, decimals = 2, suffix = '' }: { to: number; from: number; delay: number; decimals?: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const value = useMotionValue(reduce ? to : from);
  const text = useTransform(value, (v) => `${v.toFixed(decimals)}${suffix}`);
  useEffect(() => {
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration: 1.6, delay, ease: EASE_OUT_QUINT });
    return () => controls.stop();
  }, [reduce, to, delay, value]);
  return <m.span className="tabular-nums">{text}</m.span>;
}

/**
 * Decides whether to mount the WebGL globe: only on capable devices (fine pointer, 4+ cores,
 * no reduced-motion, no data-saver), and only once the browser is idle so it never competes
 * with the first paint. Everyone else gets the lightweight StaticGlobe.
 */
function useGlobeEnabled() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = (q: string) => window.matchMedia(q).matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (mq('(prefers-reduced-motion: reduce)') || !mq('(pointer: fine)') || cores < 4 || saveData) return;

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setEnabled(true), { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setEnabled(true), 600);
    return () => window.clearTimeout(t);
  }, []);
  return enabled;
}

/** Orbits for the lightweight globe: [width %, height %, tilt deg, seconds per lap, planet px, colour]. */
const STATIC_ORBITS: [number, number, number, number, number, string][] = [
  [128, 34, -16, 11, 12, '#00A8E8'],
  [142, 30, 22, 16, 15, '#0B2545'],
  [116, 40, 58, 9, 9, '#3FA9DD'],
];

/** Lightweight stand-in for the 3D globe: dotted CSS sphere with the SHM badge at its core and planets orbiting it. */
function StaticGlobe() {
  return (
    <div aria-hidden="true" className="relative h-[60%] max-h-[420px] aspect-square [container-type:size]">
      <style>{`
        @keyframes shm-orbit-x { from { transform: translateX(var(--a)); } to { transform: translateX(calc(var(--a) * -1)); } }
        @keyframes shm-orbit-y { from { transform: translateY(calc(var(--b) * -1)); } to { transform: translateY(var(--b)); } }
        @keyframes shm-orbit-z { 0%, 49.9% { z-index: 30; } 50%, 100% { z-index: 5; } }
        .shm-orbit-x { animation: shm-orbit-x calc(var(--t) / 2) ease-in-out infinite alternate; }
        .shm-orbit-y { animation: shm-orbit-y calc(var(--t) / 2) ease-in-out calc(var(--t) / -4) infinite alternate; }
        .shm-orbit-z { animation: shm-orbit-z var(--t) linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shm-orbit-x, .shm-orbit-y, .shm-orbit-z { animation: none; }
        }
      `}</style>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(0,168,232,0.16),rgba(11,37,69,0.06)_55%,transparent_72%)]" />
      <div className="absolute inset-0 rounded-full opacity-70 [background-image:radial-gradient(rgba(0,168,232,0.45)_1.2px,transparent_1.4px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,black_58%,transparent_70%)]" />
      <div className="absolute inset-[6%] rounded-full border border-accent-cyan/20" />

      {/* Dotted orbit paths (always behind the badge) */}
      {STATIC_ORBITS.map(([w, h, tilt], i) => (
        <div
          key={`path-${i}`}
          className="absolute left-1/2 top-1/2 z-[1] rounded-[50%] border-[1.5px] border-dotted border-[#5B7A9C]/55"
          style={{ width: `${w}%`, height: `${h}%`, transform: `translate(-50%, -50%) rotate(${tilt}deg)` }}
        />
      ))}

      {/* Planets: travel the same ellipses, in front of the badge on the near half and behind it on the far half */}
      {STATIC_ORBITS.map(([w, h, tilt, secs, size, color], i) => (
        <div
          key={`planet-${i}`}
          className="shm-orbit-z absolute left-1/2 top-1/2 h-0 w-0"
          style={{ ['--t' as string]: `${secs}s`, transform: `rotate(${tilt}deg)` }}
        >
          <div className="shm-orbit-x" style={{ ['--a' as string]: `calc(${w / 2}cqw)`, ['--t' as string]: `${secs}s` }}>
            <div className="shm-orbit-y" style={{ ['--b' as string]: `calc(${h / 2}cqw)`, ['--t' as string]: `${secs}s` }}>
              <span
                className="block rounded-full"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2,
                  background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${color} 45%, ${color} 100%)`,
                  boxShadow: `0 0 ${size}px ${color}66`,
                }}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="absolute left-1/2 top-1/2 z-10 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-white shadow-[0_12px_40px_-12px_rgba(11,37,69,0.45)] ring-4 ring-white">
        <img
          src="/logo-384.webp?v=2"
          alt=""
          width={384}
          height={370}
          decoding="async"
          className="h-full w-full scale-[1.12] object-cover"
          style={{ clipPath: 'circle(44.5% at 50% 49%)' }}
        />
      </div>
    </div>
  );
}

function TechnologyCoreVisual() {
  const reduce = useReducedMotion();
  const globeEnabled = useGlobeEnabled();
  return (
    <div
      className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] flex items-center justify-center select-none"
      style={{
        transform: 'translate3d(calc(var(--hero-mx, 0px) * -0.5), calc(var(--hero-my, 0px) * -0.5), 0)',
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform'
      }}
    >
      {/* Ambient Breathing Cyan Aura */}
      <div className="absolute w-[360px] h-[360px] bg-accent-cyan/12 rounded-full blur-[90px] pointer-events-none" aria-hidden="true" />

      {/* Soft contact shadow so the sphere reads as floating above the page */}
      <div
        className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[58%] h-[7%] rounded-[50%] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(11,37,69,0.18)_0%,rgba(11,37,69,0.06)_45%,transparent_72%)] blur-md"
        aria-hidden="true"
      />

      {/* Embedded 3D Earth Globe beneath HUD */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-85">
        {globeEnabled ? (
          <GlobeBoundary fallback={<StaticGlobe />}>
            <Suspense fallback={<StaticGlobe />}>
              <EarthCanvas />
            </Suspense>
          </GlobeBoundary>
        ) : (
          <StaticGlobe />
        )}
      </div>

      {/* Layer: Floating telemetry badges */}
      <m.div
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.1, ease: EASE_OUT_QUINT }}
        whileHover={{ y: -2 }}
        onMouseEnter={rippleFrom(0.65, 0.65)}
        className="cursor-default transition-colors duration-200 hover:border-accent-cyan/50 absolute top-[9%] right-0 lg:-right-2 z-20 hidden sm:flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white ring-1 ring-primary/[0.07] shadow-card text-[10px] font-space-grotesk font-semibold tracking-[0.14em] text-text-primary"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-cyan/12" aria-hidden="true">
          <Activity size={11} className="text-accent-cyan" />
        </span>
        <span aria-label="Core SLA 99.99%">CORE SLA: <CountUp from={95} to={99.99} delay={1.2} suffix="%" /></span>
      </m.div>

      <m.div
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.25, ease: EASE_OUT_QUINT }}
        whileHover={{ y: -2 }}
        onMouseEnter={rippleFrom(-0.6, -0.7)}
        className="cursor-default transition-colors duration-200 hover:border-accent-cyan/50 absolute bottom-[9%] left-0 lg:left-2 z-20 hidden sm:flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white ring-1 ring-primary/[0.07] shadow-card text-[10px] font-space-grotesk font-semibold tracking-[0.14em] text-text-primary"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/12" aria-hidden="true">
          <Zap size={11} className="text-emerald-600" />
        </span>
        <span>ZERO-LATENCY MESH</span>
      </m.div>

      {/* Two more badges on the opposite corners (desktop only, to keep smaller screens uncluttered) */}
      <m.div
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.4, ease: EASE_OUT_QUINT }}
        whileHover={{ y: -2 }}
        onMouseEnter={rippleFrom(-0.75, 0.45)}
        className="cursor-default transition-colors duration-200 hover:border-accent-cyan/50 absolute top-[22%] left-0 lg:-left-2 z-20 hidden lg:flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white ring-1 ring-primary/[0.07] shadow-card text-[10px] font-space-grotesk font-semibold tracking-[0.14em] text-text-primary"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/[0.08]" aria-hidden="true">
          <ShieldCheck size={11} className="text-primary" />
        </span>
        <span>SECURE BY DESIGN</span>
      </m.div>

      <m.div
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.55, ease: EASE_OUT_QUINT }}
        whileHover={{ y: -2 }}
        onMouseEnter={rippleFrom(0.8, -0.35)}
        className="cursor-default transition-colors duration-200 hover:border-accent-cyan/50 absolute bottom-[24%] right-0 lg:-right-4 z-20 hidden lg:flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-white ring-1 ring-primary/[0.07] shadow-card text-[10px] font-space-grotesk font-semibold tracking-[0.14em] text-text-primary"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-cyan/12" aria-hidden="true">
          <Sparkles size={11} className="text-accent-cyan" />
        </span>
        <span>AI-DRIVEN SYSTEMS</span>
      </m.div>
    </div>
  );
}

/**
 * Enterprise Home Hero Section
 * Features clean off-white canvas, soft aurora-like light blooms, 
 * synchronized typewriter heading with matching description + CTA states, and interactive 3D technology core.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // As the hero scrolls away: copy drifts up and fades, globe drifts down and fades (size stays constant).
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  // Function form on purpose: the range form gets offloaded to a native ViewTimeline,
  // which never advances here because body (overflow-x: hidden) becomes the scroller.
  const copyOpacity = useTransform(scrollYProgress, (v) => 1 - Math.min(Math.max(v / 0.65, 0), 1));
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualOpacity = useTransform(scrollYProgress, (v) => 1 - Math.min(Math.max((v - 0.2) / 0.7, 0), 1));
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = heroRef.current;
      if (!el) return;
      const { innerWidth, innerHeight } = window;
      const x = ((clientX / innerWidth - 0.5) * 20).toFixed(2);
      const y = ((clientY / innerHeight - 0.5) * 20).toFixed(2);
      el.style.setProperty('--hero-mx', `${x}px`);
      el.style.setProperty('--hero-my', `${y}px`);
    });
  }, []);

  // Target sections may not have rendered yet (they load on approach), so reveal them first
  const handleScrollTo = (id: string) => scrollToLazyAnchor(id);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex items-center pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 overflow-hidden bg-background transition-colors duration-300"
    >
      {/* ========================================================================= */}
      {/* ATMOSPHERIC BACKGROUND LAYERS (NO GRID / NO CIRCUIT LINES)                */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">

        {/* 1. Left Ambient Light Bloom (Calm, Soft Cool Cyan) */}
        <m.div
          animate={reduce ? undefined : {
            x: [0, 8, 0],
            y: [0, 10, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[500px] sm:w-[680px] lg:w-[780px] h-[500px] sm:h-[680px] lg:h-[780px] bg-brand/5 dark:bg-brand/8 rounded-full blur-[140px] -top-24 -left-32"
          style={{ transform: 'translate3d(calc(var(--hero-mx, 0px) * 0.4), calc(var(--hero-my, 0px) * 0.4), 0)', willChange: 'transform' }}
        />

        {/* 2. Right Atmospheric Bloom & Halo behind SHM Core Visual */}
        <m.div
          animate={reduce ? undefined : {
            x: [0, -10, 0],
            y: [0, -8, 0]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[520px] sm:w-[680px] lg:w-[780px] h-[520px] sm:h-[680px] lg:h-[780px] bg-gradient-to-tr from-brand/10 via-brand-deep/8 to-indigo-500/6 dark:from-brand/12 dark:to-indigo-500/10 rounded-full blur-[130px] top-12 -right-24"
          style={{ transform: 'translate3d(calc(var(--hero-mx, 0px) * -0.4), calc(var(--hero-my, 0px) * -0.4), 0)', willChange: 'transform' }}
        />

        {/* 3. Subtle Center Aurora Ambient Haze */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_35%,rgba(0,168,232,0.045)_0%,rgba(11,37,69,0.02)_50%,transparent_80%)]" />

        {/* 4. Bottom Soft Cool-Blue Foundation Wash */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[650px] sm:w-[950px] h-[320px] bg-brand/4 dark:bg-brand/6 rounded-full blur-[140px]" />

        {/* 5. Extremely Faint Micro-Texture */}
        <div
          className="absolute inset-0 opacity-[0.018] dark:opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#0B2545 0.75px, transparent 0.75px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* 6. Soft Frosted Top Lighting Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 dark:from-white/[0.01] via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* LEFT COLUMN: Synchronized Typewriter Typography & Narrative */}
        <m.div
          className="lg:col-span-7 flex flex-col text-left"
          style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        >

          {/* Step 1: Top tag badge */}
          <m.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_QUINT }}
            className="inline-flex items-center gap-2 self-start pl-1.5 pr-3.5 py-1.5 rounded-full border border-accent-cyan/25 bg-accent-cyan/[0.07] text-text-primary mb-7 text-[11px] font-semibold font-space-grotesk tracking-[0.18em] uppercase"
          >
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-accent-cyan/15" aria-hidden="true">
              <span className="absolute h-2 w-2 rounded-full bg-accent-cyan animate-ping opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-accent-cyan" />
            </span>
            Enterprise Software Partner
          </m.div>

          {/* Step 2: Synchronized Narrative (Title, Pills, Description, CTA) */}
          <SynchronizedHeroNarrative handleScrollTo={handleScrollTo} />
        </m.div>

        {/* RIGHT COLUMN: 3D Hologram Technology Core Visual */}
        <m.div
          className="lg:col-span-5 w-full flex items-center justify-center relative"
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT_QUINT, delay: 0.3 }}
        >
          <m.div
            className="w-full"
            style={reduce ? undefined : { y: visualY, opacity: visualOpacity }}
          >
            <TechnologyCoreVisual />
          </m.div>
        </m.div>

      </div>
    </section>
  );
}

export default Hero;
