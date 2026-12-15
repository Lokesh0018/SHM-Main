import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';

const prefetchRoutes = {
  home: () => import('../../pages/Home'),
  about: () => import('../../pages/AboutPage'),
  services: () => import('../../pages/ServicesPage'),
  products: () => import('../../pages/ProductsPage'),
  clients: () => import('../../pages/ClientsPage'),
  gallery: () => import('../../pages/GalleryPage'),
  internships: () => import('../../pages/InternshipsPage'),
  contact: () => import('../../pages/ContactPage'),
};

interface NavItem {
  label: string;
  to: string;
  prefetch: () => Promise<unknown>;
  isActive: (path: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', prefetch: prefetchRoutes.home, isActive: (p) => p === '/' },
  { label: 'About', to: '/about', prefetch: prefetchRoutes.about, isActive: (p) => p === '/about' },
  { label: 'Services', to: '/services', prefetch: prefetchRoutes.services, isActive: (p) => p === '/services' },
  { label: 'Products', to: '/products', prefetch: prefetchRoutes.products, isActive: (p) => p.startsWith('/products') },
  { label: 'Clients', to: '/clients', prefetch: prefetchRoutes.clients, isActive: (p) => p === '/clients' || p === '/our-clients' },
  { label: 'Gallery', to: '/gallery', prefetch: prefetchRoutes.gallery, isActive: (p) => p === '/gallery' || p === '/our-gallery' },
  { label: 'Internships', to: '/internships', prefetch: prefetchRoutes.internships, isActive: (p) => p === '/internships' },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Site navbar: transparent over the hero, a frosted bar once scrolled, hides while scrolling down.
 * Desktop links sit in a pill rail with a sliding active indicator; mobile uses a full-height drawer.
 */
export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const lastScrollY = useRef(0);
  const isVisibleRef = useRef(true);
  const mobileMenuOpenRef = useRef(false);

  // Thin reading-progress line under the scrolled bar
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [path]);

  // Keep the ref in sync; the navbar always stays visible while the drawer is open
  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    if (mobileMenuOpen) {
      setIsVisible(true);
      isVisibleRef.current = true;
    }
  }, [mobileMenuOpen]);

  // Lock body scroll while the drawer is open; close it if the viewport grows to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Visible at the top, hides when scrolling down, reappears when scrolling up
  useEffect(() => {
    const show = (visible: boolean) => {
      if (isVisibleRef.current !== visible) {
        isVisibleRef.current = visible;
        setIsVisible(visible);
      }
    };
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 15);

      if (mobileMenuOpenRef.current || y <= 15) {
        show(true);
        lastScrollY.current = y;
        return;
      }

      const diff = y - lastScrollY.current;
      if (diff > 6) {
        show(false);
        lastScrollY.current = y;
      } else if (diff < -6) {
        show(true);
        lastScrollY.current = y;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDarkHeroPage = path.startsWith('/products/') || path === '/contact' || path === '/services' || path === '/internships';
  // Light text over a dark hero until the frosted bar appears
  const onDark = isDarkHeroPage && !isScrolled;

  const linkClass = (active: boolean) =>
    active
      ? onDark
        ? 'text-navy'
        : 'text-white'
      : onDark
        ? 'text-white/85 hover:text-white hover:bg-white/10'
        : 'text-slate-600 hover:text-navy hover:bg-slate-900/[0.04] dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/10';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,box-shadow,padding] duration-300 ease-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'border-b border-slate-200/70 bg-white/85 py-2 shadow-[0_8px_30px_-18px_rgba(11,37,69,0.35)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-ink-800/85'
            : 'border-b border-transparent bg-transparent py-3 sm:py-4'
        }`}
      >
        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* 1. Brand */}
          <m.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="flex shrink-0 items-center"
          >
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onMouseEnter={prefetchRoutes.home}
              onFocus={prefetchRoutes.home}
              className="group flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              aria-label="SHM Technologies homepage"
            >
              <span
                className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 transition-all duration-300 ease-out ${
                  isScrolled ? 'h-11 w-11 sm:h-12 sm:w-12' : 'h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16'
                } ${
                  onDark
                    ? 'ring-white/30 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.5)]'
                    : 'ring-slate-200 shadow-[0_4px_14px_-6px_rgba(11,37,69,0.25)] group-hover:ring-brand/40'
                }`}
              >
                <img
                  src="/logo-384.webp?v=2"
                  width={384}
                  height={370}
                  alt=""
                  className="h-full w-full scale-[1.24] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.34]"
                  style={{ clipPath: 'circle(43% at 50% 50%)' }}
                />
              </span>
              <span className="hidden flex-col leading-none xl:flex">
                <span
                  className={`font-space-grotesk text-[15px] font-bold tracking-tight transition-colors duration-300 ${
                    onDark ? 'text-white' : 'text-navy dark:text-white'
                  }`}
                >
                  SHM Technologies
                </span>
                <span
                  className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                    onDark ? 'text-brand-light' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Software · AI · Security
                </span>
              </span>
            </Link>
          </m.div>

          {/* 2. Desktop link rail */}
          <m.nav
            aria-label="Primary"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className={`hidden items-center gap-0.5 rounded-full border p-1 transition-colors duration-300 lg:flex ${
              onDark
                ? 'border-white/15 bg-white/[0.06] backdrop-blur-md'
                : isScrolled
                  ? 'border-slate-200/80 bg-slate-50/80 dark:border-white/10 dark:bg-white/5'
                  : 'border-slate-200/80 bg-white/70 shadow-[0_4px_20px_-12px_rgba(11,37,69,0.25)] backdrop-blur-md dark:border-white/10 dark:bg-white/5'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const active = item.isActive(path);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={item.prefetch}
                  onFocus={item.prefetch}
                  aria-current={active ? 'page' : undefined}
                  className={`relative cursor-pointer rounded-full px-3.5 py-2 text-[13.5px] font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand xl:px-4 ${linkClass(active)}`}
                >
                  {active && (
                    <m.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full ${
                        onDark
                          ? 'bg-white shadow-[0_4px_14px_-4px_rgba(0,0,0,0.4)]'
                          : 'bg-navy shadow-[0_4px_14px_-6px_rgba(11,37,69,0.6)]'
                      }`}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </m.nav>

          {/* 3. Desktop CTA */}
          <m.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
            className="hidden shrink-0 items-center lg:flex"
          >
            <button
              type="button"
              onClick={() => navigate('/contact')}
              onMouseEnter={prefetchRoutes.contact}
              onFocus={prefetchRoutes.contact}
              className={`group relative flex cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r ${onDark ? 'from-brand-deep to-brand' : 'from-navy to-[#0a3a6b]'} py-2.5 pl-5 pr-2 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(11,37,69,0.6)] ring-1 ring-white/15 transition-all duration-300 hover:shadow-brand-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 active:scale-[0.98]`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-brand-deep to-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="relative">Free Consultation</span>
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-colors duration-300 group-hover:bg-white/25">
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </button>
          </m.div>

          {/* 4. Mobile / tablet toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden ${
              onDark
                ? 'border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
                : 'border-slate-200 bg-white/80 text-navy shadow-xs backdrop-blur-md hover:border-brand/40 hover:text-brand dark:border-white/10 dark:bg-white/5 dark:text-white'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Scroll progress (only once the bar is visible) */}
        <m.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-brand-deep via-brand to-brand-light transition-opacity duration-300 ${
            isScrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </header>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end lg:hidden" id="mobile-nav" role="dialog" aria-modal="true" aria-label="Site navigation">
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-ink-900/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            <m.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative z-[101] flex h-[100dvh] w-full flex-col overflow-hidden bg-ink-600 text-white shadow-2xl sm:w-[400px] sm:border-l sm:border-white/10"
            >
              {/* Ambient glow + grid */}
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[90px]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-brand bg-size-[32px_32px] opacity-60" />

              {/* Top bar */}
              <div className="relative flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4">
                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
                  <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/20">
                    <img
                      src="/logo-384.webp?v=2"
                      width={384}
                      height={370}
                      alt=""
                      className="h-full w-full object-cover"
                      style={{ clipPath: 'circle(41% at 50% 50%)', transform: 'scale(1.22)' }}
                    />
                  </span>
                  <span className="flex flex-col leading-none">
                    <span className="font-space-grotesk text-[15px] font-bold tracking-tight">SHM Technologies</span>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-light">Software · AI · Security</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  aria-label="Close navigation"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              {/* Links */}
              <nav aria-label="Mobile" className="custom-modal-scrollbar relative flex-1 overflow-y-auto px-4 py-5">
                <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">Menu</p>
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item, i) => {
                    const active = item.isActive(path);
                    return (
                      <m.li
                        key={item.to}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.06 + i * 0.035, ease: EASE_OUT }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileMenuOpen(false)}
                          onTouchStart={item.prefetch}
                          onMouseEnter={item.prefetch}
                          aria-current={active ? 'page' : undefined}
                          className={`group flex min-h-[52px] items-center gap-4 rounded-2xl border px-4 py-3 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                            active
                              ? 'border-brand/30 bg-brand/10 text-white'
                              : 'border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span className={`w-6 font-mono text-[11px] font-semibold tabular-nums ${active ? 'text-brand' : 'text-slate-500'}`}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1 font-space-grotesk text-[17px] font-semibold tracking-tight">{item.label}</span>
                          {active ? (
                            <span className="h-2 w-2 rounded-full bg-brand shadow-dot" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight size={16} className="text-slate-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                          )}
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Bottom: quick contact + CTA */}
              <div className="relative shrink-0 space-y-3 border-t border-white/10 bg-ink-900/80 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:+918985756795"
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-slate-200 transition-colors hover:border-brand/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <Phone size={14} className="text-brand" aria-hidden="true" /> Call us
                  </a>
                  <a
                    href="mailto:info@shmtechnologies.com"
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-slate-200 transition-colors hover:border-brand/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <Mail size={14} className="text-brand" aria-hidden="true" /> Email us
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/contact');
                  }}
                  onTouchStart={prefetchRoutes.contact}
                  className="group flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-deep to-brand text-sm font-semibold text-white shadow-brand-glow transition-transform active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Get Free Consultation
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
