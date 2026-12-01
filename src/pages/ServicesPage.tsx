import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, ArrowRight, ArrowDown, Code2, BrainCircuit, ShieldAlert, CloudFog, Wifi, Palette
} from 'lucide-react';
import { Services } from '../components/home/Services';
import { TechStack } from '../components/home/TechStack';
import { Industries } from '../components/home/Industries';

/** Practice areas shown in the hero (mirrors the 6 categories in components/home/Services.tsx). */
const PRACTICE_AREAS = [
  { number: '01', name: 'Software & Web Engineering', icon: Code2 },
  { number: '02', name: 'AI, Automation & Advisory', icon: BrainCircuit },
  { number: '03', name: 'Security, Access & Surveillance', icon: ShieldAlert },
  { number: '04', name: 'Cloud, Networks & Data Infrastructure', icon: CloudFog },
  { number: '05', name: 'Wireless, Power & Safety Systems', icon: Wifi },
  { number: '06', name: 'Design, Growth & Turnkey Solutions', icon: Palette },
];

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Dedicated Services Page (/services) with a cinematic photographic hero.
 */
export function ServicesPage() {
  const navigate = useNavigate();

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full flex flex-col bg-background">

      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO (extends behind the transparent navbar)                  */}
      {/* ========================================================================= */}
      <section
        aria-labelledby="services-heading"
        className="relative isolate w-full overflow-hidden bg-[#051428] px-4 sm:px-6 pt-36 pb-24 sm:pt-40 lg:pt-44 lg:pb-32"
      >
        {/* Background photo with slow settle-in */}
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: EASE }}
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat pointer-events-none select-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=2000')`
          }}
          aria-hidden="true"
        />

        {/* Overlays: directional navy wash (text side darker), grid texture, accent glows, bottom fade */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#041126]/95 via-[#061a36]/85 to-[#061a36]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041126]/80 via-transparent to-[#041126]/60" />
          <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_30%_40%,black,transparent)]" />
          <div className="absolute -top-24 left-[10%] h-[420px] w-[420px] rounded-full bg-[#00A8E8]/20 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[5%] h-[460px] w-[460px] rounded-full bg-[#6D5BD0]/20 blur-[130px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00A8E8]/50 to-transparent" />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">

          {/* Left: message */}
          <div className="lg:col-span-7 text-left">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-[#00A8E8]/40 bg-[#00A8E8]/15 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#7DD8FF] backdrop-blur-md"
            >
              <Sparkles size={13} aria-hidden="true" />
              Our Services
            </motion.span>

            <motion.h1
              id="services-heading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="mt-6 font-montserrat text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px]"
            >
              Software Solutions &amp;{' '}
              <span className="bg-gradient-to-r from-[#5FD0FF] via-[#00A8E8] to-[#7C9BFF] bg-clip-text text-transparent">
                Digital Engineering
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              From enterprise platforms to web, mobile, and AI solutions, we build secure technology designed to scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={scrollToServices}
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#00A8E8] px-8 font-orbitron text-xs font-extrabold uppercase tracking-wider text-[#0B2545] shadow-[0_10px_28px_-8px_rgba(0,168,232,0.7)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051428]"
              >
                Explore Services
                <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-8 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051428]"
              >
                Talk to an Expert
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-10 flex items-center gap-8 border-t border-white/10 pt-6"
            >
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Practice areas</dt>
                <dd className="mt-1 font-montserrat text-3xl font-extrabold text-white">6</dd>
              </div>
              <div className="h-10 w-px bg-white/10" aria-hidden="true" />
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Specialist services</dt>
                <dd className="mt-1 font-montserrat text-3xl font-extrabold text-white">24</dd>
              </div>
            </motion.dl>
          </div>

          {/* Right: practice areas panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-6">
              <p className="px-1 text-[11px] font-bold uppercase tracking-widest text-slate-300">What we deliver</p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {PRACTICE_AREAS.map(({ number, name, icon: Icon }) => (
                  <li key={number}>
                    <button
                      type="button"
                      onClick={scrollToServices}
                      className="group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-left transition-colors duration-200 hover:border-[#00A8E8]/50 hover:bg-white/[0.09] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00A8E8]/30 bg-[#00A8E8]/15 text-[#7DD8FF]">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-orbitron text-[10px] font-bold tracking-widest text-[#7DD8FF]/80">{number}</span>
                        <span className="block text-sm font-bold leading-snug text-white">{name}</span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Soft fade into the services section below */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#f0f5fa] dark:to-[#040a14]" />
      </section>

      {/* Interactive Services Grid & Simulator Modals (Completely Preserved) */}
      <Services />

      {/* Production Tech Stack */}
      <TechStack />

      {/* Target Industries */}
      <Industries />
    </div>
  );
}

export default ServicesPage;
