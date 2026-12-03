import { useState, useEffect, useLayoutEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GlobalLoader } from '../components/ui/GlobalLoader';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from '../hooks/useLenis';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Loader } from '../components/common/Loader';
import { WhatsAppWidget } from '../components/common/WhatsAppWidget';
import { ROUTE_META, usePageMeta } from '../hooks/usePageMeta';

/**
 * RootLayout defines the master template.
 * Includes smooth scroll wrappers, global ambient lights, navbar, main outlet, and footer.
 */
export function RootLayout() {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      // Skip the intro for reduced-motion users; otherwise show it once per session
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !sessionStorage.getItem('shm_visited');
    } catch {
      return false;
    }
  });
  const location = useLocation();

  // Activate Lenis smooth scroll on all routed pages
  useLenis();

  // Per-page title/description for fixed routes (product detail pages set their own;
  // aliases like /our-clients map to their canonical page)
  const metaPath = location.pathname === '/our-clients' ? '/clients' : location.pathname === '/our-gallery' ? '/gallery' : location.pathname;
  usePageMeta(ROUTE_META[metaPath] ?? null, metaPath);

  // Automatically reset window scroll position immediately before paint on route change
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
    // Maintain white theme on the website home page
    if (location.pathname === '/') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [location.pathname]);

  // When initial loading completes, enforce starting at top
  useEffect(() => {
    if (!isLoading) {
      window.scrollTo(0, 0);
    }
  }, [isLoading]);

  return (
    <div className="relative min-h-screen bg-slate-50 text-navy flex flex-col overflow-x-hidden">
      {/* Page content mounts immediately so it loads in parallel with the intro;
          the loader is just an overlay on top that fades out (first visit per session only). */}
      <div className="flex flex-col min-h-screen w-full relative z-10">
        {/* Navigation Header */}
        <Navbar />

        {/* Primary Page Canvas */}
        <main className="flex-grow z-10 w-full relative">
          <Suspense fallback={<GlobalLoader />}>
            <Outlet />
          </Suspense>
        </main>

        {/* Global Floating WhatsApp Support Widget */}
        <WhatsAppWidget />

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Intro overlay (fixed, z-[9999]) */}
      <AnimatePresence>
        {isLoading && (
          <Loader
            key="loader"
            onComplete={() => {
              try {
                sessionStorage.setItem('shm_visited', 'true');
              } catch {}
              setIsLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Dynamic Visual Ambient Glows */}
      <div className="ambient-glow-blue top-[10%] -left-48" aria-hidden="true" />
      <div className="ambient-glow-cyan top-[40%] -right-48" aria-hidden="true" />
      <div className="ambient-glow-violet bottom-[20%] left-[10%]" aria-hidden="true" />
      <div className="ambient-glow-blue bottom-[5%] -right-32" aria-hidden="true" />
    </div>
  );
}

export default RootLayout;
