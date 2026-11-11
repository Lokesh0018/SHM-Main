import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Sparkles
} from 'lucide-react';
import { 
  collaborationClientsData, 
  collaborationCategories, 
  type CollaborationCategory, 
  type CollaborationClient 
} from '../../data/collaborationClientsData';

export function CollaborationClients() {
  const [selectedCategory, setSelectedCategory] = useState<CollaborationCategory>('ALL');
  const [cols, setCols] = useState(5);

  // Compute responsive column count dynamically for seamless chessboard patterning
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setCols(2);
      } else if (w < 768) {
        setCols(3);
      } else if (w < 1024) {
        setCols(4);
      } else {
        setCols(5);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter clients dynamically by category (All 59 clients remain in memory and DOM)
  const filteredClients = useMemo(() => {
    if (selectedCategory === 'ALL') {
      return collaborationClientsData;
    }
    return collaborationClientsData.filter((client) => {
      const catKey = client.category.toUpperCase();
      const selectedKey = selectedCategory.toUpperCase();
      return catKey === selectedKey || (selectedKey === 'E-COMMERCE & SOFTWARE' && catKey.includes('E-COMMERCE'));
    });
  }, [selectedCategory]);

  return (
    <section 
      id="collaboration-network"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#f8fafc] via-[#f0f7ff]/40 to-white dark:from-[#060e1a] dark:via-[#071426] dark:to-[#060e1a] overflow-hidden border-t border-slate-200/80 dark:border-white/10 transition-colors duration-300"
    >
      {/* Background Decorative Grid & Ambient Radial Glows */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div className="absolute w-[500px] h-[500px] bg-[#00A8E8]/5 dark:bg-[#00A8E8]/8 rounded-full blur-[140px] top-10 left-1/2 -translate-x-1/2 pointer-events-none" aria-hidden="true" />
      <div className="absolute w-[350px] h-[350px] bg-[#0B2545]/5 dark:bg-[#00A8E8]/5 rounded-full blur-[100px] bottom-0 right-10 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* =========================================================================
            1. SECTION HEADER
            ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#07111e] border border-[#00A8E8]/30 shadow-xs mb-4">
            <Sparkles size={13} className="text-[#00A8E8] animate-pulse" />
            <span className="font-orbitron font-extrabold text-[11px] tracking-widest text-[#0B2545] dark:text-white uppercase">
              TRUSTED BY INDUSTRY-LEADING GLOBAL ENTERPRISES &amp; COLLABORATORS
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-4 leading-tight">
            Trusted Across Different Industries
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Through our collaboration network, technology and infrastructure solutions support organizations across hospitality, banking, industry, finance, retail and technology.
          </p>
        </div>

        {/* =========================================================================
            2. CATEGORY FILTER PILLS (Derived dynamically from data)
            ========================================================================= */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar max-w-full">
          {collaborationCategories.map((category) => {
            const isActive = selectedCategory === category;
            const count = category === 'ALL' 
              ? collaborationClientsData.length 
              : collaborationClientsData.filter(c => {
                  const catKey = c.category.toUpperCase();
                  const selKey = category.toUpperCase();
                  return catKey === selKey || (selKey === 'E-COMMERCE & SOFTWARE' && catKey.includes('E-COMMERCE'));
                }).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`group relative whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 shrink-0 select-none ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0B2545] to-[#00A8E8] text-white shadow-md shadow-[#00A8E8]/25 scale-[1.02]'
                    : 'bg-white dark:bg-[#07111e] text-slate-700 dark:text-slate-300 hover:text-[#0B2545] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200/90 dark:border-white/10 shadow-xs'
                }`}
              >
                <span>{category}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            3. CHESSBOARD-STYLE 5-COLUMN CLIENT GRID (ALL 59 CLIENTS DIRECTLY ACCESSIBLE)
            ========================================================================= */}
        <motion.div 
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5"
        >
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client: CollaborationClient, idx: number) => {
              // Dynamic chessboard pattern based on grid row and column
              const row = Math.floor(idx / cols);
              const col = idx % cols;
              const patternType = (row + col) % 4;

              // Pattern 0: Clean White Card
              // Pattern 1: SHM Deep Navy Card
              // Pattern 2: Soft Blue Card
              // Pattern 3: Very Light Blue Card
              let cardBg = "bg-white dark:bg-[#07111e] border-slate-200/90 dark:border-white/10 text-[#0B2545] dark:text-white";
              let badgeStyle = "bg-[#00A8E8]/10 text-[#00A8E8] border-[#00A8E8]/20";
              let isNavy = false;

              if (patternType === 1) {
                isNavy = true;
                cardBg = "bg-[#062746] dark:bg-[#041220] border-[#00A8E8]/35 dark:border-white/15 text-white shadow-md";
                badgeStyle = "bg-[#38BDF8]/20 text-[#38BDF8] border-[#38BDF8]/40";
              } else if (patternType === 2) {
                cardBg = "bg-[#eaf4ff] dark:bg-[#091b30] border-sky-200/80 dark:border-white/10 text-[#0B2545] dark:text-white";
                badgeStyle = "bg-[#0284C7]/15 text-[#0284C7] dark:text-[#38BDF8] border-[#0284C7]/30";
              } else if (patternType === 3) {
                cardBg = "bg-[#f4f9ff] dark:bg-[#081729] border-blue-100/90 dark:border-white/10 text-[#0B2545] dark:text-white";
                badgeStyle = "bg-[#00A8E8]/10 text-[#00A8E8] border-[#00A8E8]/20";
              }

              return (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.015, 0.25) }}
                  className={`group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl border shadow-xs hover:shadow-xl hover:border-[#00A8E8]/60 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-200 text-left overflow-hidden min-h-[145px] sm:min-h-[160px] ${cardBg}`}
                >
                  {/* Subtle top indicator hover line */}
                  <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#00A8E8] via-[#38BDF8] to-[#0B2545] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`text-[9.5px] sm:text-[10px] font-orbitron font-extrabold px-2 py-0.5 rounded-md border tracking-wider uppercase truncate ${badgeStyle}`}>
                      {client.category}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 shrink-0" title="Verified Collaborator" />
                  </div>

                  {/* Centered Logo Container or Stylized Typography Tile */}
                  <div className="flex-1 flex items-center justify-center my-2 py-1">
                    {client.logo ? (
                      <div className={`w-full h-11 sm:h-12 flex items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                        isNavy ? 'bg-white/95 px-3 py-1 shadow-xs' : 'px-1'
                      }`}>
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          className="max-h-[36px] sm:max-h-[40px] max-w-[85%] w-auto object-contain select-none"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-11 sm:h-12 flex items-center justify-center px-2 text-center">
                        <div className="inline-flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                          <Building2 size={16} className={isNavy ? 'text-[#38BDF8]' : 'text-[#00A8E8]'} />
                          <span className="font-orbitron font-extrabold text-[12px] sm:text-[13px] tracking-wider uppercase line-clamp-1">
                            {client.name}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Client Typography Name & Verified Network Footer */}
                  <div className="mt-2 pt-2 border-t border-slate-200/40 dark:border-white/10 flex items-center justify-between">
                    <h3 className={`font-bold text-xs sm:text-[13px] leading-tight truncate ${
                      isNavy ? 'text-white' : 'text-[#0B2545] dark:text-white'
                    }`}>
                      {client.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

export default CollaborationClients;
