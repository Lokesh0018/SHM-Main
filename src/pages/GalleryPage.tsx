import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Maximize2,
  Camera,
  ArrowRight
} from 'lucide-react';
import { SkewedCarousel, type SkewedCarouselItem } from '../components/ui/skewed-carousel';
import galleryHeroBg from '../assets/gallery/gallery-hero-background.png';

export function GalleryPage() {
  const navigate = useNavigate();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [cardWidth, setCardWidth] = useState(400);

  // Verified real company photographs
  const galleryPhotos: SkewedCarouselItem[] = [
    {
      id: 'photo-1',
      image: '/images/gallery/IMG_20260910_105312.jpg',
      alt: 'SHM company engagement session photograph 1',
      gridSpan: 'col-span-1 md:col-span-1 lg:col-span-1 row-span-1',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'photo-2',
      image: '/images/gallery/IMG_20260910_105655.jpg',
      alt: 'SHM company engagement session photograph 2',
      gridSpan: 'col-span-1 md:col-span-1 lg:col-span-1 row-span-1',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'photo-3',
      image: '/images/gallery/IMG_20260910_152137.jpg',
      alt: 'SHM company engagement session photograph 3',
      gridSpan: 'col-span-1 md:col-span-1 lg:col-span-1 row-span-1',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'photo-4',
      image: '/images/gallery/IMG_20260910_175239.jpg',
      alt: 'SHM company engagement session photograph 4',
      gridSpan: 'col-span-1 md:col-span-1 lg:col-span-1 row-span-1',
      aspect: 'aspect-[4/3]'
    }
  ];

  // Responsive carousel dimensions
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setCardWidth(275);
      } else if (w < 1024) {
        setCardWidth(335);
      } else {
        setCardWidth(400);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lightbox keyboard navigation & body lock
  const prevLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + galleryPhotos.length) % galleryPhotos.length : 0));
  }, [lightboxIndex, galleryPhotos.length]);

  const nextLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % galleryPhotos.length : 0));
  }, [lightboxIndex, galleryPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, prevLightbox, nextLightbox]);

  return (
    <div className="w-full flex flex-col bg-[#F7FAFC] dark:bg-[#060e1a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Ambient Lighting & Subtle Grid Texture */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute w-[700px] h-[700px] bg-[#00A8E8]/7 dark:bg-[#00A8E8]/10 rounded-full blur-[170px] -top-20 left-1/4 -translate-x-1/2 pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute w-[600px] h-[600px] bg-[#38bdf8]/6 dark:bg-[#38bdf8]/8 rounded-full blur-[160px] top-96 right-0 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: IMMEDIATE EDITORIAL GALLERY WITH SKEWED CAROUSEL         */}
      {/* ========================================================================= */}
      <section className="relative w-full min-h-[720px] sm:min-h-[780px] lg:min-h-[850px] pt-20 sm:pt-24 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-white/10 overflow-hidden flex flex-col items-center">
        
        {/* Attached Gallery Hero Background Artwork */}
        <img
          src={galleryHeroBg}
          alt="SHM Technologies Gallery Moments That Bring Technology to Life"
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

        {/* Compact Editorial Header */}
        <div className="max-w-3xl mx-auto text-center relative z-20 mb-2 sm:mb-4">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00A8E8]/30 bg-white/95 dark:bg-[#071324]/95 text-[#00A8E8] text-xs font-extrabold font-orbitron tracking-widest uppercase shadow-xs mb-2.5 backdrop-blur-sm">
            <Sparkles size={13} className="text-[#00A8E8] animate-pulse" />
            <span>OUR GALLERY</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold tracking-tight text-[#0B2545] dark:text-white leading-[1.14] font-montserrat mb-2.5">
            Moments That <br />
            <span className="bg-gradient-to-r from-[#00A8E8] via-[#092c57] to-[#0B2545] dark:from-[#38bdf8] dark:via-[#60a5fa] dark:to-white bg-clip-text text-transparent">
              Bring Technology to Life
            </span>
          </h1>

          {/* Clean Subtext */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl mx-auto">
            Real moments from our interactions, collaborations, learning sessions and technology-driven engagements.
          </p>

        </div>

        {/* ========================================================================= */}
        {/* REACT BITS PRO — SKEWED CAROUSEL SHOWCASE (PRIMARY HERO ELEMENT)          */}
        {/* ========================================================================= */}
        <div className="relative w-full max-w-7xl mx-auto z-20">
          <SkewedCarousel
            items={galleryPhotos}
            cardWidth={cardWidth}
            aspectRatio="4 / 3"
            rotation={35}
            inactiveScale={0.84}
            perspective={1000}
            borderRadius={18}
            showTitles={false}
            showControls={true}
            showDots={false}
            loop={true}
            autoplay={true}
            autoplayDelay={3000}
            enableDrag={true}
            enableKeyboard={true}
            onItemClick={(_, idx) => setLightboxIndex(idx)}
            className="w-full"
          />
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. GALLERY INTRO SECTION                                                  */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full text-center z-10">
        <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-orbitron font-extrabold tracking-widest text-[#00A8E8] uppercase mb-2">
          <span>REAL MOMENTS. REAL PEOPLE. REAL WORK.</span>
        </div>
        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-3 font-montserrat">
          Inside SHM
        </h2>
        
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-2xl mx-auto">
          From student interactions and collaborative sessions to technology discussions and real-world engagements, these moments reflect how we connect people, ideas and technology.
        </p>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECONDARY PHOTO GRID: INSIDE THE EXPERIENCE                            */}
      {/* ========================================================================= */}
      <section className="relative py-10 sm:py-14 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 border-t border-slate-200/80 dark:border-white/10">
        
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <Camera size={13} className="text-[#00A8E8]" />
            <span>PHOTOGRAPHY ARCHIVE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-2 font-montserrat">
            Inside the Experience
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            A closer look at moments captured during our interactions and engagements.
          </p>
        </div>

        {/* Editorial Photo Masonry Composition */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {galleryPhotos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIndex(idx)}
              className="group cursor-pointer relative rounded-[18px] overflow-hidden bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/15 shadow-[0_4px_20px_rgba(11,37,69,0.06)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_16px_35px_rgba(0,168,232,0.2)] hover:border-[#00A8E8] transition-all duration-300 aspect-[4/3] flex items-center justify-center select-none"
            >
              {/* Image Frame */}
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-105"
              />

              {/* Minimal Hover Overlay with Zoom Icon */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 pointer-events-none">
                <span className="text-[10px] font-orbitron font-extrabold text-white uppercase tracking-wider bg-[#0B2545]/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                  VIEW PHOTO
                </span>
                <div className="w-8 h-8 rounded-full bg-white/90 text-[#0B2545] flex items-center justify-center shadow-md">
                  <Maximize2 size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 4. FULLSCREEN PHOTO LIGHTBOX                                              */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none"
          >
            {/* Top Toolbar */}
            <div className="absolute top-4 inset-x-4 sm:inset-x-8 flex items-center justify-between z-50 text-white">
              <span className="text-xs font-orbitron font-extrabold tracking-wider bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                PHOTO {lightboxIndex + 1} OF {galleryPhotos.length}
              </span>

              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer border border-white/20"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>
            </div>

            {/* Previous Navigation Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevLightbox();
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 hover:bg-[#00A8E8] text-white transition-all cursor-pointer border border-white/20 hover:scale-110 active:scale-95 flex items-center justify-center"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Next Navigation Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextLightbox();
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-black/60 hover:bg-[#00A8E8] text-white transition-all cursor-pointer border border-white/20 hover:scale-110 active:scale-95 flex items-center justify-center"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>

            {/* Centered Image Container */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] flex items-center justify-center p-2"
            >
              <img
                src={galleryPhotos[lightboxIndex].image}
                alt={galleryPhotos[lightboxIndex].alt}
                className="w-auto h-auto max-w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl filter-none"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 5. CALL TO ACTION SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F7FAFC] via-white to-[#F7FAFC] dark:from-[#060e1a] dark:via-[#071324] dark:to-[#060e1a] border-t border-slate-200/80 dark:border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-widest uppercase mb-4">
            <Sparkles size={13} className="text-[#00A8E8]" />
            <span>PARTNER WITH US</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-3 font-montserrat">
            Have a project or idea in mind?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl mx-auto mb-8">
            Let’s build something meaningful together.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="group cursor-pointer px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#00b4f0] hover:to-[#0369a1] shadow-[0_4px_20px_rgba(0,168,232,0.35)] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Get Free Consultation</span>
              <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
