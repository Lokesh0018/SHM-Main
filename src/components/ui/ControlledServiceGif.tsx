import React, { useState, useEffect } from 'react';

interface ControlledServiceGifProps {
  src: string;
  staticSrc?: string;
  alt: string;
  isHovered?: boolean;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

/**
 * ControlledServiceGif Component
 * 
 * High-performance, single-image GIF playback:
 * - Default State: Renders a lightweight, static thumbnail image (0 animated GIF decoding).
 * - Active State (Hovered / Focused / Always-On): Swaps cleanly to the animated GIF.
 * - Always renders EXACTLY ONE <img> element to prevent any overlapping or ghosting.
 */
export function ControlledServiceGif({
  src,
  staticSrc,
  alt,
  isHovered = false,
  className = '',
  objectFit = 'cover'
}: ControlledServiceGifProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Derive static image thumbnail path if not explicitly provided
  const resolvedStaticSrc =
    staticSrc ||
    src
      .replace('/images/services/', '/images/services/static/')
      .replace('.gif', '.webp');

  // Detect Reduced Motion Preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const shouldPlay = isHovered && !prefersReducedMotion;
  const currentSrc = shouldPlay ? src : resolvedStaticSrc;

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none bg-slate-950 ${className}`}
    >
      {/* Exactly ONE image rendered in the DOM to eliminate any dual-layer ghosting/overlapping */}
      <img
        key={currentSrc}
        src={currentSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full ${
          objectFit === 'contain' ? 'object-contain p-2' : 'object-cover object-center'
        } transition-transform duration-500 ease-out ${
          shouldPlay ? 'scale-105 brightness-105' : 'scale-100 brightness-95'
        }`}
      />

      {/* Subtle Ambient Radial Glow overlay matching active state */}
      <div 
        className={`absolute inset-0 bg-radial from-[#00A8E8]/20 via-transparent to-transparent transition-opacity duration-300 pointer-events-none z-10 ${
          shouldPlay ? 'opacity-100' : 'opacity-0'
        }`} 
      />
    </div>
  );
}

export default ControlledServiceGif;
