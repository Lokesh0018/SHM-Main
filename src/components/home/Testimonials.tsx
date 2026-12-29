import { useRef, useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Quote, Star, ArrowUpRight } from 'lucide-react';

// Google Business Profile review link for SHM TECHNOLOGIES LLP (opens the listing with the review dialog).
const GOOGLE_REVIEWS_URL = 'https://g.page/r/CT4pNNND3lP-EBM/review';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.11z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4.01 3.11C6.23 6.88 8.88 4.77 12 4.77z" />
    </svg>
  );
}

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const reviewsList = [
    {
      quote: "SHM Technologies rebuilt our complete freight ERP system. Our loading latency fell by over 45%, and the dashboard interface looks extremely professional and premium. Zero security concerns since deployment.",
      author: "Vikram Malhotra",
      role: "VP of Product, Aether Logistics",
      avatar: "💼",
      rating: 5
    },
    {
      quote: "Our cybersecurity auditing from SHM was top-tier. They ran penetration assessments, isolated SQL clusters, and patched endpoint vulnerabilities before launch. The security standard they establish is unparalleled.",
      author: "Aditi Rao",
      role: "CISO, Sentinel FinTech Corp",
      avatar: "🛡️",
      rating: 5
    },
    {
      quote: "The React Native mobile banking application SHM engineered is fast, secure, and intuitive. Their FaceID integration and payload encryption ensure our user accounts are fully hardened.",
      author: "Siddharth Sen",
      role: "Founder, Apex Trust Group",
      avatar: "🧠",
      rating: 5
    },
    {
      quote: "Their custom HIPAA-compliant patient management platform digitized our hospital records across 14 branches. Automated scheduling and sub-second load times have transformed our staff productivity.",
      author: "Dr. Rajesh Varma",
      role: "CTO, HealthPulse Systems",
      avatar: "🏥",
      rating: 5
    },
    {
      quote: "SHM deployed a load-balanced microservices architecture on AWS during our festival flash sale. We handled over 1.2M concurrent requests with 0% downtime and lightning-fast checkout speeds.",
      author: "Meera Nambiar",
      role: "Head of Engineering, CloudScale Retail",
      avatar: "⚡",
      rating: 5
    },
    {
      quote: "The interactive 3D property visualization and CRM portal created by SHM elevated our customer engagement by 60%. Their sprint delivery and post-launch SLA support are truly exceptional.",
      author: "Karan Verma",
      role: "Director of Infrastructure, UrbanGrid Real Estate",
      avatar: "🏢",
      rating: 5
    }
  ];

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 px-6 bg-slate-50 overflow-hidden border-t border-slate-200">
      {/* Background Lighting Glow */}
      <div className="absolute w-[450px] h-[450px] bg-brand/5 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Infinite Auto-Marquee Animation Keyframes with GPU hardware acceleration */}
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marqueeScroll 35s linear infinite;
          animation-play-state: paused;
        }
        .marquee-track.is-playing {
          animation-play-state: running;
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-brand uppercase block mb-3">
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-navy mb-4">
            Client Partnership Feedback
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base font-medium">
            Hear directly from enterprise product leaders, CISOs, and CTOs about our software quality and SLAs.
          </p>
        </div>

        {/* 1. CONTINUOUS AUTO-SCROLLING MARQUEE TRACK (ALL 6 REVIEWS) — full bleed */}
        <div className="relative overflow-hidden mb-10 py-4 marquee-container" style={{ marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)', width: '100vw' }}>

          <div className={`marquee-track flex gap-6 ${isInView ? 'is-playing' : ''}`}>
            {/* Duplicated array for seamless loop */}
            {[...reviewsList, ...reviewsList].map((rev, idx) => (
              <div 
                key={idx}
                className="w-[320px] sm:w-[380px] md:w-[420px] shrink-0 text-left"
              >
                <Card className="h-full bg-white border border-slate-200 shadow-md hover:border-brand hover:shadow-xl transition-all duration-300 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative group">
                  <div className="absolute top-4 right-6 text-slate-100 group-hover:text-brand/10 transition-colors pointer-events-none">
                    <Quote size={60} />
                  </div>

                  <div>
                    {/* Star Rating */}
                    <div className="flex gap-1 mb-4 text-brand">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={15} fill="#00A8E8" className="text-brand" />
                      ))}
                    </div>

                    {/* Quote Content */}
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-semibold mb-6">
                      "{rev.quote}"
                    </p>
                  </div>

                  {/* Author Profile */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center text-xl shadow-sm shrink-0">
                      {rev.avatar && (rev.avatar.startsWith('http') || rev.avatar.includes('/')) ? (
                        <img src={rev.avatar} alt={rev.author} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      ) : (
                        rev.avatar || "💼"
                      )}
                    </div>
                    <div>
                      <h3 className="font-montserrat font-extrabold text-xs sm:text-sm text-navy">
                        {rev.author}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                        {rev.role}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* 2. GOOGLE REVIEWS CTA */}
        <div className="flex flex-col items-center gap-3">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Review SHM Technologies on Google (opens in a new tab)"
            className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-wider text-navy shadow-sm transition-colors duration-200 hover:border-brand hover:text-brand hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
          >
            <GoogleIcon />
            Review us on Google
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </a>
          <p className="text-xs font-medium text-slate-500">Worked with us? We'd love to hear your feedback.</p>
        </div>

      </div>
    </section>
  );
}

export default Testimonials;
