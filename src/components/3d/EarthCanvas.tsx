import { Canvas } from '@react-three/fiber';
import { Suspense, useRef, useState, useEffect } from 'react';
import { ParticleGlobe } from './ParticleGlobe';

/**
 * EarthCanvas loads and hosts the interactive 3D Globe.
 * Automatically halts WebGL frame rendering when off-screen to eliminate GPU overhead on scroll.
 */
export function EarthCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [coarsePointer] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05, rootMargin: '100px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="w-full h-full min-h-[420px] md:min-h-[580px] relative select-none cursor-grab active:cursor-grabbing"
    >
      {/* Fallback Loader */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 border-2 border-brand border-t-transparent rounded-full animate-spin" />
            <span className="font-orbitron text-xs text-text-muted tracking-widest">
              CONTAINING QUANTUM GRID...
            </span>
          </div>
        </div>
      }>
        <Canvas
          frameloop={isInView ? "always" : "never"}
          camera={{ position: [0, 0, 300], fov: 45 }}
          dpr={coarsePointer ? [1, 2] : [1, 1.25]} // phones: up to 2x so the logo stays sharp on dense screens; desktop: 1.25x for a steady 60 FPS
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          performance={{ min: 0.5 }}
        >
          {/* The interactive globe (it brings its own lights; the dot shader fades the far side itself) */}
          <ParticleGlobe />
        </Canvas>
      </Suspense>
    </div>
  );
}
