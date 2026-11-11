import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  Layers,
  PenTool,
  Code,
  Activity,
  ShieldCheck,
  Rocket,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

import discoveryImage from '../../assets/how-we-work/discovery.jpg';
import planningImage from '../../assets/how-we-work/planning.jpg';
import architectureImage from '../../assets/how-we-work/architecture.jpg';
import uiUxImage from '../../assets/how-we-work/ui-ux.jpg';
import developmentImage from '../../assets/how-we-work/development.jpg';
import testingImage from '../../assets/how-we-work/testing.jpg';
import securityImage from '../../assets/how-we-work/security.jpg';
import deploymentImage from '../../assets/how-we-work/deployment.jpg';
import supportImage from '../../assets/how-we-work/support.jpg';

interface LifecycleStage {
  id: string;
  step: string;
  title: string;
  desc: string;
  category: string;
  icon: React.ReactNode;
  image: string;
  imageAlt: string;
  badge: string;
  deliverables: string[];
}

const STAGES: LifecycleStage[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery",
    desc: "Analyzing operational workflows and mapping technical specifications.",
    category: "RESEARCH & SCOPING",
    icon: <Search size={18} className="text-[#00A8E8]" />,
    image: discoveryImage,
    imageAlt: "Team discussing requirements and understanding business workflows",
    badge: "STAGE 01 / 09",
    deliverables: ["Workflow Analysis", "Technical Specifications", "Operational Scoping"]
  },
  {
    id: "planning",
    step: "02",
    title: "Planning",
    desc: "Creating structural blueprints, budget roadmaps, and sprint schedules.",
    category: "ROADMAP & SPRINT",
    icon: <FileText size={18} className="text-[#00A8E8]" />,
    image: planningImage,
    imageAlt: "Sprint planning board, structural blueprints, and roadmap",
    badge: "STAGE 02 / 09",
    deliverables: ["Structural Blueprints", "Sprint Schedules", "Resource Planning"]
  },
  {
    id: "architecture",
    step: "03",
    title: "Architecture",
    desc: "Configuring relational databases, API endpoints, and server layers.",
    category: "SYSTEM DESIGN",
    icon: <Layers size={18} className="text-[#00A8E8]" />,
    image: architectureImage,
    imageAlt: "Software architecture, database schemas, and server infrastructure",
    badge: "STAGE 03 / 09",
    deliverables: ["Database Schemas", "API Endpoint Specs", "Server Topology"]
  },
  {
    id: "ui_ux",
    step: "04",
    title: "UI/UX",
    desc: "Designing responsive layouts, brand systems, and mockups.",
    category: "EXPERIENCE DESIGN",
    icon: <PenTool size={18} className="text-[#00A8E8]" />,
    image: uiUxImage,
    imageAlt: "UI/UX design workstation showing responsive dashboard screens and layouts",
    badge: "STAGE 04 / 09",
    deliverables: ["Responsive Layouts", "Brand Design Systems", "Interactive Mockups"]
  },
  {
    id: "development",
    step: "05",
    title: "Development",
    desc: "Writing clean React frontends, robust PHP backends, and AI pipelines.",
    category: "CORE ENGINEERING",
    icon: <Code size={18} className="text-[#00A8E8]" />,
    image: developmentImage,
    imageAlt: "Developer building web application interface on laptop",
    badge: "STAGE 05 / 09",
    deliverables: ["React 19 Frontends", "PHP / Node.js Backends", "Data Pipelines"]
  },
  {
    id: "testing",
    step: "06",
    title: "Testing",
    desc: "Performing automated unit verification, speed trials, and browser checks.",
    category: "QUALITY ASSURANCE",
    icon: <Activity size={18} className="text-[#00A8E8]" />,
    image: testingImage,
    imageAlt: "Software QA engineer testing application on multiple screens",
    badge: "STAGE 06 / 09",
    deliverables: ["Automated Unit Tests", "Speed & Latency Trials", "Cross-Browser Checks"]
  },
  {
    id: "security_audit",
    step: "07",
    title: "Security Audit",
    desc: "Auditing database bindings, checking XSS vulnerabilities, and matching OWASP.",
    category: "CYBER DEFENSE",
    icon: <ShieldCheck size={18} className="text-[#00A8E8]" />,
    image: securityImage,
    imageAlt: "Cybersecurity vulnerability verification and secure authentication",
    badge: "STAGE 07 / 09",
    deliverables: ["OWASP Hardening", "SQL Injection Checks", "Input Sanitization"]
  },
  {
    id: "deployment",
    step: "08",
    title: "Deployment",
    desc: "Configuring Cloudflare CDN edges, AWS auto-scaling, and live domains.",
    category: "CLOUD RELEASE",
    icon: <Rocket size={18} className="text-[#00A8E8]" />,
    image: deploymentImage,
    imageAlt: "Cloud infrastructure deployment and live production launch",
    badge: "STAGE 08 / 09",
    deliverables: ["Cloudflare CDN Edges", "Auto-Scaling Setup", "Live Domain SSL"]
  },
  {
    id: "support",
    step: "09",
    title: "Support",
    desc: "Delivering continuous uptime monitoring and backend codebase patches.",
    category: "MAINTENANCE & OPS",
    icon: <HeartHandshake size={18} className="text-[#00A8E8]" />,
    image: supportImage,
    imageAlt: "Support engineer monitoring live system metrics and uptime",
    badge: "STAGE 09 / 09",
    deliverables: ["Uptime Monitoring", "Codebase Patches", "Performance Tuning"]
  }
];

const STAGE_DURATION_MS = 4000;

/**
 * HowWeWork Section Component
 * 
 * Strict Single Source of Truth (`activeStageIndex`):
 * - Sequence advances strictly: 01 -> 02 -> 03 -> 04 -> 05 -> 06 -> 07 -> 08 -> 09 -> 01
 * - Top pipeline navigation, stage cards, text, and right-side visual are 100% synchronized
 * - Hover pauses autoplay on that stage; mouse leave resumes seamlessly
 * - Viewport intersection resets to 01 when entering view
 * - High-quality, authentic real-world photography for all 9 stages
 */
export function HowWeWork() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useRef<boolean>(false);

  // Preload all 9 images on component mount for instant rendering
  useEffect(() => {
    STAGES.forEach((stage) => {
      const img = new Image();
      img.src = stage.image;
    });

    if (typeof window !== 'undefined') {
      isReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }, []);

  // Viewport Observer: reset to stage 01 when entering viewport; pause when out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          setActiveStageIndex(0);
        } else {
          setIsInView(false);
          setActiveStageIndex(0);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Single Master Autoplay Timer (4000ms per stage)
  useEffect(() => {
    if (!isInView || isPaused || isReducedMotion.current) return;

    const timer = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % STAGES.length);
    }, STAGE_DURATION_MS);

    return () => clearInterval(timer);
  }, [isInView, isPaused]);

  // Hover handlers: pause and lock hovered stage; resume on mouse leave
  const handleStageHover = (index: number) => {
    setIsPaused(true);
    setActiveStageIndex(index);
  };

  const handleStageLeave = () => {
    setIsPaused(false);
  };

  // Single source of truth: all derived properties come synchronously from activeStageIndex
  const currentStage = STAGES[activeStageIndex];

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      className="relative py-14 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#070F1C] overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -right-20 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] bg-[#00A8E8]/[0.035] dark:bg-[#00A8E8]/[0.045] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 -left-20 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#0B2545]/[0.025] dark:bg-[#00A8E8]/[0.025] rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-left mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-2.5 sm:mb-3">
            <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
            <span className="font-orbitron font-bold text-[11px] sm:text-xs tracking-widest text-[#00A8E8] uppercase">
              How We Work
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.18] sm:leading-[1.15] font-montserrat mb-2.5 sm:mb-3.5 break-words">
            How We Turn Problems Into Working Software
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed max-w-2xl">
            We take a project from understanding the requirement to building, securing, deploying, and continuously supporting the finished product.
          </p>
        </motion.div>

        {/* Top 9-Stage Circular Progress Navigation Indicator */}
        <div className="w-full mb-8 sm:mb-12 overflow-hidden">
          <div className="flex items-center justify-between overflow-x-auto scrollbar-none py-2.5 px-0.5 sm:px-2 max-w-full w-full">
            {STAGES.map((stg, i) => {
              const isStgActive = activeStageIndex === i;
              const isStgPast = i < activeStageIndex;
              const isLast = i === STAGES.length - 1;

              return (
                <div key={stg.id} className="flex items-center flex-1 last:flex-initial shrink-0 sm:shrink">
                  {/* Step Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStageIndex(i);
                    }}
                    onMouseEnter={() => handleStageHover(i)}
                    onMouseLeave={handleStageLeave}
                    aria-label={`Step ${stg.step} — ${stg.title}`}
                    title={`Step ${stg.step} — ${stg.title}`}
                    className="group relative z-10 flex flex-col items-center justify-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-full cursor-pointer transition-transform duration-200 hover:scale-105"
                  >
                    <div className="relative w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 flex items-center justify-center">
                      {/* SVG Progress Arc Ring */}
                      <svg
                        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                        viewBox="0 0 48 48"
                      >
                        {/* Perimeter Track Ring */}
                        <circle
                          cx="24"
                          cy="24"
                          r="20"
                          fill="transparent"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`transition-colors duration-300 ${
                            isStgPast
                              ? 'text-[#00A8E8]'
                              : isStgActive
                              ? 'text-slate-200 dark:text-slate-800'
                              : 'text-slate-200/80 dark:text-slate-800/80'
                          }`}
                        />

                        {/* Active Animated Progress Arc (smooth process-controlled arc) */}
                        {isStgActive && (
                          <motion.circle
                            key={`arc-${activeStageIndex}-${isPaused}`}
                            cx="24"
                            cy="24"
                            r="20"
                            fill="transparent"
                            stroke="#00A8E8"
                            strokeWidth="2.75"
                            strokeLinecap="round"
                            strokeDasharray={125.66}
                            initial={{ strokeDashoffset: 125.66 }}
                            animate={{ strokeDashoffset: isPaused ? 0 : 0 }}
                            transition={{
                              duration: isPaused ? 0 : 4,
                              ease: "linear"
                            }}
                            className="filter drop-shadow-[0_0_5px_rgba(0,168,232,0.45)]"
                          />
                        )}
                      </svg>

                      {/* Inner Number Circle Shell */}
                      <div
                        className={`w-7 h-7 sm:w-8.5 sm:h-8.5 md:w-9 md:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isStgActive
                            ? 'bg-white dark:bg-[#07111e] shadow-[0_2px_12px_rgba(0,168,232,0.24)] border border-[#00A8E8]/40 ring-2 ring-[#00A8E8]/20 scale-105'
                            : isStgPast
                            ? 'bg-white dark:bg-[#07111e] border border-[#00A8E8]/50 shadow-xs group-hover:border-[#00A8E8]'
                            : 'bg-white dark:bg-[#07111e] border border-slate-200 dark:border-slate-800 shadow-2xs group-hover:border-slate-300 dark:group-hover:border-slate-700'
                        }`}
                      >
                        <span
                          className={`font-orbitron text-[10.5px] sm:text-xs md:text-[12.5px] font-extrabold tracking-tight transition-colors duration-200 ${
                            isStgActive
                              ? 'text-[#00A8E8] dark:text-[#38bdf8] font-black'
                              : isStgPast
                              ? 'text-[#0B2545] dark:text-slate-200 font-bold'
                              : 'text-slate-400 dark:text-slate-500 font-semibold group-hover:text-slate-700 dark:group-hover:text-slate-300'
                          }`}
                        >
                          {stg.step}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Connector Line between circles (strictly omitted after the final step 09) */}
                  {!isLast && (
                    <div className="flex-1 mx-0.5 sm:mx-1.5 h-[2px] min-w-[6px] sm:min-w-[14px] bg-slate-200/90 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-[#00A8E8] transition-all duration-300 ${
                          i < activeStageIndex ? 'w-full' : 'w-0'
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Composition: 9 Sequential Stages (Left) + Large High-Contrast Visual (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start w-full">

          {/* Left Column: 9-Stage Connected Vertical Progression List */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col space-y-2 sm:space-y-2.5 w-full">
            {STAGES.map((stage, idx) => {
              const isActive = activeStageIndex === idx;

              return (
                <div
                  key={stage.id}
                  onMouseEnter={() => handleStageHover(idx)}
                  onMouseLeave={handleStageLeave}
                  onClick={() => {
                    setActiveStageIndex(idx);
                  }}
                  className={`group relative p-3 sm:p-4 rounded-xl sm:rounded-2xl text-left transition-all duration-300 cursor-pointer border w-full max-w-full box-border ${
                    isActive
                      ? 'bg-[#F8FAFC] dark:bg-[#0A1424] border-[#00A8E8]/70 shadow-md shadow-[#00A8E8]/10 -translate-y-0.5'
                      : 'bg-white/70 dark:bg-[#070D18]/70 border-slate-200/70 dark:border-slate-800/70 hover:border-slate-300 dark:hover:border-slate-700 opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Progress Fill Indicator across top of active card */}
                  {isActive && (
                    <div className="absolute top-0 inset-x-0 h-1 bg-slate-200 dark:bg-slate-800 rounded-t-xl sm:rounded-t-2xl overflow-hidden">
                      <motion.div
                        key={`${activeStageIndex}-${isPaused}`}
                        initial={{ width: "0%" }}
                        animate={{ width: isPaused ? "100%" : "100%" }}
                        transition={{ duration: isPaused ? 0 : 4, ease: "linear" }}
                        className="h-full bg-[#00A8E8]"
                      />
                    </div>
                  )}

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    {/* Stage Step Number Badge */}
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center font-orbitron font-extrabold text-[11px] sm:text-xs shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#00A8E8] text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                    }`}>
                      {stage.step}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5 gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <h3 className={`font-montserrat font-bold text-[13.5px] sm:text-base leading-snug transition-colors duration-200 truncate ${
                            isActive ? 'text-[#0B2545] dark:text-white' : 'text-slate-700 dark:text-slate-300'
                          }`}>
                            {stage.title}
                          </h3>
                        </div>

                        <span className={`text-[8.5px] sm:text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shrink-0 hidden sm:inline-block ${
                          isActive
                            ? 'bg-[#00A8E8]/15 text-[#00A8E8]'
                            : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500'
                        }`}>
                          {stage.category}
                        </span>
                      </div>

                      {/* Description: Synchronously highlighted when active */}
                      <p className={`text-[11.5px] sm:text-[13px] leading-relaxed font-normal transition-colors duration-200 break-words ${
                        isActive ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-500 dark:text-slate-400'
                      }`}>
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Large High-Contrast Visual Media Panel */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:sticky lg:top-28 flex flex-col items-stretch w-full mb-4 lg:mb-0">
            <div className="w-full rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#091220] shadow-xl shadow-slate-900/[0.05] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between overflow-hidden box-border">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="w-full flex flex-col text-left"
                >
                  {/* Top Bar: Step + Category Badge */}
                  <div className="flex items-center justify-between pb-3 sm:pb-3.5 mb-3 sm:mb-4 border-b border-slate-100 dark:border-slate-800/70 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00A8E8] animate-pulse shrink-0" />
                      <span className="font-orbitron font-bold text-[11px] sm:text-xs text-[#0B2545] dark:text-white uppercase tracking-wider truncate">
                        {currentStage.badge} — {currentStage.title}
                      </span>
                    </div>

                    <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                      {currentStage.category}
                    </span>
                  </div>

                  {/* High-Resolution Bright Photo Frame */}
                  <div className="relative w-full h-48 sm:h-60 md:h-72 rounded-[16px] sm:rounded-[20px] overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 mb-3 sm:mb-4 shadow-sm">
                    <img
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      loading="eager"
                      onError={(event) => {
                        console.error("How We Work image failed to load:", event.currentTarget.src);
                      }}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
                    
                    {/* Floating Icon Pill */}
                    <div className="absolute top-2.5 sm:top-3.5 right-2.5 sm:right-3.5 p-1.5 sm:p-2 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-white/20 text-[#00A8E8] shadow-md">
                      {currentStage.icon}
                    </div>

                    <div className="absolute bottom-2.5 sm:bottom-3.5 left-2.5 sm:left-3.5 right-2.5 sm:right-3.5 text-[10px] sm:text-[11px] font-mono text-white bg-black/60 backdrop-blur-xs px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl border border-white/15 flex items-center justify-between">
                      <span className="font-semibold tracking-wide truncate mr-2">{currentStage.title}</span>
                      <span className="text-[#38BDF8] uppercase font-bold shrink-0">{currentStage.step} of 09</span>
                    </div>
                  </div>

                  {/* Deliverables Checklist & Description Box */}
                  <div className="p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-[#0D1829] border border-slate-200/70 dark:border-slate-800/70">
                    <h4 className="font-montserrat font-bold text-xs sm:text-sm text-[#0B2545] dark:text-white mb-1">
                      {currentStage.title} Deliverables
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-2.5 sm:mb-3">
                      {currentStage.desc}
                    </p>

                    <div className="pt-2 sm:pt-2.5 border-t border-slate-200/60 dark:border-slate-800/60 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2">
                      {currentStage.deliverables.map((del, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-slate-700 dark:text-slate-300 font-medium min-w-0">
                          <CheckCircle2 size={12} className="text-[#00A8E8] shrink-0" />
                          <span className="truncate">{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HowWeWork;
