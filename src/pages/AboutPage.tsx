import { motion } from 'framer-motion';
import { About } from '../components/home/About';
import { Leadership } from '../components/home/Leadership';
import { WhySHM } from '../components/home/WhySHM';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users, Target } from 'lucide-react';

/**
 * Dedicated About Us Page (/about)
 */
export function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col pt-24">
      {/* Page Header Banner */}
      <section className="relative py-16 md:py-24 px-6 bg-background overflow-hidden border-b border-slate-200 text-left">
        <div className="absolute w-[400px] h-[400px] bg-[#00A8E8]/5 rounded-full blur-[100px] -top-20 -left-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00A8E8]/30 bg-[#00A8E8]/10 text-[#0B2545] mb-6 text-xs font-bold font-orbitron tracking-widest uppercase shadow-sm">
            <Users size={14} className="text-[#00A8E8]" />
            About SHM Technologies
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0B2545] mb-6 leading-tight">
            Pioneering Digital Excellence &amp; <br />
            <span className="text-gradient-cyan-blue">Enterprise Security Architecture</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-3xl font-medium leading-relaxed mb-8">
            We are a high-performance software engineering firm specializing in military-grade cybersecurity, custom artificial intelligence, and edge-rendered cloud applications for global enterprises.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg" onClick={() => navigate('/contact')}>
              Partner With Us <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/services')}>
              Explore Services
            </Button>
          </div>
        </div>
      </section>

      {/* Core Company Profile */}
      <About />

      {/* Value Pillars */}
      <WhySHM />

      {/* Executive Leadership Team */}
      <Leadership />
    </div>
  );
}

export default AboutPage;
