import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Smooth exponential ease-out counter
 */
function Counter({ end, duration = 1.8 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = (timestamp - startTime) / (duration * 1000);
        const progress = Math.min(elapsed, 1);
        const easedProgress = easeOutExpo(progress);
        
        setCount(Math.floor(easedProgress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function BusinessMetrics() {
  const metrics = [
    {
      title: "Projects Delivered",
      value: 150,
      suffix: "+",
      desc: "Enterprise integrations, customized SaaS platforms, and secure databases.",
      live: false
    },
    {
      title: "Enterprise Clients",
      value: 80,
      suffix: "+",
      desc: "Corporate logistical groups, trust banking firms, and fintech companies.",
      live: false
    },
    {
      title: "Support Availability",
      value: 24,
      suffix: "/7/365",
      desc: "Zero downtime live server monitoring and security operations centers.",
      live: true
    },
    {
      title: "Client Satisfaction",
      value: 99,
      suffix: ".9%",
      desc: "Based on contract renewals and post-delivery system performance audits.",
      live: false
    },
    {
      title: "Years of Experience",
      value: 10,
      suffix: "+",
      desc: "Specializing in secure PHP, React layouts, and OWASP hardening audits.",
      live: false
    }
  ];

  return (
    <section className="relative py-12 md:py-16 px-6 bg-slate-100/90 overflow-hidden border-b border-slate-200">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,37,69,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(11,37,69,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Subtle Horizontal Scan/Laser Beam Passing Across Metrics */}
      <motion.div 
        initial={{ left: '-100%' }}
        whileInView={{ left: '200%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.2 }}
        className="absolute top-0 bottom-0 w-48 bg-gradient-to-r from-transparent via-[#00A8E8]/10 to-transparent skew-x-12 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-left group cursor-default"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="font-orbitron font-extrabold text-3xl sm:text-4xl text-[#0B2545] group-hover:text-[#00A8E8] transition-colors">
                  <Counter end={metric.value} />{metric.suffix}
                </span>
                {metric.live && (
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                )}
              </div>
              <h4 className="font-montserrat font-extrabold text-xs text-[#00A8E8] tracking-wider uppercase mb-2">
                {metric.title}
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed max-w-[200px] font-medium group-hover:text-slate-900 transition-colors">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BusinessMetrics;

