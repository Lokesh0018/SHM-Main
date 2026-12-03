import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, ArrowDown, ArrowRight, Target, Boxes, ShieldCheck, TrendingUp,
  ScanFace, Users, GraduationCap, HeartPulse
} from 'lucide-react';
import heroEcosystemImg from '../../assets/products/products-hero-ecosystem.webp';

interface ProductHeroProps {
  onSelectProduct?: (productId: string) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

/** The 4 products — used for the artwork hotspots and the accessible quick-pick chips. */
const PRODUCTS = [
  {
    id: 'ai-cctv-attendance',
    name: 'AI Vision',
    domain: 'Workplace Security',
    icon: ScanFace,
    tint: 'text-[#0754A0] bg-[#00A8E8]/10 border-[#00A8E8]/25',
    position: 'top-[6%] left-[12%] w-[34%] h-[32%]',
  },
  {
    id: 'hrms',
    name: 'Workforce OS',
    domain: 'People & Productivity',
    icon: Users,
    tint: 'text-[#4338CA] bg-indigo-500/10 border-indigo-500/25',
    position: 'top-[6%] right-[12%] w-[34%] h-[32%]',
  },
  {
    id: 'school-management',
    name: 'Edutech Suite',
    domain: 'Education Management',
    icon: GraduationCap,
    tint: 'text-[#C2410C] bg-orange-500/10 border-orange-500/25',
    position: 'bottom-[6%] left-[14%] w-[34%] h-[32%]',
  },
  {
    id: 'hospital-management',
    name: 'Healthcare OS',
    domain: 'Clinical Operations',
    icon: HeartPulse,
    tint: 'text-[#047857] bg-emerald-500/10 border-emerald-500/25',
    position: 'bottom-[6%] right-[14%] w-[34%] h-[32%]',
  },
];

const PILLARS = [
  { icon: Target, label: 'Real-world use cases' },
  { icon: Boxes, label: 'Modular & scalable' },
  { icon: ShieldCheck, label: 'Secure & reliable' },
  { icon: TrendingUp, label: 'Built for your growth' },
];

export function ProductHero({ onSelectProduct }: ProductHeroProps) {
  const navigate = useNavigate();

  const scrollToCatalog = () => {
    document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-labelledby="products-heading"
      className="relative isolate w-full overflow-hidden border-b border-[#E2EEF8] dark:border-white/10 bg-gradient-to-br from-[#F4F9FF] via-[#FAFCFF] to-[#EAF4FD] dark:from-[#060e1a] dark:via-[#071324] dark:to-[#060e1a] px-4 pt-32 pb-14 sm:px-6 sm:pt-36 sm:pb-16 lg:px-8 lg:pt-40 lg:pb-20 transition-colors duration-300"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
          style={{
            backgroundImage: 'radial-gradient(#9BD7F5 0.8px, transparent 0.8px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 60% 45%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 60% 45%, black, transparent)',
          }}
        />
        <div className="absolute -top-24 -left-20 h-[420px] w-[420px] rounded-full bg-[#00A8E8]/12 blur-[110px]" />
        <div className="absolute top-1/4 right-[8%] h-[520px] w-[520px] rounded-full bg-[#3B82F6]/12 blur-[130px]" />
        <div className="absolute bottom-[-20%] left-1/3 h-[380px] w-[380px] rounded-full bg-[#6D5BD0]/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-[44%_56%] lg:gap-8">

        {/* ================================================================= */}
        {/* LEFT: narrative, actions, pillars                                  */}
        {/* ================================================================= */}
        <div className="flex flex-col items-start text-left lg:pl-4 xl:pl-6">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[#8ED2F5] dark:border-[#00A8E8]/40 bg-white/80 dark:bg-[#071324] px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0754A0] dark:text-[#38bdf8] shadow-sm backdrop-blur"
          >
            <Sparkles size={13} className="text-[#00A8E8]" aria-hidden="true" />
            Our Products
          </motion.span>

          <motion.h1
            id="products-heading"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
            className="mt-6 max-w-[640px] font-montserrat text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#082B55] dark:text-white sm:text-[48px] xl:text-[56px]"
          >
            Digital Products for{' '}
            <span className="bg-gradient-to-r from-[#008FE5] via-[#00A8E8] to-[#3B82F6] bg-clip-text text-transparent">
              Real Operations
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
            className="mt-5 max-w-[580px] text-base font-medium leading-relaxed text-[#315D8D] dark:text-slate-300 lg:text-lg"
          >
            From workforce attendance to education and healthcare, SHM Technologies builds digital systems around the processes organizations manage every day.
          </motion.p>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToCatalog}
              className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B2545] px-8 font-orbitron text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_10px_26px_-8px_rgba(11,37,69,0.6)] transition-colors duration-200 hover:bg-[#00A8E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
            >
              Explore Products
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="group inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#0B2545]/20 dark:border-white/25 bg-white/80 dark:bg-white/5 px-8 text-xs font-bold uppercase tracking-wider text-[#0B2545] dark:text-white backdrop-blur transition-colors duration-200 hover:border-[#00A8E8] hover:text-[#0077A8] dark:hover:text-[#38bdf8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
            >
              Request a Demo
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Value pillars */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-9 grid w-full max-w-[580px] grid-cols-2 gap-x-6 gap-y-3.5 border-t border-[#D6ECFA] dark:border-white/10 pt-7"
          >
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D6ECFA] dark:border-white/15 bg-white dark:bg-[#071324] text-[#008FE5] dark:text-[#38bdf8] shadow-sm">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[#1E4A7A] dark:text-slate-300">{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ================================================================= */}
        {/* RIGHT: ecosystem artwork + quick-pick chips                        */}
        {/* ================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="relative flex w-full flex-col items-center"
        >
          {/* Soft halo behind the globe */}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[42%] h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,168,232,0.18),transparent_70%)]" />

          {/* Artwork with clickable product hotspots (gentle float) */}
          <div className="relative w-full max-w-[800px] motion-safe:animate-[floatSlow_7s_ease-in-out_infinite]">
            <img
              src={heroEcosystemImg}
              alt="SHM Technologies product ecosystem: AI Vision, Workforce OS, Edutech Suite and Healthcare OS"
              width={1458}
              height={660}
              className="block h-auto w-full select-none object-contain"
              loading="eager"
              decoding="async"
              draggable={false}
            />
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => onSelectProduct?.(p.id)}
                title={`${p.name} – ${p.domain}`}
                className={`absolute ${p.position} z-20 cursor-pointer rounded-3xl border-0 bg-transparent outline-none`}
              />
            ))}
          </div>

          {/* Accessible quick-pick chips (keyboard, screen-reader and touch friendly) */}
          <ul className="relative mt-6 grid w-full max-w-[720px] grid-cols-2 gap-2.5 sm:grid-cols-4" aria-label="Open a product">
            {PRODUCTS.map(({ id, name, domain, icon: Icon, tint }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onSelectProduct?.(id)}
                  className="group flex h-full w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[#D6ECFA] dark:border-white/10 bg-white/85 dark:bg-white/5 px-3 py-2.5 text-left shadow-sm backdrop-blur transition-colors duration-200 hover:border-[#00A8E8]/60 hover:bg-white dark:hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${tint}`}>
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-extrabold text-[#082B55] dark:text-white">{name}</span>
                    <span className="block truncate text-[11px] font-medium text-[#4A6F97] dark:text-slate-400">{domain}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

export default ProductHero;
