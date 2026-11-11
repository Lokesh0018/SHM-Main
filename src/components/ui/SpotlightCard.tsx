import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
  enableTilt?: boolean;
}

/**
 * SpotlightCard Component
 * 
 * Combines 3D perspective tilt with cursor-following radial spotlight,
 * subtle border glow, and smooth hardware-accelerated transitions.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(0, 168, 232, 0.14)',
  maxTilt = 4,
  enableTilt = true,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    if (enableTilt && window.matchMedia('(pointer: fine)').matches) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;
      setTilt({ rotateX, rotateY });
    }
  }, [enableTilt, maxTilt]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePos({ x: -500, y: -500 });
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: isHovered ? tilt.rotateX : 0,
        rotateY: isHovered ? tilt.rotateY : 0,
        transformPerspective: 1200,
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      style={{ transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 transition-all duration-300 ${
        isHovered
          ? 'shadow-[0_20px_40px_-15px_rgba(0,168,232,0.22)] border-[#00A8E8]/60 dark:border-[#00A8E8]/70 -translate-y-1.5'
          : 'shadow-sm hover:shadow-md'
      } ${className}`}
      {...(props as any)}
    >
      {/* Dynamic Cursor Spotlight Layer */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 65%)`
        }}
        aria-hidden="true"
      />

      {/* Top Animated Neon Accent Line */}
      <div className="w-full h-[3px] bg-gradient-to-r from-transparent via-[#00A8E8] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-center z-20 relative" />

      {/* Card Content Container */}
      <div className="relative z-0 h-full w-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

export default SpotlightCard;
