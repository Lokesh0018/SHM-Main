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
            <div className="w-12 h-12 border-2 border-[#00A8E8] border-t-transparent rounded-full animate-spin" />
            <span className="font-orbitron text-xs text-text-muted tracking-widest">
              CONTAINING QUANTUM GRID...
            </span>
          </div>
        </div>
      }>
        <Canvas
          frameloop={isInView ? "always" : "never"}
          camera={{ position: [0, 0, 275], fov: 45 }}
          dpr={[1, 1.25]} // Performance: limit to 1.25x for rock-solid 60 FPS
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          performance={{ min: 0.5 }}
        >
          {/* Ambient illumination for crisp dark globe visibility */}
          <ambientLight intensity={1.5} />
          
          {/* Lights to illuminate dark globe structure */}
          <pointLight position={[150, 100, 100]} intensity={2.5} color="#0B2545" />
          <pointLight position={[-150, -100, -100]} intensity={2.0} color="#00A8E8" />
          <directionalLight position={[0, 100, 50]} intensity={1.8} color="#0B2545" />

          {/* Depth cue: the mesh's back hemisphere fades into the page background (#F8FAFC, home is always light) */}
          <fog attach="fog" args={['#F8FAFC', 260, 420]} />

          {/* The interactive globe */}
          <ParticleGlobe />
        </Canvas>
      </Suspense>
    </div>
  );
}
