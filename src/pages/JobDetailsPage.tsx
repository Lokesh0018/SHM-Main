import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Briefcase,
  GraduationCap,
  Laptop,
  Calendar,
  Code2,
  Cpu,
  ShieldCheck,
  Palette,
  Building2,
  Sparkles,
  CheckCircle2,
  BadgeCheck,
  Send,
  Upload,
  X,
  ChevronRight,
  Layers,
  FileQuestion
} from 'lucide-react';
import { getJobBySlugOrId, type CareerJob } from '../data/careersData';

export function JobDetailsPage() {
  const { jobSlug } = useParams<{ jobSlug: string }>();
  const navigate = useNavigate();

  // Retrieve job data dynamically
  const job = getJobBySlugOrId(jobSlug);

  // Application Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolio: '',
    fileName: ''
  });

  // Lock body scroll when application modal is open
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
        fileName: ''
      });
      setApplicationSubmitted(false);
    }, 2200);
  };

  const getCategoryBadgeStyle = (category: string) => {
    switch (category) {
      case 'Engineering':
        return {
          badge: 'bg-sky-50 dark:bg-sky-950/50 text-[#00A8E8] border-sky-200 dark:border-sky-800/60',
          icon: <Code2 size={14} className="text-[#00A8E8]" />
        };
      case 'Data & AI':
        return {
          badge: 'bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800/60',
          icon: <Cpu size={14} className="text-purple-600 dark:text-purple-400" />
        };
      case 'Security':
        return {
          badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60',
          icon: <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
        };
      case 'Design':
        return {
          badge: 'bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-800/60',
          icon: <Palette size={14} className="text-pink-600 dark:text-pink-400" />
        };
      case 'Business':
        return {
          badge: 'bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/60',
          icon: <Briefcase size={14} className="text-amber-600 dark:text-amber-400" />
        };
      default:
        return {
          badge: 'bg-slate-50 dark:bg-slate-900 text-[#00A8E8] border-slate-200 dark:border-slate-800',
          icon: <Building2 size={14} className="text-[#00A8E8]" />
        };
    }
  };

  // If job is not found in dataset
  if (!job) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 bg-[#f4f9fd] dark:bg-[#060e1a] text-slate-900 dark:text-slate-100">
        <div className="w-16 h-16 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-[#00A8E8] flex items-center justify-center mb-5 shadow-sm">
          <FileQuestion size={32} />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white font-montserrat tracking-tight mb-2">
          Position Not Found
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md text-center mb-6">
          The job opening you are looking for may have been filled, updated, or is temporarily unavailable.
        </p>
        <Link
          to="/careers"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-md transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to All Openings</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col bg-[#f4f9fd] dark:bg-[#060e1a] text-slate-900 dark:text-slate-100 transition-colors duration-300 relative overflow-hidden font-sans">
      
      {/* Background Ambience & Subtle Grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-[700px] h-[700px] bg-[#00A8E8]/7 dark:bg-[#00A8E8]/10 rounded-full blur-[160px] top-10 left-1/2 -translate-x-1/2 pointer-events-none"
        aria-hidden="true"
      />

      {/* ========================================================================= */}
      {/* 1. JOB HERO SECTION                                                       */}
      {/* ========================================================================= */}
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        
        {/* Navigation Breadcrumb & Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6"
        >
          <button
            onClick={() => navigate('/careers')}
            className="cursor-pointer inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200 hover:text-[#00A8E8] dark:hover:text-[#00A8E8] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Careers</span>
          </button>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-400 dark:text-slate-500 truncate max-w-[200px] sm:max-w-none">
            {job.title}
          </span>
        </motion.div>

        {/* Hero Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-lg relative overflow-hidden"
        >
          {/* Top Row: Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-orbitron font-bold uppercase tracking-wider border ${
                  getCategoryBadgeStyle(job.category).badge
                }`}
              >
                {getCategoryBadgeStyle(job.category).icon}
                <span>{job.category}</span>
              </div>

              {job.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold font-orbitron uppercase tracking-wider bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                  <Sparkles size={11} />
                  Featured Role
                </span>
              )}

              {job.jobCode && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                  {job.jobCode}
                </span>
              )}
            </div>

            {job.postedDate && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <Calendar size={13} className="text-[#00A8E8]" />
                <span>{job.postedDate}</span>
              </div>
            )}
          </div>

          {/* Job Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-5">
            {job.title}
          </h1>

          {/* Key Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-8 pt-2 border-t border-slate-100 dark:border-white/10">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-[#00A8E8] shrink-0" />
              <span>{job.location}</span>
            </div>
            {job.workMode && (
              <div className="flex items-center gap-2">
                <Laptop size={16} className="text-[#00A8E8] shrink-0" />
                <span>{job.workMode}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#00A8E8] shrink-0" />
              <span>{job.experience}</span>
            </div>
            {job.education && (
              <div className="flex items-center gap-2">
                <GraduationCap size={16} className="text-[#00A8E8] shrink-0" />
                <span>{job.education}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Briefcase size={16} className="text-[#00A8E8] shrink-0" />
              <span>{job.employmentType || 'Full-Time'}</span>
            </div>
          </div>

          {/* Hero Action CTA */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="cursor-pointer py-3.5 px-8 rounded-full text-xs sm:text-sm font-bold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>APPLY FOR THIS ROLE</span>
              <ArrowRight size={15} />
            </button>

            <button
              onClick={() => navigate('/careers')}
              className="cursor-pointer py-3 px-6 rounded-full text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 transition-colors"
            >
              View All Openings
            </button>
          </div>

        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* 2. MAIN CONTENT & SIDEBAR (TWO-COLUMN LAYOUT)                              */}
      {/* ========================================================================= */}
      <section className="relative pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* LEFT / MAIN COLUMN: ABOUT ROLE & KEY RESPONSIBILITIES */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* 1. ABOUT THE ROLE */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
                <span>ABOUT THE ROLE</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-4">
                Role Overview & Scope
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {job.aboutRole || job.description}
              </p>
            </motion.div>

            {/* 2. KEY RESPONSIBILITIES */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
                <span>KEY RESPONSIBILITIES</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-5">
                What You Will Do at SHM
              </h2>
              <div className="space-y-3.5">
                {(job.responsibilities && job.responsibilities.length > 0
                  ? job.responsibilities
                  : [job.description || 'Deliver high quality engineering and product deliverables.']
                ).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-[#00A8E8]/40 transition-colors"
                  >
                    <span className="font-orbitron font-extrabold text-xs text-[#00A8E8] shrink-0 pt-0.5 bg-sky-50 dark:bg-sky-950/60 px-2 py-1 rounded-md border border-sky-200/60 dark:border-sky-800/60">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* RIGHT / SIDEBAR: STICKY CARDS */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">

            {/* 1. ELIGIBILITY */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
                <BadgeCheck size={15} className="text-[#00A8E8]" />
                <span>ELIGIBILITY</span>
              </div>
              <h3 className="text-lg font-bold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-4">
                Prerequisites & Requirements
              </h3>
              <div className="space-y-3">
                {(job.eligibility && job.eligibility.length > 0
                  ? job.eligibility
                  : [
                      job.education || 'Bachelor’s degree in related field',
                      job.experience + ' relevant domain experience',
                      'Strong problem-solving and analytical mindset'
                    ]
                ).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-snug">
                    <CheckCircle2 size={16} className="text-[#00A8E8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 2. REQUIRED SKILLS */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#071324] border border-slate-200/90 dark:border-white/10 shadow-xs"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
                <Code2 size={15} className="text-[#00A8E8]" />
                <span>REQUIRED SKILLS</span>
              </div>
              <h3 className="text-lg font-bold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-4">
                Core Competencies
              </h3>
              <div className="flex flex-wrap gap-2">
                {(job.skills && job.skills.length > 0
                  ? job.skills
                  : job.technologies.split(',').map((s) => s.trim())
                ).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-[#00A8E8] border border-sky-200 dark:border-sky-800/80 hover:border-[#00A8E8] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* 3. ADDITIONAL JOB INFORMATION */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="p-6 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase font-orbitron tracking-wider text-slate-400 dark:text-slate-400 mb-2">
                Job Overview
              </h3>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Department</span>
                <span className="font-bold text-[#0B2545] dark:text-white">{job.category}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Location</span>
                <span className="font-bold text-[#0B2545] dark:text-white">{job.location}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Work Mode</span>
                <span className="font-bold text-[#0B2545] dark:text-white">{job.workMode || 'Hybrid / In-Office'}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Experience</span>
                <span className="font-bold text-[#0B2545] dark:text-white">{job.experience}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60 dark:border-white/5">
                <span className="font-semibold text-slate-500 dark:text-slate-400">Employment Type</span>
                <span className="font-bold text-[#0B2545] dark:text-white">{job.employmentType || 'Full-Time'}</span>
              </div>
              {job.jobCode && (
                <div className="flex justify-between items-center py-1.5">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">Job ID</span>
                  <span className="font-mono font-bold text-[#00A8E8]">{job.jobCode}</span>
                </div>
              )}
            </motion.div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ABOUT SHM TECHNOLOGIES (FULL-WIDTH SECTION)                            */}
      {/* ========================================================================= */}
      <section className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10">
        <div className="p-8 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-sky-50/80 via-white to-blue-50/50 dark:from-sky-950/30 dark:via-[#071324] dark:to-blue-950/20 border border-sky-100 dark:border-sky-900/40 shadow-xs">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
              <Building2 size={14} className="text-[#00A8E8]" />
              <span>ABOUT SHM TECHNOLOGIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-4">
              Building Technology that Moves Businesses Forward
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-6">
              SHM Technologies builds software, AI, and digital systems that solve real-world business challenges. We combine deep engineering craftsmanship with modern design to build scalable platforms that deliver measurable impact.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-sky-200/50 dark:border-white/10 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                <CheckCircle2 size={16} className="text-[#00A8E8]" />
                <span>People-First Culture</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                <CheckCircle2 size={16} className="text-[#00A8E8]" />
                <span>Real-World Projects</span>
              </div>
              <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                <CheckCircle2 size={16} className="text-[#00A8E8]" />
                <span>Continuous Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. BOTTOM CTA SECTION                                                     */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full z-10 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-orbitron tracking-widest text-[#00A8E8] uppercase mb-2">
            <span>READY TO TAKE THE NEXT STEP?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2545] dark:text-white tracking-tight font-montserrat mb-4">
            Interested in this opportunity?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-8">
            Submit your profile and resume today. Our hiring and engineering teams review all applications and respond promptly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="cursor-pointer py-3.5 px-8 rounded-full text-xs sm:text-sm font-bold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#0096d6] hover:to-[#0275b0] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>APPLY NOW</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => navigate('/careers')}
              className="cursor-pointer py-3.5 px-7 rounded-full text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/20 transition-colors shadow-xs"
            >
              BACK TO CAREERS
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. APPLICATION FORM MODAL (REUSABLE FLOW)                                 */}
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
                    Thank you for applying for the {job.title} position at SHM Technologies. Our engineering and talent teams will review your profile and reach out shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-orbitron font-bold uppercase tracking-wider bg-sky-50 dark:bg-sky-950/60 text-[#00A8E8] border border-sky-200 dark:border-sky-800 mb-3 w-fit">
                    <span>APPLYING FOR</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2545] dark:text-white tracking-tight mb-4 font-montserrat">
                    {job.title}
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

export default JobDetailsPage;
