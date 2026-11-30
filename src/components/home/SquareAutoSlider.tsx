import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCap, Sparkles, Shield, Cpu, 
  ChevronLeft, ChevronRight, ArrowUpRight, Play, Pause 
} from 'lucide-react';

export function SquareAutoSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const slides = [
    {
      id: 'internship',
      badge: 'NEW BATCH OPEN 2026',
      badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
      icon: <GraduationCap className="w-6 h-6 text-[#00A8E8]" />,
      title: 'Software & AI Internship',
      description: '3-6 Months hands-on experience in React, AI, & Cybersecurity with performance stipend.',
      ctaText: 'Apply Internship',
      link: '/internship',
      gradient: 'from-[#00A8E8]/10 via-[#0B2545]/5 to-transparent'
    },
    {
      id: 'ai-solutions',
      badge: 'NEXT-GEN TECH',
      badgeColor: 'bg-sky-500/10 text-[#00A8E8] border-[#00A8E8]/30',
      icon: <Cpu className="w-6 h-6 text-[#0B2545]" />,
      title: 'Custom AI & LLM Systems',
      description: 'Automate enterprise workflows with custom neural networks and autonomous AI agent tools.',
      ctaText: 'Explore AI Services',
      link: '/services',
      gradient: 'from-[#0B2545]/10 via-sky-500/5 to-transparent'
    },
    {
      id: 'cybersecurity',
      badge: 'MILITARY-GRADE',
      badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-500/30',
      icon: <Shield className="w-6 h-6 text-[#00A8E8]" />,
      title: 'Zero-Trust Cyber Audit',
      description: 'Penetration testing & OWASP compliance to secure critical enterprise digital assets.',
      ctaText: 'Book Security Audit',
      link: '/contact',
      gradient: 'from-[#00A8E8]/15 via-[#0B2545]/5 to-transparent'
    },
    {
      id: 'enterprise-cloud',
      badge: '99.9% UPTIME',
      badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-500/30',
      icon: <Sparkles className="w-6 h-6 text-[#0B2545]" />,
      title: 'High-Scale Cloud Systems',
      description: 'Deploy resilient microservice architectures serving 20M+ API requests flawlessly.',
      ctaText: 'Explore Cloud Tech',
      link: '/services',
      gradient: 'from-amber-500/10 via-sky-500/5 to-transparent'
    }
  ];

  useEffect(() => {
    if (isPaused || !isVisible) {
      if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
      return;
    }
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isPaused, isVisible, slides.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentIndex];

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[320px] sm:max-w-[340px] aspect-square rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between p-5 group/box cursor-pointer"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={() => navigate(activeSlide.link)}
    >
      {/* Background Subtle Animated Gradient Sweep */}
      <div className={`absolute inset-0 bg-gradient-to-br ${activeSlide.gradient} transition-all duration-700 pointer-events-none`} />

      {/* Top Bar Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-slate-100/80 pb-3">
        <span className={`text-[10px] font-extrabold font-orbitron tracking-wider px-2.5 py-1 rounded-full border uppercase ${activeSlide.badgeColor} shadow-2xs`}>
          {activeSlide.badge}
        </span>

        {/* Auto-play status indicator */}
        <div className="flex items-center gap-1.5 text-slate-400">
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsPaused(!isPaused);
            }}
            className="p-1 rounded-md hover:bg-slate-100 hover:text-[#0B2545] transition-colors"
            title={isPaused ? "Resume Auto-slide" : "Pause Auto-slide"}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
          <span className="text-[10px] font-mono font-bold text-slate-600">
            0{currentIndex + 1}/0{slides.length}
          </span>
        </div>
      </div>

      {/* Slide Animated Content */}
      <div className="relative z-10 my-auto py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col text-left"
          >
            <div className="p-2.5 bg-slate-100/90 rounded-xl w-fit mb-3 border border-slate-200/60 shadow-2xs group-hover/box:scale-105 transition-transform duration-300">
              {activeSlide.icon}
            </div>

            <h4 className="font-montserrat font-extrabold text-lg text-[#0B2545] leading-tight mb-2 tracking-tight group-hover/box:text-[#00A8E8] transition-colors">
              {activeSlide.title}
            </h4>

            <p className="text-xs text-slate-600 font-medium leading-relaxed line-clamp-3">
              {activeSlide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Bar Controls & CTA */}
      <div className="relative z-10 pt-3 border-t border-slate-100/80 flex items-center justify-between gap-2">
        {/* Navigation Dot Indicators */}
        <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-5 bg-[#00A8E8]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* CTA Button Link */}
        <div className="flex items-center gap-1 text-xs font-extrabold font-orbitron text-[#0B2545] group-hover/box:text-[#00A8E8] transition-colors">
          <span>{activeSlide.ctaText}</span>
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/box:translate-x-0.5 group-hover/box:-translate-y-0.5" />
        </div>

        {/* Manual Arrow Controls */}
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={handlePrev}
            className="p-1 rounded-md bg-slate-100 hover:bg-[#0B2545] hover:text-white text-slate-700 transition-colors shadow-2xs"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="p-1 rounded-md bg-slate-100 hover:bg-[#0B2545] hover:text-white text-slate-700 transition-colors shadow-2xs"
            aria-label="Next Slide"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Auto Slide Progress Bar at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100">
        <motion.div 
          key={`${currentIndex}-${isPaused}`}
          initial={{ width: "0%" }}
          animate={{ width: isPaused ? "0%" : "100%" }}
          transition={{ duration: isPaused ? 0 : 3.5, ease: "linear" }}
          className="h-full bg-gradient-to-r from-[#00A8E8] to-[#0B2545]"
        />
      </div>
    </div>
  );
}
