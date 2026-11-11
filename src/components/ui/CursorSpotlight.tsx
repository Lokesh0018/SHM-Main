import { useEffect, useRef } from 'react';

/**
 * CursorSpotlight
 * Soft, low-opacity ambient spotlight that tracks the mouse on desktop.
 * Uses hardware-accelerated direct DOM RAF lerp to guarantee silky 120 FPS
 * with ZERO React re-renders and zero event listener churn.
 */
export function CursorSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable for non-touch fine pointer devices and respect reduced motion
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = spotlightRef.current;
    if (!el) return;

    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let isVisible = false;
    let rafId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        el.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      el.style.opacity = '0';
    };

    const loop = () => {
      // Smooth linear interpolation directly to transform3d
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      style={{ opacity: 0, willChange: 'transform' }}
      className="pointer-events-none fixed top-0 left-0 z-30 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,168,232,0.06)_0%,rgba(0,168,232,0)_70%)] blur-2xl transition-opacity duration-300"
      aria-hidden="true"
    />
  );
}

export default CursorSpotlight;
