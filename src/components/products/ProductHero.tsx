import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import heroEcosystemImg from '../../assets/products/products-hero-ecosystem.png';

interface ProductHeroProps {
  onSelectProduct?: (productId: string) => void;
}

export function ProductHero({ onSelectProduct }: ProductHeroProps) {
  // Transparent interactive hit areas precisely mapped to the 4 product nodes in the artwork
  const heroHotspots = [
    {
      id: 'ai-cctv-attendance',
      name: 'AI Vision - Workplace Security',
      ariaLabel: 'Open AI Vision product details',
      position: 'top-[6%] left-[12%] w-[34%] h-[32%]',
    },
    {
      id: 'hrms',
      name: 'Workforce OS - People & Productivity',
      ariaLabel: 'Open Workforce OS product details',
      position: 'top-[6%] right-[12%] w-[34%] h-[32%]',
    },
    {
      id: 'school-management',
      name: 'Edutech Suite - Education Management',
      ariaLabel: 'Open Edutech Suite product details',
      position: 'bottom-[6%] left-[14%] w-[34%] h-[32%]',
    },
    {
      id: 'hospital-management',
      name: 'Healthcare OS - Clinical Operations',
      ariaLabel: 'Open Healthcare OS product details',
      position: 'bottom-[6%] right-[14%] w-[34%] h-[32%]',
    },
  ];

  return (
    <section className="relative w-full overflow-hidden border-b border-[#E2EEF8] bg-[#FAFCFF] dark:bg-[#060e1a] px-4 pb-8 pt-20 sm:px-6 sm:pb-10 sm:pt-24 lg:px-8 lg:pb-10 lg:pt-28 transition-colors duration-300">
      
      {/* Crisp, Subtle Ambient Background (Strictly behind the artwork, zero overlay on image) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(0,168,232,0.06),transparent_50%),radial-gradient(circle_at_25%_65%,rgba(0,168,232,0.03),transparent_40%)]" />
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: 'radial-gradient(#9BD7F5 0.75px, transparent 0.75px)',
            backgroundSize: '24px 24px',
            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-[46%_54%] lg:gap-6">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: HERO NARRATIVE & VALUE METRICS                                */}
        {/* ========================================================================= */}
        <div className="flex flex-col items-start pl-0 text-left lg:pl-4 xl:pl-6">
          
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#8ED2F5] dark:border-[#00A8E8]/40 bg-[#F1FAFF] dark:bg-[#071324] px-3.5 py-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#0754A0] dark:text-[#38bdf8] shadow-xs"
          >
            <Sparkles size={12} className="text-[#00A8E8]" />
            <span>OUR PRODUCTS</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.03 }}
            className="max-w-[650px] font-montserrat text-[38px] sm:text-[46px] lg:text-[50px] xl:text-[54px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#082B55] dark:text-white"
          >
            Digital Products for <br />
            <span className="bg-gradient-to-r from-[#008FE5] via-[#00A8E8] to-[#38bdf8] bg-clip-text text-transparent">
              Real Operations
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-3.5 max-w-[620px] text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.5] text-[#315D8D] dark:text-slate-300 font-medium"
          >
            From workforce attendance to education and healthcare, SHM Technologies builds digital systems around the processes organizations manage every day.
          </motion.p>

          {/* 4 Feature Value Pillars */}
          <div className="mt-6 flex w-full max-w-[620px] items-center gap-2 sm:gap-3">
            {[
              ['Real-World', 'Use Cases'],
              ['Modular &', 'Scalable'],
              ['Secure &', 'Reliable'],
              ['Built for', 'Your Growth'],
            ].map(([a, b], index) => (
              <div key={a} className="flex min-w-0 flex-1 items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D6ECFA] dark:border-white/15 bg-white dark:bg-[#071324] text-[#008FE5] dark:text-[#38bdf8] shadow-xs">
                  <span className="text-[12px] font-bold">{['◎', '▱', '♢', '↗'][index]}</span>
                </span>
                <span className="text-[9.5px] font-medium leading-[1.2] text-[#315D8D] dark:text-slate-300 sm:text-[10px]">
                  {a}<br />{b}
                </span>
                {index < 3 && <span className="ml-auto hidden text-[#B9DFF3] dark:text-slate-600 sm:block">+</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: 100% CRISP ORIGINAL ECOSYSTEM ARTWORK                        */}
        {/* ========================================================================= */}
        <div className="relative mt-4 flex flex-col items-center justify-center lg:mt-0 w-full">
          
          {/* Relative Artwork Container - Completely unfiltered & crisp */}
          <div className="relative w-full max-w-[800px] flex items-center justify-center">
            
            {/* The source artwork rendered directly with 100% clarity - no blur, no overlays, no washing out */}
            <img
              src={heroEcosystemImg}
              alt="SHM Technologies Product Ecosystem"
              width={1458}
              height={660}
              className="block w-full h-auto object-contain select-none"
              style={{
                opacity: 1,
                filter: 'none',
                mixBlendMode: 'normal',
              }}
              loading="eager"
              decoding="sync"
              draggable={false}
            />

            {/* Transparent Interactive Hotspots mapped directly to the 4 product nodes in the artwork */}
            {heroHotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                type="button"
                onClick={() => onSelectProduct?.(hotspot.id)}
                title={hotspot.name}
                aria-label={hotspot.ariaLabel}
                className={`absolute ${hotspot.position} z-20 cursor-pointer rounded-3xl bg-transparent border-0 outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2`}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default ProductHero;
