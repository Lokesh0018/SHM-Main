import { useState, useMemo, useEffect } from 'react';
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
  Cpu,
  ArrowDown
} from 'lucide-react';
import {
  collaborationClientsData,
  collaborationCategories,
  type CollaborationCategory,
  type CollaborationClient
} from '../data/collaborationClientsData';
import clientsHeroBg from '../assets/clients/clients-hero-background.webp';
import shmLogo from '../assets/logo1.webp';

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

interface ClientsHeroProps {
  onSelectClient: (client: CollaborationClient) => void;
  onBrowse: () => void;
  onContact: () => void;
}

/** Number of industry sectors (excludes the 'ALL' filter). */
const INDUSTRY_COUNT = collaborationCategories.filter((c) => c !== 'ALL').length;

/** Only clients with a logo appear in the hero marquee (the full list stays in the directory below). */
const MARQUEE_CLIENTS = collaborationClientsData.filter((c) => Boolean(c.logo));

/** Split logo clients into 3 interleaved rows so each row mixes industries. */
const MARQUEE_ROWS: CollaborationClient[][] = [0, 1, 2].map((r) =>
  MARQUEE_CLIENTS.filter((_, i) => i % 3 === r)
);

interface MarqueeRowProps {
  clients: CollaborationClient[];
  direction: 'left' | 'right';
  durationSec: number;
  onSelectClient: (client: CollaborationClient) => void;
}

/** One infinitely scrolling row. The list is rendered twice; only the first copy is focusable/announced. */
function MarqueeRow({ clients, direction, durationSec, onSelectClient }: MarqueeRowProps) {
  return (
    <div className="clients-marquee-row group/row relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <ul
        className="clients-marquee-track flex w-max gap-4 sm:gap-5"
        style={{
          animationName: direction === 'left' ? 'clientsMarqueeLeft' : 'clientsMarqueeRight',
          animationDuration: `${durationSec}s`,
        }}
      >
        {[0, 1].map((copy) =>
          clients.map((client) => {
            const hidden = copy === 1;
            return (
              <li key={`${copy}-${client.id || client.name}`} aria-hidden={hidden || undefined} className="shrink-0">
                <button
                  type="button"
                  tabIndex={hidden ? -1 : 0}
                  onClick={() => onSelectClient(client)}
                  title={`${client.name} · ${client.category}`}
                  aria-label={hidden ? undefined : `${client.name}, ${client.category}. View details`}
                  className="group relative flex h-[72px] w-[150px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white px-4 shadow-[0_6px_18px_-8px_rgba(11,37,69,0.18)] transition-[border-color,box-shadow] duration-200 hover:border-[#00A8E8]/60 hover:shadow-[0_14px_30px_-10px_rgba(0,168,232,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] dark:border-white/10 dark:bg-[#071324] sm:h-[84px] sm:w-[176px]"
                >
                  <img
                    src={client.logo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`block w-auto object-contain transition-[filter,opacity] duration-300 grayscale-[35%] opacity-90 group-hover:grayscale-0 group-hover:opacity-100 ${getLogoClass(client.name)}`}
                  />
                  {/* Category strip revealed on hover/focus */}
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-[#0B2545] py-1 text-center text-[9.5px] font-bold uppercase tracking-wider text-[#7DD8FF] transition-transform duration-200 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                    {client.category}
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}

/**
 * Clients hero: SHM focal badge + narrative, followed by three opposing logo marquee rows.
 * Motion is pure CSS (no per-frame React state); rows pause on hover/focus and become
 * scrollable lists for reduced-motion users.
 */
function ClientsHero({ onSelectClient, onBrowse, onContact }: ClientsHeroProps) {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative isolate w-full overflow-hidden border-b border-slate-200/80 pt-32 pb-16 sm:pt-36 sm:pb-20 dark:border-white/10"
    >
      {/* Background artwork + soft veils so text and logos stay crisp over the (upscaled) image */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none select-none">
        <img
          src={clientsHeroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
          decoding="async"
          draggable={false}
        />
        <div className="absolute inset-0 bg-white/40 dark:bg-[#060e1a]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_35%,rgba(255,255,255,0.9),transparent_75%)] dark:bg-[radial-gradient(ellipse_50%_45%_at_50%_35%,rgba(6,14,26,0.9),transparent_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#f8fafc] to-transparent dark:from-[#060e1a]" />
      </div>

      {/* Narrative */}
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6 flex items-center justify-center"
        >
          <div aria-hidden="true" className="absolute -inset-5 rounded-full border border-dashed border-[#00A8E8]/35 animate-[footerRingSpin_50s_linear_infinite]" />
          <div className="relative h-[96px] w-[96px] rounded-full bg-gradient-to-br from-[#00A8E8] via-[#0B2545] to-[#5FD0FF] p-[3px] shadow-[0_16px_40px_-12px_rgba(11,37,69,0.45)] sm:h-[116px] sm:w-[116px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-2.5 dark:bg-[#071324]">
              <img src={shmLogo} alt="SHM Technologies" className="h-full w-full object-contain" />
            </div>
          </div>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#00A8E8]/30 bg-white/90 px-4 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#0077A8] shadow-sm backdrop-blur-sm dark:bg-[#07111e]/90 dark:text-[#38bdf8]"
        >
          <Sparkles size={13} aria-hidden="true" />
          Our Clients
        </motion.span>

        <motion.h1
          id="clients-heading"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 font-montserrat text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B2545] dark:text-white sm:text-5xl lg:text-[56px]"
        >
          Trusted Across{' '}
          <span className="bg-gradient-to-r from-[#00A8E8] to-[#0B2545] bg-clip-text text-transparent dark:from-[#38bdf8] dark:to-white">
            Industries
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg"
        >
          Organizations across hospitality, banking, industry, finance, retail and technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-7 flex w-full flex-col items-center gap-5 sm:flex-row sm:justify-center"
        >
          <dl className="flex items-center gap-5 rounded-full border border-white/80 bg-white/80 px-6 py-2.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5">
            <div className="flex items-baseline gap-1.5">
              <dd className="font-montserrat text-xl font-extrabold text-[#0B2545] dark:text-white">{collaborationClientsData.length}+</dd>
              <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Clients</dt>
            </div>
            <div className="h-5 w-px bg-slate-200 dark:bg-white/10" aria-hidden="true" />
            <div className="flex items-baseline gap-1.5">
              <dd className="font-montserrat text-xl font-extrabold text-[#0B2545] dark:text-white">{INDUSTRY_COUNT}</dd>
              <dt className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Industries</dt>
            </div>
          </dl>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <button
              type="button"
              onClick={onBrowse}
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B2545] px-7 font-orbitron text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_10px_26px_-8px_rgba(11,37,69,0.6)] transition-colors duration-200 hover:bg-[#00A8E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
            >
              Browse All Clients
              <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onContact}
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#0B2545]/20 bg-white/85 px-7 text-xs font-bold uppercase tracking-wider text-[#0B2545] backdrop-blur transition-colors duration-200 hover:border-[#00A8E8] hover:text-[#0077A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2 dark:border-white/25 dark:bg-white/5 dark:text-white"
            >
              Work With Us
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Logo marquee: three rows, alternating directions and speeds */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-14 space-y-3 sm:mt-16 sm:space-y-4"
        role="region"
        aria-label="Featured clients (hover or focus a row to pause)"
      >
        <MarqueeRow clients={MARQUEE_ROWS[0]} direction="left" durationSec={70} onSelectClient={onSelectClient} />
        <MarqueeRow clients={MARQUEE_ROWS[1]} direction="right" durationSec={85} onSelectClient={onSelectClient} />
        <MarqueeRow clients={MARQUEE_ROWS[2]} direction="left" durationSec={78} onSelectClient={onSelectClient} />
      </motion.div>
    </section>
  );
}

export function ClientsPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CollaborationCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState<CollaborationClient | null>(null);
  const [cols, setCols] = useState(5);

  // Directory column count (used for the card pattern)
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      setCols(w < 640 ? 1 : w < 1024 ? 3 : 5);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToDirectory = () => {
    document.getElementById('client-directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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

      {/* 1. HERO — SHM focal badge + all clients streaming along an open arch */}
      <ClientsHero
        onSelectClient={setSelectedClient}
        onBrowse={scrollToDirectory}
        onContact={() => navigate('/contact')}
      />

      {/* ========================================================================= */}
      {/* 2. CLIENT ECOSYSTEM SECTION — SEARCH, CATEGORIES & 59-CLIENT DIRECTORY    */}
      {/* ========================================================================= */}
      <section id="client-directory" className="relative scroll-mt-24 pt-14 sm:pt-18 pb-8 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto w-full z-10">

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
