import { useState, useRef, useCallback } from 'react';
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { CLIENT_LOGOS, type ClientLogo } from '../../data/clientsData';
import { logoSrc, logoStyle, logoBlend } from '../../data/clientLogoMeta';

function TiltLogo({ client, onError, hasError }: {
  client: ClientLogo;
  onError: (name: string) => void;
  hasError: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 300, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), springConfig);

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }, [mouseX, mouseY]);

  const handleLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }, [mouseX, mouseY]);

  return (
    <m.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 600 }}
      className="tilt-logo group shrink-0 w-[130px] sm:w-[155px] md:w-[180px] h-[70px] sm:h-[80px] md:h-[88px] rounded-2xl flex items-center justify-center px-4 sm:px-5 [--logo-unit:42px] sm:[--logo-unit:48px] md:[--logo-unit:54px] select-none cursor-pointer relative overflow-hidden"
      title={client.name}
    >

      {/* Glass border that appears on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-brand/25 dark:group-hover:border-brand/20 transition-[border-color] duration-300" />

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-brand to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />

      {!hasError ? (
        <img
          src={logoSrc(client.src)}
          alt={client.name}
          loading="lazy"
          onError={() => onError(client.name)}
          style={logoStyle(client.src)}
          className={`tilt-logo-img object-contain transition-all duration-300 ${logoBlend(client.src)}`}
        />
      ) : (
        <span className="font-semibold text-[10px] sm:text-[11px] text-slate-400 dark:text-slate-500 uppercase tracking-widest truncate">
          {client.name}
        </span>
      )}
    </m.div>
  );
}

export function TrustedBy() {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const handleImageError = (name: string) => {
    setImageErrors(prev => ({ ...prev, [name]: true }));
  };

  const third = Math.ceil(CLIENT_LOGOS.length / 3);
  const row1 = CLIENT_LOGOS.slice(0, third);
  const row2 = CLIENT_LOGOS.slice(third, third * 2);
  const row3 = CLIENT_LOGOS.slice(third * 2);

  return (
    <section
      id="trusted-by"
      className="py-12 sm:py-16 md:py-20 bg-slate-50 dark:bg-ink-800 overflow-hidden relative transition-colors duration-300"
    >
      <style>{`
        @keyframes slideLeft {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes slideRight {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }

        .ribbon { display: flex; width: max-content; will-change: transform; }
        .ribbon-l { animation: slideLeft var(--speed, 55s) linear infinite; }
        .ribbon-r { animation: slideRight var(--speed, 60s) linear infinite; }

        .ribbon-wrap:hover .ribbon { animation-play-state: paused; }

        /* Logo treatment */
        .tilt-logo-img {
          opacity: 0.65;
        }
        :is(.dark) .tilt-logo-img {
          opacity: 0.5;
        }
        .tilt-logo:hover .tilt-logo-img {
          opacity: 1;
        }
        :is(.dark) .tilt-logo:hover .tilt-logo-img {
          opacity: 0.9;
        }

        /* Background glow on hover */
        .tilt-logo {
          background: transparent;
          transition: background 300ms ease;
        }
        .tilt-logo:hover {
          background: rgba(255, 255, 255, 0.7);
        }
        :is(.dark) .tilt-logo:hover {
          background: rgba(255, 255, 255, 0.04);
        }

        @media (max-width: 768px) {
          .ribbon-l { --speed: 40s; }
          .ribbon-r { --speed: 45s; }
        }

        @media (prefers-reduced-motion: reduce) {
          .ribbon { animation: none !important; overflow-x: auto; max-width: 100%; }
          .tilt-logo-img { opacity: 0.6 !important; }
        }
      `}</style>

      {/* Section header — centered, minimal */}
      <div className="text-center mb-10 sm:mb-12 md:mb-14 px-4">
        <p className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-brand dark:text-brand/80 uppercase mb-2">
          Our Network
        </p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-navy dark:text-white tracking-tight">
          Trusted by <span className="text-brand">60+</span> enterprises worldwide
        </h2>
      </div>

      {/* 3-row ribbon layout */}
      <div className="relative ribbon-wrap space-y-2 sm:space-y-3">

        {/* Row 1 — left */}
        <div className="ribbon ribbon-l items-center gap-2 sm:gap-3" style={{ '--speed': '55s' } as React.CSSProperties}>
          {[...row1, ...row1].map((c, i) => (
            <TiltLogo key={`a-${c.name}-${i}`} client={c} onError={handleImageError} hasError={!!imageErrors[c.name]} />
          ))}
        </div>

        {/* Row 2 — right (reverse) */}
        <div className="ribbon ribbon-r items-center gap-2 sm:gap-3" style={{ '--speed': '62s' } as React.CSSProperties}>
          {[...row2, ...row2].map((c, i) => (
            <TiltLogo key={`b-${c.name}-${i}`} client={c} onError={handleImageError} hasError={!!imageErrors[c.name]} />
          ))}
        </div>

        {/* Row 3 — left (faster) */}
        <div className="ribbon ribbon-l items-center gap-2 sm:gap-3" style={{ '--speed': '50s' } as React.CSSProperties}>
          {[...row3, ...row3].map((c, i) => (
            <TiltLogo key={`c-${c.name}-${i}`} client={c} onError={handleImageError} hasError={!!imageErrors[c.name]} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default TrustedBy;
