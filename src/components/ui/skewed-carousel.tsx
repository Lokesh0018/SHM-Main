import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface SkewedCarouselItem {
  id: string | number;
  image: string;
  title?: string;
  alt?: string;
  [key: string]: any;
}

export interface SkewedCarouselProps {
  items: SkewedCarouselItem[];
  cardWidth?: number;
  aspectRatio?: string;
  rotation?: number;
  inactiveScale?: number;
  perspective?: number;
  borderRadius?: string | number;
  showTitles?: boolean;
  showControls?: boolean;
  showDots?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  enableDrag?: boolean;
  enableKeyboard?: boolean;
  onItemClick?: (item: SkewedCarouselItem, index: number) => void;
  className?: string;
}

/**
 * React Bits Pro — Skewed Carousel Component (Gallery Edition)
 * 
 * Cinematic 3D perspective skewed photo gallery carousel with natural photo presentation,
 * responsive drag/swipe, subtle depth perspective, and pause-on-hover.
 */
export function SkewedCarousel({
  items,
  cardWidth = 260,
  aspectRatio = '4 / 3',
  rotation = 28,
  inactiveScale = 0.90,
  perspective = 1100,
  borderRadius = '20px',
  showTitles = false,
  showControls = true,
  showDots = false,
  loop = true,
  autoplay = true,
  autoplayDelay = 3000,
  enableDrag = true,
  enableKeyboard = true,
  onItemClick,
  className = ''
}: SkewedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragOffset = useRef(0);
  const timerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const totalItems = items.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (loop ? (prev + 1) % totalItems : Math.min(prev + 1, totalItems - 1)));
  }, [loop, totalItems]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (loop ? (prev - 1 + totalItems) % totalItems : Math.max(prev - 1, 0)));
  }, [loop, totalItems]);

  // Autoplay management
  useEffect(() => {
    if (!autoplay || isPaused || isHovered || isDragging || prefersReducedMotion || totalItems <= 1) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      nextSlide();
    }, autoplayDelay);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoplay, autoplayDelay, isPaused, isHovered, isDragging, prefersReducedMotion, nextSlide, totalItems]);

  // Keyboard navigation
  useEffect(() => {
    if (!enableKeyboard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enableKeyboard, prevSlide, nextSlide]);

  // Pointer & Touch Drag Handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!enableDrag) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragOffset.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !enableDrag) return;
    dragOffset.current = e.clientX - dragStartX.current;
  };

  const handlePointerUp = () => {
    if (!isDragging || !enableDrag) return;
    setIsDragging(false);
    const threshold = 40;
    if (dragOffset.current > threshold) {
      prevSlide();
    } else if (dragOffset.current < -threshold) {
      nextSlide();
    }
    dragOffset.current = 0;
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsDragging(false);
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full overflow-hidden select-none flex flex-col items-center justify-center pt-2 pb-6 ${className}`}
      style={{ touchAction: 'pan-y' }}
      aria-roledescription="carousel"
      aria-label="Company Photo Gallery Carousel"
    >
      {/* 3D Viewport Track */}
      <div
        className="relative w-full h-[320px] sm:h-[380px] md:h-[430px] lg:h-[450px] flex items-center justify-center overflow-visible"
        style={{
          perspective: `${perspective}px`,
          perspectiveOrigin: '50% 50%'
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, index) => {
            // Calculate shortest wrap-around distance for infinite loop
            let delta = index - currentIndex;
            if (loop) {
              if (delta > totalItems / 2) delta -= totalItems;
              if (delta < -totalItems / 2) delta += totalItems;
            }

            const isCenter = delta === 0;
            const isVisible = Math.abs(delta) <= 3;

            if (!isVisible) return null;

            // Balanced natural overlap and geometry
            const spacing = cardWidth * 0.74;
            const xPos = delta * spacing;
            const zPos = isCenter ? 60 : -Math.abs(delta) * 45;
            const cardRotation = prefersReducedMotion ? 0 : -delta * (rotation * 0.30);
            const skewY = prefersReducedMotion ? 0 : -delta * 2.5;
            const scale = isCenter ? 1.05 : Math.max(0.80, inactiveScale - Math.abs(delta) * 0.04);
            const opacity = isCenter ? 1.0 : Math.max(0.70, 0.94 - Math.abs(delta) * 0.12);
            const zIndex = 50 - Math.abs(delta) * 6;

            return (
              <motion.div
                key={item.id}
                onClick={() => {
                  if (onItemClick) {
                    onItemClick(item, index);
                  } else if (!isCenter) {
                    setCurrentIndex(index);
                  }
                }}
                animate={{
                  x: xPos,
                  z: zPos,
                  rotateY: cardRotation,
                  rotateZ: skewY,
                  scale: scale,
                  opacity: opacity
                }}
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 30,
                  mass: 0.8
                }}
                style={{
                  position: 'absolute',
                  width: `${cardWidth}px`,
                  zIndex: zIndex,
                  cursor: 'pointer',
                  transformStyle: 'preserve-3d'
                }}
                className="group origin-center will-change-transform"
                tabIndex={isCenter ? 0 : -1}
                role="group"
                aria-roledescription="slide"
                aria-label={`Photo ${index + 1} of ${totalItems}`}
              >
                {/* Photo Frame */}
                <div
                  className={`relative overflow-hidden bg-white dark:bg-[#071324] transition-all duration-300 ${
                    isCenter
                      ? 'border-2 border-[#00A8E8] shadow-[0_16px_45px_rgba(0,168,232,0.28),0_6px_24px_rgba(11,37,69,0.14)] -translate-y-2'
                      : 'border border-slate-200/90 dark:border-white/20 shadow-[0_8px_25px_rgba(11,37,69,0.08)] dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)] hover:border-[#00A8E8]/60'
                  }`}
                  style={{
                    borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
                    aspectRatio: aspectRatio
                  }}
                >
                  {/* Clean Raw Image with High Quality Rendering */}
                  <img
                    src={item.image}
                    alt={item.alt || `SHM Gallery Photo ${index + 1}`}
                    loading={Math.abs(delta) <= 1 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover object-center filter-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Optional Title Label if enabled */}
                  {showTitles && item.title && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pointer-events-none">
                      <span className="text-white text-xs font-semibold font-montserrat line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Clean Bottom Navigation Controls */}
      {showControls && (
        <div className="flex items-center justify-center gap-3 mt-4 z-30">
          
          <button
            onClick={prevSlide}
            aria-label="Previous photograph"
            className="cursor-pointer p-2 rounded-full bg-white dark:bg-[#071324] border border-slate-200 dark:border-[#00A8E8]/30 hover:border-[#00A8E8] text-[#0B2545] dark:text-white hover:text-[#00A8E8] shadow-xs hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center"
          >
            <ChevronLeft size={17} />
          </button>

          {/* Autoplay Pause / Play Toggle */}
          {autoplay && (
            <button
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play carousel autoplay" : "Pause carousel autoplay"}
              className="cursor-pointer p-2 rounded-full bg-white dark:bg-[#071324] border border-slate-200 dark:border-[#00A8E8]/30 hover:border-[#00A8E8] text-[#0B2545] dark:text-white hover:text-[#00A8E8] shadow-xs hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center"
            >
              {isPaused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}

          <button
            onClick={nextSlide}
            aria-label="Next photograph"
            className="cursor-pointer p-2 rounded-full bg-white dark:bg-[#071324] border border-slate-200 dark:border-[#00A8E8]/30 hover:border-[#00A8E8] text-[#0B2545] dark:text-white hover:text-[#00A8E8] shadow-xs hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center"
          >
            <ChevronRight size={17} />
          </button>

        </div>
      )}
    </div>
  );
}

export default SkewedCarousel;
