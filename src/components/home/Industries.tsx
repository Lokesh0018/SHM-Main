import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { 
  Heart, Landmark, Factory, ShoppingCart, 
  GraduationCap, Building2, Hotel, 
  Building, Truck, Zap 
} from 'lucide-react';

interface IndustryItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  image: string;
  tag: string;
}

export function Industries() {
  const staticIndustriesList: IndustryItem[] = [
    {
      icon: <Heart size={20} className="text-[#00A8E8]" />,
      title: "Healthcare",
      desc: "HIPAA-compliant hospital databases, custom patient portals, and automated scheduling systems.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600",
      tag: "HIPAA Compliant"
    },
    {
      icon: <Landmark size={20} className="text-[#0B2545]" />,
      title: "Finance",
      desc: "Robust banking applications, custom transaction logs, and end-to-end payment encryption.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600",
      tag: "Bank-Grade Cyber"
    },
    {
      icon: <Factory size={20} className="text-[#00A8E8]" />,
      title: "Manufacturing",
      desc: "ERP platforms coordinating supply chains, tracking materials, and automating invoices.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600",
      tag: "Smart ERP"
    },
    {
      icon: <ShoppingCart size={20} className="text-[#0B2545]" />,
      title: "Retail",
      desc: "High-yield e-commerce systems, inventory control logs, and loyalty database management.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600",
      tag: "High-Yield Commerce"
    },
    {
      icon: <GraduationCap size={20} className="text-[#00A8E8]" />,
      title: "Education",
      desc: "Secure portals for student files, grading systems, and custom intranet platforms.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600",
      tag: "EdTech Portals"
    },
    {
      icon: <Building2 size={20} className="text-[#0B2545]" />,
      title: "Government",
      desc: "Highly-secure localized municipal systems, public portals, and cloud configurations.",
      image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=600",
      tag: "Civic Security"
    },
    {
      icon: <Hotel size={20} className="text-[#00A8E8]" />,
      title: "Hospitality",
      desc: "Hotel property management software, secure online booking, and remote network setups.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600",
      tag: "PMS Systems"
    },
    {
      icon: <Building size={20} className="text-[#0B2545]" />,
      title: "Real Estate",
      desc: "Interactive property portals, contract sign dashboards, and automated lead processing.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
      tag: "Smart CRM"
    },
    {
      icon: <Truck size={20} className="text-[#00A8E8]" />,
      title: "Logistics",
      desc: "Live transport tracking maps, fleet dashboard monitors, and database synchronization.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600",
      tag: "Fleet Tracking"
    },
    {
      icon: <Zap size={20} className="text-[#0B2545]" />,
      title: "Startups",
      desc: "Next-gen MVP software, custom database planning, and scalability blueprints.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600",
      tag: "MVP Acceleration"
    }
  ];

  const industries = staticIndustriesList;

  return (
    <section className="relative py-24 md:py-32 px-6 bg-white overflow-hidden border-t border-slate-200">
      {/* Ambient background glows */}
      <div className="absolute w-[450px] h-[450px] bg-[#00A8E8]/5 rounded-full blur-[120px] top-1/3 right-0 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-[#0B2545]/5 rounded-full blur-[100px] bottom-10 left-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-16">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase block mb-3">
            Industries We Serve
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] mb-4 leading-tight">
            Empowering Modern Business Sectors
          </h2>
          <p className="text-slate-700 font-medium text-sm sm:text-base leading-relaxed">
            We adapt our enterprise software architecture and security filters to match the exact regulatory standards of your industry.
          </p>
        </div>

        {/* 10 Industry Cards Grid with 3D Card Hover Tilt Effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-left">
          {industries.map((ind, i) => (
            <IndustryCard key={i} industry={ind} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}

/**
 * 3D Tilt Animated Card Component
 * Uses requestAnimationFrame and direct DOM styling for smooth 120 FPS hardware acceleration
 * with 0 component re-renders during mouse movement.
 */
function IndustryCard({ industry, index }: { industry: IndustryItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!cardRef.current) return;
      const rotateXVal = (((y - centerY) / centerY) * -8).toFixed(2);
      const rotateYVal = (((x - centerX) / centerX) * 8).toFixed(2);
      cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateXVal}deg) rotateY(${rotateYVal}deg) translateZ(0)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="flex perspective-1000"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transition: 'transform 0.15s ease-out',
          willChange: 'transform'
        }}
        className="w-full h-full"
      >
        <Card className="group flex flex-col justify-between w-full h-full relative transition-all duration-300 border border-slate-200 hover:border-[#00A8E8] bg-white shadow-sm hover:shadow-2xl overflow-hidden !p-0 rounded-2xl">
          {/* Top Cyan Accent Line on Hover */}
          <div className="w-full h-[3px] bg-gradient-to-r from-[#00A8E8] via-[#0B2545] to-[#00A8E8] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

          {/* Clean High-Def Image Banner (NO White Fade Overlay) */}
          <div className="relative h-40 w-full overflow-hidden bg-slate-900">
            {industry.image ? (
              <img 
                src={industry.image} 
                alt={industry.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-95 group-hover:opacity-100"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-slate-900 group-hover:scale-110 transition-transform duration-300">
                {industry.icon}
              </div>
            )}
            {/* Top Contrast Overlay for Tag Badge */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none" />

            {/* Tag Badge */}
            <span className="absolute top-2.5 right-2.5 font-orbitron text-[9px] font-bold text-[#0B2545] bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full border border-slate-200 shadow-md uppercase tracking-wider group-hover:border-[#00A8E8] transition-colors">
              {industry.tag}
            </span>
          </div>

          {/* Card Content Body */}
          <div className="p-5 flex flex-col justify-between flex-grow">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-2 rounded-lg bg-slate-100 border border-slate-200/60 shrink-0 group-hover:border-[#00A8E8] transition-colors shadow-sm">
                  {industry.icon}
                </div>
                <h3 className="font-montserrat font-extrabold text-base text-[#0B2545] group-hover:text-[#00A8E8] transition-colors leading-snug">
                  {industry.title}
                </h3>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                {industry.desc}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

export default Industries;
