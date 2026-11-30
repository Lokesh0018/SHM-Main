import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2,
  Workflow,
  ShieldCheck,
  Users2,
  ArrowRight,
  MapPin,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

const PILLARS = [
  {
    title: "Practical Engineering",
    desc: "Software that solves real operational bottlenecks — no unnecessary complexity.",
    icon: Code2,
    accent: "from-[#00A8E8] to-[#0284C7]",
  },
  {
    title: "Workflow-First Design",
    desc: "Every system built around actual people, steps, and data in your operations.",
    icon: Workflow,
    accent: "from-[#0B2545] to-[#134074]",
  },
  {
    title: "Security Built In",
    desc: "Access controls, validation, and data safety engineered into the foundation.",
    icon: ShieldCheck,
    accent: "from-emerald-500 to-emerald-600",
  },
  {
    title: "Direct Collaboration",
    desc: "We work side-by-side with stakeholders to build tools teams love to use.",
    icon: Users2,
    accent: "from-[#00A8E8] to-[#06B6D4]",
  },
];

const STATS = [
  { value: "60+", label: "Enterprise Clients" },
  { value: "5+", label: "Years of Delivery" },
  { value: "100%", label: "Custom Solutions" },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#050C16] overflow-hidden transition-colors duration-300"
    >
      {/* Parallax background accent */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00A8E8]/[0.04] dark:bg-[#00A8E8]/[0.06] rounded-full blur-[160px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0B2545]/[0.03] dark:bg-[#00A8E8]/[0.03] rounded-full blur-[140px] -translate-x-1/4 translate-y-1/4" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── TOP: 2-col — Narrative (left) + Capabilities (right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16 lg:mb-20">

          {/* Left — Eyebrow + Headline + Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00A8E8]/[0.08] dark:bg-[#00A8E8]/[0.12]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A8E8] opacity-60" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00A8E8]" />
                </span>
                <span className="font-orbitron font-bold text-[10px] tracking-[0.18em] text-[#00A8E8] uppercase">
                  Who We Are
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                <MapPin size={12} />
                <span className="text-[11px] font-medium tracking-wide">
                  Visakhapatnam, AP
                </span>
              </div>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.1] mb-5">
              Technology built around{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00A8E8] to-[#0284C7]">
                real business needs
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="font-semibold text-[#0B2545] dark:text-white">SHM Technologies</strong> is a software engineering company that builds custom digital products — turning everyday processes into simpler, connected experiences.
            </p>

            <p className="text-sm sm:text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed mt-3">
              From business portals and workflow systems to real-time applications and security-conscious software, we turn practical requirements into technology that works.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 sm:gap-10 mt-8 pt-7 border-t border-slate-200/70 dark:border-white/[0.06]">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Capability list with connecting line */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            className="relative lg:mt-2"
          >
            <div className="space-y-4">
              {[
                { label: "Custom Web Applications", detail: "Portals, dashboards, and internal tools engineered for your team's workflow." },
                { label: "AI & Automation Systems", detail: "Intelligent systems that reduce manual work and surface actionable insights." },
                { label: "Cloud & Infrastructure", detail: "Scalable architecture on modern cloud platforms, built for reliability." },
                { label: "Cybersecurity Solutions", detail: "Threat-aware systems with access controls and compliance built in." },
                { label: "Mobile Applications", detail: "Cross-platform apps designed for real-world field and enterprise use." },
              ].map((item, idx) => (
                <div
                  key={item.label}
                  className="group flex items-start gap-4 p-4 rounded-xl hover:bg-[#f8fafc] dark:hover:bg-white/[0.02] transition-colors duration-200 -mx-4"
                >
                  <div className="flex flex-col items-center pt-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#00A8E8]/80 group-hover:bg-[#00A8E8] transition-colors duration-200 ring-4 ring-[#00A8E8]/[0.08] group-hover:ring-[#00A8E8]/[0.15]" />
                    {idx < 4 && (
                      <div className="w-px flex-1 mt-2 bg-gradient-to-b from-[#00A8E8]/20 to-transparent min-h-[28px]" />
                    )}
                  </div>
                  <div className="flex-1 pb-1">
                    <h4 className="font-bold text-[14px] sm:text-[15px] text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors duration-200">
                      {item.label}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── MIDDLE: Process flow — horizontal on desktop, vertical on mobile ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-20 lg:mb-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
            {/* Connecting line — desktop */}
            <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-[#0B2545]/20 via-[#00A8E8]/40 to-emerald-500/20 dark:from-[#00A8E8]/10 dark:via-[#00A8E8]/30 dark:to-emerald-500/15 z-0" />

            {[
              { step: "01", title: "Business Need", sub: "Identify the real operational goal", color: "bg-[#0B2545]" },
              { step: "02", title: "Custom Engineering", sub: "Build tailored software around your workflow", color: "bg-[#00A8E8]" },
              { step: "03", title: "Production Use", sub: "Deploy reliable systems that scale with growth", color: "bg-emerald-500" },
            ].map((item, idx) => (
              <div key={item.step} className="relative z-10 flex flex-col items-center text-center px-6 py-6">
                <div className={`w-10 h-10 rounded-xl ${item.color} text-white flex items-center justify-center font-orbitron font-bold text-sm mb-4 shadow-lg`}>
                  {item.step}
                </div>
                <h4 className="font-bold text-[15px] text-[#0B2545] dark:text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[200px]">
                  {item.sub}
                </p>
                {idx < 2 && (
                  <ArrowRight size={14} className="text-[#00A8E8]/50 mt-4 md:hidden" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── BOTTOM: 4 Pillars ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-10"
          >
            <span className="font-orbitron font-bold text-[10px] tracking-[0.2em] text-[#00A8E8] uppercase block mb-2">
              Engineering Mindset
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight">
              How We Approach Technology
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                  className="group relative p-5 sm:p-6 rounded-2xl bg-[#f8fafc] dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.05] hover:border-[#00A8E8]/30 dark:hover:border-[#00A8E8]/20 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  {/* Top gradient bar */}
                  <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${pillar.accent} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />

                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${pillar.accent} text-white flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow duration-300`}>
                    <Icon size={16} />
                  </div>

                  <h4 className="font-bold text-[15px] text-[#0B2545] dark:text-white mb-2 leading-snug">
                    {pillar.title}
                  </h4>

                  <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
