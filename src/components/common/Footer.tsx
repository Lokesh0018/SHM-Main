import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Magnet } from '../ui/Magnet';
import { Mail, Phone, MapPin, ArrowUp, ArrowRight, Sparkles, CircleCheck } from 'lucide-react';

function FooterAtomNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      glowColor: string;
      pulseOffset: number;
    }

    interface AtomCluster {
      xRatio: number;
      yRatio: number;
      radiusX: number;
      radiusY: number;
      angle: number;
      rotationSpeed: number;
      tilt: number;
      electrons: Array<{ angle: number; speed: number; radius: number; color: string }>;
    }

    let nodes: Node[] = [];
    let atomClusters: AtomCluster[] = [];

    const initScene = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      const isMobile = width < 768;
      const nodeCount = isMobile ? 14 : 32;

      const colors = [
        { main: 'rgba(14, 165, 233, 0.32)', glow: 'rgba(217, 242, 255, 0.25)' }, // SHM Blue & Light Blue
        { main: 'rgba(141, 216, 255, 0.35)', glow: 'rgba(141, 216, 255, 0.2)' }, // Soft Blue
        { main: 'rgba(11, 59, 102, 0.24)', glow: 'rgba(14, 165, 233, 0.15)' },  // Deep Blue
      ];

      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        const c = colors[i % colors.length];
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.18 : 0.26),
          vy: (Math.random() - 0.5) * (isMobile ? 0.18 : 0.26),
          radius: Math.random() * 1.2 + 1.2,
          color: c.main,
          glowColor: c.glow,
          pulseOffset: Math.random() * Math.PI * 2
        });
      }

      // Create subtle orbital atom centers
      atomClusters = isMobile
        ? [
            {
              xRatio: 0.5,
              yRatio: 0.65,
              radiusX: 85,
              radiusY: 34,
              angle: 0,
              rotationSpeed: 0.003,
              tilt: -Math.PI / 6,
              electrons: [
                { angle: 0, speed: 0.007, radius: 2.2, color: 'rgba(14, 165, 233, 0.45)' },
                { angle: Math.PI, speed: 0.007, radius: 1.8, color: 'rgba(141, 216, 255, 0.45)' }
              ]
            }
          ]
        : [
            {
              xRatio: 0.18,
              yRatio: 0.48,
              radiusX: 110,
              radiusY: 42,
              angle: 0,
              rotationSpeed: 0.0025,
              tilt: -Math.PI / 5,
              electrons: [
                { angle: 0, speed: 0.006, radius: 2.2, color: 'rgba(14, 165, 233, 0.4)' },
                { angle: Math.PI * 0.8, speed: 0.006, radius: 1.8, color: 'rgba(141, 216, 255, 0.4)' }
              ]
            },
            {
              xRatio: 0.82,
              yRatio: 0.62,
              radiusX: 125,
              radiusY: 46,
              angle: 0,
              rotationSpeed: -0.002,
              tilt: Math.PI / 4.5,
              electrons: [
                { angle: Math.PI * 0.4, speed: -0.0055, radius: 2.2, color: 'rgba(14, 165, 233, 0.4)' },
                { angle: Math.PI * 1.4, speed: -0.0055, radius: 1.8, color: 'rgba(141, 216, 255, 0.4)' }
              ]
            }
          ];
    };

    initScene();

    let isInView = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasInView = isInView;
        isInView = entry.isIntersecting;
        if (!wasInView && isInView && !prefersReducedMotion) {
          cancelAnimationFrame(animationId);
          animationId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02, rootMargin: '100px' }
    );
    observer.observe(canvas);

    const render = (time = 0) => {
      if (!isInView) {
        animationId = 0;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle atom clusters with orbital rings
      atomClusters.forEach(cluster => {
        const cx = cluster.xRatio * width;
        const cy = cluster.yRatio * height;

        // Core nucleus glow
        const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
        coreGlow.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        coreGlow.addColorStop(0.5, 'rgba(141, 216, 255, 0.04)');
        coreGlow.addColorStop(1, 'rgba(217, 242, 255, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 60, 0, Math.PI * 2);
        ctx.fill();

        // Nucleus center dot
        ctx.fillStyle = 'rgba(14, 165, 233, 0.35)';
        ctx.beginPath();
        ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Orbital ring 1
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(cluster.tilt);
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.11)';
        ctx.lineWidth = 0.85;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(0, 0, cluster.radiusX, cluster.radiusY, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Orbital ring 2 (counter-tilted)
        ctx.rotate(-cluster.tilt * 2);
        ctx.strokeStyle = 'rgba(141, 216, 255, 0.09)';
        ctx.beginPath();
        ctx.ellipse(0, 0, cluster.radiusX * 0.85, cluster.radiusY * 0.9, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Orbiting particles (electrons)
        cluster.electrons.forEach(el => {
          if (!prefersReducedMotion) {
            el.angle += el.speed;
          }
          const ex = cx + Math.cos(el.angle) * cluster.radiusX * Math.cos(cluster.tilt) - Math.sin(el.angle) * cluster.radiusY * Math.sin(cluster.tilt);
          const ey = cy + Math.cos(el.angle) * cluster.radiusX * Math.sin(cluster.tilt) + Math.sin(el.angle) * cluster.radiusY * Math.cos(cluster.tilt);

          ctx.fillStyle = el.color;
          ctx.beginPath();
          ctx.arc(ex, ey, el.radius, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      // 2. Draw network connections between drifting nodes
      const maxDistance = width < 768 ? 90 : 120;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = 0.14 * (1 - dist / maxDistance);
            ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw drifting network nodes
      const t = time * 0.002;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pulse = 1 + Math.sin(t + node.pulseOffset) * 0.18;

        // Node circle
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * pulse, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    render(0);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initScene();
        if (prefersReducedMotion) {
          render(0);
        }
      }, 100);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationId);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

/**
 * Enterprise Footer component.
 * Features a high-contrast pre-footer CTA banner with Magnet button, subtle atom and digital network background,
 * clean multi-column enterprise footer links, and quick navigation.
 */
export function Footer() {
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-200 bg-slate-100/95 backdrop-blur-md pt-16 pb-10 px-4 sm:px-6 overflow-hidden">
      {/* Dynamic Futuristic Atom & Network Background Effect */}
      <FooterAtomNetworkCanvas />

      {/* Top Border Cyan Light Sweep */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00A8E8]/40 to-transparent pointer-events-none" />

      {/* Decorative background glow */}
      <div className="absolute w-[300px] h-[300px] bg-[#00A8E8]/5 rounded-full blur-[80px] -bottom-32 -left-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ========================================================================= */}
        {/* PRE-FOOTER ENTERPRISE CTA BANNER                                          */}
        {/* ========================================================================= */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-16 overflow-hidden rounded-3xl border border-white/10 bg-[#0B2545] text-white shadow-[0_30px_80px_-30px_rgba(11,37,69,0.65)]"
        >
          {/* Decorative layers */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0B2545] via-[#0D3059] to-[#0F4470]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_65%)]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-[#00A8E8]/25 blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#00A8E8]/70 to-transparent" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 p-7 sm:p-10 lg:p-14">

            {/* Left: message */}
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00A8E8]/35 bg-[#00A8E8]/10 px-3.5 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#5FD0FF]">
                <Sparkles size={12} aria-hidden="true" />
                Let's Build Something Great
              </span>
              <h3 className="mt-5 font-montserrat text-[28px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] text-white">
                Ready to Accelerate Your{' '}
                <span className="bg-gradient-to-r from-[#5FD0FF] to-[#00A8E8] bg-clip-text text-transparent">
                  Digital Transformation?
                </span>
              </h3>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                Connect with our team to discuss your requirements, architecture, and the right technology solution for your business.
              </p>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-slate-200">
                {['Reply within 24 hours', 'Dedicated solutions engineer', '24/7 SLA support'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CircleCheck size={16} className="shrink-0 text-[#5FD0FF]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: actions */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:p-6 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Get started</p>
                <div className="mt-4 flex flex-col gap-3">
                  <Magnet strength={10} className="w-full">
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="group flex w-full min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#00A8E8] px-8 py-4 font-orbitron text-xs font-extrabold uppercase tracking-wider text-[#0B2545] shadow-[0_8px_24px_-6px_rgba(0,168,232,0.6)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
                    >
                      Start a Project
                      <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </Magnet>
                  <a
                    href="https://wa.me/918985756795"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545]"
                  >
                    <Phone size={15} aria-hidden="true" />
                    Talk to an Expert
                  </a>
                </div>
                <p className="mt-4 text-center text-xs text-slate-400">
                  Or email{' '}
                  <a href="mailto:info@shmtechnologies.com" className="font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline">
                    info@shmtechnologies.com
                  </a>
                </p>
              </div>
            </div>

          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-left">

          {/* COLUMN 1: Company Profile */}
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center justify-center p-1 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#00A8E8] hover:shadow-[0_0_15px_rgba(0,168,232,0.3)] transition-all duration-300 group w-12 h-12 mb-2"
              aria-label="SHM Technologies Homepage"
            >
              <img
                src="/logo.png"
                alt="SHM Technologies Logo"
                className="w-full h-full object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              SHM Technologies is an enterprise-grade technology company specializing in software engineering, AI systems, cybersecurity infrastructure, and cloud networking solutions. We build tomorrow's digital assets.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://www.linkedin.com/company/shmtechnologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-slate-300 hover:border-[#0A66C2] text-[#0A66C2] bg-white hover:bg-slate-50 transition-all shadow-xs hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(10,102,194,0.2)]"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="h-4 w-4">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@SHMTECHNOLOGIES"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-slate-300 hover:border-[#FF0000] text-[#FF0000] bg-white hover:bg-slate-50 transition-all shadow-xs hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(255,0,0,0.2)]"
                aria-label="YouTube"
                title="YouTube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="h-4 w-4">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/shm_technologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-slate-300 hover:border-[#E1306C] bg-white hover:bg-slate-50 transition-all shadow-xs hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(225,48,108,0.2)]"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" className="h-4 w-4">
                  <defs>
                    <linearGradient id="shm-instagram-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#FCAF45" />
                      <stop offset="20%" stopColor="#F77737" />
                      <stop offset="40%" stopColor="#FD1D1D" />
                      <stop offset="60%" stopColor="#E1306C" />
                      <stop offset="80%" stopColor="#C13584" />
                      <stop offset="100%" stopColor="#833AB4" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#shm-instagram-gradient)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://x.com/shmtechoffical"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-slate-300 hover:border-black text-black bg-white hover:bg-slate-50 transition-all shadow-xs hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                aria-label="X"
                title="X"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="h-4 w-4">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: Business Solutions */}
          <div>
            <h4 className="font-montserrat font-extrabold text-sm tracking-wider uppercase mb-6 text-[#0B2545]">
              Business Solutions
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-700 font-semibold">
              {[
                { name: 'Enterprise Software', path: '/services' },
                { name: 'Custom Web Applications', path: '/services' },
                { name: 'Mobile Applications', path: '/services' },
                { name: 'AI & Automation Solutions', path: '/services' },
                { name: 'Cyber Security', path: '/services' },
                { name: 'Cloud Infrastructure', path: '/services' },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="group inline-flex items-center gap-1.5 hover:text-[#00A8E8] transition-colors relative py-0.5">
                    <span>{item.name}</span>
                    <span className="w-0 group-hover:w-full absolute bottom-0 left-0 h-[1.5px] bg-[#00A8E8] transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Navigation */}
          <div>
            <h4 className="font-montserrat font-extrabold text-sm tracking-wider uppercase mb-6 text-[#0B2545]">
              Quick Navigation
            </h4>
            <ul className="space-y-3.5 text-sm text-slate-700 font-semibold">
              {[
                { name: 'Home Page', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Services & Tech Stack', path: '/services' },
                { name: 'Our Products', path: '/products' },
                { name: 'Our Clients', path: '/clients' },
                { name: 'Careers', path: '/careers' },
                { name: 'Contact Us', path: '/contact' },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="group inline-flex items-center gap-1.5 hover:text-[#00A8E8] transition-colors relative py-0.5">
                    <span>{item.name}</span>
                    <span className="w-0 group-hover:w-full absolute bottom-0 left-0 h-[1.5px] bg-[#00A8E8] transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact & Office Info */}
          <div>
            <h4 className="font-montserrat font-extrabold text-sm tracking-wider uppercase mb-6 text-[#0B2545]">
              Corporate Office
            </h4>
            <ul className="space-y-4 text-sm text-slate-700 font-semibold">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#00A8E8] mt-0.5 shrink-0" />
                <a
                  href="https://maps.app.goo.gl/JKxEePTKEdZVCcX39"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00A8E8] transition-colors"
                >
                  R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam, AP 530048
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#25D366] shrink-0" />
                <a href="https://wa.me/918985756795" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors">+91 8985756795 (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#00A8E8] shrink-0" />
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@shmtechnologies.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00A8E8] transition-colors"
                >
                  info@shmtechnologies.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs text-slate-600 text-center md:text-left font-medium">
            <p className="mb-2">
              © {new Date().getFullYear()} SHM Technologies. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[11px] text-slate-600 mt-1">
              <Link to="/" className="hover:text-[#0B2545] transition-colors">Privacy Policy</Link>
              <span>•</span>
              <Link to="/" className="hover:text-[#0B2545] transition-colors">Terms of Service</Link>
              <span>•</span>
              <Link to="/" className="hover:text-[#0B2545] transition-colors">Cookie Policy</Link>
              <span>•</span>
              <Link to="/" className="hover:text-[#0B2545] transition-colors">Sitemap</Link>
            </div>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="group p-3 rounded-xl border border-slate-300 bg-white hover:border-[#00A8E8] text-[#0B2545] hover:text-[#00A8E8] shadow-sm hover:shadow-md transition-all cursor-pointer"
            aria-label="Scroll to top of page"
          >
            <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
