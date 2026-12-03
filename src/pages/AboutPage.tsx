import { motion } from 'framer-motion';
import { About } from '../components/home/About';
import { Leadership } from '../components/home/Leadership';
import { WhySHM } from '../components/home/WhySHM';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users, BrainCircuit, Cloud } from 'lucide-react';

/**
 * Dedicated About Us Page (/about)
 */
export function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col">
      {/* Page Header Banner */}
      <section
        aria-labelledby="about-heading"
        className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#F4F8FC] via-white to-[#EAF3FB] px-6 pt-40 pb-16 md:pt-48 md:pb-24 text-left"
      >
        {/* Decorative background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_70%_40%,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-16 h-[420px] w-[420px] rounded-full bg-[#00A8E8]/12 blur-[110px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-[460px] w-[460px] rounded-full bg-[#6D5BD0]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">

          {/* Left: message */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00A8E8]/30 bg-white/80 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0B2545] shadow-sm backdrop-blur">
              <Users size={14} className="text-[#00A8E8]" aria-hidden="true" />
              About SHM Technologies
            </span>

            <h1 id="about-heading" className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B2545] sm:text-5xl lg:text-[56px]">
              Pioneering Digital Excellence &amp;{' '}
              <span className="text-gradient-cyan-blue">Enterprise Security Architecture</span>
            </h1>

            <div className="mt-6 flex gap-4">
              <span aria-hidden="true" className="mt-1.5 w-1 shrink-0 rounded-full bg-gradient-to-b from-[#00A8E8] to-[#0B2545]/20" />
              <p className="max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
                We are a high-performance software engineering firm specializing in military-grade cybersecurity, custom artificial intelligence, and edge-rendered cloud applications for global enterprises.
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button variant="primary" size="lg" onClick={() => navigate('/contact')} className="group">
                Partner With Us
                <ArrowRight size={16} className="ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/services')}>
                Explore Services
              </Button>
            </div>
          </motion.div>

          {/* Right: brand + capability panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              {/* Orbit rings */}
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/3 rounded-full border border-dashed border-[#00A8E8]/30 animate-[footerRingSpin_60s_linear_infinite]" />
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-[38%] rounded-full border border-[#0B2545]/[0.07]" />

              {/* Logo badge */}
              <div className="relative z-10 mx-auto h-28 w-28 rounded-full bg-gradient-to-br from-[#00A8E8] via-[#0B2545] to-[#5FD0FF] p-[3px] shadow-[0_18px_40px_-14px_rgba(11,37,69,0.5)]">
                <div className="h-full w-full overflow-hidden rounded-full bg-white">
                  <img
                    src="/logo-384.webp"
                    alt="SHM Technologies logo"
                    width={112}
                    height={112}
                    decoding="async"
                    className="h-full w-full origin-[50%_49%] scale-[1.12] object-cover"
                    style={{ clipPath: 'circle(44.5% at 50% 49%)' }}
                  />
                </div>
              </div>

              {/* Capability card */}
              <div className="relative -mt-14 rounded-3xl border border-white/80 bg-white/80 px-6 pb-6 pt-20 shadow-[0_24px_60px_-28px_rgba(11,37,69,0.45)] ring-1 ring-slate-900/5 backdrop-blur-xl">
                <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-500">What we engineer</p>
                <ul className="mt-5 space-y-3">
                  {[
                    { icon: ShieldCheck, title: 'Cybersecurity', text: 'Military-grade protection for enterprise systems', tint: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20' },
                    { icon: BrainCircuit, title: 'Artificial Intelligence', text: 'Custom AI built around your workflows', tint: 'bg-[#6D5BD0]/10 text-[#5B49C0] border-[#6D5BD0]/20' },
                    { icon: Cloud, title: 'Cloud Applications', text: 'Edge-rendered, globally scalable platforms', tint: 'bg-[#00A8E8]/10 text-[#0077A8] border-[#00A8E8]/25' },
                  ].map(({ icon: Icon, title, text, tint }) => (
                    <li key={title} className="flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-white px-4 py-3.5 transition-colors duration-200 hover:border-[#00A8E8]/40">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tint}`}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-extrabold text-[#0B2545]">{title}</span>
                        <span className="block text-xs font-medium leading-relaxed text-slate-600">{text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Core Company Profile */}
      <About />

      {/* Value Pillars */}
      <WhySHM />

      {/* Executive Leadership Team */}
      <Leadership />
    </div>
  );
}

export default AboutPage;
