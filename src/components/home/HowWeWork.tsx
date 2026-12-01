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
} from 'lucide-react';

import discoveryImage from '../../assets/how-we-work/discovery.webp';
import planningImage from '../../assets/how-we-work/planning.webp';
import architectureImage from '../../assets/how-we-work/architecture.webp';
import uiUxImage from '../../assets/how-we-work/ui-ux.webp';
import developmentImage from '../../assets/how-we-work/development.webp';
import testingImage from '../../assets/how-we-work/testing.webp';
import securityImage from '../../assets/how-we-work/security.webp';
import deploymentImage from '../../assets/how-we-work/deployment.webp';
import supportImage from '../../assets/how-we-work/support.webp';

interface LifecycleStage {
  id: string;
  step: string;
  title: string;
  desc: string;
  category: string;
  icon: React.ReactNode;
  image: string;
  imageAlt: string;
  deliverables: string[];
}

const STAGES: LifecycleStage[] = [
  {
    id: "discovery",
    step: "01",
    title: "Discovery",
    desc: "Analyzing operational workflows and mapping technical specifications.",
    category: "RESEARCH & SCOPING",
    icon: <Search size={18} />,
    image: discoveryImage,
    imageAlt: "Team discussing requirements and understanding business workflows",
    deliverables: ["Workflow Analysis", "Technical Specifications", "Operational Scoping"]
  },
  {
    id: "planning",
    step: "02",
    title: "Planning",
    desc: "Creating structural blueprints, budget roadmaps, and sprint schedules.",
    category: "ROADMAP & SPRINT",
    icon: <FileText size={18} />,
    image: planningImage,
    imageAlt: "Sprint planning board, structural blueprints, and roadmap",
    deliverables: ["Structural Blueprints", "Sprint Schedules", "Resource Planning"]
  },
  {
    id: "architecture",
    step: "03",
    title: "Architecture",
    desc: "Configuring relational databases, API endpoints, and server layers.",
    category: "SYSTEM DESIGN",
    icon: <Layers size={18} />,
    image: architectureImage,
    imageAlt: "Software architecture, database schemas, and server infrastructure",
    deliverables: ["Database Schemas", "API Endpoint Specs", "Server Topology"]
  },
  {
    id: "ui_ux",
    step: "04",
    title: "UI/UX",
    desc: "Designing responsive layouts, brand systems, and mockups.",
    category: "EXPERIENCE DESIGN",
    icon: <PenTool size={18} />,
    image: uiUxImage,
    imageAlt: "UI/UX design workstation showing responsive dashboard screens and layouts",
    deliverables: ["Responsive Layouts", "Brand Design Systems", "Interactive Mockups"]
  },
  {
    id: "development",
    step: "05",
    title: "Development",
    desc: "Writing clean React frontends, robust PHP backends, and AI pipelines.",
    category: "CORE ENGINEERING",
    icon: <Code size={18} />,
    image: developmentImage,
    imageAlt: "Developer building web application interface on laptop",
    deliverables: ["React 19 Frontends", "PHP / Node.js Backends", "Data Pipelines"]
  },
  {
    id: "testing",
    step: "06",
    title: "Testing",
    desc: "Performing automated unit verification, speed trials, and browser checks.",
    category: "QUALITY ASSURANCE",
    icon: <Activity size={18} />,
    image: testingImage,
    imageAlt: "Software QA engineer testing application on multiple screens",
    deliverables: ["Automated Unit Tests", "Speed & Latency Trials", "Cross-Browser Checks"]
  },
  {
    id: "security_audit",
    step: "07",
    title: "Security Audit",
    desc: "Auditing database bindings, checking XSS vulnerabilities, and matching OWASP.",
    category: "CYBER DEFENSE",
    icon: <ShieldCheck size={18} />,
    image: securityImage,
    imageAlt: "Cybersecurity vulnerability verification and secure authentication",
    deliverables: ["OWASP Hardening", "SQL Injection Checks", "Input Sanitization"]
  },
  {
    id: "deployment",
    step: "08",
    title: "Deployment",
    desc: "Configuring Cloudflare CDN edges, AWS auto-scaling, and live domains.",
    category: "CLOUD RELEASE",
    icon: <Rocket size={18} />,
    image: deploymentImage,
    imageAlt: "Cloud infrastructure deployment and live production launch",
    deliverables: ["Cloudflare CDN Edges", "Auto-Scaling Setup", "Live Domain SSL"]
  },
  {
    id: "support",
    step: "09",
    title: "Support",
    desc: "Delivering continuous uptime monitoring and backend codebase patches.",
    category: "MAINTENANCE & OPS",
    icon: <HeartHandshake size={18} />,
    image: supportImage,
    imageAlt: "Support engineer monitoring live system metrics and uptime",
    deliverables: ["Uptime Monitoring", "Codebase Patches", "Performance Tuning"]
  }
];

const STAGE_DURATION_MS = 4000;
const EASE = [0.16, 1, 0.3, 1] as const;

export function HowWeWork() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useRef<boolean>(false);

  useEffect(() => {
    STAGES.forEach((stage) => {
      const img = new Image();
      img.src = stage.image;
    });
    if (typeof window !== 'undefined') {
      isReducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  }, []);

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

  useEffect(() => {
    if (!isInView || isPaused || isReducedMotion.current) return;
    const timer = setInterval(() => {
      setActiveStageIndex((prev) => (prev + 1) % STAGES.length);
    }, STAGE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isInView, isPaused]);

  const handleStageHover = (index: number) => {
    setIsPaused(true);
    setActiveStageIndex(index);
  };

  const handleStageLeave = () => {
    setIsPaused(false);
  };

  const currentStage = STAGES[activeStageIndex];

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      className="relative lg:h-dvh lg:max-h-[1080px] flex flex-col px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 bg-[#f8fafc] dark:bg-[#060e1a] overflow-hidden transition-colors duration-300"
    >
      {/* Background mesh */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00A8E8]/[0.05] dark:bg-[#00A8E8]/[0.07] rounded-full blur-[180px] translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0B2545]/[0.04] dark:bg-[#00A8E8]/[0.04] rounded-full blur-[160px] -translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-[#00A8E8]/[0.02] dark:bg-[#00A8E8]/[0.03] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 w-full flex flex-col flex-1 min-h-0">

        {/* ── Header row ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex items-start justify-between gap-6 mb-6 sm:mb-8 shrink-0"
        >
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 mb-2">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#00A8E8]/[0.08] dark:bg-[#00A8E8]/[0.12]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A8E8] opacity-60" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00A8E8]" />
                </span>
                <span className="font-orbitron font-bold text-[9px] sm:text-[10px] tracking-[0.18em] text-[#00A8E8] uppercase">
                  How We Work
                </span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.1] font-montserrat">
              How We Turn Problems Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8E8] to-[#0284C7]">
                Working Software
              </span>
            </h2>
          </div>

          {/* Stage counter — desktop */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 px-4 py-3 rounded-xl bg-white/80 dark:bg-[#0A1424]/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/50 shadow-lg shadow-slate-900/[0.04] dark:shadow-black/[0.15]">
            <span className="text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-orbitron leading-none">
              {String(activeStageIndex + 1).padStart(2, '0')}
            </span>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-700" />
            <div>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium block leading-none">of 09 stages</span>
              <span className="text-[12px] font-semibold text-[#00A8E8] leading-tight">{currentStage.title}</span>
            </div>
          </div>
        </motion.div>

        {/* ── Mobile stage selector — compact grid showing all 9 ── */}
        <div className="lg:hidden mb-4 shrink-0">
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
            {STAGES.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => { setIsPaused(true); setActiveStageIndex(idx); }}
                  className={`flex flex-col items-center gap-0.5 px-1 py-2 rounded-xl text-center transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#00A8E8] to-[#0284C7] text-white shadow-md shadow-[#00A8E8]/25'
                      : 'bg-white dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  <span className="font-orbitron font-bold text-[10px] leading-none">{stage.step}</span>
                  <span className="text-[9px] sm:text-[10px] font-semibold leading-tight truncate w-full">{stage.title}</span>
                </button>
              );
            })}
          </div>
          {/* Mobile progress bar */}
          <div className="mt-2 h-[2px] rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800">
            <motion.div
              key={`mprog-${activeStageIndex}-${isPaused}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: isPaused ? 0 : 4, ease: "linear" }}
              className="h-full bg-[#00A8E8]"
            />
          </div>
        </div>

        {/* ── Main content: stages list (left) + visual (right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 flex-1 min-h-0">

          {/* Left — 9 compact stage rows (desktop only) */}
          <div className="hidden lg:flex order-1 flex-col min-h-0 overflow-hidden">
            <div className="flex flex-col gap-0.5 overflow-y-auto scrollbar-none flex-1 pr-1">
              {STAGES.map((stage, idx) => {
                const isActive = activeStageIndex === idx;

                return (
                  <div
                    key={stage.id}
                    onMouseEnter={() => handleStageHover(idx)}
                    onMouseLeave={handleStageLeave}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`group relative flex items-center gap-2.5 sm:gap-3 px-3 py-2.5 sm:py-3 rounded-lg sm:rounded-xl cursor-pointer transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-[#0A1424] shadow-lg shadow-[#00A8E8]/[0.08] dark:shadow-[#00A8E8]/[0.06] ring-1 ring-[#00A8E8]/30'
                        : 'hover:bg-white/60 dark:hover:bg-white/[0.03] hover:shadow-sm'
                    }`}
                  >
                    {/* Left accent line */}
                    <div className={`absolute left-0 top-2 bottom-2 w-[2.5px] rounded-full transition-colors duration-300 ${
                      isActive ? 'bg-[#00A8E8]' : 'bg-transparent'
                    }`} />

                    {/* Icon/number badge */}
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#00A8E8] to-[#0284C7] text-white shadow-md shadow-[#00A8E8]/30'
                        : 'bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 group-hover:bg-slate-200/80 dark:group-hover:bg-slate-700/60'
                    }`}>
                      {isActive ? stage.icon : (
                        <span className="font-orbitron font-bold text-[10px]">{stage.step}</span>
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className={`font-bold text-[13px] sm:text-[14px] leading-snug truncate transition-colors duration-200 ${
                          isActive ? 'text-[#0B2545] dark:text-white' : 'text-slate-600 dark:text-slate-400'
                        }`}>
                          {stage.title}
                        </h3>
                        {isActive && (
                          <span className="text-[8px] font-mono font-bold text-[#00A8E8] bg-[#00A8E8]/[0.08] px-1.5 py-0.5 rounded hidden sm:inline-block uppercase tracking-wider shrink-0">
                            {stage.category}
                          </span>
                        )}
                      </div>
                      {isActive && (
                        <p className="text-[11px] sm:text-[12px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5 line-clamp-1">
                          {stage.desc}
                        </p>
                      )}
                    </div>

                    {/* Progress indicator on active row */}
                    {isActive && (
                      <div className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800/60">
                        <motion.div
                          key={`prog-${activeStageIndex}-${isPaused}`}
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: isPaused ? 0 : 4, ease: "linear" }}
                          className="h-full bg-[#00A8E8]"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — Visual panel */}
          <div className="lg:order-2 flex flex-col min-h-0">
            <div className="flex-1 min-h-0 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#091220] border border-slate-200/60 dark:border-slate-700/40 shadow-2xl shadow-slate-900/[0.08] dark:shadow-black/[0.3] overflow-hidden flex flex-col ring-1 ring-black/[0.03] dark:ring-white/[0.03]">

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1 min-h-0 flex flex-col"
                >
                  {/* Photo */}
                  <div className="relative h-48 sm:h-56 lg:h-[58%] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={currentStage.image}
                      alt={currentStage.imageAlt}
                      loading="eager"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/[0.03] pointer-events-none" />

                    {/* Floating icon */}
                    <div className="absolute top-3 right-3 p-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-[#00A8E8] shadow-lg ring-1 ring-white/20">
                      {currentStage.icon}
                    </div>

                    {/* Bottom overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                      <span className="text-[9px] font-orbitron font-bold text-[#38BDF8] uppercase tracking-widest">
                        Stage {currentStage.step} / 09
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight mt-0.5">
                        {currentStage.title}
                      </h3>
                    </div>
                  </div>

                  {/* Info panel */}
                  <div className="flex-1 flex flex-col justify-center px-4 py-3.5 sm:px-6 sm:py-5 border-t border-slate-100 dark:border-slate-800/70 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-slate-900/20">
                    <span className="text-[9px] font-orbitron font-bold text-[#00A8E8] uppercase tracking-[0.2em] mb-1.5">
                      {currentStage.category}
                    </span>
                    <p className="text-[13px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed mb-3 sm:mb-4">
                      {currentStage.desc}
                    </p>
                    <div className="flex flex-wrap gap-x-4 sm:gap-x-5 gap-y-2">
                      {currentStage.deliverables.map((del) => (
                        <span key={del} className="inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-medium text-slate-700 dark:text-slate-300">
                          <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                          {del}
                        </span>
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
