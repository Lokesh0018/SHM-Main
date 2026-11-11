import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Building, MapPin, Clock, IndianRupee, Users, Calendar, 
  CheckCircle2, ArrowRight, ShieldCheck, Globe, ExternalLink, 
  ChevronRight, Award, Sparkles, AlertCircle, AlertTriangle, 
  GraduationCap, Briefcase, Zap, Check, ArrowLeft
} from 'lucide-react';
import { getInternshipById, normalizeInternship } from '../services/api';
import type { NormalizedInternship } from '../services/api';
import { subscribeToInternshipEvents } from '../services/socket';

export function InternshipDetailsPage() {
  const { internshipId } = useParams<{ internshipId: string }>();
  const shouldReduceMotion = useReducedMotion();

  const [internship, setInternship] = useState<NormalizedInternship | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  // 1. Initial REST Fetch
  useEffect(() => {
    if (!internshipId) return;

    setIsLoading(true);
    setErrorMessage('');

    getInternshipById(internshipId)
      .then(data => {
        if (!data || !data.isAvailable) {
          setErrorMessage('This internship is no longer available or not currently accepting applications.');
        } else {
          setInternship(data);
        }
      })
      .catch(err => {
        setErrorMessage(err.message || 'This internship is no longer available.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [internshipId]);

  // 2. Real-Time Socket.IO Synchronization
  useEffect(() => {
    if (!internshipId) return;

    const unsubscribe = subscribeToInternshipEvents({
      onUpdated: (payload) => {
        const updated = normalizeInternship(payload);
        if (String(updated.id) === String(internshipId)) {
          if (!updated.isAvailable) {
            setErrorMessage('This internship is no longer available or applications have closed.');
            setInternship(updated);
          } else {
            setInternship(updated);
            setErrorMessage('');
          }
        }
      },
      onDeleted: (payload) => {
        const deletedId = payload.id || payload.internshipId;
        if (String(deletedId) === String(internshipId)) {
          setErrorMessage('This internship has been unpublished and is no longer available.');
          setInternship(prev => prev ? { ...prev, isAvailable: false } : null);
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, [internshipId]);

  // =========================================================================
  // STATE A: LOADING SKELETON
  // =========================================================================
  if (isLoading) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="h-4 bg-slate-200 rounded w-1/4 animate-pulse" />
          <div className="p-8 bg-white border border-slate-200 rounded-3xl space-y-4 animate-pulse">
            <div className="h-6 bg-slate-200 rounded w-1/3" />
            <div className="h-10 bg-slate-200 rounded w-3/4" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="h-16 bg-slate-100 rounded-xl" />
              <div className="h-16 bg-slate-100 rounded-xl" />
              <div className="h-16 bg-slate-100 rounded-xl" />
              <div className="h-16 bg-slate-100 rounded-xl" />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-48 bg-white border border-slate-200 rounded-2xl animate-pulse" />
              <div className="h-48 bg-white border border-slate-200 rounded-2xl animate-pulse" />
            </div>
            <div className="h-80 bg-white border border-slate-200 rounded-2xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STATE B: ERROR / CLOSED STATE
  // =========================================================================
  if (errorMessage && (!internship || !internship.isAvailable)) {
    return (
      <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden flex items-center justify-center">
        <div className="absolute w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
        <div className="max-w-xl w-full relative z-10 text-center">
          <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 shadow-xl p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-200">
              <AlertTriangle size={32} />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B2545] mb-2">
              This internship is no longer available.
            </h2>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              {errorMessage}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/internship">
                <Button variant="primary" className="gap-2 text-xs font-bold w-full sm:w-auto">
                  <Briefcase size={14} /> Browse All Open Internships
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (!internship) return null;

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-4 sm:px-6 bg-background overflow-hidden text-left">
      {/* Background Decorative Glows */}
      <div className="absolute w-[500px] h-[500px] bg-[#00A8E8]/10 rounded-full blur-[120px] -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[#0B2545]/10 rounded-full blur-[100px] bottom-10 right-[-10%] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/internship" className="hover:text-[#00A8E8] transition-colors flex items-center gap-1">
            <ArrowLeft size={13} /> All Internships
          </Link>
          <ChevronRight size={14} />
          <span className="text-slate-400">{internship.displayDepartment}</span>
          <ChevronRight size={14} />
          <span className="text-[#0B2545] font-bold">{internship.displayTitle}</span>
        </div>

        {/* HERO HEADER CARD */}
        <motion.div 
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="p-6 sm:p-10 bg-white border border-slate-200 rounded-3xl shadow-xl mb-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#00A8E8]/10 to-transparent rounded-bl-full pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] border border-[#00A8E8]/20 font-orbitron text-[11px] font-bold uppercase tracking-wider">
                <Building size={13} />
                {internship.displayDepartment}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-orbitron text-[11px] font-bold uppercase tracking-wider">
                {internship.displayMode}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold font-orbitron px-3.5 py-1 rounded-full uppercase border ${
                internship.displayType === 'Stipend-Based' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}>
                {internship.displayType}
              </span>
              <span className="text-[11px] font-bold font-mono text-slate-400">
                Position #{internship.id}
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0B2545] tracking-tight mb-6 leading-tight">
            {internship.displayTitle}
          </h1>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 p-5 bg-slate-50 border border-slate-200 rounded-2xl mb-8">
            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Monthly Stipend</span>
              <div className="flex items-center gap-1 text-[#00A8E8] font-extrabold text-base mt-0.5">
                <IndianRupee size={15} />
                <span>{internship.displayStipend}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Location</span>
              <div className="flex items-center gap-1 text-[#0B2545] font-bold text-xs mt-0.5">
                <MapPin size={14} className="text-[#00A8E8] shrink-0" />
                <span>{internship.displayLocation}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Duration</span>
              <div className="flex items-center gap-1 text-[#0B2545] font-bold text-xs mt-0.5">
                <Clock size={14} className="text-[#00A8E8] shrink-0" />
                <span>{internship.displayDuration}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Total Openings</span>
              <div className="flex items-center gap-1 text-slate-700 font-bold text-xs mt-0.5">
                <Users size={14} className="text-slate-500 shrink-0" />
                <span>{internship.displayOpenings} Slots</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Start Date</span>
              <div className="flex items-center gap-1 text-slate-700 font-bold text-xs mt-0.5">
                <Sparkles size={14} className="text-amber-500 shrink-0" />
                <span>{internship.displayStartDate}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-orbitron text-slate-400 uppercase tracking-wider block">Deadline</span>
              <div className="flex items-center gap-1 text-slate-700 font-bold text-xs mt-0.5">
                <Calendar size={14} className="text-slate-500 shrink-0" />
                <span>{internship.displayDeadline}</span>
              </div>
            </div>
          </div>

          {/* Prominent CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
              <CheckCircle2 size={16} className="text-emerald-500" />
              <span>Verified SHM Technologies Enterprise Track • Zero Application Fee</span>
            </div>

            {internship.isAvailable ? (
              <Link to={`/internship/apply/${internship.id}`}>
                <Button 
                  variant="accent" 
                  size="lg" 
                  className="text-xs font-extrabold uppercase tracking-widest px-8 py-4 shadow-md group/btn"
                >
                  <span>APPLY NOW</span>
                  <ArrowRight size={15} className="ml-2 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            ) : (
              <Button variant="secondary" disabled className="text-xs font-bold uppercase tracking-wider py-4 px-6 opacity-60">
                Applications Closed
              </Button>
            )}
          </div>
        </motion.div>

        {/* MAIN DETAILS LAYOUT: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Comprehensive Details (8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. About / Description */}
            {internship.jobDescription && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.08, ease: "easeOut" }}
              >
                <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 p-6 sm:p-8 shadow-sm">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Briefcase size={20} className="text-[#00A8E8]" />
                    About This Internship
                  </h3>
                  <p className="text-sm text-slate-700 font-medium leading-relaxed whitespace-pre-line">
                    {internship.jobDescription}
                  </p>
                </Card>
              </motion.div>
            )}

            {/* 2. Key Responsibilities */}
            {internship.responsibilities.length > 0 && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.14, ease: "easeOut" }}
              >
                <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 p-6 sm:p-8 shadow-sm">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Zap size={20} className="text-[#00A8E8]" />
                    Key Responsibilities
                  </h3>
                  <ul className="space-y-3">
                    {internship.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )}

            {/* 3. Required Technical Skills */}
            {internship.requiredSkills.length > 0 && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.20, ease: "easeOut" }}
              >
                <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 p-6 sm:p-8 shadow-sm">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Award size={20} className="text-[#00A8E8]" />
                    Required Skills &amp; Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {internship.requiredSkills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="px-4 py-2 bg-slate-100 hover:bg-[#00A8E8]/10 border border-slate-300 hover:border-[#00A8E8] rounded-xl text-xs font-bold text-[#0B2545] transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 4. Eligibility & Requirements */}
            {(internship.eligibilityCriteria || internship.educationRequirements || internship.experienceRequirements) && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.26, ease: "easeOut" }}
              >
                <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 p-6 sm:p-8 shadow-sm">
                  <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <GraduationCap size={20} className="text-[#00A8E8]" />
                    Eligibility Criteria &amp; Qualifications
                  </h3>

                  <div className="space-y-4 text-xs sm:text-sm text-slate-700 font-medium">
                    {internship.eligibilityCriteria && (
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <span className="font-bold text-[#0B2545] block mb-1">Academic &amp; Student Eligibility:</span>
                        <p className="leading-relaxed">{internship.eligibilityCriteria}</p>
                      </div>
                    )}

                    {internship.educationRequirements && (
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <span className="font-bold text-[#0B2545] block mb-1">Education Requirements:</span>
                        <p className="leading-relaxed">{internship.educationRequirements}</p>
                      </div>
                    )}

                    {internship.experienceRequirements && (
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                        <span className="font-bold text-[#0B2545] block mb-1">Prior Experience / Coursework:</span>
                        <p className="leading-relaxed">{internship.experienceRequirements}</p>
                      </div>
                    )}

                    {internship.preferredQualifications && (
                      <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl text-emerald-900">
                        <span className="font-bold block mb-1">Preferred Qualifications:</span>
                        <p className="leading-relaxed">{internship.preferredQualifications}</p>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            )}

            {/* 5. About SHM Technologies LLP & External Website */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.32, ease: "easeOut" }}
            >
              <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 p-6 sm:p-8 shadow-sm">
                <h3 className="font-montserrat font-extrabold text-xl text-[#0B2545] mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Building size={20} className="text-[#00A8E8]" />
                  About SHM Technologies LLP
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
                  {internship.aboutCompany}
                </p>

                {internship.websiteUrl && (
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <Globe size={15} className="text-[#00A8E8]" />
                      <span>Official Company Website</span>
                    </div>
                    <a 
                      href={internship.websiteUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A8E8] hover:underline"
                    >
                      <span>{internship.websiteUrl}</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                )}
              </Card>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Sticky Quick Action Sidebar (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            
            {/* Quick Action Card: Ready to Apply */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
            >
              <Card hoverGlow={false} sweep={false} className="bg-white border-slate-200 !p-6 sm:!p-7 shadow-lg">
                <div className="flex flex-col space-y-6">
                  {/* 1. Header & Title */}
                  <div>
                    <span className="text-[10px] font-orbitron font-extrabold text-[#00A8E8] uppercase tracking-wider block mb-1">
                      Ready to Apply?
                    </span>
                    <h4 className="font-montserrat font-extrabold text-lg text-[#0B2545] leading-snug">
                      {internship.displayTitle}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
                      Applications are reviewed on a rolling basis. Ensure your contact details and resume are accurate.
                    </p>
                  </div>

                  {/* 2. Key Internship Information List */}
                  <div className="space-y-3 text-xs font-semibold text-slate-700 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Stipend:</span>
                      <span className="font-bold text-[#00A8E8]">{internship.displayStipend}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Duration:</span>
                      <span className="font-bold text-[#0B2545]">{internship.displayDuration}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Mode:</span>
                      <span className="font-bold text-[#0B2545]">{internship.displayMode}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Slots:</span>
                      <span className="font-bold text-slate-700">{internship.displayOpenings} Openings</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Deadline:</span>
                      <span className="font-bold text-slate-700">{internship.displayDeadline}</span>
                    </div>
                  </div>

                  {/* 3. Apply Action Button (Strictly Contained within Card Boundaries) */}
                  <div className="w-full pt-1">
                    {internship.isAvailable ? (
                      <Link to={`/internship/apply/${internship.id}`} className="block w-full">
                        <Button 
                          variant="accent" 
                          size="md" 
                          className="w-full !max-w-full text-xs font-extrabold uppercase tracking-wider !py-3.5 !px-4 shadow-md rounded-xl flex items-center justify-center gap-2 box-border group/btn"
                        >
                          <span>APPLY FOR POSITION</span>
                          <ArrowRight size={14} className="shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    ) : (
                      <Button 
                        variant="secondary" 
                        disabled 
                        size="md"
                        className="w-full !max-w-full text-xs font-bold uppercase tracking-wider !py-3.5 opacity-60 rounded-xl box-border"
                      >
                        Applications Closed
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* AICTE & Compliance Notice */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25, ease: "easeOut" }}
              className="p-5 bg-sky-50/70 border border-[#00A8E8]/20 rounded-2xl space-y-2"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
                <ShieldCheck size={16} className="text-[#00A8E8]" />
                <span>Student Protection Guarantee</span>
              </div>
              <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                SHM Technologies LLP does not collect any registration fees, security deposits, or training charges for internship opportunities.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default InternshipDetailsPage;
