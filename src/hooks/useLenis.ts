import { useEffect } from 'react';
import Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Custom hook to initialize and run Lenis smooth scrolling.
 * Cleans up on unmount.
 */
export function useLenis() {
  useEffect(() => {
    // Check if user prefers reduced motion; skip smooth scroll if they do
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Snappy exponential ease-out
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.08,
      touchMultiplier: 1.2,
    });

    window.__lenis = lenis;

    // Ensure Lenis immediately sets scroll position to 0 on initial load
    lenis.scrollTo(0, { immediate: true });

    // Link Lenis RAF to the browser loop
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Clean up
    return () => {
      window.__lenis = undefined;
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
