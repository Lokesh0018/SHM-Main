import { useState, useEffect, useLayoutEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { GlobalLoader } from '../components/ui/GlobalLoader';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '../hooks/useLenis';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Loader } from '../components/common/Loader';
import { WhatsAppWidget } from '../components/common/WhatsAppWidget';
import { CursorSpotlight } from '../components/ui/CursorSpotlight';

/**
 * RootLayout defines the master template.
 * Includes smooth scroll wrappers, global ambient lights, navbar, main outlet, and footer.
 */
export function RootLayout() {
  const [isLoading, setIsLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('shm_visited');
    } catch {
      return false;
    }
  });
  const location = useLocation();

  // Activate Lenis smooth scroll on all routed pages
  useLenis();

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
    <div className="relative min-h-screen bg-[#F8FAFC] text-[#0B2545] flex flex-col overflow-x-hidden">
      {/* Global Loader Overlay */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader 
            key="loader" 
            onComplete={() => {
              try {
                sessionStorage.setItem('shm_visited', 'true');
              } catch {}
              setIsLoading(false);
            }} 
          />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col min-h-screen w-full relative z-10"
          >
            {/* Desktop Cursor Ambient Spotlight */}
            <CursorSpotlight />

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
          </motion.div>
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
