import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Services } from '../components/home/Services';
import { TechStack } from '../components/home/TechStack';
import { Industries } from '../components/home/Industries';

/**
 * Dedicated Services Page (/services) with Full-Width Cinematic Hero Banner
 */
export function ServicesPage() {
  return (
    <div className="w-full flex flex-col pt-16 sm:pt-20 bg-background">
      
      {/* ========================================================================= */}
      {/* 1. FULL-WIDTH PHOTOGRAPHIC / CINEMATIC HERO BANNER                        */}
      {/* ========================================================================= */}
      <section className="relative w-full h-[440px] sm:h-[480px] lg:h-[500px] flex items-center justify-center overflow-hidden">
        
        {/* Full-Width Background Photography with High Visibility & Subtle Motion */}
        <motion.div
          initial={{ scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat pointer-events-none select-none"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=85&w=2000')`
          }}
          aria-hidden="true"
        />

        {/* 1. Moderate Navy Base Overlay (48-52% opacity: image remains clearly visible) */}
        <div 
          className="absolute inset-0 bg-[#051428]/48 dark:bg-[#030c18]/52 pointer-events-none" 
          aria-hidden="true"
        />

        {/* 2. Left & Right Atmospheric Smoky Edge Blends */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#030914]/65 via-transparent to-[#030914]/65 pointer-events-none" 
          aria-hidden="true"
        />
        
        {/* 3. Localized Center Shade for High Text Contrast without Darkening the Full Photo */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(4,14,30,0.68)_0%,_rgba(4,14,30,0.35)_55%,_transparent_80%)] pointer-events-none" 
          aria-hidden="true"
        />

        {/* 4. Subtle Ambient Cyan/Blue Light Accent in Center */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,168,232,0.10)_0%,_transparent_65%)] pointer-events-none" 
          aria-hidden="true"
        />

        {/* Centered Hero Content Container */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
          
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00A8E8]/45 bg-[#00A8E8]/20 backdrop-blur-md text-[#38bdf8] mb-4 sm:mb-5 text-xs font-extrabold font-orbitron tracking-widest uppercase shadow-xs"
          >
            <Sparkles size={13} className="text-[#00A8E8]" />
            <span>Our Services</span>
          </motion.div>

          {/* Main Centered Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white mb-4 sm:mb-5 leading-[1.18] font-montserrat drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
          >
            Software Solutions &amp; <br />
            <span className="text-[#00A8E8] dark:text-[#38bdf8] drop-shadow-[0_2px_12px_rgba(0,168,232,0.4)]">Digital Engineering</span>
          </motion.h1>

          {/* Subtitle / Supporting Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base md:text-lg text-slate-100 dark:text-slate-200 font-normal leading-relaxed max-w-2xl text-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]"
          >
            From enterprise platforms to web, mobile, and AI solutions, we build secure technology designed to scale.
          </motion.p>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. TRANSITION BADGE & EXISTING SERVICES SECTION                            */}
      {/* ========================================================================= */}
      <div className="w-full flex justify-center pt-8 sm:pt-10 -mb-8 sm:-mb-10 relative z-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs text-[11px] font-bold font-orbitron tracking-widest uppercase text-[#0B2545] dark:text-[#38bdf8]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8]" />
          <span>Our Core Services</span>
        </div>
      </div>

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
