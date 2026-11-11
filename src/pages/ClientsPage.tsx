import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Sparkles,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
  SlidersHorizontal,
  Hotel,
  Factory,
  Landmark,
  ShoppingCart,
  Cpu
} from 'lucide-react';
import {
  collaborationClientsData,
  collaborationCategories,
  type CollaborationCategory,
  type CollaborationClient
} from '../data/collaborationClientsData';
import clientsHeroBg from '../assets/clients/clients-hero-background.png';
import shmLogo from '../assets/logo1.png';

// Helper for Category Icons
const getCategoryIcon = (category: string) => {
  const norm = category.toUpperCase();
  if (norm.includes('HOTEL')) return <Hotel size={13} className="shrink-0 text-amber-500" />;
  if (norm.includes('INDUSTR')) return <Factory size={13} className="shrink-0 text-emerald-500" />;
  if (norm.includes('FINANC')) return <Landmark size={13} className="shrink-0 text-blue-500" />;
  if (norm.includes('BANK')) return <Landmark size={13} className="shrink-0 text-indigo-500" />;
  if (norm.includes('COMMERCE') || norm.includes('SOFTWARE')) return <Cpu size={13} className="shrink-0 text-cyan-500" />;
  if (norm.includes('RETAIL')) return <ShoppingCart size={13} className="shrink-0 text-rose-500" />;
  return <Building2 size={13} className="shrink-0 text-[#00A8E8]" />;
};

// Fine-tuned individual logo sizing for visual balance inside normalized cards
const getLogoClass = (name: string): string => {
  const normalized = name.toLowerCase().trim();

  // 1. IIFL Finance — Sized to match IndusInd Bank with clean transparent containment
  if (normalized === 'iifl finance') {
    return 'max-h-[44px] sm:max-h-[50px] max-w-[88%] scale-[1.15] sm:scale-[1.20] mix-blend-multiply dark:mix-blend-normal';
  }

  // 2. Reliance Fresh — Increase ~25–35%
  if (normalized === 'reliance fresh') {
    return 'max-h-[42px] sm:max-h-[48px] max-w-[90%] scale-[1.16] sm:scale-[1.22]';
  }

  // 3. SS INFOTECH — Increase ~25–35%
  if (normalized === 'ss infotech' || normalized === 'ss infotech co') {
    return 'max-h-[40px] sm:max-h-[46px] max-w-[88%] scale-[1.14] sm:scale-[1.18] mix-blend-multiply dark:mix-blend-normal';
  }

  // 4. Vasanth Chemicals — Increased +35% for balanced optical presence matching larger logos
  if (normalized === 'vasanth chemicals') {
    return 'max-h-[46px] sm:max-h-[52px] max-w-[92%] scale-[1.32] sm:scale-[1.40]';
  }

  // 5. ANR Shopping Mall — Increase ~25–35%
  if (normalized === 'anr shopping mall') {
    return 'max-h-[40px] sm:max-h-[46px] max-w-[88%] scale-[1.14] sm:scale-[1.18] mix-blend-multiply dark:mix-blend-normal';
  }

  // Previously adjusted logos for optical balance
  if (['gef', 'pilkington', 'vijaya bank', 'adani wilmar', 'ahuja radios'].includes(normalized)) {
    return 'max-h-[36px] sm:max-h-[42px] max-w-[90%] scale-[1.10] sm:scale-[1.14]';
  }

  // Default for all other logos
  return 'max-h-[32px] sm:max-h-[38px] max-w-[85%] scale-100';
};

export function ClientsPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CollaborationCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<CollaborationClient | null>(null);
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);
  const [cols, setCols] = useState(5);
  const [continuousProgress, setContinuousProgress] = useState(0);

  // Responsive dimensions for the single shallow open arch
  const [dimensions, setDimensions] = useState({
    width: 1200,
    spanX: 1220,
    archHeight: 380,
    peakY: 104,
    isMobile: false,
    isTablet: false
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const hoveredRef = useRef<string | null>(null);
  hoveredRef.current = hoveredClient;

  // Responsive dimensions listener
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const isMobile = w < 640;
      const isTablet = w >= 640 && w < 1024;

      if (isMobile) {
        setCols(1);
        setDimensions({
          width: w,
          spanX: Math.min(w * 0.94, 400),
          archHeight: 210,
          peakY: 88,
          isMobile: true,
          isTablet: false
        });
      } else if (isTablet) {
        setCols(3);
        setDimensions({
          width: w,
          spanX: Math.min(w * 0.92, 820),
          archHeight: 310,
          peakY: 100,
          isMobile: false,
          isTablet: true
        });
      } else {
        setCols(5);
        setDimensions({
          width: Math.min(w, 1340),
          spanX: Math.min(w * 0.90, 1220),
          archHeight: 380,
          peakY: 104,
          isMobile: false,
          isTablet: false
        });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Continuous animation loop advancing virtual stream of all 59 clients
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    const animate = (currentTime: number) => {
      const delta = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      // Slow, elegant speed: ~42 seconds for complete 59-client cycle
      if (isVisible && !hoveredRef.current) {
        const speed = 59 / 42; // ~1.40 clients/sec
        setContinuousProgress((prev) => (prev + delta * speed) % 59);
      }

      animRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      observer.disconnect();
    };
  }, []);

  // Compute exact category counts directly from dataset
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: collaborationClientsData.length };
    collaborationClientsData.forEach((c) => {
      const cat = c.category.toUpperCase();
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter clients for directory below
  const filteredClients = useMemo(() => {
    return collaborationClientsData.filter((client) => {
      const matchesCategory =
        selectedCategory === 'ALL' ||
        client.category.toUpperCase() === selectedCategory.toUpperCase() ||
        (selectedCategory === 'E-COMMERCE & SOFTWARE' && client.category.toUpperCase().includes('E-COMMERCE'));

      const matchesSearch =
        searchQuery.trim() === '' ||
        client.name.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        client.category.toLowerCase().includes(searchQuery.toLowerCase().trim());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // VIRTUALIZED STREAM OF EXACTLY 8–10 SPACED CLIENTS ALONG ONE WIDE SHALLOW ARCH
  const totalClients = collaborationClientsData.length; // 59 clients
  const numVisibleSlots = dimensions.isMobile ? 4 : dimensions.isTablet ? 6 : 8;

  const visibleArchCards = useMemo(() => {
    const { spanX, archHeight, peakY, isMobile } = dimensions;
    const cards = [];
    const baseIndex = Math.floor(continuousProgress);
    const fractionalProgress = continuousProgress - baseIndex;

    // Render slots across the arc spanning u from 0 to 1 with extra entry/exit margin
    for (let i = -1; i <= numVisibleSlots + 1; i++) {
      // Normalized position u along the arc [0, 1]
      const u = (i + fractionalProgress) / numVisibleSlots;

      // Calculate client index in infinite continuous sequence
      const rawIndex = (baseIndex - i) % totalClients;
      const clientIndex = (rawIndex + totalClients) % totalClients;
      const client = collaborationClientsData[clientIndex];

      if (!client) continue;

      // Parabolic wide shallow arch trajectory:
      // u = 0.5 (center peak) -> y = peakY, x = 0
      // u = 0.0 (far left)   -> y = peakY + archHeight, x = -spanX / 2
      // u = 1.0 (far right)  -> y = peakY + archHeight, x = +spanX / 2
      const normX = u - 0.5; // -0.5 to +0.5
      const x = normX * spanX;
      const y = peakY + 4 * archHeight * Math.pow(normX, 2);

      // Tangent tilt angle: cards slope naturally with the curve
      const slope = (8 * archHeight * normX) / spanX;
      const maxTilt = isMobile ? 4 : 6;
      const rotation = Math.max(-maxTilt, Math.min(maxTilt, slope * (isMobile ? 3.0 : 5.0)));

      // Subtle scale and depth (top center apex is focal, outer edges slightly smaller)
      const distFromCenter = Math.abs(normX) * 2; // 0 (center) to 1 (outer)
      const isFocal = distFromCenter < 0.18;
      const baseScale = 1.0 - distFromCenter * (isMobile ? 0.12 : 0.10);
      const scale = isFocal ? baseScale * 1.04 : baseScale;

      // Clean opacity hierarchy:
      // Center focal: 100%, Near-center: 90-95%, Outer: 70-80%, Fading at edges
      let opacity = 1 - distFromCenter * 0.25;
      if (u < 0.06) {
        opacity = Math.max(0, (u / 0.06) * 0.7);
      } else if (u > 0.94) {
        opacity = Math.max(0, ((1 - u) / 0.06) * 0.7);
      }

      cards.push({
        client,
        x,
        y,
        rotation,
        scale,
        opacity,
        isFocal,
        slotKey: `arch-slot-${client.id || client.name}-${i}`
      });
    }

    return cards;
  }, [dimensions, continuousProgress, numVisibleSlots, totalClients]);

  return (
    <div className="w-full flex flex-col bg-[#f8fafc] dark:bg-[#060e1a] min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">

      {/* Background Subtle Tech Grid & Ambient Radial Glow */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[800px] h-[800px] bg-[#00A8E8]/7 dark:bg-[#00A8E8]/12 rounded-full blur-[170px] top-4 left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. HERO: SHM FIXED CENTER FOCAL POINT + 59 CLIENTS ON ONE OPEN CURVED ARC  */}
      {/* ========================================================================= */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[740px] sm:min-h-[800px] lg:min-h-[860px] pt-24 sm:pt-28 pb-12 sm:pb-16 flex flex-col items-center justify-center px-4 overflow-hidden border-b border-slate-200/80 dark:border-white/10"
      >
        {/* Attached Full-Width Crisp Background Artwork */}
        <img
          src={clientsHeroBg}
          alt="SHM Technologies Clients Ecosystem Background"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 select-none pointer-events-none filter-none"
          style={{
            opacity: 1,
            filter: 'none',
            mixBlendMode: 'normal',
          }}
          loading="eager"
          decoding="sync"
          draggable={false}
        />

        {/* ========================================================================= */}
        {/* CENTER FOCAL POINT: SHM TECHNOLOGIES LOGO PEDESTAL + HERO NARRATIVE        */}
        {/* ========================================================================= */}
        <div className="relative z-30 max-w-2xl mx-auto text-center px-4 mt-16 sm:mt-20 pointer-events-auto flex flex-col items-center">

          {/* SHM TECHNOLOGIES FIXED CENTER CIRCULAR GLASS PEDESTAL */}
          <div className="relative mb-4 flex items-center justify-center">
            {/* Refined Circular Glass Container */}
            <div className="relative w-[116px] h-[116px] sm:w-[136px] sm:h-[136px] md:w-40 md:h-40 lg:w-[166px] lg:h-[166px] rounded-full bg-white dark:bg-[#071324] border-2 border-white dark:border-[#00A8E8]/40 shadow-[0_10px_35px_rgba(0,168,232,0.25),0_4px_16px_rgba(11,37,69,0.10)] flex items-center justify-center p-3 sm:p-3.5 md:p-4 lg:p-4.5 backdrop-blur-xl">
              <img
                src={shmLogo}
                alt="SHM Technologies Logo"
                className="w-full h-full object-contain filter-none"
              />
            </div>
          </div>

          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00A8E8]/30 bg-white/95 dark:bg-[#07111e]/95 text-[#00A8E8] text-xs font-extrabold font-orbitron tracking-widest uppercase shadow-xs mb-3 backdrop-blur-sm">
            <Sparkles size={13} className="text-[#00A8E8] animate-pulse" />
            <span>OUR CLIENTS</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.14] font-montserrat mb-3">
            Trusted Across <br />
            <span className="bg-gradient-to-r from-[#00A8E8] via-[#092c57] to-[#0B2545] dark:from-[#38bdf8] dark:via-[#60a5fa] dark:to-white bg-clip-text text-transparent">
              Industries
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-md mx-auto mb-3">
            Organizations across hospitality, banking, industry, finance, retail and technology.
          </p>

          {/* Enterprise Tagline */}
          <div className="inline-flex items-center gap-2 text-[10.5px] sm:text-xs font-orbitron font-extrabold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8]" />
            <span>DIFFERENT INDUSTRIES. A STRONGER TOMORROW.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8]" />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ONE CONTINUOUS OPEN CURVED LOGO ARC — ALL 59 CLIENTS MOVING IN SEQUENCE   */}
        {/* ========================================================================= */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="relative w-full h-full max-w-7xl">
            {visibleArchCards.map(({ client, x, y, rotation, scale, opacity, isFocal, slotKey }) => {
              if (opacity <= 0.01) return null;

              const isHovered = hoveredClient === client.name;
              const logoStyle = getLogoClass(client.name);

              return (
                <div
                  key={slotKey}
                  style={{
                    left: '50%',
                    top: `${y}px`,
                    transform: `translate3d(calc(-50% + ${x}px), 0, 0) rotate(${isHovered ? 0 : rotation}deg) scale(${isHovered ? 1.08 : scale})`,
                    opacity: isHovered ? 1 : opacity,
                    zIndex: isHovered ? 60 : isFocal ? 48 : Math.round(42 - Math.abs(x) / 30),
                    transition: isHovered ? 'transform 180ms ease, box-shadow 180ms ease' : 'none',
                    willChange: 'transform'
                  }}
                  onMouseEnter={() => setHoveredClient(client.name)}
                  onMouseLeave={() => setHoveredClient(null)}
                  onClick={() => setSelectedClient(client)}
                  className="absolute pointer-events-auto cursor-pointer"
                >
                  <div className={`w-[126px] sm:w-[136px] md:w-[144px] h-[60px] sm:h-[68px] md:h-[74px] px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-[#071324]/95 border transition-all duration-200 flex items-center justify-center select-none backdrop-blur-sm ${isHovered
                    ? 'border-[#00A8E8] shadow-[0_16px_32px_-6px_rgba(0,168,232,0.28),0_8px_16px_-4px_rgba(11,37,69,0.12)] -translate-y-1'
                    : isFocal
                      ? 'border-[#00A8E8]/50 dark:border-[#00A8E8]/60 shadow-[0_8px_24px_-4px_rgba(0,168,232,0.20),0_4px_12px_rgba(11,37,69,0.08)]'
                      : 'border-slate-200/90 dark:border-white/15 shadow-[0_4px_16px_-2px_rgba(11,37,69,0.06)] dark:shadow-[0_4px_16px_-2px_rgba(0,0,0,0.35)]'
                    }`}>
                    {client.logo ? (
                      <img
                        src={client.logo}
                        alt={client.name}
                        loading="eager"
                        className={`w-auto object-contain block bg-transparent filter-none ${logoStyle}`}
                      />
                    ) : (
                      <span className="font-orbitron font-bold text-[10.5px] text-[#0B2545] dark:text-white uppercase truncate">
                        {client.name}
                      </span>
                    )}
                  </div>

                  {/* Premium Hover Tooltip displaying Client Name & Sector */}
                  {isHovered && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0B2545] text-white text-[10px] font-bold whitespace-nowrap shadow-xl border border-[#00A8E8]/50 z-50 pointer-events-none flex items-center gap-1.5">
                      <span className="text-[#38bdf8] uppercase">{client.name}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-300 text-[9px]">{client.category}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CLIENT ECOSYSTEM SECTION — SEARCH, CATEGORIES & 59-CLIENT DIRECTORY    */}
      {/* ========================================================================= */}
      <section className="relative pt-14 sm:pt-18 pb-8 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto w-full z-10">

        {/* Section Intro Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <span>OUR CLIENT ECOSYSTEM</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-3">
            A Diverse Client Ecosystem
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            Our client ecosystem spans organizations operating across different industries, environments and operational requirements.
          </p>
        </div>

        {/* Search & Category Filter Controls Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">

          {/* Category Horizontal Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none w-full md:w-auto">
            {collaborationCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = categoryCounts[cat] || 0;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer shrink-0 px-4 py-2.5 rounded-full text-xs font-bold font-orbitron tracking-wider transition-all duration-200 flex items-center gap-2 select-none ${isSelected
                    ? 'bg-gradient-to-r from-[#0B2545] to-[#00A8E8] text-white shadow-md shadow-[#00A8E8]/20 scale-105'
                    : 'bg-white dark:bg-[#07111e] text-slate-600 dark:text-slate-300 border border-slate-200/90 dark:border-white/10 hover:border-[#00A8E8]/50 hover:bg-slate-50 dark:hover:bg-[#0d1e33]'
                    }`}
                >
                  <span>{cat}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                    }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Instant Search Field */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search clients..."
              className="w-full pl-9 pr-8 py-2.5 rounded-full text-xs font-medium bg-white dark:bg-[#07111e] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00A8E8] focus:ring-2 focus:ring-[#00A8E8]/20 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Live Filter Result Counter Strip */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-6 px-1">
          <div className="flex items-center gap-2 font-medium">
            <SlidersHorizontal size={13} className="text-[#00A8E8]" />
            <span>
              Showing <strong className="text-[#0B2545] dark:text-white">{filteredClients.length}</strong> of{' '}
              <strong className="text-[#0B2545] dark:text-white">{collaborationClientsData.length}</strong> organizations
            </span>
          </div>
          {searchQuery && (
            <span className="text-[11px] text-[#00A8E8] font-bold">
              Matching query &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {/* ========================================================================= */}
        {/* 3. COMPLETE 59-CLIENT MODULAR BRAND WALL (CHESSBOARD / EDITORIAL GRID)     */}
        {/* ========================================================================= */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client: CollaborationClient, idx: number) => {
              // Chessboard pattern calculation across columns and rows (Types A, B, C)
              const patternIndex = (Math.floor(idx / cols) + (idx % cols)) % 3;
              const isNavy = patternIndex === 1;
              const isIceBlue = patternIndex === 2;
              const logoStyle = getLogoClass(client.name);

              return (
                <motion.div
                  layout
                  key={client.id || client.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedClient(client)}
                  className={`group relative rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer select-none border ${isNavy
                    ? 'bg-gradient-to-br from-[#0B2545] to-[#071324] border-[#00A8E8]/30 hover:border-[#00A8E8] text-white shadow-sm hover:shadow-xl hover:shadow-[#00A8E8]/15 hover:-translate-y-1.5'
                    : isIceBlue
                      ? 'bg-[#f0f7ff] dark:bg-[#07192f] border-sky-200/90 dark:border-sky-800/40 hover:border-[#00A8E8] text-[#0B2545] dark:text-white shadow-xs hover:shadow-xl hover:-translate-y-1.5'
                      : 'bg-white dark:bg-[#07111e] border-slate-200/90 dark:border-white/10 hover:border-[#00A8E8] text-[#0B2545] dark:text-white shadow-xs hover:shadow-xl hover:-translate-y-1.5'
                    }`}
                >
                  {/* Top Bar: Category Pill + Domain Icon */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-orbitron font-bold uppercase tracking-wider ${isNavy
                      ? 'bg-white/15 text-[#38bdf8]'
                      : isIceBlue
                        ? 'bg-sky-100 dark:bg-sky-900/40 text-[#0077b6] dark:text-sky-300'
                        : 'bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                      }`}>
                      {getCategoryIcon(client.category)}
                      <span className="truncate">{client.category}</span>
                    </div>

                    <div className={`w-2 h-2 rounded-full transition-transform group-hover:scale-125 ${isNavy ? 'bg-[#00A8E8]' : 'bg-emerald-500'
                      }`} />
                  </div>

                  {/* Center Logo Showcase Area */}
                  <div className="w-full h-20 sm:h-24 flex items-center justify-center py-2">
                    {client.logo ? (
                      <div className={`w-full h-full flex items-center justify-center rounded-xl transition-all duration-300 ${isNavy ? 'bg-white/95 px-3 py-1.5 shadow-xs' : 'px-1'
                        }`}>
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          decoding="async"
                          className={`w-auto object-contain block bg-transparent transition-transform duration-300 ${logoStyle}`}
                        />
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center px-2 text-center">
                        <div className="inline-flex items-center gap-1.5 opacity-85 group-hover:opacity-100 transition-opacity">
                          <Building2 size={18} className={isNavy ? 'text-[#38BDF8]' : 'text-[#00A8E8]'} />
                          <span className="font-orbitron font-extrabold text-[12px] tracking-wider uppercase line-clamp-1">
                            {client.name}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Footer: Client Name & Verified Tag */}
                  <div className="mt-3 pt-2.5 border-t border-slate-200/50 dark:border-white/10 flex items-center justify-between gap-2">
                    <h3 className={`font-bold text-xs sm:text-[12.5px] leading-tight truncate ${isNavy ? 'text-white' : 'text-[#0B2545] dark:text-white'
                      }`}>
                      {client.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono shrink-0">
                      SST Network
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State when Search has No Matches */}
        {filteredClients.length === 0 && (
          <div className="text-center py-16 px-4 bg-white dark:bg-[#07111e] rounded-3xl border border-slate-200/90 dark:border-white/10 shadow-xs max-w-md mx-auto my-8">
            <Building2 size={36} className="text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#0B2545] dark:text-white mb-1">
              No matching organizations found
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              Try adjusting your search query or selecting &ldquo;ALL&rdquo; categories.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#0B2545] to-[#00A8E8] shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 4. COMPACT CLIENT DETAIL MODAL                                             */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedClient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white dark:bg-[#07111e] border border-slate-200 dark:border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedClient(null)}
                className="cursor-pointer absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Modal Category Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-4">
                {getCategoryIcon(selectedClient.category)}
                <span>{selectedClient.category}</span>
              </div>

              {/* Client Logo Showcase */}
              {selectedClient.logo && (
                <div className="w-full h-28 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/10 flex items-center justify-center p-4 mb-5">
                  <img
                    src={selectedClient.logo}
                    alt={selectedClient.name}
                    className="max-h-16 max-w-[80%] object-contain block bg-transparent"
                  />
                </div>
              )}

              {/* Client Name & Verification */}
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-2">
                {selectedClient.name}
              </h3>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-4">
                <CheckCircle2 size={15} />
                <span>Verified Enterprise Collaboration</span>
              </div>

              {/* Client Description / Verified Details */}
              <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-6">
                {selectedClient.description ||
                  `Member of the ${selectedClient.category} sector portfolio supported under our engineering and technology solutions network.`}
              </p>

              {/* Information Footprint Strip */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs mb-6">
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10.5px] uppercase font-mono font-bold">
                    DOMAIN
                  </span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{selectedClient.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-500 block text-[10.5px] uppercase font-mono font-bold">
                    NETWORK
                  </span>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{selectedClient.source || 'SST Network'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    setSelectedClient(null);
                    navigate('/contact');
                  }}
                  className="cursor-pointer flex-1 py-3 px-5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0B2545] to-[#00A8E8] hover:from-[#081d37] hover:to-[#00b4f0] shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Discuss a Similar Solution</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => setSelectedClient(null)}
                  className="cursor-pointer py-3 px-5 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 5. BOTTOM CALL-TO-ACTION SECTION                                          */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-[#f0f7ff]/40 to-[#f8fafc] dark:from-[#060e1a] dark:via-[#071324] dark:to-[#060e1a] border-t border-slate-200/80 dark:border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-widest uppercase mb-4">
            <Sparkles size={13} className="text-[#00A8E8]" />
            <span>ENTERPRISE COLLABORATION</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-3">
            Building Something for Your Industry?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium max-w-xl mx-auto mb-8">
            Let&apos;s discuss the technology, infrastructure and digital systems your organization needs.
          </p>

          <div className="flex justify-center">
            <button
              onClick={() => navigate('/contact')}
              className="group cursor-pointer px-7 sm:px-9 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0B2545] via-[#092c57] to-[#00A8E8] hover:from-[#081d37] hover:to-[#00b4f0] border border-[#0B2545]/20 shadow-[0_4px_20px_rgba(0,168,232,0.25)] hover:shadow-[0_6px_25px_rgba(0,168,232,0.35)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <span>GET FREE CONSULTATION</span>
              <ArrowRight size={16} className="text-[#00A8E8] group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

export default ClientsPage;
