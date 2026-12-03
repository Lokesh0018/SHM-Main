import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

/** Fire this to render every pending LazySection at once (e.g. before jumping to an anchor). */
export const REVEAL_SECTIONS_EVENT = 'shm:reveal-sections';

interface LazySectionProps {
  children: ReactNode;
  /** Space reserved before the section renders, so the page doesn't jump. */
  minHeight?: string;
  /** How early to start rendering, relative to the viewport. */
  rootMargin?: string;
  /** Anchor id to keep available on the placeholder (e.g. "contact"). */
  id?: string;
}

/**
 * Renders its (usually lazy-loaded) children only when the section comes near the viewport.
 * Until then it renders a lightweight placeholder of `minHeight`, so below-the-fold code,
 * images and videos don't compete with the first screen.
 */
export function LazySection({ children, minHeight = '70vh', rootMargin = '600px 0px', id }: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const reveal = () => setShow(true);
    window.addEventListener(REVEAL_SECTIONS_EVENT, reveal);

    const el = ref.current;
    let io: IntersectionObserver | undefined;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShow(true);
    } else {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) reveal();
        },
        { rootMargin }
      );
      io.observe(el);
    }
    return () => {
      window.removeEventListener(REVEAL_SECTIONS_EVENT, reveal);
      io?.disconnect();
    };
  }, [show, rootMargin]);

  if (!show) {
    return <div ref={ref} id={id} data-placeholder="" aria-hidden="true" style={{ minHeight }} />;
  }

  return (
    <Suspense fallback={<div aria-hidden="true" style={{ minHeight }} />}>
      {children}
    </Suspense>
  );
}

/**
 * Smooth-scrolls to an element that may live inside a not-yet-rendered LazySection:
 * reveals all pending sections first, waits until the real element exists, then scrolls.
 */
export function scrollToLazyAnchor(id: string, timeoutMs = 2500) {
  window.dispatchEvent(new Event(REVEAL_SECTIONS_EVENT));
  const start = performance.now();
  const attempt = () => {
    const el = document.getElementById(id);
    const ready = el && !el.hasAttribute('data-placeholder');
    if (ready || performance.now() - start > timeoutMs) {
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    requestAnimationFrame(attempt);
  };
  attempt();
}
