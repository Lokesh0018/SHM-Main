import { lazy, Suspense, useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Magnet } from '../ui/Magnet';
import { ArrowRight, Globe, GraduationCap, Sparkles, Cpu, Lock, Activity, Zap } from 'lucide-react';

const EarthCanvas = lazy(() => import('../3d/EarthCanvas').then(m => ({ default: m.EarthCanvas })));

const HERO_STATES = [
  {
    id: 'business',
    titleLine1: 'Enterprise Software &',
    titleLine2: 'AI Solutions',
    desc: 'SHM Technologies engineers secure, scalable software solutions for modern businesses, from enterprise platforms and AI systems to cloud applications built for long-term growth.',
    type: 'business'
  },
  {
    id: 'internship',
    titleLine1: 'Build Your Future With',
    titleLine2: 'SHM Technologies',
    desc: 'Build real-world technology experience with SHM Technologies through hands-on internships, practical projects, and opportunities to learn from industry-focused development teams.',
    type: 'internship'
  }
];

/**
 * Synchronized Hero Narrative Component
 * Coordinates character-by-character typewriter title, auto-dismissing cursor, 
 * matching description, and synchronized CTA buttons between Business and Internship states.
 */
function SynchronizedHeroNarrative({
  handleScrollTo,
  navigate
}: {
  handleScrollTo: (id: string) => void;
  navigate: (path: string) => void;
}) {
  const [stateIndex, setStateIndex] = useState(0);
  const [typedLine1, setTypedLine1] = useState('');
  const [typedLine2, setTypedLine2] = useState('');
  const [activeLine, setActiveLine] = useState<1 | 2 | null>(1);
  const [showCursor, setShowCursor] = useState(true);
  const [showBody, setShowBody] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const isPausedRef = useRef(false);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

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
        timer = setTimeout(typeLine1, 48);
      } else {
        // Line 1 finished -> short natural pause -> switch to Line 2
        if (isMounted) {
          setActiveLine(2);
          timer = setTimeout(typeLine2, 150);
        }
      }
    };

    const typeLine2 = () => {
      if (!isMounted) return;
      if (charIndex2 < currentState.titleLine2.length) {
        charIndex2++;
        setTypedLine2(currentState.titleLine2.slice(0, charIndex2));
        timer = setTimeout(typeLine2, 48);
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
              scheduleNextTransition();
            }
          }, 240);
        }
      }
    };

    const scheduleNextTransition = () => {
      const waitAndTransition = () => {
        if (!isMounted) return;
        if (isPausedRef.current) {
          // If hovered, check again in 500ms
          timer = setTimeout(waitAndTransition, 500);
          return;
        }

        // Fade out body before resetting title
        setShowBody(false);
        timer = setTimeout(() => {
          if (isMounted) {
            setStateIndex(prev => (prev === 0 ? 1 : 0));
          }
        }, 320);
      };

      timer = setTimeout(waitAndTransition, 4800);
    };

    // Initial delay before typing starts
    timer = setTimeout(typeLine1, 200);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [stateIndex]);

  const currentState = HERO_STATES[stateIndex];

  return (
    <div
      className="flex flex-col select-text"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ========================================================================= */}
      {/* 1. SYNCHRONIZED TYPEWRITER HEADING                                        */}
      {/* ========================================================================= */}
      <div className="relative mb-6">
        {/* Invisible Ghost Heading: Reserves max bounding box for 0 layout shift */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-transparent select-none pointer-events-none invisible"
          aria-hidden="true"
        >
          <span>Enterprise Software &</span>
          <br />
          <span className="inline-block mt-1">Next-Gen AI Solutions</span>
        </h1>

        {/* Active Typewriter Layer */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-[#0B2545] dark:text-white absolute inset-0 z-10 text-left pointer-events-none"
          aria-label={`${currentState.titleLine1} ${currentState.titleLine2}`}
        >
          {/* Line 1 */}
          <span>{typedLine1}</span>
          {showCursor && activeLine === 1 && (
            <span
              className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-[#00A8E8] ml-1.5 align-baseline animate-pulse shadow-[0_0_8px_rgba(0,168,232,0.7)]"
              aria-hidden="true"
            />
          )}

          {/* Line 2 */}
          {(activeLine === 2 || activeLine === null || typedLine2.length > 0) && (
            <>
              <br />
              <span className="inline-block mt-1 text-gradient-cyan-blue font-extrabold">
                {typedLine2}
              </span>
              {showCursor && activeLine === 2 && (
                <span
                  className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-[#00A8E8] ml-1.5 align-baseline animate-pulse shadow-[0_0_8px_rgba(0,168,232,0.7)]"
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
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 mb-6">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[#0B2545] dark:text-slate-200 shadow-xs">
          <Cpu size={12} className="text-[#00A8E8]" /> Digital Solutions
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[#0B2545] dark:text-slate-200 shadow-xs">
          <Lock size={12} className="text-[#00A8E8]" /> Cyber Security
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[#0B2545] dark:text-slate-200 shadow-xs">
          <Sparkles size={12} className="text-[#00A8E8]" /> AI Systems
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[#0B2545] dark:text-slate-200 shadow-xs">
          <Globe size={12} className="text-[#00A8E8]" /> Cloud Engineering
        </span>
      </div>

      {/* ========================================================================= */}
      {/* 3. SYNCHRONIZED DESCRIPTION & CTA BUTTONS                                 */}
      {/* ========================================================================= */}
      <div className="relative w-full max-w-xl min-h-[160px] sm:min-h-[148px] md:min-h-[140px] flex flex-col justify-start">
        <AnimatePresence mode="wait">
          {showBody && (
            <motion.div
              key={currentState.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col"
            >
              {/* Description */}
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 mb-8 max-w-xl font-medium leading-relaxed min-h-[4.5rem] sm:min-h-[3.6rem]">
                {currentState.desc}
              </p>

              {/* State CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 min-h-[48px]">
                {currentState.type === 'business' ? (
                  <>
                    <Magnet strength={12}>
                      <Button
                        variant="accent"
                        size="lg"
                        onClick={() => handleScrollTo('contact')}
                        className="group gap-2 text-xs font-bold shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden cursor-pointer"
                      >
                        <span>Request Proposal</span>
                        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                      </Button>
                    </Magnet>

                    <Magnet strength={10}>
                      <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => handleScrollTo('contact')}
                        className="text-xs font-bold shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer"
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
                      onClick={() => navigate('/internship')}
                      className="group gap-2 text-xs font-bold shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                    >
                      <GraduationCap size={16} className="text-[#00A8E8] transition-transform duration-300 group-hover:rotate-12" />
                      <span>Apply for Internship</span>
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Button>
                  </Magnet>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function TechnologyCoreVisual() {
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
      <div className="absolute w-[360px] h-[360px] bg-[#00A8E8]/15 rounded-full blur-[90px] pointer-events-none animate-pulse-glow" />

      {/* Embedded 3D Earth Globe beneath HUD */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-85">
        <Suspense fallback={<div className="w-10 h-10 border-4 border-[#00A8E8]/20 border-t-[#00A8E8] rounded-full animate-spin" />}>
          <EarthCanvas />
        </Suspense>
      </div>

      {/* Layer: Floating telemetry badges */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 right-4 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#00A8E8]/40 shadow-md text-[10px] font-orbitron font-bold text-[#0B2545]"
      >
        <Activity size={12} className="text-[#00A8E8] animate-pulse" />
        <span>CORE SLA: 99.99%</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-2 left-6 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#00A8E8]/40 shadow-md text-[10px] font-orbitron font-bold text-[#0B2545]"
      >
        <Zap size={12} className="text-emerald-500" />
        <span>ZERO-LATENCY MESH</span>
      </motion.div>
    </div>
  );
}

/**
 * Enterprise Home Hero Section
 * Features clean off-white canvas, soft aurora-like light blooms, 
 * synchronized typewriter heading with matching description + CTA states, and interactive 3D technology core.
 */
export function Hero() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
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

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex items-center pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-18 lg:pb-20 px-4 sm:px-6 overflow-hidden bg-[#F8FBFE] dark:bg-[#060e1a] transition-colors duration-300"
    >
      {/* ========================================================================= */}
      {/* ATMOSPHERIC BACKGROUND LAYERS (NO GRID / NO CIRCUIT LINES)                */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">

        {/* 1. Left Ambient Light Bloom (Calm, Soft Cool Cyan) */}
        <motion.div
          animate={{
            x: [0, 8, 0],
            y: [0, 10, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[500px] sm:w-[680px] lg:w-[780px] h-[500px] sm:h-[680px] lg:h-[780px] bg-[#00A8E8]/5 dark:bg-[#00A8E8]/8 rounded-full blur-[140px] -top-24 -left-32"
          style={{ transform: 'translate3d(calc(var(--hero-mx, 0px) * 0.4), calc(var(--hero-my, 0px) * 0.4), 0)', willChange: 'transform' }}
        />

        {/* 2. Right Atmospheric Bloom & Halo behind SHM Core Visual */}
        <motion.div
          animate={{
            x: [0, -10, 0],
            y: [0, -8, 0]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute w-[520px] sm:w-[680px] lg:w-[780px] h-[520px] sm:h-[680px] lg:h-[780px] bg-gradient-to-tr from-[#00A8E8]/10 via-[#0284c7]/8 to-indigo-500/6 dark:from-[#00A8E8]/12 dark:to-indigo-500/10 rounded-full blur-[130px] top-12 -right-24"
          style={{ transform: 'translate3d(calc(var(--hero-mx, 0px) * -0.4), calc(var(--hero-my, 0px) * -0.4), 0)', willChange: 'transform' }}
        />

        {/* 3. Subtle Center Aurora Ambient Haze */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_35%,rgba(0,168,232,0.045)_0%,rgba(11,37,69,0.02)_50%,transparent_80%)]" />

        {/* 4. Bottom Soft Cool-Blue Foundation Wash */}
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[650px] sm:w-[950px] h-[320px] bg-[#00A8E8]/4 dark:bg-[#00A8E8]/6 rounded-full blur-[140px]" />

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
        <div className="lg:col-span-7 flex flex-col text-left">

          {/* Step 1: Top tag badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#0B2545] dark:text-[#38bdf8] mb-6 text-xs font-bold font-orbitron tracking-widest uppercase shadow-xs transition-all hover:bg-[#00A8E8]/20 hover:border-[#00A8E8]/50 cursor-default"
          >
            <Globe size={13} className="animate-[spin_10s_linear_infinite] text-[#00A8E8]" />
            Enterprise Software Partner
          </motion.div>

          {/* Step 2: Synchronized Narrative (Title, Pills, Description, CTA) */}
          <SynchronizedHeroNarrative
            handleScrollTo={handleScrollTo}
            navigate={navigate}
          />
        </div>

        {/* RIGHT COLUMN: 3D Hologram Technology Core Visual */}
        <motion.div
          className="lg:col-span-5 w-full flex items-center justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <TechnologyCoreVisual />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
