import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device supports hover (is not a touch screen)
    const media = window.matchMedia('(hover: hover)');
    setIsMobile(!media.matches);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth trail calculation (lerp effect)
  useEffect(() => {
    if (isMobile) return;
    let animationId: number;

    const updateTrail = () => {
      setTrail(prev => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        };
      });
      animationId = requestAnimationFrame(updateTrail);
    };

    animationId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationId);
  }, [position, isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Small white center dot */}
      <div
        className="fixed w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      {/* Blue outer ring */}
      <div
        className="fixed w-7 h-7 border border-[#1E88E5]/50 bg-[#1E88E5]/5 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(30,136,229,0.15)]"
        style={{ left: `${trail.x}px`, top: `${trail.y}px` }}
      />
    </>
  );
}
