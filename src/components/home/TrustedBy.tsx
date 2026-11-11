import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { CLIENT_LOGOS, type ClientLogo } from '../../data/clientsData';

// Fine-tuned individual logo sizing for visual balance and seamless background blending
const getLogoClass = (name: string): string => {
  const normalized = name.toLowerCase().trim();

  // 1. IIFL Finance — Sized to match IndusInd Bank with clean transparent containment
  if (normalized === 'iifl finance') {
    return 'client-logo--iifl max-h-[50px] sm:max-h-[58px] md:max-h-[64px] max-w-[90%] scale-[1.15] sm:scale-[1.18] md:scale-[1.20] group-hover:scale-[1.24] sm:group-hover:scale-[1.27] md:group-hover:scale-[1.30] mix-blend-multiply dark:mix-blend-normal';
  }

  // 2. Reliance Fresh — Increase ~25–35%
  if (normalized === 'reliance fresh') {
    return 'client-logo--reliance max-h-[50px] sm:max-h-[58px] md:max-h-[64px] max-w-[92%] scale-[1.18] sm:scale-[1.22] md:scale-[1.25] group-hover:scale-[1.27] sm:group-hover:scale-[1.31] md:group-hover:scale-[1.35]';
  }

  // 3. SS INFOTECH — Increase ~25–35%
  if (normalized === 'ss infotech' || normalized === 'ss infotech co') {
    return 'client-logo--ssinfotech max-h-[48px] sm:max-h-[56px] md:max-h-[62px] max-w-[90%] scale-[1.15] sm:scale-[1.18] md:scale-[1.20] group-hover:scale-[1.24] sm:group-hover:scale-[1.27] md:group-hover:scale-[1.30] mix-blend-multiply dark:mix-blend-normal';
  }

  // 4. Vasanth Chemicals — Increased +35% for balanced optical presence matching larger logos
  if (normalized === 'vasanth chemicals') {
    return 'client-logo--vasanth max-h-[54px] sm:max-h-[62px] md:max-h-[70px] max-w-[94%] scale-[1.36] sm:scale-[1.42] md:scale-[1.50] group-hover:scale-[1.46] sm:group-hover:scale-[1.53] md:group-hover:scale-[1.62]';
  }

  // 5. ANR Shopping Mall — Increase ~25–35%
  if (normalized === 'anr shopping mall') {
    return 'client-logo--anr max-h-[48px] sm:max-h-[56px] md:max-h-[62px] max-w-[90%] scale-[1.15] sm:scale-[1.18] md:scale-[1.20] group-hover:scale-[1.24] sm:group-hover:scale-[1.27] md:group-hover:scale-[1.30] mix-blend-multiply dark:mix-blend-normal';
  }

  // Previously adjusted logos for optical balance
  if (['gef', 'pilkington', 'vijaya bank', 'adani wilmar', 'ahuja radios'].includes(normalized)) {
    return 'client-logo--balanced max-h-[42px] sm:max-h-[48px] md:max-h-[54px] max-w-[92%] scale-[1.10] sm:scale-[1.14] md:scale-[1.16] group-hover:scale-[1.18] sm:group-hover:scale-[1.23] md:group-hover:scale-[1.25]';
  }

  // Default for all other logos
  return 'client-logo--default max-h-[34px] sm:max-h-[40px] md:max-h-[46px] max-w-[85%] scale-100 group-hover:scale-[1.08]';
};

export function TrustedBy() {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (name: string) => {
    setImageErrors(prev => ({ ...prev, [name]: true }));
  };

  return (
    <section 
      id="trusted-by"
      className="py-12 sm:py-16 bg-[#f8fafc] dark:bg-[#060e1a] border-b border-slate-200/80 dark:border-white/10 overflow-hidden relative transition-colors duration-300"
    >
      {/* Background Subtle Ambient Glow */}
      <div 
        className="absolute w-[400px] h-[400px] bg-[#00A8E8]/5 dark:bg-[#00A8E8]/8 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Optimized CSS Keyframes for 60fps Seamless Infinite Horizontal Marquee */}
      <style>{`
        @keyframes clientMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        
        .client-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: clientMarquee 75s linear infinite;
        }

        .client-marquee-container:hover .client-marquee-track {
          animation-play-state: paused;
        }

        /* Base Card Styling & Elevation Layering */
        .client-card {
          position: relative;
          z-index: 10;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 300ms ease,
                      border-color 300ms ease,
                      opacity 300ms ease;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        /* Desktop Hover Focus: hovered card comes forward to z-50 while peers softly settle */
        @media (hover: hover) and (pointer: fine) {
          .client-marquee-track:hover .client-card {
            opacity: 0.82;
          }
          .client-marquee-track:hover .client-card:hover {
            opacity: 1 !important;
            z-index: 50 !important;
            transform: translateY(-4px) scale(1.04) translateZ(0);
          }
        }

        /* Crisp Logo Image Rendering — Zero Blur, Pure Sharp Visuals */
        .client-logo-img {
          position: relative;
          z-index: 20;
          transform-origin: center center;
          transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1),
                      opacity 300ms ease;
          filter: none !important;
          opacity: 1 !important;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .client-card:hover .client-logo-img {
          filter: none !important;
          opacity: 1 !important;
          z-index: 60;
        }

        @media (max-width: 768px) {
          .client-marquee-track {
            animation-duration: 60s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .client-marquee-track {
            animation: none !important;
            overflow-x: auto;
            max-width: 100%;
            padding-bottom: 8px;
          }
        }
      `}</style>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        {/* Section Heading */}
        <div className="flex items-center justify-center gap-2.5 mb-8 sm:mb-10">
          <Sparkles size={14} className="text-[#00A8E8] shrink-0 animate-pulse" />
          <h3 className="font-orbitron font-extrabold text-[10.5px] sm:text-xs md:text-[13px] tracking-widest text-slate-500 dark:text-slate-400 uppercase leading-snug">
            Trusted By Industry-Leading Global Enterprises &amp; Collaborators
          </h3>
          <Sparkles size={14} className="text-[#00A8E8] shrink-0 animate-pulse" />
        </div>

      </div>

      {/* CONTINUOUS AUTO-SCROLLING LOGOS MARQUEE VIEWPORT */}
      <div className="relative w-full overflow-hidden client-marquee-container">
        
        {/* Subtle Edge Gradient Masks for Smooth Fade In/Out */}
        <div 
          className="absolute top-0 bottom-0 left-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#f8fafc] dark:from-[#060e1a] to-transparent z-20 pointer-events-none" 
          aria-hidden="true" 
        />
        <div 
          className="absolute top-0 bottom-0 right-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#f8fafc] dark:from-[#060e1a] to-transparent z-20 pointer-events-none" 
          aria-hidden="true" 
        />

        {/* Marquee Track with Duplicate Logo Set for Seamless Infinite Loop */}
        <div className="client-marquee-track items-center gap-3.5 sm:gap-5 md:gap-6 py-3 px-4">
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client: ClientLogo, idx: number) => {
            const hasError = imageErrors[client.name];
            const logoClass = getLogoClass(client.name);

            return (
              <div
                key={`${client.name}-${idx}`}
                className="client-card group shrink-0 w-[140px] sm:w-[180px] md:w-[210px] h-[66px] sm:h-[76px] md:h-[84px] px-3 sm:px-4 md:px-5 py-2.5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/90 dark:border-white/10 shadow-xs hover:border-[#00A8E8]/70 hover:shadow-[0_12px_28px_-6px_rgba(0,168,232,0.18),0_8px_16px_-4px_rgba(11,37,69,0.08)] dark:hover:shadow-[0_12px_28px_-6px_rgba(0,168,232,0.28)] flex items-center justify-center cursor-pointer select-none"
                title={client.name}
              >
                {!hasError ? (
                  <img
                    src={client.src}
                    alt={client.name}
                    loading="lazy"
                    onError={() => handleImageError(client.name)}
                    className={`client-logo-img w-auto object-contain block bg-transparent ${logoClass}`}
                  />
                ) : (
                  <div className="text-center px-1">
                    <span className="font-orbitron font-bold text-[11px] sm:text-xs text-[#0B2545] dark:text-white uppercase tracking-wider truncate block">
                      {client.name}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TrustedBy;
