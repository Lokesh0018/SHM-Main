import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  MapPin,
  Clock,
  Briefcase,
  Users,
  GraduationCap,
  Globe,
  Code2,
  Cpu,
  ShieldCheck,
  Cloud,
  Settings2,
  Target,
  TrendingUp,
  Lightbulb,
  Palette,
  ChevronRight,
  ChevronLeft,
  X,
  Upload,
  Send,
  Building2,
  Layers,
  Check,
  Laptop,
  BadgeCheck,
  FileText
} from 'lucide-react';
import {
  careerJobsData,
  careerCategories,
  technologyDomains,
  culturePillars,
  type CareerJob,
  type CareerCategory
} from '../data/careersData';
import careersHeroBg from '../assets/careers-hero-bg.jpg';
import ctaMountainsImg from '../assets/careers-cta-mountains.png';

export function Careers() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<CareerCategory>('All');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applyRole, setApplyRole] = useState<string>('General Application');
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolio: '',
    coverNote: '',
    fileName: ''
  });

  const openingsRef = useRef<HTMLDivElement>(null);
  const lifeRef = useRef<HTMLDivElement>(null);

  const scrollToOpenings = () => {
    openingsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToLife = () => {
    lifeRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    if (selectedCategory === 'All') return careerJobsData;
    return careerJobsData.filter((job) => job.category === selectedCategory);
  }, [selectedCategory]);

  // Lock body scroll and listen for ESC key when application modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isApplyModalOpen) {
        setIsApplyModalOpen(false);
      }
    };

    if (isApplyModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isApplyModalOpen]);

  const getCategoryBadgeStyle = (category: string) => {
    switch (category) {
      case 'Engineering':
        return {
          badge: 'bg-sky-50 dark:bg-sky-950/50 text-[#00A8E8] border-sky-200 dark:border-sky-800/60',
          icon: <Code2 size={13} className="text-[#00A8E8]" />
        };
      case 'Data & AI':
        return {
          badge: 'bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/60',
          icon: <Cpu size={13} className="text-purple-600 dark:text-purple-400" />
        };
      case 'Security':
        return {
          badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60',
          icon: <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400" />
        };
      case 'Design':
        return {
          badge: 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800/60',
          icon: <Palette size={13} className="text-pink-600 dark:text-pink-400" />
        };
      case 'Business':
        return {
          badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60',
          icon: <Briefcase size={13} className="text-amber-600 dark:text-amber-400" />
        };
      default:
        return {
          badge: 'bg-slate-50 dark:bg-slate-900 text-[#00A8E8] border-slate-200 dark:border-slate-800',
          icon: <Building2 size={13} className="text-[#00A8E8]" />
        };
    }
  };

  const getDomainIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return <Layers size={22} className="text-[#00A8E8]" />;
      case 'cpu':
        return <Cpu size={22} className="text-[#00A8E8]" />;
      case 'shield':
        return <ShieldCheck size={22} className="text-[#00A8E8]" />;
      case 'cloud':
        return <Cloud size={22} className="text-[#00A8E8]" />;
      case 'globe':
        return <Globe size={22} className="text-[#00A8E8]" />;
      case 'cog':
        return <Settings2 size={22} className="text-[#00A8E8]" />;
      default:
        return <Code2 size={22} className="text-[#00A8E8]" />;
    }
  };

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'target':
        return <Target size={22} className="text-[#00A8E8]" />;
      case 'trending':
        return <TrendingUp size={22} className="text-[#00A8E8]" />;
      case 'users':
        return <Users size={22} className="text-[#00A8E8]" />;
      case 'lightbulb':
        return <Lightbulb size={22} className="text-[#00A8E8]" />;
      default:
        return <Sparkles size={22} className="text-[#00A8E8]" />;
    }
  };

  const handleApplyClick = (jobTitle: string) => {
    setApplyRole(jobTitle);
    setIsApplyModalOpen(true);
    setApplicationSubmitted(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplicationSubmitted(true);
    setTimeout(() => {
      setIsApplyModalOpen(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        portfolio: '',
        coverNote: '',
        fileName: ''
      });
      setApplicationSubmitted(false);
    }, 2200);
  };

  return (
    <div className="w-full flex flex-col bg-[#f4f9fd] dark:bg-[#060e1a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden font-sans">

      {/* Subtle Background Grid & Glow */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[800px] h-[800px] bg-[#00A8E8]/7 dark:bg-[#00A8E8]/10 rounded-full blur-[180px] top-10 left-1/3 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: BUILD WHAT MATTERS. GROW WITH SHM.                       */}
      {/* ========================================================================= */}
      <section
        className="relative w-full min-h-screen min-h-[720px] overflow-hidden flex items-center bg-cover border-b border-slate-200/80 dark:border-white/10 select-none"
        style={{
          backgroundImage: `url(${careersHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: '54% center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Full Hero Background Artwork Layer */}
        <img
          src={careersHeroBg}
          alt="SHM Technologies Corporate Workspace - Ideas Code People Impact"
          className="absolute inset-0 w-full h-full object-cover object-[54%_center] z-0 select-none pointer-events-none filter-none"
          style={{
            opacity: 1,
            filter: 'none',
            mixBlendMode: 'normal',
          }}
          loading="eager"
          decoding="sync"
          draggable={false}
        />

        {/* Subtle Top Gradient for Navbar Readability */}
        <div 
          className="absolute top-0 left-0 w-full h-28 pointer-events-none z-1"
          style={{
            background: 'linear-gradient(180deg, rgba(6,14,26,0.45) 0%, rgba(6,14,26,0.15) 60%, transparent 100%)'
          }}
          aria-hidden="true" 
        />

        {/* Subtle Left-Side Atmospheric Readability Gradient Overlay */}
        <div 
          className="absolute top-0 left-0 w-full sm:w-4/5 md:w-3/4 lg:w-3/5 max-w-3xl h-full pointer-events-none z-1"
          style={{
            background: 'linear-gradient(90deg, rgba(6,14,26,0.68) 0%, rgba(6,14,26,0.48) 35%, rgba(6,14,26,0.18) 68%, transparent 92%)'
          }}
          aria-hidden="true" 
        />

        {/* Hero Content Layer */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16 select-text">
          <div className="max-w-xl lg:max-w-xl flex flex-col items-start text-left">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-white uppercase mb-4 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8] shadow-[0_0_8px_#00A8E8]" />
              <span>CAREERS AT SHM TECHNOLOGIES</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12] mb-4 font-montserrat drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              Build What Matters. <br />
              <span className="text-white font-extrabold">
                Grow With SHM.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed max-w-lg mb-8 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              Join a team of curious minds building software, AI, and digital systems that solve real-world business challenges.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8 sm:mb-10">
              <button
                onClick={scrollToOpenings}
                className="cursor-pointer px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide uppercase text-white bg-[#00A8E8] hover:bg-[#0096d6] shadow-md shadow-[#00A8E8]/25 hover:shadow-lg hover:shadow-[#00A8E8]/35 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>EXPLORE OPENINGS</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={scrollToLife}
                className="cursor-pointer px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide text-white bg-white/15 hover:bg-white/25 border border-white/30 hover:border-white/50 shadow-sm backdrop-blur-md transition-all duration-200 flex items-center gap-2"
              >
                <Play size={13} className="text-[#00A8E8] fill-[#00A8E8]" />
                <span>Life at SHM</span>
              </button>
            </div>

            {/* 4 Compact Benefit Items with Clean Outline Icons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-white/20 shadow-xs backdrop-blur-sm">
                <Users size={14} className="text-[#00A8E8]" />
                <span className="text-xs font-semibold text-white leading-none">
                  People First
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-white/20 shadow-xs backdrop-blur-sm">
                <Briefcase size={14} className="text-[#00A8E8]" />
                <span className="text-xs font-semibold text-white leading-none">
                  Meaningful Work
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-white/20 shadow-xs backdrop-blur-sm">
                <GraduationCap size={14} className="text-[#00A8E8]" />
                <span className="text-xs font-semibold text-white leading-none">
                  Continuous Learning
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-white/20 shadow-xs backdrop-blur-sm">
                <Globe size={14} className="text-[#00A8E8]" />
                <span className="text-xs font-semibold text-white leading-none">
                  Real-World Impact
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. OPPORTUNITIES / CURRENT OPENINGS (PRIMARY VACANCIES GRID)              */}
      {/* ========================================================================= */}
      <section ref={openingsRef} id="openings" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
              <span>OPPORTUNITIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat">
              Current Openings
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-1 max-w-xl">
              Find your next opportunity at SHM Technologies and be part of our growing team.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="px-3.5 py-1.5 rounded-full bg-sky-100/70 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-[#00A8E8] font-orbitron font-bold text-xs tracking-wider">
              06 Open Positions
            </div>
            <button
              onClick={() => setSelectedCategory('All')}
              className="cursor-pointer text-xs sm:text-sm font-bold text-[#00A8E8] hover:text-[#0284c7] flex items-center gap-1.5 transition-colors"
            >
              <span>View All Positions</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-none mb-8">
          {careerCategories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer shrink-0 px-4 py-2 rounded-full text-xs font-bold font-orbitron tracking-wider transition-all duration-200 select-none ${isSelected
                    ? 'bg-[#00A8E8] text-white shadow-md shadow-[#00A8E8]/25 scale-105'
                    : 'bg-white dark:bg-[#071324] text-slate-600 dark:text-slate-300 border border-slate-200/90 dark:border-white/10 hover:border-[#00A8E8]/50 hover:bg-slate-50 dark:hover:bg-[#0d1e33]'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 6 Vacancy Cards in 3-Column Desktop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredJobs.map((job) => {
            const badgeMeta = getCategoryBadgeStyle(job.category);

            return (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.28 }}
                className="group relative rounded-2xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 p-5 sm:p-6 shadow-xs hover:shadow-xl hover:shadow-[#00A8E8]/10 hover:border-[#00A8E8] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                {/* Top Card Bar: Category Badge + Featured Tag */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-orbitron font-extrabold uppercase tracking-wider border ${badgeMeta.badge}`}>
                      {badgeMeta.icon}
                      <span>{job.category}</span>
                    </div>

                    {job.featured && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-orbitron font-extrabold tracking-wider bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-300/80 dark:border-amber-700/50 uppercase">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Job Title */}
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-2 group-hover:text-[#00A8E8] transition-colors font-montserrat">
                    {job.title}
                  </h3>

                  {/* Technologies / Skill Line */}
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4 line-clamp-1">
                    {job.technologies}
                  </p>

                  {/* Location & Experience Meta */}
                  <div className="flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-300 mb-6 font-medium">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#00A8E8] shrink-0" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-[#00A8E8] shrink-0" />
                      <span>{job.experience}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100 dark:border-white/10">
                  <button
                    onClick={() => navigate(`/careers/${job.slug || job.id}`)}
                    className="cursor-pointer py-2.5 px-3 rounded-full text-xs font-bold text-[#0B2545] dark:text-slate-200 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-[#00A8E8] hover:text-[#00A8E8] transition-all text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleApplyClick(job.title)}
                    className="cursor-pointer py-2.5 px-3 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1"
                  >
                    <span>Apply Now</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 3. WHY JOIN SHM SECTION                                                   */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 border-t border-slate-200/70 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Summary */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
              <span>WHY SHM</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-3">
              Why Join SHM?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-6">
              Be part of a team that values ideas, ownership and continuous learning. Work on real projects that make a difference.
            </p>
            <button
              onClick={scrollToLife}
              className="cursor-pointer px-5 py-2.5 rounded-full text-xs font-bold font-orbitron tracking-wider uppercase text-[#0B2545] dark:text-white bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/15 hover:border-[#00A8E8] hover:bg-slate-50 transition-all flex items-center gap-2 shadow-xs"
            >
              <span>Our Culture</span>
              <ArrowRight size={14} className="text-[#00A8E8]" />
            </button>
          </div>

          {/* Right 4 Pillar Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {culturePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs hover:shadow-md hover:border-[#00A8E8]/60 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/40 flex items-center justify-center mb-3.5">
                  {getPillarIcon(pillar.iconName)}
                </div>
                <h3 className="text-base font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-1.5 font-montserrat">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. TECHNOLOGIES & DOMAINS SECTION                                         */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 border-t border-slate-200/70 dark:border-white/10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
              <span>TECHNOLOGIES & DOMAINS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat">
              What You Can Work On
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-1 max-w-xl">
              Work across modern technologies and domains to build scalable, secure and impactful solutions.
            </p>
          </div>

          <button
            onClick={() => navigate('/services')}
            className="cursor-pointer text-xs sm:text-sm font-bold text-[#00A8E8] hover:text-[#0284c7] flex items-center gap-1.5 transition-colors shrink-0"
          >
            <span>View Our Services</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* 6 Compact Domain Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {technologyDomains.map((dom) => (
            <div
              key={dom.title}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs hover:shadow-lg hover:shadow-[#00A8E8]/10 hover:border-[#00A8E8] transition-all duration-200 flex flex-col items-center text-center group cursor-pointer hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/40 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                {getDomainIcon(dom.iconName)}
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat line-clamp-2">
                {dom.title}
              </h3>
            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 5. LIFE AT SHM SECTION                                                    */}
      {/* ========================================================================= */}
      <section ref={lifeRef} id="life-at-shm" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 border-t border-slate-200/70 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column Description */}
          <div className="lg:col-span-4 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
              <span>LIFE AT SHM</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-3">
              A Culture of People and Possibilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-6">
              From team discussions to project milestones, we believe in learning, collaboration and having a meaningful journey together.
            </p>
            <button
              onClick={() => navigate('/gallery')}
              className="cursor-pointer px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide uppercase text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-md shadow-[#00A8E8]/25 hover:shadow-lg transition-all flex items-center gap-2"
            >
              <span>View Gallery</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Right Real Editorial Collage with Real MVGR Photos */}
          <div className="lg:col-span-8 flex flex-col">

            {/* Top Carousel Navigation Controls */}
            <div className="flex justify-end gap-2 mb-3">
              <button
                onClick={() => navigate('/gallery')}
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#071324] text-slate-600 dark:text-slate-300 hover:border-[#00A8E8] hover:text-[#00A8E8] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous collage items"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => navigate('/gallery')}
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-white/15 bg-white dark:bg-[#071324] text-slate-600 dark:text-slate-300 hover:border-[#00A8E8] hover:text-[#00A8E8] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next collage items"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Photo Collage Grid matching the reference layout */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4">

              {/* Main Banner Photo (Team holding banner) */}
              <div
                onClick={() => navigate('/gallery')}
                className="sm:col-span-5 relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/90 dark:border-white/10 aspect-[4/5] sm:aspect-auto"
              >
                <img
                  src="/images/gallery/IMG_20260910_105312.jpg"
                  alt="SHM Stronger Together Team"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/30 to-transparent flex flex-col justify-end p-4">
                  <h4 className="text-sm sm:text-base font-extrabold text-white font-montserrat">
                    Stronger Together
                  </h4>
                  <p className="text-[11px] text-slate-200 font-medium">
                    Building solutions, creating impact.
                  </p>
                </div>
              </div>

              {/* Center 2 Stacked Photos */}
              <div className="sm:col-span-4 flex flex-col gap-3.5 sm:gap-4">
                {/* Center Top: Discussion */}
                <div
                  onClick={() => navigate('/gallery')}
                  className="relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/90 dark:border-white/10 aspect-[16/10]"
                >
                  <img
                    src="/images/gallery/IMG_20260910_152137.jpg"
                    alt="SHM Ideas in Action"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/85 via-transparent to-transparent flex flex-col justify-end p-3">
                    <h4 className="text-xs font-bold text-white font-montserrat">
                      Ideas in Action
                    </h4>
                    <p className="text-[10px] text-slate-200 font-medium">
                      Turning discussions into solutions.
                    </p>
                  </div>
                </div>

                {/* Center Bottom: Learning Session */}
                <div
                  onClick={() => navigate('/gallery')}
                  className="relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/90 dark:border-white/10 aspect-[16/10]"
                >
                  <img
                    src="/images/gallery/IMG_20260910_105655.jpg"
                    alt="SHM Growing Together"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/85 via-transparent to-transparent flex flex-col justify-end p-3">
                    <h4 className="text-xs font-bold text-white font-montserrat">
                      Growing Together
                    </h4>
                    <p className="text-[10px] text-slate-200 font-medium">
                      Learning. Building. Achieving.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side Photo */}
              <div
                onClick={() => navigate('/gallery')}
                className="sm:col-span-3 relative rounded-2xl overflow-hidden group cursor-pointer border border-slate-200/90 dark:border-white/10 aspect-[4/5] sm:aspect-auto"
              >
                <img
                  src="/images/gallery/IMG_20260910_175239.jpg"
                  alt="SHM More Than Work"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/30 to-transparent flex flex-col justify-end p-4">
                  <h4 className="text-xs sm:text-sm font-bold text-white font-montserrat">
                    More Than Work
                  </h4>
                  <p className="text-[10px] text-slate-200 font-medium">
                    A team that enjoys the journey.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. FINAL CTA: DON’T SEE YOUR ROLE? (CINEMATIC MOUNTAIN TEAMWORK)          */}
      {/* ========================================================================= */}
      <section 
        className="relative w-full text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden z-10 border-t border-white/10 bg-cover bg-center select-none"
        style={{
          backgroundImage: `url(${ctaMountainsImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Full Section Background Image Layer */}
        <img
          src={ctaMountainsImg}
          alt="Team Ascending Mountain Peak at Dawn"
          className="absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-center lg:object-[80%_center] z-0 select-none pointer-events-none filter-none"
          style={{
            opacity: 1,
            filter: 'none',
            mixBlendMode: 'normal',
          }}
          loading="lazy"
          decoding="async"
        />

        {/* Subtle Dark Navy Contrast Overlay (smoothly protecting text while leaving mountain climbers & sunrise vibrant) */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#061426]/90 via-[#061426]/60 to-[#061426]/20 pointer-events-none z-1" 
          aria-hidden="true" 
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t from-[#040d18]/70 via-transparent to-[#040d18]/50 pointer-events-none z-1" 
          aria-hidden="true" 
        />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10 select-text">

          {/* Left CTA Info */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#38bdf8] uppercase mb-3">
              <span>YOUR NEXT STEP</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 font-montserrat">
              Don’t See Your Role?
            </h2>

            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed max-w-xl mb-8 drop-shadow-xs">
              We&apos;re always interested in meeting great people. If you don&apos;t see a suitable opening, share your profile with us and we&apos;ll keep it in mind for future opportunities.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <button
                onClick={() => handleApplyClick('General Talent Pool Application')}
                className="cursor-pointer px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-lg shadow-[#00A8E8]/30 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>Share Your Profile</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={() => navigate('/contact')}
                className="cursor-pointer px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-xs transition-all duration-200"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Serif Quote */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right pl-0 lg:pr-6">
            <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif italic text-white font-light leading-snug mb-3 drop-shadow-sm">
              &ldquo;Great things happen when the right people come together.&rdquo;
            </blockquote>
            <p className="text-xs sm:text-sm font-orbitron font-bold tracking-wider text-[#38bdf8] uppercase drop-shadow-xs">
              Let&apos;s build what&apos;s next — together.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. APPLICATION FORM MODAL (DIRECT APPLY ON CAREERS PAGE)                  */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isApplyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg bg-white dark:bg-[#071324] border border-slate-200 dark:border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsApplyModalOpen(false)}
                className="cursor-pointer absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close application modal"
              >
                <X size={18} />
              </button>

              {applicationSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#0B2545] dark:text-white mb-2">
                    Application Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                    Thank you for applying to SHM Technologies. Our engineering and talent teams will review your profile and reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-orbitron font-bold uppercase tracking-wider bg-sky-50 dark:bg-sky-950/60 text-[#00A8E8] border border-sky-200 dark:border-sky-800 mb-3 w-fit">
                    <span>APPLYING FOR</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-4 font-montserrat">
                    {applyRole}
                  </h3>

                  <div className="space-y-3.5 mb-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase font-orbitron mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#00A8E8] transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase font-orbitron mb-1">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#00A8E8] transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase font-orbitron mb-1">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#00A8E8] transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase font-orbitron mb-1">
                        LinkedIn / Portfolio URL
                      </label>
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                        placeholder="https://linkedin.com/in/username"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#00A8E8] transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 uppercase font-orbitron mb-1">
                        Resume / CV (PDF)
                      </label>
                      <div className="relative border-2 border-dashed border-slate-200 dark:border-white/15 rounded-xl p-3.5 text-center hover:border-[#00A8E8] transition-colors cursor-pointer bg-slate-50/50 dark:bg-white/5">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setFormData({ ...formData, fileName: e.target.files[0].name });
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Upload size={15} className="text-[#00A8E8]" />
                          <span className="font-semibold text-slate-700 dark:text-slate-200">
                            {formData.fileName || 'Click or drag resume file to upload'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer w-full py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Submit Application</span>
                    <Send size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default Careers;
