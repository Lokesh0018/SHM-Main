import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  ChevronRight,
  ArrowRight,
  ScanFace,
  MapPin,
  Users,
  CalendarCheck,
  FileSpreadsheet,
  Workflow,
  Award,
  UserPlus,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Lock,
  Cpu,
  Layers,
  Clock,
  Check,
  Activity,
  ArrowLeft,
  Navigation,
  Database,
  KeyRound,
  FileCheck2,
  Smartphone,
  Server,
  X,
  Eye,
  Sliders,
  Briefcase,
  Hospital,
  Factory,
  Globe2,
  Laptop,
  CheckSquare,
  BarChart3,
  TrendingUp,
  FolderTree,
  FileText,
  BadgeCheck,
  ShieldAlert,
  Play
} from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';
import { type ProductData } from '../../data/productsData';

interface HrmsProductViewProps {
  product: ProductData;
}

// Module detail modal definition
interface ModuleDetail {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  workflowSteps: string[];
  icon: typeof Users;
}

const modulesData: ModuleDetail[] = [
  {
    id: 'employee-management',
    number: '01',
    title: 'Employee Management',
    category: 'LIFECYCLE & RECORDS',
    tagline: 'Centralized personnel profiles, documentation vault & organizational structure.',
    description: 'A comprehensive digital master record system for the complete employee journey — managing personal profiles, departmental designations, emergency contacts, secure documents, and lifecycle transitions.',
    keyFeatures: [
      'Digital Employee Profile Vault with document attachments',
      'Department, Designation, and Reporting Manager hierarchy mapping',
      'Work contract status, join dates, and probation tracking',
      'Role-based access permissions tailored for Staff, HR, and Admin'
    ],
    workflowSteps: [
      'Profile Creation & Master Record Entry',
      'Documentation Verification & Vault Storage',
      'Department & Shift Assignment',
      'Continuous Lifecycle & Promotion Updates'
    ],
    icon: Users
  },
  {
    id: 'face-recognition-attendance',
    number: '02',
    title: 'Face Recognition Attendance',
    category: 'HERO ATTENDANCE',
    tagline: 'Touch-free facial verification for rapid punch-in and punch-out.',
    description: 'Transforms employee attendance into a touchless, highly reliable verification experience. Automatically matches facial templates during clock-in to record entry and exit timestamps with zero physical contact.',
    keyFeatures: [
      'Touch-free punch-in and punch-out using standard camera feeds',
      'Automated facial matching against encrypted template records',
      'Zero physical touchpoints eliminating biometric terminal queues',
      'Real-time attendance status synchronization with HR master ledger'
    ],
    workflowSteps: [
      'Employee approaches camera interface on device/terminal',
      'Facial scan performs template feature extraction',
      'Vector matching verifies identity within milliseconds',
      'Timestamp & entry proof logged to daily attendance records'
    ],
    icon: ScanFace
  },
  {
    id: 'geofenced-attendance',
    number: '03',
    title: 'Geo-Fenced Attendance',
    category: 'LOCATION SECURITY',
    tagline: 'Location-verified presence within authorized workplace perimeters.',
    description: 'Validates that clock-in events only occur when employees are physically present inside designated office, plant, or client boundaries using secure GPS coordinates and radius checking.',
    keyFeatures: [
      'Configurable geofence radius per office, branch, or project site',
      'Instant location validation before allowing punch-in/out',
      'Prevents remote off-site proxy clock-in attempts',
      'Supports multi-branch organizations with individual perimeter policies'
    ],
    workflowSteps: [
      'Mobile/web application acquires current GPS coordinates',
      'Coordinate distance calculated against active branch geofence',
      'Perimeter validation confirms inside status',
      'Punch-in accepted and bound with location metadata'
    ],
    icon: MapPin
  },
  {
    id: 'leave-shift-management',
    number: '04',
    title: 'Leave & Shift Management',
    category: 'SCHEDULING & TIME',
    tagline: 'Automated leave requests, balance tracking & multi-shift rosters.',
    description: 'Eliminates scheduling friction with intuitive shift matrices, automated leave request routing, real-time balance calculations, and holiday calendars aligned with company policies.',
    keyFeatures: [
      'Leave balance tracking across Casual, Sick, and Earned leaves',
      'Multi-tier manager approval workflows with email/in-app notifications',
      'Rotating, morning, general, and night shift roster scheduling',
      'Real-time team availability calendar and holiday scheduling'
    ],
    workflowSteps: [
      'Employee submits leave or shift change request',
      'Designated manager receives instant notification',
      'Approval or rejection updates leave balance in real-time',
      'Shift calendar reflects updated coverage automatically'
    ],
    icon: CalendarCheck
  },
  {
    id: 'payroll-payslips',
    number: '05',
    title: 'Payroll & Payslips',
    category: 'COMPENSATION & FINANCE',
    tagline: 'Attendance-backed salary computation & encrypted digital payslips.',
    description: 'Accurately computes monthly payroll by compiling verified attendance logs, working hours, approved leaves, allowances, and statutory deductions into tamper-evident digital payslips.',
    keyFeatures: [
      'Automated salary computation based on verified attendance records',
      'Customizable salary components (Basic, HRA, Allowances, Deductions)',
      '1-Click encrypted digital payslip generation and distribution',
      'Complete historical compensation ledger for financial audit readiness'
    ],
    workflowSteps: [
      'Attendance and leave data compiled at cycle close',
      'Calculation engine computes gross and net salary payouts',
      'HR admin reviews and authorizes final payout batch',
      'Digital payslips generated and made accessible to employees'
    ],
    icon: FileSpreadsheet
  },
  {
    id: 'tasks-workflows',
    number: '06',
    title: 'Tasks & Workflows',
    category: 'OPERATIONS & APPROVALS',
    tagline: 'Structured departmental requests, task assignments & approval chains.',
    description: 'Empowers organizations with structured workflow pipelines for operational requests, asset requisition, document approvals, and cross-departmental task tracking.',
    keyFeatures: [
      'Multi-level approval pipelines with configurable reviewer stages',
      'Operational request tracking (asset requests, certificates, queries)',
      'Departmental task assignment with priority levels and due dates',
      'Real-time status updates and complete action audit history'
    ],
    workflowSteps: [
      'Employee initiates request or task ticket',
      'Request routes automatically through designated approval nodes',
      'Managers review, comment, and grant approvals',
      'Status updates notify all stakeholders upon completion'
    ],
    icon: Workflow
  },
  {
    id: 'performance-appraisals',
    number: '07',
    title: 'Performance & Appraisals',
    category: 'TALENT EVALUATION',
    tagline: 'Objective tracking, structured appraisal cycles & employee reviews.',
    description: 'Enables objective employee evaluations through milestone tracking, periodic performance appraisal reviews, manager feedback matrices, and career progression milestones.',
    keyFeatures: [
      'Goal and KPI tracking with milestone progress indicators',
      'Structured quarterly and annual appraisal review cycles',
      'Manager-employee review questionnaires and rating scales',
      'Merit tracking and career progression documentation'
    ],
    workflowSteps: [
      'Objectives and review criteria defined for evaluation period',
      'Self-evaluation and manager assessment submitted',
      'Performance review meeting conducted with documented feedback',
      'Final ratings recorded to employee talent profile'
    ],
    icon: Award
  },
  {
    id: 'recruitment-onboarding',
    number: '08',
    title: 'Recruitment & Onboarding',
    category: 'TALENT ACQUISITION',
    tagline: 'Job pipeline coordination, applicant stages & paperless onboarding.',
    description: 'Streamlines talent acquisition from requisition creation and applicant stage tracking to interview scheduling and automated paperless new-hire onboarding.',
    keyFeatures: [
      'Job opening creation and applicant pipeline tracking',
      'Interview coordination and structured feedback logging',
      'Digital offer letter issuance and acceptance tracking',
      'Direct conversion of hired candidates into active employee profiles'
    ],
    workflowSteps: [
      'Job opening posted and applicant applications collected',
      'Candidates screened and moved through interview stages',
      'Offer extended upon selection confirmation',
      'New hire completes digital onboarding and profile vault setup'
    ],
    icon: UserPlus
  }
];

export function HrmsProductView({ product }: HrmsProductViewProps) {
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState<ModuleDetail | null>(null);
  
  // Interactive Workflow state with autoplay (3.5s)
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);
  const [isWorkflowHovered, setIsWorkflowHovered] = useState(false);
  const workflowTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Autoplay Workflow cycle
  useEffect(() => {
    if (isWorkflowHovered) {
      if (workflowTimerRef.current) clearInterval(workflowTimerRef.current);
      return;
    }

    workflowTimerRef.current = setInterval(() => {
      setActiveWorkflowIndex((prev) => (prev + 1) % 5);
    }, 3500);

    return () => {
      if (workflowTimerRef.current) clearInterval(workflowTimerRef.current);
    };
  }, [isWorkflowHovered]);

  // Handle ESC key for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedModule(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full flex flex-col pt-16 sm:pt-20 bg-[#f8fafc] dark:bg-[#030812] transition-colors duration-300 overflow-hidden text-left">
      
      {/* ========================================================================= */}
      {/* 1. CINEMATIC HERO SECTION                                                 */}
      {/* ========================================================================= */}
      <section className="relative min-h-[660px] lg:min-h-[740px] flex items-center justify-center overflow-hidden py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#030914] via-[#051428] to-[#040e1f]">
        
        {/* Layered Technical Background */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] rounded-full bg-[radial-gradient(circle,_rgba(0,168,232,0.18)_0%,_rgba(63,169,221,0.06)_45%,_transparent_75%)] blur-[120px]" />
          <div className="absolute -top-20 -left-20 w-[450px] h-[450px] rounded-full bg-[#00A8E8]/10 blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#0284c7]/12 blur-[150px]" />

          {/* Technical Grid Overlay */}
          <div 
            className="absolute inset-0 opacity-[0.08] dark:opacity-[0.14]"
            style={{
              backgroundImage: `linear-gradient(to right, #00A8E8 1px, transparent 1px), linear-gradient(to bottom, #00A8E8 1px, transparent 1px)`,
              backgroundSize: '48px 48px'
            }}
          />

          {/* Floating Subtle Ambient Signals */}
          <motion.div
            animate={{ y: [0, -12, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-24 left-[12%] w-2 h-2 rounded-full bg-[#00A8E8] shadow-[0_0_12px_#00A8E8]"
          />
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute top-48 right-[15%] w-2.5 h-2.5 rounded-full bg-[#38bdf8] shadow-[0_0_15px_#38bdf8]"
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-6 sm:mb-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-orbitron font-bold uppercase tracking-wider text-[#38bdf8] hover:text-white transition-colors group px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1" />
              <span>Back to Products</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Header & Copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Product Badge */}
              <div className="inline-flex items-center gap-2.5 mb-5 px-3.5 py-1.5 rounded-full bg-[#00A8E8]/15 border border-[#00A8E8]/35 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#00A8E8] animate-pulse" />
                <span className="font-orbitron font-extrabold text-[11px] tracking-widest text-[#38bdf8] uppercase">
                  SHM HRMS
                </span>
                <span className="text-white/40">|</span>
                <span className="font-mono text-[10.5px] font-bold text-slate-300 uppercase tracking-wider">
                  Enterprise Workforce Platform
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold font-montserrat tracking-tight text-white mb-5 leading-[1.12]">
                Manage People. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38bdf8] via-[#00A8E8] to-[#60a5fa]">
                  Simplify Work.
                </span> <br />
                Build a Stronger Tomorrow.
              </h1>

              {/* Supporting Copy */}
              <p className="text-sm sm:text-base md:text-[17px] text-slate-200 leading-relaxed font-normal mb-8 max-w-xl">
                A modern HRMS platform built around employee operations, attendance, workforce workflows and organizational management.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center mb-9">
                <button
                  onClick={() => navigate('/contact')}
                  className="group cursor-pointer px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#00b4f0] hover:to-[#0369a1] shadow-[0_4px_25px_rgba(0,168,232,0.4)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5"
                >
                  <span>Get Free Consultation</span>
                  <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <a
                  href="#modules"
                  className="px-7 py-4 rounded-full text-xs sm:text-sm font-bold font-orbitron uppercase tracking-wider text-slate-200 hover:text-white border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10"
                >
                  Explore Modules
                </a>
              </div>

              {/* 3 Capability Signals */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full pt-6 border-t border-white/12">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <ScanFace size={15} className="text-[#38bdf8]" />
                    <span className="font-orbitron font-extrabold text-[10.5px] text-white tracking-wider uppercase">
                      01 Face Attendance
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-300 font-normal leading-tight">
                    Secure Punch-In / Punch-Out
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={15} className="text-[#38bdf8]" />
                    <span className="font-orbitron font-extrabold text-[10.5px] text-white tracking-wider uppercase">
                      02 Geo-Fenced
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-300 font-normal leading-tight">
                    Location-Verified Presence
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <Workflow size={15} className="text-[#38bdf8]" />
                    <span className="font-orbitron font-extrabold text-[10.5px] text-white tracking-wider uppercase">
                      03 HR Workflows
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-300 font-normal leading-tight">
                    Connected Employee Ops
                  </p>
                </div>
              </div>

            </div>

            {/* Right Side: Product Showcase with Floating UI Indicators */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="relative w-full max-w-[430px]">
                
                {/* Floating UI Card 1: Face Verified */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute -top-4 -right-3 sm:-right-6 z-20 px-3.5 py-2.5 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-emerald-500/40 shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5 text-left"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                    <ScanFace size={15} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-orbitron font-extrabold text-emerald-400 uppercase tracking-wider">
                        Face Verified
                      </span>
                      <Check size={11} className="text-emerald-400" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 font-medium block leading-none mt-0.5">
                      Punch-In • 09:12 AM
                    </span>
                  </div>
                </motion.div>

                {/* Floating UI Card 2: Geo Verified */}
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="absolute -bottom-4 -left-3 sm:-left-6 z-20 px-3.5 py-2.5 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-[#00A8E8]/40 shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5 text-left"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#00A8E8]/20 border border-[#00A8E8]/40 flex items-center justify-center text-[#38bdf8] shrink-0">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] font-orbitron font-extrabold text-[#38bdf8] uppercase tracking-wider">
                        Geo Verified
                      </span>
                      <Check size={11} className="text-[#38bdf8]" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-300 font-medium block leading-none mt-0.5">
                      Office Zone Premises
                    </span>
                  </div>
                </motion.div>

                {/* Product Poster Frame */}
                <div className="rounded-3xl bg-slate-950/90 border border-white/20 shadow-[0_30px_70px_rgba(0,0,0,0.7),0_0_45px_rgba(0,168,232,0.22)] overflow-hidden p-2.5 sm:p-3 relative group">
                  <div className="relative w-full rounded-2xl overflow-hidden bg-[#040c17] flex items-center justify-center">
                    <img
                      src={product.heroImage}
                      alt="SHM HRMS Official Product Poster"
                      className="w-full h-auto max-h-[570px] object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PRODUCT ECOSYSTEM — 3 HERO MODULES + COMPACT INTERACTIVE MODULES        */}
      {/* ========================================================================= */}
      <section id="modules" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#f8fbfe] dark:bg-[#040a14] scroll-mt-20">
        <div className="max-w-7xl mx-auto w-full text-left">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase">
                Product Ecosystem
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3 font-montserrat">
              Everything Your Workforce Needs. <br className="hidden sm:inline" />
              <span className="text-[#00A8E8]">Connected in One System.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              From employee records and attendance to payroll, workflows and recruitment, SHM HRMS connects the everyday operations of your workforce.
            </p>
          </div>

          {/* 3 PRIMARY HERO FEATURE MODULES */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-10">
            
            {/* HERO MODULE A: EMPLOYEE MANAGEMENT */}
            <SpotlightCard
              maxTilt={2}
              spotlightColor="rgba(0, 168, 232, 0.16)"
              className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#07111e] border border-slate-200/90 dark:border-white/10 shadow-sm flex flex-col justify-between cursor-pointer hover:border-[#00A8E8]/50 transition-all duration-300"
              onClick={() => setSelectedModule(modulesData[0])}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center">
                    <Users size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-orbitron font-bold text-[10px]">
                    01 / LIFECYCLE
                  </span>
                </div>

                <h3 className="text-xl font-bold font-montserrat text-[#0B2545] dark:text-white mb-2">
                  Employee Management
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5">
                  Centralized employee profile records, encrypted document vault, designation hierarchies, and lifecycle tracking.
                </p>
              </div>

              {/* Realistic UI Mockup: Profile & Org Hierarchy */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                <div className="flex items-center gap-3 pb-3 mb-3 border-b border-slate-200/60 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00A8E8] to-[#38bdf8] text-white font-bold text-xs flex items-center justify-center font-orbitron shadow-xs">
                    SHM
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0B2545] dark:text-white truncate">
                        Employee Profile Record
                      </span>
                      <span className="text-[9.5px] font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        ACTIVE
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                      Software Engineering • Full-Time
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700">
                    <span className="text-slate-400 block text-[9.5px]">Hierarchy Role</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Staff / Associate</span>
                  </div>
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700">
                    <span className="text-slate-400 block text-[9.5px]">Document Vault</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">Verified</span>
                  </div>
                </div>

                <div className="mt-3 pt-2 text-[10px] font-orbitron font-bold text-[#00A8E8] flex items-center justify-between">
                  <span>Explore Hierarchy &amp; Profile Vault</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </SpotlightCard>

            {/* HERO MODULE B: FACE RECOGNITION ATTENDANCE */}
            <SpotlightCard
              maxTilt={2}
              spotlightColor="rgba(0, 168, 232, 0.2)"
              className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-sky-50/60 dark:from-[#07111e] dark:via-[#06101d] dark:to-[#081a2e] border border-[#00A8E8]/40 shadow-sm flex flex-col justify-between cursor-pointer hover:border-[#00A8E8] transition-all duration-300"
              onClick={() => setSelectedModule(modulesData[1])}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center shadow-xs">
                    <ScanFace size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#00A8E8]/15 text-[#00A8E8] font-orbitron font-extrabold text-[10px] uppercase">
                    HERO MODULE
                  </span>
                </div>

                <h3 className="text-xl font-bold font-montserrat text-[#0B2545] dark:text-white mb-2">
                  Face Recognition Attendance
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5">
                  Touch-free camera verification for rapid punch-in and punch-out with verified attendance timestamp logging.
                </p>
              </div>

              {/* Interactive Face Scanner Frame UI */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-[#00A8E8]/30 relative overflow-hidden text-center">
                <div className="relative w-28 h-28 mx-auto rounded-xl border border-dashed border-[#00A8E8]/40 bg-[#00A8E8]/5 flex items-center justify-center p-2 mb-2.5">
                  {/* Scanner Corners */}
                  <span className="absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00A8E8]" />
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00A8E8]" />
                  <span className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#00A8E8]" />
                  <span className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00A8E8]" />
                  
                  <ScanFace size={42} className="text-[#38bdf8]" />
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                    <Check size={12} />
                    <span>FACE VERIFIED</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[10.5px] font-mono">
                    Punch-In • 09:12 AM
                  </span>
                </div>

                <div className="mt-3 pt-2 text-[10px] font-orbitron font-bold text-[#00A8E8] flex items-center justify-between">
                  <span>View Attendance Mechanism</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </SpotlightCard>

            {/* HERO MODULE C: GEO-FENCED ATTENDANCE */}
            <SpotlightCard
              maxTilt={2}
              spotlightColor="rgba(0, 168, 232, 0.2)"
              className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-sky-50/60 dark:from-[#07111e] dark:via-[#06101d] dark:to-[#081a2e] border border-[#00A8E8]/40 shadow-sm flex flex-col justify-between cursor-pointer hover:border-[#00A8E8] transition-all duration-300"
              onClick={() => setSelectedModule(modulesData[2])}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#00A8E8]/15 text-[#00A8E8] flex items-center justify-center">
                    <MapPin size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#00A8E8]/15 text-[#00A8E8] font-orbitron font-extrabold text-[10px] uppercase">
                    GEO BOUNDARY
                  </span>
                </div>

                <h3 className="text-xl font-bold font-montserrat text-[#0B2545] dark:text-white mb-2">
                  Geo-Fenced Attendance
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5">
                  Location-verified attendance validating physical presence within authorized workplace perimeters before logging.
                </p>
              </div>

              {/* Minimal Radar Map Boundary UI */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-[#00A8E8]/30 relative overflow-hidden text-center">
                <div className="relative w-28 h-28 mx-auto rounded-full border border-[#00A8E8]/40 bg-[#00A8E8]/5 flex items-center justify-center mb-2.5">
                  <div className="w-18 h-18 rounded-full border border-dashed border-[#38bdf8]/60 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[#00A8E8] shadow-[0_0_14px_#00A8E8] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00A8E8]/20 text-[#38bdf8] text-xs font-mono font-bold">
                    <Navigation size={12} />
                    <span>LOCATION VERIFIED</span>
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[10.5px] font-mono">
                    Inside Boundary
                  </span>
                </div>

                <div className="mt-3 pt-2 text-[10px] font-orbitron font-bold text-[#00A8E8] flex items-center justify-between">
                  <span>View Perimeter Validation</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            </SpotlightCard>

          </div>

          {/* 5 COMPACT INTERACTIVE SECONDARY MODULES (Different Micro-Interactions) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* 04. Leave & Shift */}
            <div
              onClick={() => setSelectedModule(modulesData[3])}
              className="p-5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <CalendarCheck size={18} />
                </div>
                <h4 className="text-sm font-bold font-montserrat text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors">
                  Leave &amp; Shift Management
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  Shift matrices, rotation schedules and automated leave balances.
                </p>
              </div>

              {/* Micro UI: Shift Roster Pill */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Shift A/B/C</span>
                  <span className="text-emerald-500 font-bold">Auto-Sync</span>
                </div>
              </div>
            </div>

            {/* 05. Payroll & Payslips */}
            <div
              onClick={() => setSelectedModule(modulesData[4])}
              className="p-5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <FileSpreadsheet size={18} />
                </div>
                <h4 className="text-sm font-bold font-montserrat text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors">
                  Payroll &amp; Payslips
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  Attendance-driven salary calculations and encrypted digital payslips.
                </p>
              </div>

              {/* Micro UI: Payslip Pill */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">1-Click PDF</span>
                  <span className="text-[#00A8E8] font-bold">Encrypted</span>
                </div>
              </div>
            </div>

            {/* 06. Tasks & Workflows */}
            <div
              onClick={() => setSelectedModule(modulesData[5])}
              className="p-5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Workflow size={18} />
                </div>
                <h4 className="text-sm font-bold font-montserrat text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors">
                  Tasks &amp; Workflows
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  Multi-tier approval pipelines and operational ticket assignments.
                </p>
              </div>

              {/* Micro UI: Pipeline node */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Approvals</span>
                  <span className="text-emerald-500 font-bold">Connected</span>
                </div>
              </div>
            </div>

            {/* 07. Performance & Appraisals */}
            <div
              onClick={() => setSelectedModule(modulesData[6])}
              className="p-5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Award size={18} />
                </div>
                <h4 className="text-sm font-bold font-montserrat text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors">
                  Performance &amp; Appraisals
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  Objective reviews, appraisal questionnaires and workforce growth feedback.
                </p>
              </div>

              {/* Micro UI: Milestone Score */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Appraisals</span>
                  <span className="text-[#00A8E8] font-bold">Quarterly</span>
                </div>
              </div>
            </div>

            {/* 08. Recruitment & Onboarding */}
            <div
              onClick={() => setSelectedModule(modulesData[7])}
              className="p-5 rounded-2xl bg-white dark:bg-[#07111e] border border-slate-200/80 dark:border-white/10 hover:border-[#00A8E8]/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <UserPlus size={18} />
                </div>
                <h4 className="text-sm font-bold font-montserrat text-[#0B2545] dark:text-white mb-1 group-hover:text-[#00A8E8] transition-colors">
                  Recruitment &amp; Onboarding
                </h4>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  Candidate pipeline tracking and paperless digital new-hire onboarding.
                </p>
              </div>

              {/* Micro UI: Pipeline Tracker */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Pipeline</span>
                  <span className="text-emerald-500 font-bold">Paperless</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. HOW SHM HRMS WORKS — CENTRAL ANIMATED PRODUCT WORKFLOW                */}
      {/* ========================================================================= */}
      <section 
        className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#edf5fc] via-[#f0f7ff] to-[#f8fafc] dark:from-[#050f1d] dark:via-[#071322] dark:to-[#040a14] border-y border-slate-200/80 dark:border-white/10"
        onMouseEnter={() => setIsWorkflowHovered(true)}
        onMouseLeave={() => setIsWorkflowHovered(false)}
      >
        <div className="max-w-7xl mx-auto w-full text-left">
          
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase">
                Interactive Operational Lifecycle
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3 font-montserrat">
              HOW SHM HRMS WORKS
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
              From attendance to payroll, SHM HRMS connects the everyday processes your organization manages.
            </p>
          </div>

          {/* Interactive Stepper Navigation + Live Dynamic Screen Container */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Stepper List (Desktop & Tablet) */}
            <div className="lg:col-span-5 space-y-3">
              {product.howItWorks.map((step, idx) => {
                const isActive = activeWorkflowIndex === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveWorkflowIndex(idx)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                      isActive
                        ? 'bg-white dark:bg-[#07162c] border-[#00A8E8] shadow-md shadow-[#00A8E8]/10 translate-x-1.5'
                        : 'bg-white/60 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-800 hover:border-[#00A8E8]/40'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl font-orbitron font-extrabold text-xs flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#00A8E8] text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {step.step}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`text-sm sm:text-base font-bold font-montserrat transition-colors ${
                          isActive ? 'text-[#00A8E8] dark:text-[#38bdf8]' : 'text-[#0B2545] dark:text-white'
                        }`}>
                          {step.title}
                        </h4>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#00A8E8] animate-ping" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Interactive Simulated Live UI Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-slate-950 border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_35px_rgba(0,168,232,0.18)] p-5 sm:p-7 relative overflow-hidden min-h-[380px] flex flex-col justify-between text-left">
                
                {/* Mock Window Top Bar */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      SHM HRMS / Live Process Stage 0{activeWorkflowIndex + 1}
                    </span>
                  </div>
                  <span className="px-3 py-0.5 rounded-full bg-[#00A8E8]/20 text-[#38bdf8] text-[10px] font-mono font-bold uppercase">
                    ACTIVE STAGE
                  </span>
                </div>

                {/* Dynamic Screen Representation Based on Active Stage */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWorkflowIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col justify-center"
                  >
                    {activeWorkflowIndex === 0 && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Users size={24} className="text-[#38bdf8]" />
                            <div>
                              <span className="text-sm font-bold text-white block">Employee Workspace Access</span>
                              <span className="text-xs text-slate-400 font-mono">Role: Staff / Associate • Single Sign-On</span>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">AUTHENTICATED</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-center text-xs">
                          <div className="p-3 rounded-lg bg-slate-900/80 border border-white/5">
                            <span className="text-slate-400 block text-[10px]">Dashboard</span>
                            <span className="text-white font-bold">Personalized</span>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/80 border border-white/5">
                            <span className="text-slate-400 block text-[10px]">Shift</span>
                            <span className="text-white font-bold">General (09-06)</span>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/80 border border-white/5">
                            <span className="text-slate-400 block text-[10px]">Vault Status</span>
                            <span className="text-emerald-400 font-bold">Active</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 1 && (
                      <div className="space-y-4 text-center">
                        <div className="w-24 h-24 mx-auto rounded-2xl border-2 border-[#00A8E8] bg-[#00A8E8]/10 flex items-center justify-center relative">
                          <ScanFace size={44} className="text-[#38bdf8]" />
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-white block">Face Recognition Verified</span>
                          <span className="text-xs text-emerald-400 font-mono">Punch-In Event Logged • 09:12 AM</span>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 2 && (
                      <div className="space-y-4 text-center">
                        <div className="w-24 h-24 mx-auto rounded-full border-2 border-dashed border-[#00A8E8] bg-[#00A8E8]/10 flex items-center justify-center">
                          <MapPin size={36} className="text-[#38bdf8] animate-bounce" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-white block">Geofence Boundary Verified</span>
                          <span className="text-xs text-emerald-400 font-mono">Inside Office Zone (Radius 200m)</span>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 3 && (
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <CalendarCheck size={16} className="text-[#00A8E8]" />
                            <span className="text-white font-medium">Leave Request • Casual Leave</span>
                          </div>
                          <span className="text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded">APPROVED</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Workflow size={16} className="text-[#00A8E8]" />
                            <span className="text-white font-medium">Asset Requisition Ticket</span>
                          </div>
                          <span className="text-[#38bdf8] font-mono font-bold bg-[#00A8E8]/10 px-2 py-0.5 rounded">IN REVIEW</span>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 4 && (
                      <div className="space-y-3">
                        <div className="p-3.5 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-between text-xs">
                          <div>
                            <span className="text-white font-bold block">Payroll &amp; Payslip Ledger</span>
                            <span className="text-slate-400 font-mono text-[10.5px]">Attendance Synced • Deductions Calculated</span>
                          </div>
                          <span className="text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded">PROCESSED</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs">
                          <span className="text-slate-300">Digital Payslip PDF</span>
                          <span className="text-[#00A8E8] font-mono font-bold">READY TO DOWNLOAD</span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Step Indicator Bar */}
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Cycle auto-progresses every 3.5s (Hover to pause)</span>
                  <span className="text-[#00A8E8] font-bold">Step {activeWorkflowIndex + 1} of 5</span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. BUILT AROUND YOUR WORKFORCE — 4 CONTEXT SHOWCASES                      */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#040a14]">
        <div className="max-w-7xl mx-auto w-full text-left">
          
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3">
              <Building2 size={16} className="text-[#00A8E8]" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase">
                Organizational Contexts
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#0B2545] dark:text-white mb-3 font-montserrat">
              BUILT AROUND YOUR WORKFORCE
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
              SHM HRMS can be configured around the way different organizations manage people, attendance and workforce operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Context 1: Corporate */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-4">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-base font-bold font-montserrat text-[#0B2545] dark:text-white mb-1.5">
                  Enterprise &amp; Corporate
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Multi-department structures, role-based workflows, automated leave policies, and management hierarchy.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-[10.5px] font-mono text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                Department &amp; Approval Matrix
              </div>
            </div>

            {/* Context 2: Manufacturing */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-4">
                  <Factory size={20} />
                </div>
                <h3 className="text-base font-bold font-montserrat text-[#0B2545] dark:text-white mb-1.5">
                  Manufacturing &amp; Plants
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  High-throughput shift rosters, facial punch-in verification, and overtime duration tracking.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-[10.5px] font-mono text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                Multi-Shift Rosters &amp; Overtime
              </div>
            </div>

            {/* Context 3: Healthcare */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-4">
                  <Hospital size={20} />
                </div>
                <h3 className="text-base font-bold font-montserrat text-[#0B2545] dark:text-white mb-1.5">
                  Healthcare &amp; Clinics
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  24/7 rotational staff scheduling, emergency shift swaps, department compliance and attendance continuity.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-[10.5px] font-mono text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                24/7 Coverage &amp; Shift Swaps
              </div>
            </div>

            {/* Context 4: Distributed Teams */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#00A8E8]/10 text-[#00A8E8] flex items-center justify-center mb-4">
                  <Globe2 size={20} />
                </div>
                <h3 className="text-base font-bold font-montserrat text-[#0B2545] dark:text-white mb-1.5">
                  Distributed &amp; Multi-Branch
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Multi-site geofence perimeters, mobile clock-in, and centralized administrative oversight.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-[10.5px] font-mono text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                Multi-Site Geofences &amp; Mobile
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. SECURITY & ACCESS CONTROL — ARCHITECTURAL VISUALIZATION                */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#030914] via-[#051326] to-[#040e1f] text-white">
        <div className="max-w-7xl mx-auto w-full text-left">
          
          <div className="max-w-3xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#00A8E8]/15 border border-[#00A8E8]/30">
              <ShieldCheck size={15} className="text-[#38bdf8]" />
              <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#38bdf8] uppercase">
                Architecture &amp; Governance
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-3 font-montserrat">
              SECURITY &amp; ACCESS CONTROL
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium">
              Security controls built directly into the HRMS architecture and workforce workflows.
            </p>
          </div>

          {/* Connected Architecture Flow Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.techHighlights.map((tech, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#00A8E8]/50 transition-colors flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#00A8E8]/20 text-[#38bdf8] flex items-center justify-center shrink-0 mt-0.5">
                  <Lock size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold font-montserrat text-white mb-1">
                    {tech}
                  </h3>
                  <p className="text-xs text-slate-300 leading-normal">
                    Verified governance standard integrated within the active SHM HRMS application suite.
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. SINGLE STRONG HIGH-CONTRAST FINAL CTA                                  */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#030914] via-[#04162b] to-[#030914] relative overflow-hidden border-t border-white/10 text-center">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-[#00A8E8]/15 blur-[120px]" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#38bdf8] uppercase block mb-3">
            Deploy in Your Environment
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-montserrat tracking-tight text-white mb-5 leading-tight">
            READY TO MODERNIZE YOUR <br />
            <span className="text-[#00A8E8]">HR OPERATIONS?</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto font-normal mb-8 leading-relaxed">
            Explore how SHM HRMS can fit your organization&apos;s workforce and attendance workflows.
          </p>

          <button
            onClick={() => navigate('/contact')}
            className="group cursor-pointer px-9 py-4 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#00b4f0] hover:to-[#0369a1] shadow-[0_4px_30px_rgba(0,168,232,0.45)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 inline-flex items-center justify-center gap-2.5"
          >
            <span>Get Free Consultation</span>
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. INTERACTIVE MODULE EXPANSION MODAL                                     */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedModule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#071322] border border-slate-200 dark:border-white/15 shadow-2xl p-6 sm:p-8 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedModule(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 hover:text-[#0B2545] dark:hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-2.5 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#00A8E8]/10 text-[#00A8E8] text-[10px] font-orbitron font-extrabold uppercase">
                  {selectedModule.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  MODULE {selectedModule.number}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-montserrat text-[#0B2545] dark:text-white mb-2">
                {selectedModule.title}
              </h3>

              <p className="text-sm font-semibold text-[#00A8E8] mb-4">
                {selectedModule.tagline}
              </p>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                {selectedModule.description}
              </p>

              {/* Key Capabilities */}
              <div className="mb-6">
                <h4 className="text-xs font-orbitron font-extrabold uppercase tracking-wider text-[#0B2545] dark:text-slate-200 mb-3">
                  Core Capabilities
                </h4>
                <div className="space-y-2">
                  {selectedModule.keyFeatures.map((feat, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/70 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 size={15} className="text-[#00A8E8] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operational Workflow Steps */}
              <div className="mb-8">
                <h4 className="text-xs font-orbitron font-extrabold uppercase tracking-wider text-[#0B2545] dark:text-slate-200 mb-3">
                  Operational Execution Steps
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedModule.workflowSteps.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800"
                    >
                      <span className="text-[10px] font-mono text-[#00A8E8] font-bold block mb-1">
                        STEP 0{sIdx + 1}
                      </span>
                      <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Consultation CTA */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Ready to deploy {selectedModule.title}?
                </span>
                <button
                  onClick={() => {
                    setSelectedModule(null);
                    navigate('/contact');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#00A8E8] hover:bg-[#0092ca] text-white text-xs font-orbitron font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 shadow-md shadow-[#00A8E8]/20"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={13} />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
