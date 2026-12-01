import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, CheckCircle2, Globe } from 'lucide-react';

function LinkedInIcon({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export interface LeaderMember {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
  bio: string;
  linkedin: string;
  portfolio?: string;
  highlights: string[];
}

export const LEADERSHIP_TEAM: LeaderMember[] = [
  {
    id: 'mohan',
    name: 'D. RAJMOHAN',
    role: 'FOUNDER & MD',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/coo.jpg',
    fallbackImage: '/images/team/leader_coo.jpg',
    bio: 'Rajmohan leads enterprise execution, corporate governance, technical strategy, and client delivery across global operations at SHM Technologies.',
    linkedin: 'https://www.linkedin.com/in/desilla-rajmohan-67b6623a3/',
    portfolio: 'https://rajmohandr.in/',
    highlights: ['Corporate Strategy', 'Enterprise Governance', 'Operations Delivery']
  },
  {
    id: 'anila-grace',
    name: 'D. ANILA GRACE',
    role: 'CEO',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/anila.jpg',
    fallbackImage: '/images/team/anila.jpg',
    bio: 'Leading executive vision, organizational development, corporate innovation, and strategic leadership programs at SHM Technologies.',
    linkedin: 'https://linkedin.com/in/grace-dundangi-807275299',
    highlights: ['Executive Leadership', 'Corporate Innovation', 'Strategic Growth']
  },
  {
    id: 'jai',
    name: 'G. JAI MANIKANTA',
    role: 'CYBER SECURITY ANALYST (TEAM LEAD)',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/jai.png',
    fallbackImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
    bio: 'Cybersecurity Analyst and Team Lead specializing in threat analysis, vulnerability assessment, security architecture, and technical team mentorship.',
    linkedin: 'https://linkedin.com/in/jaicybersecurityenthusiast',
    highlights: ['Cybersecurity', 'Threat Analysis', 'Technical Team Leadership']
  },
  {
    id: 'sumithra',
    name: 'SUMITHRA VADISALA',
    role: 'CYBERSECURITY TRAINER',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/sumithra.jpg',
    fallbackImage: '/images/team/sumithra.jpg',
    bio: 'Cybersecurity trainer and technical mentor specializing in network defense architectures, vulnerability assessment, ethical hacking concepts, and student training programs.',
    linkedin: 'https://www.linkedin.com/in/sumithra-vadisala-b11baa3ba/',
    highlights: ['Cybersecurity Training', 'Network Defense', 'Threat Assessment']
  },
  {
    id: 'meghana',
    name: 'SEERAM MEGHANA',
    role: 'DATA ANALYST & TRAINEE',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/meghana.jpg',
    fallbackImage: '/images/team/meghana.jpg',
    bio: 'Data Analyst and Trainee specializing in exploratory data analysis, business intelligence dashboards, pattern modeling, and actionable data-driven reporting.',
    linkedin: 'https://www.linkedin.com/in/seeram-meghana/',
    highlights: ['Data Analytics', 'Business Intelligence', 'Data Modeling']
  },
  {
    id: 'jahnavi',
    name: 'BALIVADA JAHNAVI',
    role: 'ACCOUNTANT',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/jahnavi.jpg',
    fallbackImage: '/images/team/jahnavi.jpg',
    bio: 'Financial accountant overseeing corporate finance, financial audits, operational budgeting, tax compliance, and general ledger management at SHM Technologies.',
    linkedin: 'https://linkedin.com',
    highlights: ['Financial Accounting', 'Corporate Budgeting', 'Tax & Compliance']
  },
  {
    id: 'lokesh',
    name: 'LOKESH MUNAKALA',
    role: 'FULL STACK DEVELOPER',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/lokesh.jpg',
    fallbackImage: '/images/team/lokesh.jpg',
    bio: 'Full Stack Developer specializing in responsive frontend architectures, scalable backend services, RESTful APIs, and modern web application development.',
    linkedin: 'https://linkedin.com',
    highlights: ['Full Stack Development', 'Frontend Architecture', 'API Engineering']
  },
  {
    id: 'hariprasad',
    name: 'LAVETI HARIPRASAD',
    role: 'AI ENGINEER',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/hariprasad.jpg',
    fallbackImage: '/images/team/hariprasad.jpg',
    bio: 'AI Engineer specializing in artificial intelligence models, machine learning algorithms, deep learning pipelines, and predictive enterprise intelligence systems.',
    linkedin: 'https://www.linkedin.com/in/l-hariprasad-25765a414',
    highlights: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning Pipelines']
  },
  {
    id: 'siva-sundar',
    name: 'SIVA SUNDAR SRISAILAPU',
    role: 'GRAPHIC DESIGNER & VIDEO EDITOR',
    subtitle: 'SHM Technologies Team',
    image: '/images/team/siva-sundar.jpg',
    fallbackImage: '/images/team/siva-sundar.jpg',
    bio: 'Creative visual designer and video editor specializing in brand identity systems, digital UI assets, motion graphics, and corporate promotional media production.',
    linkedin: 'https://www.linkedin.com/in/sivasundarsrisailapu',
    highlights: ['Graphic Design', 'Video Editing', 'Motion Graphics']
  }
];

export function Leadership() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderMember | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ isDragging: false, startX: 0, scrollOffset: 0, currentOffset: 0, wasDragged: false, durationMs: 48000 });

  const onMouseMove = useRef((e: MouseEvent) => {
    if (!dragState.current.isDragging || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 3) dragState.current.wasDragged = true;
    const track = trackRef.current;
    const halfWidth = track.scrollWidth / 2;
    let offset = dragState.current.scrollOffset + dx;
    if (halfWidth > 0) {
      offset = ((offset % halfWidth) - halfWidth) % halfWidth;
    }
    dragState.current.currentOffset = offset;
    track.style.transform = `translate3d(${offset}px, 0, 0)`;
  });

  const onMouseUp = useRef(() => {
    if (!dragState.current.isDragging || !trackRef.current) return;
    dragState.current.isDragging = false;
    const track = trackRef.current;
    const halfWidth = track.scrollWidth / 2;
    const offset = dragState.current.currentOffset;
    const p = halfWidth > 0 ? Math.min(Math.max(-offset / halfWidth, 0), 1) : 0;
    track.style.cursor = '';
    track.style.transform = '';
    track.style.animation = '';
    track.style.animationDelay = `${-p * dragState.current.durationMs}ms`;
    document.removeEventListener('mousemove', onMouseMove.current);
    document.removeEventListener('mouseup', onMouseUp.current);
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('a')) return;
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const matrix = new DOMMatrix(getComputedStyle(track).transform);
    const durSec = parseFloat(getComputedStyle(track).animationDuration) || 48;
    dragState.current.isDragging = true;
    dragState.current.wasDragged = false;
    dragState.current.startX = e.clientX;
    dragState.current.scrollOffset = matrix.m41;
    dragState.current.currentOffset = matrix.m41;
    dragState.current.durationMs = durSec * 1000;
    track.style.animation = 'none';
    track.style.transform = `translate3d(${matrix.m41}px, 0, 0)`;
    track.style.cursor = 'grabbing';
    document.addEventListener('mousemove', onMouseMove.current);
    document.addEventListener('mouseup', onMouseUp.current);
  };

  return (
    <section
      id="leadership"
      className="relative py-20 md:py-28 px-4 sm:px-6 overflow-hidden border-t border-white/60 bg-gradient-to-br from-[#EEF4FB] via-[#F6FAFE] to-[#E7F1FA]"
    >
      {/* Infinite Auto-Marquee Animation Keyframes */}
      <style>{`
        @keyframes teamMarqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }

        .team-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: teamMarqueeScroll 48s linear infinite;
        }

        .team-marquee-track {
          user-select: none;
          -webkit-user-select: none;
        }

        .team-marquee-container:hover .team-marquee-track {
          animation-play-state: paused;
        }

        @media (max-width: 768px) {
          .team-marquee-track {
            animation-duration: 34s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .team-marquee-track {
            animation: none !important;
            overflow-x: auto;
            max-width: 100%;
            padding-bottom: 8px;
          }
        }
      `}</style>

      {/* Background Lighting Beams */}
      <div className="absolute w-[460px] h-[460px] bg-[#00A8E8]/20 rounded-full blur-[140px] top-1/4 -left-24 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[#6D5BD0]/15 rounded-full blur-[130px] bottom-4 right-0 pointer-events-none" />
      <div className="absolute w-[320px] h-[320px] bg-[#0B2545]/10 rounded-full blur-[120px] top-10 left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/50 backdrop-blur-md border border-white/60 ring-1 ring-[#00A8E8]/20 text-[#0B2545] text-[11px] font-orbitron font-extrabold tracking-widest uppercase mb-3 shadow-[0_4px_20px_-6px_rgba(0,168,232,0.35)]">
            <Sparkles size={13} className="animate-pulse text-[#00A8E8]" />
            Our Team
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] mb-4 leading-tight font-montserrat">
            Our Team
          </h2>
          <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-2xl">
            Meet the dedicated leadership, engineers, and specialists driving corporate strategy, software development, and innovation at SHM Technologies.
          </p>
        </div>

      </div>

      {/* CONTINUOUS SINGLE-LINE AUTO-SCROLLING TEAM MARQUEE — full bleed */}
      <div className="relative overflow-hidden team-marquee-container py-3" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}>
        {/* Marquee Track with Duplicate Team Member Set for Seamless Infinite Loop */}
        <div
          ref={trackRef}
          onMouseDown={handleMouseDown}
          className="team-marquee-track items-stretch gap-6 sm:gap-7 py-3 cursor-grab"
        >
          {[...LEADERSHIP_TEAM, ...LEADERSHIP_TEAM].map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              onClick={() => { if (!dragState.current.wasDragged) setSelectedLeader(member); }}
              className="group shrink-0 w-[270px] sm:w-[290px] md:w-[305px] cursor-pointer relative overflow-hidden rounded-2xl bg-white/60 backdrop-blur-xl border border-white/50 ring-1 ring-slate-900/5 shadow-[0_8px_30px_-12px_rgba(11,37,69,0.25)] hover:shadow-[0_20px_50px_-12px_rgba(0,168,232,0.45)] hover:ring-[#00A8E8]/40 hover:border-white/70 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 select-none"
            >
              {/* Top Cyan Accent Sweep Line */}
              <div className="w-full h-[3px] bg-gradient-to-r from-[#00A8E8] via-[#0B2545] to-[#00A8E8] transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100" />

              {/* Member Photo Container */}
              <div className="relative h-[280px] sm:h-[300px] w-full overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== member.fallbackImage) {
                      target.src = member.fallbackImage;
                    }
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Subtle Contrast Top Gradient for LinkedIn Icon */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* Social Icon Badges */}
                <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-8 h-8 rounded-full bg-[#0B2545]/70 backdrop-blur-md text-white flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-all duration-300 border border-white/30 hover:bg-[#00A8E8]"
                    title={`Connect with ${member.name} on LinkedIn`}
                  >
                    <LinkedInIcon size={14} />
                  </a>
                  {member.portfolio && (
                    <a
                      href={member.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-8 h-8 rounded-full bg-[#0B2545]/70 backdrop-blur-md text-white flex items-center justify-center shadow-md transform scale-90 group-hover:scale-100 transition-all duration-300 border border-white/30 hover:bg-[#00A8E8]"
                      title={`Visit ${member.name}'s portfolio`}
                    >
                      <Globe size={14} />
                    </a>
                  )}
                </div>
              </div>

              {/* Member Info Footer */}
              <div className="p-4 bg-white/40 backdrop-blur-md flex flex-col justify-between flex-grow text-left relative z-10 border-t border-white/50">
                <div>
                  <h3 className="font-montserrat font-extrabold text-sm sm:text-base tracking-wide text-[#0B2545] group-hover:text-[#00A8E8] transition-colors leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] font-orbitron font-bold text-[#00A8E8] tracking-wider uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LEADERSHIP MEMBER DETAIL MODAL */}
      <AnimatePresence>
        {selectedLeader && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2545]/50 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/80 backdrop-blur-2xl border border-white/60 ring-1 ring-[#00A8E8]/10 shadow-[0_24px_70px_-20px_rgba(11,37,69,0.6)] rounded-2xl max-w-lg w-full p-6 sm:p-8 text-left relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Glass top-light sheen */}
              <div className="pointer-events-none absolute -top-24 -right-16 w-56 h-56 rounded-full bg-[#00A8E8]/20 blur-3xl" />
              <button
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00A8E8] shrink-0">
                  <img src={selectedLeader.image} alt={selectedLeader.name} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#0B2545]">{selectedLeader.name}</h3>
                  <p className="text-xs font-bold font-orbitron text-[#00A8E8] uppercase tracking-wider">{selectedLeader.role}</p>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-medium mb-6">
                {selectedLeader.bio}
              </p>

              <div className="mb-6">
                <h4 className="font-orbitron font-extrabold text-xs text-[#0B2545] uppercase tracking-wider mb-3">
                  Core Responsibilities
                </h4>
                <div className="space-y-2">
                  {selectedLeader.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 font-semibold">
                      <CheckCircle2 size={15} className="text-[#00A8E8] shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <a
                    href={selectedLeader.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0B2545] hover:text-[#00A8E8] transition-colors"
                  >
                    <LinkedInIcon size={16} /> LinkedIn
                  </a>
                  {selectedLeader.portfolio && (
                    <a
                      href={selectedLeader.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0B2545] hover:text-[#00A8E8] transition-colors"
                    >
                      <Globe size={16} /> Portfolio
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="px-4 py-2 bg-[#0B2545] text-white font-bold text-xs rounded-lg hover:bg-[#00A8E8] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

export default Leadership;
