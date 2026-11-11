import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  ChevronRight,
  ArrowRight,
  ScanFace,
  Camera,
  Users,
  CalendarCheck,
  FileSpreadsheet,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Clock,
  Check,
  Activity,
  ArrowLeft,
  Database,
  KeyRound,
  Server,
  Eye,
  Sliders,
  Send,
  Trash2,
  HardDrive,
  Laptop,
  FileText,
  UserCheck,
  Mail,
  MessageSquare
} from 'lucide-react';
import { type ProductData } from '../../data/productsData';

interface AiCctvProductViewProps {
  product: ProductData;
}

export function AiCctvProductView({ product }: AiCctvProductViewProps) {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const workflowSteps = [
    {
      step: '01',
      title: 'Register Once',
      subtitle: 'One-time onboarding in under a minute',
      description: 'An admin adds each employee and captures a few photos of their face from the dashboard. That takes about a minute per person, and it is the only setup each employee ever needs.',
      icon: UserCheck,
      tag: 'FAST ENROLLMENT'
    },
    {
      step: '02',
      title: 'Cameras Watch Entrance & Exit',
      subtitle: 'Seamless integration with existing IP cameras',
      description: 'Standard IP/CCTV cameras connected over your existing network monitor workplace entryways. Nothing special is mounted on the wall and nothing is worn by staff.',
      icon: Camera,
      tag: 'ZERO HARDWARE UPGRADE'
    },
    {
      step: '03',
      title: 'AI Recognises Faces in Real Time',
      subtitle: 'Millisecond edge neural inference',
      description: 'When someone walks past, the system compares the face against registered employees and identifies them in a fraction of a second without requiring them to stop.',
      icon: ScanFace,
      tag: 'TOUCH-FREE VISION'
    },
    {
      step: '04',
      title: 'Attendance Recorded Automatically',
      subtitle: 'Instant timestamp & policy validation',
      description: 'The arrival is stamped with the exact time, tagged on-time, late or absent according to your own office rules, and a photo is saved as proof.',
      icon: Clock,
      tag: 'AUDITABLE EVIDENCE'
    },
    {
      step: '05',
      title: 'Everyone Sees It Immediately',
      subtitle: 'Live dashboard, employee email & payroll sync',
      description: 'The live dashboard updates, the employee gets an email confirming they have been marked present, and the record is immediately ready for payroll export.',
      icon: Activity,
      tag: 'INSTANT VISIBILITY'
    }
  ];

  const whatYouGetFeatures = [
    {
      id: 'dashboard',
      title: 'Live Dashboard',
      subtitle: 'Real-time office presence telemetry',
      description: 'Who is in right now, who is late, who has not arrived — updating as it happens across all connected entryways.',
      icon: Activity,
      highlight: 'Live Presence'
    },
    {
      id: 'attendance',
      title: 'Daily Attendance',
      subtitle: 'Audit-proof timestamped logs',
      description: 'A clean day-by-day record per employee, with the verified proof photo attached for complete accountability.',
      icon: CalendarCheck,
      highlight: 'Attached Proof'
    },
    {
      id: 'reports',
      title: 'Reports',
      subtitle: 'One-click spreadsheet export',
      description: 'Pick any date range and download a clean spreadsheet, formatted and immediately ready for payroll ingestion.',
      icon: FileSpreadsheet,
      highlight: 'Payroll Ready'
    },
    {
      id: 'rules',
      title: 'Your Own Timing Rules',
      subtitle: 'Custom workplace schedules',
      description: 'You set what counts as on time, late and absent, along with the required hours of a full day.',
      icon: Sliders,
      highlight: 'Grace Periods'
    },
    {
      id: 'camera',
      title: 'Live Camera View',
      subtitle: 'Integrated surveillance feeds',
      description: 'Watch any connected camera directly from the centralized dashboard with active AI detection bounding boxes.',
      icon: Camera,
      highlight: 'Unified Stream'
    },
    {
      id: 'email',
      title: 'Email Notifications',
      subtitle: 'Instant arrival confirmation',
      description: 'Employees are told the moment they are marked present, and get their own daily record at the end of the day.',
      icon: Mail,
      highlight: 'Staff Email'
    },
    {
      id: 'telegram',
      title: 'Telegram Alerts',
      subtitle: 'Executive push notifications',
      description: 'Security alerts and an end-of-shift summary pushed directly to your phone via Telegram bot integration.',
      icon: Send,
      highlight: 'Phone Push'
    }
  ];

  const capabilities = [
    {
      icon: ScanFace,
      title: 'Touch-Free Face Recognition',
      description: 'High-accuracy neural recognition enabling natural, queue-free entry without physical biometric touchpoints.'
    },
    {
      icon: Camera,
      title: 'Automatic Entry & Exit Tracking',
      description: 'Continuous monitoring across building checkpoints that logs entry, exit, and transition timestamps.'
    },
    {
      icon: Clock,
      title: 'Working-Hours Calculation',
      description: 'Automated shift and overtime duration calculation synchronized directly with enterprise timing rules.'
    },
    {
      icon: CheckCircle2,
      title: 'Live Dashboard & Photo Proof',
      description: 'Real-time telemetry dashboard providing verified photo proof, attendance verification, and instant audit trails.'
    },
    {
      icon: Server,
      title: 'Existing IP/CCTV Camera Compatibility',
      description: 'Connects to standard IP/RTSP surveillance streams, turning existing camera hardware into smart attendance nodes.'
    },
    {
      icon: FileSpreadsheet,
      title: 'Attendance Reports',
      description: 'Generate customizable date-range attendance reports ready for spreadsheet processing and payroll integration.'
    },
    {
      icon: Sliders,
      title: 'Custom Timing Rules',
      description: 'Define organizational schedules, grace periods, late thresholds, and minimum hours for half-day or full-day shifts.'
    },
    {
      icon: Mail,
      title: 'Email Notifications',
      description: 'Automated confirmation emails sent to employees upon arrival and end-of-day attendance summary reports.'
    },
    {
      icon: MessageSquare,
      title: 'Telegram Alerts',
      description: 'Instant security event alerts, camera connectivity warnings, and end-of-shift executive summaries delivered to phones.'
    }
  ];

  const userRoles = [
    {
      role: 'SUPER ADMIN',
      badge: 'PROVIDER CONTROL',
      title: "System Owner's Control Room",
      description: 'The system owner control room managing multiple client companies from one central interface, with each client company completely isolated and sealed off from the others.',
      icon: ShieldCheck,
      color: 'from-[#0B2545] to-[#040c17]',
      accentColor: 'text-[#38bdf8]',
      borderColor: 'border-[#00A8E8]/40',
      bullets: [
        'Multi-company client tenant isolation',
        'System-level license and deployment management',
        'Hardware health & inference diagnostics',
        'Encrypted master administrative controls'
      ]
    },
    {
      role: 'ADMIN',
      badge: 'OFFICE MANAGER',
      title: "Client Office Operations Manager",
      description: 'The office manager who manages employees, connects cameras, configures timing rules, runs payroll reports, and controls local security permissions.',
      icon: Users,
      color: 'from-[#07192f] to-[#0B2545]',
      accentColor: 'text-[#00A8E8]',
      borderColor: 'border-[#00A8E8]/30',
      bullets: [
        'Add and manage employee facial records',
        'Configure IP/CCTV camera RTSP feeds',
        'Set custom work hours, late & grace rules',
        'Generate and download payroll spreadsheets'
      ]
    },
    {
      role: 'HR / SUPERVISOR',
      badge: 'VIEW-ONLY AUDITOR',
      title: "Attendance & Compliance Auditor",
      description: 'A view-only operational role. Sees real-time attendance, monitors daily punctuality, and pulls reports, but cannot alter camera feeds or system configuration.',
      icon: Eye,
      color: 'from-[#08182b] to-[#040d18]',
      accentColor: 'text-[#38bdf8]',
      borderColor: 'border-white/15',
      bullets: [
        'Live workforce present/absent monitor',
        'Verify employee timestamped proof photos',
        'Pull date-range department attendance logs',
        'Zero permission to modify camera or rule settings'
      ]
    },
    {
      role: 'EMPLOYEES',
      badge: 'ZERO EFFORT',
      title: "Seamless Everyday Staff Experience",
      description: 'Employees do nothing at all. They simply walk in through the door naturally, and receive their attendance confirmation and daily summary by email.',
      icon: UserCheck,
      color: 'from-[#0a1f3a] to-[#061224]',
      accentColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30',
      bullets: [
        'No cards, no fingerprint sensors, no phone apps',
        'Queue-free walk-through morning entry',
        'Instant email confirmation upon punch-in',
        'End-of-day personal work-hour summary'
      ]
    }
  ];

  const securityGuarantees = [
    {
      title: 'Nothing Goes to the Internet',
      description: 'The software, database, and AI computer vision engine all run on the local office computer. Face biometric data never leaves your physical premises.',
      icon: Lock
    },
    {
      title: 'Proof Photos Delete Themselves',
      description: 'You configure exactly how long proof photos are stored. Once the retention period lapses, the system automatically purges them permanently.',
      icon: Trash2
    },
    {
      title: 'Only Approved Devices Can Log In',
      description: 'A new computer or phone must be explicitly authorized with a one-time cryptographic approval key before it can access the management dashboard.',
      icon: KeyRound
    },
    {
      title: 'Every Action Is Logged',
      description: 'A tamper-resistant audit trail permanently records who modified settings, enrolled staff, or generated reports with exact timestamps.',
      icon: FileText
    },
    {
      title: 'Delete Means Delete',
      description: 'Removing an employee wipes their face templates outright from local storage. Removing a client company wipes all associated data permanently.',
      icon: Database
    }
  ];

  const techRequirements = [
    {
      title: 'Computer',
      subtitle: 'Host workstation',
      spec: 'One Windows 10 or 11 PC (64-bit)',
      requirement: 'NVIDIA graphics card with 4 GB VRAM or more',
      icon: Laptop,
      badge: 'HOST SYSTEM'
    },
    {
      title: 'Cameras',
      subtitle: 'Video feed source',
      spec: 'Standard IP / CCTV cameras',
      requirement: 'Connected to the same local network (LAN / RTSP)',
      icon: Camera,
      badge: 'NETWORK CAMERAS'
    },
    {
      title: 'Internet',
      subtitle: 'Network connectivity',
      spec: 'Not required for attendance',
      requirement: 'Only required if you configure Email or Telegram push alerts',
      icon: Server,
      badge: 'OFFLINE CAPABLE'
    },
    {
      title: 'Installation',
      subtitle: 'Single deployment package',
      spec: 'Single installer file',
      requirement: 'Sets up application, neural engine, and database in one run',
      icon: HardDrive,
      badge: 'ONE-CLICK SETUP'
    }
  ];

  const whyOfficesChooseIt = [
    {
      title: 'No Queue at the Door',
      description: 'A fingerprint scanner creates a bottleneck and line every morning. Cameras do not — staff are recorded seamlessly as they walk past.',
      icon: UserCheck,
      benefit: 'Eliminates Morning Entry Delays'
    },
    {
      title: 'Nothing to Touch',
      description: 'No shared fingerprint sensor, no hygiene concerns, and no worn-out physical hardware readers to service or replace.',
      icon: ScanFace,
      benefit: '100% Touch-Free & Sanitary'
    },
    {
      title: 'Nothing to Fake',
      description: 'Eliminates proxy punching. Nobody can mark a colleague present because every attendance record has a timestamped photo behind it.',
      icon: ShieldCheck,
      benefit: 'Timestamped Visual Proof'
    },
    {
      title: 'Nothing to Key In',
      description: 'Attendance arrives clean, formatted, and ready for payroll calculation instead of manual data entry from paper registers.',
      icon: FileSpreadsheet,
      benefit: 'Zero Manual Transcription'
    },
    {
      title: 'No Recurring Bill',
      description: 'Installed once on your own office computer with on-premises ownership — not rented month by month through cloud subscriptions.',
      icon: CheckCircle2,
      benefit: 'On-Premises Ownership'
    }
  ];

  return (
    <div className="w-full flex flex-col pt-16 sm:pt-20 bg-[#060e1a] text-slate-100 transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Subtle Tech Grid & Ambient Radial Glow */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#00A8E808_1px,transparent_1px),linear-gradient(to_bottom,#00A8E808_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute w-[800px] h-[800px] bg-[#00A8E8]/8 rounded-full blur-[180px] top-10 left-1/2 -translate-x-1/2 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: PREMIUM ENTERPRISE AI VISION SHOWCASE                     */}
      {/* ========================================================================= */}
      <section className="relative w-full py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 overflow-hidden">
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          
          {/* Breadcrumb Navigation */}
          <div className="mb-6 sm:mb-8">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-orbitron font-extrabold uppercase tracking-wider text-[#00A8E8] hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>Back to All Products</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Product Narrative */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Category & Badge */}
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#040c17] text-white text-[11px] font-orbitron font-extrabold border border-white/20">
                  01 / AI VISION
                </span>
                <span className="px-3 py-1 rounded-full bg-[#00A8E8]/20 text-[#38bdf8] text-[11px] font-orbitron font-extrabold tracking-wider border border-[#00A8E8]/40 uppercase">
                  ON-PREMISES COMPUTER VISION
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold font-montserrat tracking-tight mb-3 leading-[1.14] text-white">
                AI Smart CCTV <br />
                <span className="bg-gradient-to-r from-[#00A8E8] via-[#38bdf8] to-white bg-clip-text text-transparent">
                  Attendance System
                </span>
              </h1>

              {/* Supporting Headline */}
              <p className="text-base sm:text-xl font-bold text-[#38bdf8] font-montserrat mb-4 leading-snug">
                Attendance That Marks Itself — <br className="hidden sm:inline" />
                From the Cameras You Already Have
              </p>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal mb-8 max-w-2xl">
                An attendance system that uses existing IP/CCTV cameras to recognise employees, record attendance automatically, and provide timestamped proof.
              </p>

              {/* Quick Trust Highlights Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full mb-8">
                {[
                  { label: 'No Cloud Account', icon: ShieldCheck },
                  { label: 'No Monthly Fee', icon: CheckCircle2 },
                  { label: 'Local Face Privacy', icon: Lock },
                  { label: 'Existing Cameras', icon: Camera }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#071324] border border-[#00A8E8]/20 text-[11px] font-semibold text-slate-300">
                    <item.icon size={13} className="text-[#00A8E8] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={() => navigate('/contact')}
                  className="group cursor-pointer px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#00b4f0] hover:to-[#0369a1] shadow-[0_4px_20px_rgba(0,168,232,0.35)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                  <span>Get Free Consultation</span>
                  <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <a
                  href="#workflow"
                  className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold font-orbitron uppercase tracking-wider text-slate-200 hover:text-white border border-white/20 hover:border-[#00A8E8]/50 hover:bg-white/5 transition-all"
                >
                  Explore Capabilities
                </a>
              </div>

            </div>

            {/* Right Column: Dedicated Product Image Showcase */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <div className="w-full max-w-[480px] rounded-3xl bg-[#040c17] border border-[#00A8E8]/30 shadow-[0_25px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(0,168,232,0.18)] overflow-hidden relative flex flex-col items-center justify-center p-3.5 sm:p-4 backdrop-blur-xl group">
                
                {/* Subtle Technical Frame Header */}
                <div className="w-full flex items-center justify-between px-2 pb-2.5 mb-1 border-b border-white/10 text-[10.5px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[#38bdf8] font-bold">RTSP STREAM · ONLINE</span>
                  </div>
                  <span>NVIDIA ACCELERATED</span>
                </div>

                {/* Inner Image Container with Clean Containment */}
                <div className="relative w-full rounded-2xl overflow-hidden bg-[#020710] flex items-center justify-center p-2 min-h-[340px] sm:min-h-[420px]">
                  <img
                    src={product.heroImage}
                    alt={product.name}
                    className="w-full h-auto max-h-[520px] object-contain rounded-xl filter-none transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>

                {/* Frame Footer Spec Label */}
                <div className="w-full mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10.5px] text-slate-400 font-mono">
                  <span>TOUCH-FREE VERIFICATION</span>
                  <span className="text-[#00A8E8] font-bold">100% ON-PREMISES</span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. PRODUCT VALUE SECTION: ATTENDANCE WITHOUT THE QUEUE                     */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <Sparkles size={13} className="text-[#00A8E8]" />
            <span>QUEUE-FREE WORKFORCE FLOW</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            Attendance Without the Queue
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Staff simply walk in. The entrance camera recognises the face and records attendance automatically with zero stopping, zero touching, and nobody filling in registers.
          </p>
        </div>

        {/* Visual Flow Diagram */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {[
            {
              step: '01',
              title: 'Staff Member Walks In',
              desc: 'Natural entry through door with no stopping or badge tapping.',
              icon: Users,
              accent: 'border-[#00A8E8]/40'
            },
            {
              step: '02',
              title: 'Entrance Camera Sees Face',
              desc: 'Standard IP/CCTV video stream captures live facial features.',
              icon: Camera,
              accent: 'border-[#00A8E8]/40'
            },
            {
              step: '03',
              title: 'AI Matches Employee',
              desc: 'Compares face against registered on-premises templates.',
              icon: ScanFace,
              accent: 'border-cyan-400/50'
            },
            {
              step: '04',
              title: 'Attendance Recorded',
              desc: 'Timestamp logged with proof photo saved and policy tagged.',
              icon: CheckCircle2,
              accent: 'border-emerald-500/50'
            },
            {
              step: '05',
              title: 'Reports & Alerts Update',
              desc: 'Live dashboard updates, employee email sent, ready for payroll.',
              icon: Activity,
              accent: 'border-indigo-400/50'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl p-5 bg-[#071324] border ${item.accent} flex flex-col justify-between shadow-lg`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-orbitron font-extrabold text-[#38bdf8] bg-[#0B2545] px-2.5 py-1 rounded-md border border-white/10">
                    STEP {item.step}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-[#0B2545] flex items-center justify-center text-[#00A8E8]">
                    <item.icon size={16} />
                  </div>
                </div>
                <h3 className="font-bold text-white text-base mb-2 font-montserrat">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {idx < 4 && (
                <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-[#0B2545] border border-[#00A8E8]/50 items-center justify-center text-[#00A8E8]">
                  <ArrowRight size={12} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Verification Logic Callout */}
        <div className="mt-6 p-4 rounded-2xl bg-[#040c17] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-white font-bold">Match Confident?</span>
            <span className="text-emerald-400">→ Yes: Attendance recorded + Proof photo saved</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span className="text-slate-400">→ No: Ignored (nothing logged, preserving non-employee privacy)</span>
          </div>
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 3. HOW THE SYSTEM WORKS: 5 ACTUAL STEPS FROM PDF                          */}
      {/* ========================================================================= */}
      <section id="workflow" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#040c17] border-y border-white/10">
        
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
              <span>5-STEP IMPLEMENTATION</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              How the System Works
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
              From one-time registration to automated payroll-ready attendance logging.
            </p>
          </div>

          {/* Interactive Steps Grid / Roadmap */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {workflowSteps.map((ws, idx) => {
              const isSelected = activeStep === idx;
              const IconComp = ws.icon;
              return (
                <div
                  key={ws.step}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between border ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#0B2545] to-[#071324] border-[#00A8E8] shadow-lg shadow-[#00A8E8]/15 -translate-y-1'
                      : 'bg-[#071324] border-white/10 hover:border-[#00A8E8]/40 hover:bg-[#07192f]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-xs font-orbitron font-extrabold px-2.5 py-1 rounded-md ${
                        isSelected ? 'bg-[#00A8E8] text-white' : 'bg-white/10 text-slate-300'
                      }`}>
                        {ws.step}
                      </span>
                      <IconComp size={18} className={isSelected ? 'text-[#38bdf8]' : 'text-slate-300'} />
                    </div>

                    <h3 className="font-bold text-white text-base mb-1.5 font-montserrat">
                      {ws.title}
                    </h3>
                    <p className="text-[11px] font-orbitron text-[#38bdf8] uppercase tracking-wider mb-3">
                      {ws.subtitle}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {ws.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>{ws.tag}</span>
                    <ChevronRight size={14} className={isSelected ? 'text-[#00A8E8]' : 'text-slate-500'} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 4. WHAT YOU GET: CAPABILITIES SUPPORTED BY THE PDF                        */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <span>CORE DELIVERABLES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            What You Get Out of It
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Every feature directly designed to eliminate administrative burden and provide transparent attendance records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {whatYouGetFeatures.map((feat) => {
            const IconComp = feat.icon;
            return (
              <div
                key={feat.id}
                className="rounded-2xl p-6 bg-[#071324] border border-[#00A8E8]/25 hover:border-[#00A8E8]/60 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_40px_rgba(0,168,232,0.2)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#0B2545] border border-[#00A8E8]/40 flex items-center justify-center text-[#38bdf8] group-hover:scale-110 group-hover:border-[#00A8E8] transition-all">
                      <IconComp size={20} />
                    </div>
                    <span className="text-[10px] font-orbitron font-extrabold text-[#38bdf8] uppercase tracking-wider bg-[#00A8E8]/15 px-2.5 py-1 rounded-full border border-[#00A8E8]/35">
                      {feat.highlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1.5 font-montserrat group-hover:text-[#38bdf8] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#00A8E8] mb-2 font-mono">
                    {feat.subtitle}
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 5. KEY CAPABILITIES: BUILT AROUND EVERYDAY ATTENDANCE OPERATIONS           */}
      {/* ========================================================================= */}
      <section id="capabilities" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#040c17] border-y border-white/10">
        
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
              <span>FEATURE MATRIX</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              Built Around Everyday Attendance Operations
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
              Designed specifically for fast-paced workplaces where manual attendance is slow, inaccurate, or cumbersome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {capabilities.map((cap, idx) => {
              const IconComp = cap.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-5 bg-[#071324] border border-white/10 hover:border-[#00A8E8]/50 hover:shadow-lg hover:shadow-[#00A8E8]/10 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0B2545] border border-[#00A8E8]/30 flex items-center justify-center text-[#00A8E8] shrink-0 group-hover:scale-110 transition-transform">
                      <IconComp size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1 font-montserrat group-hover:text-[#38bdf8] transition-colors">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 6. USER ROLES: ONE SYSTEM. CLEAR ROLES.                                    */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <span>ACCESS CONTROL & ROLES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            One System. Clear Roles.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Strict role-based permissions ensuring operational efficiency while safeguarding administrative controls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {userRoles.map((ur) => {
            const IconComp = ur.icon;
            return (
              <div
                key={ur.role}
                className={`rounded-2xl p-6 bg-gradient-to-b ${ur.color} border ${ur.borderColor} flex flex-col justify-between shadow-xl`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-orbitron font-extrabold tracking-wider px-2.5 py-1 rounded-md bg-white/10 ${ur.accentColor}`}>
                      {ur.badge}
                    </span>
                    <IconComp size={20} className={ur.accentColor} />
                  </div>

                  <h3 className="text-lg font-extrabold text-white mb-1 font-orbitron">
                    {ur.role}
                  </h3>
                  <p className="text-xs font-semibold text-[#38bdf8] mb-3">
                    {ur.title}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-5">
                    {ur.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-white/10">
                    {ur.bullets.map((b, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check size={13} className={`${ur.accentColor} shrink-0 mt-0.5`} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 7. SECURITY & DATA PRIVACY: YOUR DATA STAYS YOURS                          */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#040c17] border-y border-white/10">
        
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
              <ShieldCheck size={14} className="text-[#00A8E8]" />
              <span>ON-PREMISES DATA GUARANTEE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              Your Data Stays Yours
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
              100% on-premises deployment ensures employee biometric face data never leaves your physical office building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {securityGuarantees.map((sg, idx) => {
              const IconComp = sg.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-6 bg-[#071324] border border-[#00A8E8]/25 hover:border-[#00A8E8]/60 transition-all duration-300 flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0B2545] border border-[#00A8E8]/40 flex items-center justify-center text-[#38bdf8] mb-4">
                      <IconComp size={20} />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2 font-montserrat">
                      {sg.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {sg.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 8. INFRASTRUCTURE REQUIREMENTS: WHAT IT TAKES TO RUN                       */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
            <span>TECHNICAL SPECIFICATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
            What It Takes to Run
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
            Lightweight, standalone on-premises architecture designed to run on a single local computer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {techRequirements.map((tr) => {
            const IconComp = tr.icon;
            return (
              <div
                key={tr.title}
                className="rounded-2xl p-6 bg-[#071324] border border-white/10 hover:border-[#00A8E8]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-orbitron font-extrabold text-[#38bdf8] uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                      {tr.badge}
                    </span>
                    <IconComp size={20} className="text-[#00A8E8]" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1 font-montserrat">
                    {tr.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 mb-3">
                    {tr.subtitle}
                  </p>
                  
                  <div className="space-y-2 mt-4 pt-3 border-t border-white/10">
                    <div className="text-xs font-bold text-white">
                      {tr.spec}
                    </div>
                    <div className="text-xs text-slate-300">
                      {tr.requirement}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 9. WHY OFFICES CHOOSE IT: VALUE COMPARISON                                 */}
      {/* ========================================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#040c17] border-y border-white/10">
        
        <div className="max-w-7xl mx-auto w-full">
          
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00A8E8]/10 border border-[#00A8E8]/30 text-[#00A8E8] text-xs font-bold font-orbitron tracking-wider uppercase mb-3">
              <span>THE PRACTICAL ADVANTAGE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              Why Offices Choose It
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
              Direct practical benefits comparing traditional fingerprint scanners and registers to AI CCTV recognition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyOfficesChooseIt.map((wo, idx) => {
              const IconComp = wo.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl p-6 bg-[#071324] border border-white/10 hover:border-[#00A8E8]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#0B2545] border border-[#00A8E8]/30 flex items-center justify-center text-[#00A8E8]">
                        <IconComp size={20} />
                      </div>
                      <span className="text-[10px] font-orbitron font-extrabold text-emerald-400 uppercase tracking-wider bg-emerald-950/40 px-2.5 py-1 rounded-md border border-emerald-500/30">
                        {wo.benefit}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2 font-montserrat">
                      {wo.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {wo.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slogan Banner */}
          <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-[#0B2545] via-[#07192f] to-[#0B2545] border border-[#00A8E8]/40 text-center flex flex-col items-center justify-center">
            <span className="text-xs font-orbitron font-extrabold tracking-widest text-[#38bdf8] uppercase mb-1">
              OFFICIAL SYSTEM PROMISE
            </span>
            <p className="text-lg sm:text-xl font-extrabold text-white font-montserrat">
              AI Smart CCTV System — attendance, handled.
            </p>
          </div>

        </div>

      </section>

      {/* ========================================================================= */}
      {/* 10. LIVE DEMONSTRATION CTA SECTION                                         */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#060e1a] via-[#071324] to-[#040c17] relative z-10">
        <div className="max-w-4xl mx-auto text-center rounded-3xl p-8 sm:p-12 bg-gradient-to-b from-[#07192f] to-[#040c17] border border-[#00A8E8]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(0,168,232,0.15)] relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute w-72 h-72 rounded-full bg-[#00A8E8]/15 blur-3xl -top-10 left-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A8E8]/15 border border-[#00A8E8]/40 text-[#38bdf8] text-xs font-bold font-orbitron tracking-widest uppercase mb-4">
              <Sparkles size={13} className="text-[#38bdf8]" />
              <span>SCHEDULE A LIVE DEMONSTRATION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-montserrat leading-tight">
              See AI CCTV Attendance <br className="hidden sm:inline" />
              in Your Environment
            </h2>

            <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed max-w-xl mx-auto mb-8">
              Speak directly with our team to review your attendance requirements and deployment environment.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group cursor-pointer px-8 py-4 rounded-full text-xs sm:text-sm font-extrabold font-orbitron uppercase tracking-wider text-white bg-gradient-to-r from-[#00A8E8] to-[#0284c7] hover:from-[#00b4f0] hover:to-[#0369a1] shadow-[0_4px_25px_rgba(0,168,232,0.4)] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Get Free Consultation</span>
                <ChevronRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
