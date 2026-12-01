import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const prefetchRoutes = {
  home: () => import('../../pages/Home'),
  about: () => import('../../pages/AboutPage'),
  services: () => import('../../pages/ServicesPage'),
  products: () => import('../../pages/ProductsPage'),
  clients: () => import('../../pages/ClientsPage'),
  gallery: () => import('../../pages/GalleryPage'),
  careers: () => import('../../pages/Careers'),
  contact: () => import('../../pages/ContactPage'),
  internship: () => import('../../pages/InternshipPage'),
};

/**
 * Integrated Homepage Navbar Component
 * Features clean direct navigation links and responsive mobile drawer
 */
export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  
  const menuRef = useRef<HTMLDivElement>(null);
  
  const lastScrollY = useRef(0);
  const isVisibleRef = useRef(true);
  const mobileMenuOpenRef = useRef(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Idle route preloading to ensure zero-delay instant transitions across all routes
  useEffect(() => {
    const idleTimer = setTimeout(() => {
      prefetchRoutes.about();
      prefetchRoutes.services();
      prefetchRoutes.products();
      prefetchRoutes.clients();
      prefetchRoutes.gallery();
      prefetchRoutes.careers();
      prefetchRoutes.contact();
      prefetchRoutes.internship();
    }, 1200);

    return () => clearTimeout(idleTimer);
  }, []);

  // Keep mobileMenuOpenRef in sync and ensure navbar remains visible when mobile drawer is open
  useEffect(() => {
    mobileMenuOpenRef.current = mobileMenuOpen;
    if (mobileMenuOpen) {
      setIsVisible(true);
      isVisibleRef.current = true;
    }
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleResize = () => {
        if (window.innerWidth >= 768) {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener('resize', handleResize);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [mobileMenuOpen]);

  // Escape key listener for mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Scroll direction listener: visible at top, hides when scrolling down, reappears on scroll up / top
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // If mobile menu is open, never hide the navbar
      if (mobileMenuOpenRef.current) {
        if (!isVisibleRef.current) {
          setIsVisible(true);
          isVisibleRef.current = true;
        }
        lastScrollY.current = currentScrollY;
        return;
      }

      // At the very top: navbar is always visible and completely integrated
      if (currentScrollY <= 15) {
        if (!isVisibleRef.current) {
          setIsVisible(true);
          isVisibleRef.current = true;
        }
        lastScrollY.current = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY.current;
      const threshold = 6;

      if (diff > threshold) {
        // Scrolling DOWN -> smoothly slide up and hide
        if (isVisibleRef.current) {
          setIsVisible(false);
          isVisibleRef.current = false;
        }
        lastScrollY.current = currentScrollY;
      } else if (diff < -threshold) {
        // Scrolling UP -> show
        if (!isVisibleRef.current) {
          setIsVisible(true);
          isVisibleRef.current = true;
        }
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isProductsActive = location.pathname.startsWith('/products');
  const isCareersActive = location.pathname.startsWith('/careers');
  const isContactActive = location.pathname === '/contact';
  const isProductDetailPage = location.pathname.startsWith('/products/');
  const isDarkHeroPage =
    isProductDetailPage ||
    location.pathname === '/careers' ||
    location.pathname.startsWith('/careers/') ||
    location.pathname === '/contact' ||
    location.pathname === '/services';

  const getNavColor = (isActive: boolean) => {
    if (isActive) {
      return 'text-[#00AEEF] font-bold';
    }
    if (isDarkHeroPage && !isScrolled) {
      return 'text-[rgba(255,255,255,0.95)] hover:text-[#00AEEF]';
    }
    return 'text-[#08284A] dark:text-slate-200 hover:text-[#00AEEF]';
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#060e1a]/95 backdrop-blur-md border-b border-slate-200/50 dark:border-white/10 shadow-xs py-2 sm:py-2.5'
            : 'bg-transparent border-b border-transparent shadow-none backdrop-blur-none py-2.5 sm:py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-10">
          
          {/* 1. BRAND LOGO */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center"
          >
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onMouseEnter={() => prefetchRoutes.home()}
              onFocus={() => prefetchRoutes.home()}
              className="flex items-center group relative transition-all duration-200 focus:outline-none"
              aria-label="SHM Technologies Homepage"
            >
              <div className="relative w-[48px] h-[48px] sm:w-[56px] sm:h-[56px] lg:w-[68px] lg:h-[68px] rounded-full bg-white border-2 border-white shadow-[0_2px_10px_rgba(11,37,69,0.08)] overflow-hidden flex items-center justify-center transition-shadow duration-200 ease-out md:group-hover:shadow-[0_4px_14px_rgba(0,168,232,0.18)] shrink-0">
                <img
                  src="/logo.png"
                  alt="SHM Technologies Logo"
                  className="w-full h-full object-cover transition-all duration-200 ease-out scale-[1.24] md:group-hover:scale-[1.50] md:group-hover:contrast-[1.06]"
                  style={{
                    clipPath: 'circle(43% at 50% 50%)'
                  }}
                />
              </div>
            </Link>
          </motion.div>

          {/* 2. DESKTOP NAVIGATION MENU ITEMS */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-8 text-[13.5px] sm:text-[14px] font-semibold tracking-tight">
            
            {/* 01. Home */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}>
              <Link
                to="/"
                onMouseEnter={() => prefetchRoutes.home()}
                onFocus={() => prefetchRoutes.home()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname === '/'
                )}`}
              >
                <span>Home</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname === '/' ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 02. About */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.08 }}>
              <Link
                to="/about"
                onMouseEnter={() => prefetchRoutes.about()}
                onFocus={() => prefetchRoutes.about()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname === '/about'
                )}`}
              >
                <span>About</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname === '/about' ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 03. Services */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.11 }}>
              <Link
                to="/services"
                onMouseEnter={() => prefetchRoutes.services()}
                onFocus={() => prefetchRoutes.services()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname === '/services'
                )}`}
              >
                <span>Services</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname === '/services' ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 04. Our Products (Direct link to /products - no dropdown) */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.14 }}>
              <Link
                to="/products"
                onMouseEnter={() => prefetchRoutes.products()}
                onFocus={() => prefetchRoutes.products()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  isProductsActive
                )}`}
              >
                <span>Our Products</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  isProductsActive ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 05. Our Clients */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.16 }}>
              <Link
                to="/clients"
                onMouseEnter={() => prefetchRoutes.clients()}
                onFocus={() => prefetchRoutes.clients()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname === '/clients' || location.pathname === '/our-clients'
                )}`}
              >
                <span>Our Clients</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname === '/clients' || location.pathname === '/our-clients' ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 06. Our Gallery */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
              <Link
                to="/gallery"
                onMouseEnter={() => prefetchRoutes.gallery()}
                onFocus={() => prefetchRoutes.gallery()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname === '/gallery' || location.pathname === '/our-gallery'
                )}`}
              >
                <span>Our Gallery</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname === '/gallery' || location.pathname === '/our-gallery' ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 07. Careers */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.20 }}>
              <Link
                to="/careers"
                onMouseEnter={() => prefetchRoutes.careers()}
                onFocus={() => prefetchRoutes.careers()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  isCareersActive
                )}`}
              >
                <span>Careers</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  isCareersActive ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 08. Contact */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.23 }}>
              <Link
                to="/contact"
                onMouseEnter={() => prefetchRoutes.contact()}
                onFocus={() => prefetchRoutes.contact()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  isContactActive
                )}`}
              >
                <span>Contact</span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  isContactActive ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

            {/* 09. Internship */}
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.26 }}>
              <Link
                to="/internship"
                onMouseEnter={() => prefetchRoutes.internship()}
                onFocus={() => prefetchRoutes.internship()}
                style={isDarkHeroPage && !isScrolled ? { textShadow: '0 1px 3px rgba(0,0,0,0.5)' } : undefined}
                className={`transition-colors duration-200 cursor-pointer relative py-1.5 flex items-center gap-1.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] rounded-sm ${getNavColor(
                  location.pathname.startsWith('/internship')
                )}`}
              >
                <span>Internship</span>
                <span className="text-[9px] font-bold font-orbitron tracking-wider uppercase bg-[#00AEEF] text-white px-1.5 py-0.2 rounded-full shadow-[0_1px_4px_rgba(0,174,239,0.25)]">
                  NEW
                </span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#00AEEF] rounded-full transition-all duration-200 ease-out ${
                  location.pathname.startsWith('/internship') ? 'w-full shadow-[0_0_8px_rgba(0,174,239,0.6)]' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            </motion.div>

          </nav>

          {/* 3. DESKTOP RIGHT SIDE CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex items-center"
          >
            <button
              onClick={() => navigate('/contact')}
              onMouseEnter={() => prefetchRoutes.contact()}
              onFocus={() => prefetchRoutes.contact()}
              className="group cursor-pointer px-5 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0B2545] via-[#092c57] to-[#00A8E8] hover:from-[#081d37] hover:to-[#00b4f0] border border-white/20 shadow-[0_2px_10px_rgba(11,37,69,0.18)] hover:shadow-[0_4px_16px_rgba(0,168,232,0.28)] transition-all duration-300 hover:-translate-y-[0.5px] active:translate-y-0 flex items-center gap-1.5"
            >
              <span>Get Free Consultation</span>
              <ChevronRight size={14} className="text-[#00A8E8] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          {/* 4. MOBILE MENU TOGGLE BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-xl transition-colors focus:outline-none cursor-pointer ${
              isDarkHeroPage && !isScrolled
                ? 'text-white hover:bg-white/10'
                : 'text-[#08284A] dark:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* =========================================================================
          MOBILE NAVIGATION DRAWER OVERLAY
          ========================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[100] flex justify-end">

            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Mobile Drawer Panel */}
            <motion.div
              ref={menuRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-full sm:w-[380px] max-w-full h-full min-h-[100dvh] max-h-[100dvh] bg-[#071324] text-white border-l border-white/10 shadow-2xl flex flex-col z-[101] overflow-hidden"
            >
              {/* Drawer Top Bar */}
              <div className="p-5 flex items-center justify-between border-b border-white/10 bg-[#040c17] shrink-0">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.home()}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-[44px] h-[44px] rounded-full bg-white border-2 border-white shadow-xs overflow-hidden flex items-center justify-center">
                    <img 
                      src="/logo.png" 
                      alt="SHM Technologies" 
                      className="w-full h-full object-cover" 
                      style={{
                        clipPath: 'circle(41% at 50% 50%)',
                        transform: 'scale(1.22)'
                      }}
                    />
                  </div>
                  <span className="font-orbitron font-extrabold text-sm tracking-wider text-white">
                    SHM TECHNOLOGIES LLP
                  </span>
                </Link>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close navigation"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Scrollable Navigation Items */}
              <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1.5 text-left custom-modal-scrollbar">
                
                {/* 1. Home */}
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.home()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Home</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 2. About */}
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.about()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/about'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/about' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>About</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/about' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 3. Services */}
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.services()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/services'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/services' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Services</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/services' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 4. Our Products (Direct link on mobile) */}
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.products()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    isProductsActive
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${isProductsActive ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Our Products</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${isProductsActive ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 5. Our Clients */}
                <Link
                  to="/clients"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.clients()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/clients' || location.pathname === '/our-clients'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/clients' || location.pathname === '/our-clients' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Our Clients</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/clients' || location.pathname === '/our-clients' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 6. Our Gallery */}
                <Link
                  to="/gallery"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.gallery()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/gallery' || location.pathname === '/our-gallery'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/gallery' || location.pathname === '/our-gallery' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Our Gallery</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/gallery' || location.pathname === '/our-gallery' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 07. Careers */}
                <Link
                  to="/careers"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.careers()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    isCareersActive
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${isCareersActive ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Careers</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${isCareersActive ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 08. Contact */}
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.contact()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname === '/contact'
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname === '/contact' ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Contact</span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname === '/contact' ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

                {/* 09. Internship */}
                <Link
                  to="/internship"
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={() => prefetchRoutes.internship()}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all ${
                    location.pathname.startsWith('/internship')
                      ? 'bg-[#00A8E8]/15 text-[#00A8E8] font-extrabold shadow-xs'
                      : 'text-slate-200 hover:text-[#00A8E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${location.pathname.startsWith('/internship') ? 'bg-[#00A8E8]' : 'bg-transparent'}`} />
                    <span>Internship</span>
                    <span className="text-[9px] font-extrabold tracking-widest uppercase bg-[#00A8E8] text-white px-2 py-0.5 rounded-full shadow-xs">
                      NEW
                    </span>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${location.pathname.startsWith('/internship') ? 'text-[#00A8E8] translate-x-0.5' : 'text-slate-400'}`} />
                </Link>

              </nav>

              {/* Drawer Bottom CTA */}
              <div className="p-5 border-t border-white/10 bg-[#040c17] shrink-0">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/contact');
                  }}
                  onMouseEnter={() => prefetchRoutes.contact()}
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-[#0B2545] to-[#00A8E8] hover:from-[#091f3a] hover:to-[#00b4f0] shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                >
                  <Sparkles size={14} className="text-[#00A8E8]" />
                  Get Free Consultation
                </button>
                <p className="text-[11px] text-slate-400 text-center font-medium mt-3">
                  Enterprise Software &amp; Next-Gen AI
                </p>
              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
