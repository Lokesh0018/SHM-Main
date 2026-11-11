import { motion } from 'framer-motion';
import {
  Search, FileText, Layers, PenTool,
  Code, Activity, ShieldCheck, Rocket, HeartHandshake
} from 'lucide-react';

export function Process() {
  const steps = [
    {
      step: "01",
      icon: <Search size={18} className="text-accent-cyan" />,
      title: "Discovery",
      desc: "Analyzing operational workflows and mapping technical specifications."
    },
    {
      step: "02",
      icon: <FileText size={18} className="text-primary-glow" />,
      title: "Planning",
      desc: "Creating structural blueprints, budget roadmaps, and sprint schedules."
    },
    {
      step: "03",
      icon: <Layers size={18} className="text-accent-violet" />,
      title: "Architecture",
      desc: "Configuring relational databases, API endpoints, and server layers."
    },
    {
      step: "04",
      icon: <PenTool size={18} className="text-accent-cyan" />,
      title: "UI/UX",
      desc: "Designing responsive layouts, brand systems, and mockups."
    },
    {
      step: "05",
      icon: <Code size={18} className="text-primary-glow" />,
      title: "Development",
      desc: "Writing clean React frontends, robust PHP backends, and AI pipelines."
    },
    {
      step: "06",
      icon: <Activity size={18} className="text-accent-violet" />,
      title: "Testing",
      desc: "Performing automated unit verification, speed trials, and browser checks."
    },
    {
      step: "07",
      icon: <ShieldCheck size={18} className="text-accent-cyan" />,
      title: "Security Audit",
      desc: "Auditing database bindings, checking XSS vulnerabilities, and matching OWASP."
    },
    {
      step: "08",
      icon: <Rocket size={18} className="text-primary-glow" />,
      title: "Deployment",
      desc: "Configuring Cloudflare CDN edges, AWS auto-scaling, and live domains."
    },
    {
      step: "09",
      icon: <HeartHandshake size={18} className="text-accent-violet" />,
      title: "Support",
      desc: "Delivering continuous uptime monitoring and backend codebase patches."
    }
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 bg-background overflow-hidden border-t border-slate-200">
      <div className="absolute w-[400px] h-[400px] bg-[#00A8E8]/5 rounded-full blur-[100px] top-[30%] left-[-10%] pointer-events-none" />

      {/* SVG reloading circle trace styling for timeline nodes */}
      <style>{`
        .timeline-svg-circle {
          stroke: #0B2545;
          stroke-width: 3.5px;
          fill: none;
          stroke-linecap: round;
          filter: drop-shadow(0 0 2px rgba(11, 37, 69, 0.4));
          stroke-dasharray: 140; /* 2 * PI * 22 */
          animation: timelineCircleTrace 2.4s ease-in-out infinite;
          transform-origin: center;
          transform: rotate(-90deg);
        }
        @keyframes timelineCircleTrace {
          0% { stroke-dashoffset: 140; transform: rotate(-90deg); }
          50% { stroke-dashoffset: 0; transform: rotate(90deg); }
          100% { stroke-dashoffset: -140; transform: rotate(270deg); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="max-w-2xl text-left mb-24">
          <span className="font-orbitron font-extrabold text-xs tracking-widest text-[#00A8E8] uppercase block mb-3">
            Our Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0B2545] mb-6">
            The SHM Engineering Lifecycle
          </h2>
          <p className="text-slate-700 font-medium">
            How we translate complex corporate operations into secure, high-yield digital portals step-by-step.
          </p>
        </div>

        {/* Horizontal Timeline Track */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-8 items-stretch justify-between">

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start text-left relative group"
            >

              {/* Year Bubble with Tracing Reloading Dark Navy Circle */}
              <div className="relative w-14 h-14 rounded-full bg-white border border-slate-200 flex items-center justify-center mb-6 group-hover:border-[#00A8E8] transition-colors duration-300 shadow-sm">
                <span className="font-orbitron font-extrabold text-sm text-[#0B2545] relative z-10">
                  {step.step}
                </span>

                {/* Dark Navy reloading ring animation */}
                <div className="absolute inset-0 pointer-events-none z-10 p-0.5">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle
                      cx="50"
                      cy="50"
                      r="46"
                      className="timeline-svg-circle"
                    />
                  </svg>
                </div>
              </div>

              {/* Step info block */}
              <div className="relative z-10 w-full">
                <div className="inline-flex p-2 bg-white border border-slate-200 rounded-xl mb-3 group-hover:border-[#00A8E8] transition-colors duration-300 shadow-sm">
                  {step.icon}
                </div>

                <h3 className="font-montserrat font-extrabold text-sm text-[#0B2545] mb-2 group-hover:text-[#00A8E8] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                  {indDescFix(step.desc)}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

// Helper to keep desc clean
function indDescFix(str: string) {
  return str;
}
