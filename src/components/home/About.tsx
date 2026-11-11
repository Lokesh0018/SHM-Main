import { motion } from 'framer-motion';
import {
  Code2,
  Workflow,
  ShieldCheck,
  Users2,
  CheckCircle2,
  Layers,
  ArrowRight,
  Sparkles,
  Laptop
} from 'lucide-react';

interface IdentityPillar {
  number: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const IDENTITY_PILLARS: IdentityPillar[] = [
  {
    number: "01",
    title: "Practical Engineering",
    desc: "We build software that solves real operational bottlenecks without unnecessary complexity.",
    icon: <Code2 size={16} className="text-[#00A8E8]" />
  },
  {
    number: "02",
    title: "Built Around the Workflow",
    desc: "Every system is designed around the actual people, steps, and data in your daily operations.",
    icon: <Workflow size={16} className="text-[#00A8E8]" />
  },
  {
    number: "03",
    title: "Security-Conscious",
    desc: "Access controls, input validation, and data safety are engineered directly into the foundation.",
    icon: <ShieldCheck size={16} className="text-[#00A8E8]" />
  },
  {
    number: "04",
    title: "Direct Collaboration",
    desc: "We work side-by-side with product stakeholders to build tools teams love to use.",
    icon: <Users2 size={16} className="text-[#00A8E8]" />
  }
];

/**
 * About Section Component ("Who We Are")
 * Pure company identity section explaining who SHM Technologies is, what we build, and our engineering mindset.
 */
export function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] dark:bg-[#050C16] overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300"
    >
      {/* Subtle Background Lighting */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] bg-[#00A8E8]/[0.035] dark:bg-[#00A8E8]/[0.05] rounded-full blur-[140px]" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-[#0B2545]/[0.03] dark:bg-[#00A8E8]/[0.03] rounded-full blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: '28px 28px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Top Split: Editorial Narrative (Left) + Identity Visual (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 lg:mb-20">
          
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              <span className="font-orbitron font-bold text-xs tracking-widest text-[#00A8E8] uppercase">
                Who We Are
              </span>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Visakhapatnam, AP
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.18] font-montserrat mb-5 sm:mb-6">
              We Build Technology Around Real Business Needs.
            </h2>

            {/* Supporting Copy */}
            <div className="space-y-4 text-slate-700 dark:text-slate-300 text-base sm:text-[16px] leading-relaxed font-normal">
              <p>
                <strong className="font-semibold text-[#0B2545] dark:text-white">SHM Technologies</strong> is a software engineering and digital solutions company based in Visakhapatnam, Andhra Pradesh. We build custom digital products that help businesses turn everyday processes into simpler, connected experiences.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400">
                From business portals and workflow systems to real-time applications and security-conscious software, we turn practical requirements into technology that people can actually use.
              </p>
            </div>

            {/* Credibility & Scope Badge */}
            <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-orbitron text-xs font-bold text-[#0B2545] dark:text-slate-200 uppercase tracking-wider">
                  Software Engineering Firm
                </span>
              </div>
              <div>Custom Web Apps · Portals · Real-Time Systems</div>
            </div>
          </motion.div>

          {/* Right Column: Visual Representation (Business Need -> Digital Product -> Real-World Use) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative rounded-2xl sm:rounded-3xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#09121F] p-5 sm:p-7 shadow-xl shadow-slate-900/[0.03] overflow-hidden text-left">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/70 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-[#00A8E8]/10 text-[#00A8E8]">
                    <Laptop size={16} />
                  </div>
                  <div>
                    <span className="font-orbitron font-bold text-xs text-[#0B2545] dark:text-white uppercase tracking-wider block">
                      What SHM Delivers
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      From operational need to working software
                    </span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-semibold uppercase">
                  Production-Ready
                </span>
              </div>

              {/* Identity Flow: 3 Simple Connected Blocks */}
              <div className="space-y-3.5 relative">
                
                {/* 1. Business Need */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1B2D] border border-slate-200/70 dark:border-slate-800/70 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#0B2545] text-white flex items-center justify-center font-orbitron font-bold text-xs shrink-0 mt-0.5">
                    01
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-montserrat font-bold text-sm text-[#0B2545] dark:text-white">
                        Real Business Need
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Input</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      Every project starts with an actual operational goal — streamlining candidate intake, unifying disconnected data, or replacing manual paper processes.
                    </p>
                  </div>
                </div>

                {/* Connector */}
                <div className="flex items-center justify-center text-slate-400 dark:text-slate-600 my-0.5">
                  <ArrowRight size={14} className="rotate-90 text-[#00A8E8]" />
                </div>

                {/* 2. Digital Product */}
                <div className="p-4 rounded-xl bg-[#00A8E8]/5 dark:bg-[#00A8E8]/10 border border-[#00A8E8]/30 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00A8E8] text-white flex items-center justify-center font-orbitron font-bold text-xs shrink-0 mt-0.5">
                    02
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-montserrat font-bold text-sm text-[#0B2545] dark:text-white">
                        Custom Digital Product
                      </h4>
                      <span className="text-[10px] font-mono text-[#00A8E8] font-bold uppercase">Engineering</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      We engineer tailored web applications, secure dashboards, and automated APIs built specifically around how your team works.
                    </p>
                  </div>
                </div>

                {/* Connector */}
                <div className="flex items-center justify-center text-slate-400 dark:text-slate-600 my-0.5">
                  <ArrowRight size={14} className="rotate-90 text-[#00A8E8]" />
                </div>

                {/* 3. Real-World Use */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1B2D] border border-slate-200/70 dark:border-slate-800/70 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-orbitron font-bold text-xs shrink-0 mt-0.5">
                    03
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-montserrat font-bold text-sm text-[#0B2545] dark:text-white">
                        Real-World Use &amp; Growth
                      </h4>
                      <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase">Outcome</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      Reliable, maintainable systems deployed into daily use that save time, prevent data loss, and scale as your business grows.
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom Tag */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/70 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles size={12} className="text-[#00A8E8]" /> Useful · Maintainable · Secure
                </span>
                <span className="font-mono text-[10px] text-[#00A8E8] font-semibold uppercase">
                  SHM TECHNOLOGIES
                </span>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Bottom 4 Identity Principles Grid */}
        <div className="pt-6 sm:pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
          <div className="text-left mb-8">
            <span className="font-orbitron font-bold text-[11px] tracking-widest text-[#00A8E8] uppercase block mb-1.5">
              Engineering Mindset
            </span>
            <h3 className="font-montserrat font-extrabold text-xl sm:text-2xl text-[#0B2545] dark:text-white">
              How We Approach Technology
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {IDENTITY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-white dark:bg-[#07111E] border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:shadow-md hover:border-[#00A8E8]/40 transition-all duration-300 text-left"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-orbitron font-extrabold text-xs text-[#00A8E8] tracking-wider">
                      {pillar.number}
                    </span>
                    <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 group-hover:border-[#00A8E8]/30 transition-colors duration-300">
                      {pillar.icon}
                    </div>
                  </div>

                  <h4 className="font-montserrat font-bold text-base text-[#0B2545] dark:text-white mb-2 leading-snug group-hover:text-[#00A8E8] transition-colors duration-200">
                    {pillar.title}
                  </h4>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Core Value
                  </span>
                  <CheckCircle2 size={12} className="text-emerald-500 opacity-80" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
