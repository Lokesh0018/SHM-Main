import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { m } from 'framer-motion';
import { Magnet } from '../ui/Magnet';
import { Mail, Phone, MapPin, ArrowUp, ArrowRight, Sparkles, CircleCheck, MessageCircle } from 'lucide-react';

/**
 * Footer background: soft aurora + masked tech grid (CSS),
 * under a canvas "data network":
 *  - two depth layers of drifting nodes, plus a layer of fine twinkling dust
 *  - multi-hop data packets that route across links and light up nodes they reach
 *  - periodic "ping" ripples from hub nodes that energise nodes as the wave passes
 *  - cursor response (no glow): nodes are drawn toward the cursor and link to it, dust is
 *    gently pushed aside, and a click/tap sends out a ping ripple
 * Frame-rate independent, pauses off-screen, single static frame for reduced-motion users.
 */
function FooterNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement?.parentElement; // the <footer>
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    // Phones / low-power devices: fewer particles and a 30fps cap to save CPU and battery
    const lowPower =
      !finePointer ||
      (typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 8) <= 4);
    const FRAME_MS = lowPower ? 1000 / 30 : 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const PULL_RADIUS = 190;
    const PUSH_RADIUS = 120;

    interface Node {
      x: number; y: number; vx: number; vy: number;
      z: number; // depth 0.35 (far) … 1 (near)
      r: number; phase: number; hub: boolean; energy: number;
    }
    interface Packet { from: number; to: number; t: number; speed: number; hops: number }
    interface Ripple { x: number; y: number; r: number; max: number }
    interface Dust { x: number; y: number; vx: number; vy: number; r: number; a: number; phase: number; tw: number; cyan: boolean }

    const CYAN = '0, 168, 232';
    const SKY = '95, 208, 255';
    const NAVY = '11, 37, 69';
    const DEEP = '0, 119, 168'; // darker brand blue for clearly visible links on the light footer

    let width = 0;
    let height = 0;
    let maxDist = 140;
    let nodes: Node[] = [];
    let packets: Packet[] = [];
    let ripples: Ripple[] = [];
    let dust: Dust[] = [];
    let packetTimer = 0;
    let rippleTimer = 2500;
    let rafId = 0;
    let lastTime = 0;
    let inView = false;

    const build = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      maxDist = isMobile ? 110 : 150;
      const reduced = isMobile || lowPower;
      const count = Math.round(Math.min(Math.max((width * height) / 12000, reduced ? 18 : 26), isMobile ? 28 : lowPower ? 50 : 90));

      // Fine dust specks: no links, slow upward drift + twinkle (cheap, adds density)
      const dustCount = Math.round(Math.min(Math.max((width * height) / 5500, reduced ? 24 : 40), isMobile ? 40 : lowPower ? 100 : 190));
      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 4,
        vy: -(2 + Math.random() * 6),
        r: 0.4 + Math.random() * 1.1,
        a: 0.12 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        tw: 0.6 + Math.random() * 1.6,
        cyan: Math.random() < 0.45,
      }));

      nodes = Array.from({ length: count }, () => {
        const z = 0.35 + Math.random() * 0.65;
        const angle = Math.random() * Math.PI * 2;
        const speed = (4 + Math.random() * 8) * z; // far nodes drift slower
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          z,
          r: (0.9 + Math.random() * 1.1) * (0.6 + z * 0.7),
          phase: Math.random() * Math.PI * 2,
          hub: z > 0.7 && Math.random() < 0.28,
          energy: 0,
        };
      });
      packets = [];
      ripples = [];
    };

    const dist = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y);
    const canLink = (a: Node, b: Node) => Math.abs(a.z - b.z) < 0.38 && dist(a, b) < maxDist;

    const neighbours = (i: number, exclude: number) => {
      const out: number[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j !== i && j !== exclude && canLink(nodes[i], nodes[j])) out.push(j);
      }
      return out;
    };

    const spawnPacket = () => {
      const start = Math.floor(Math.random() * nodes.length);
      const next = neighbours(start, -1);
      if (next.length) {
        packets.push({ from: start, to: next[Math.floor(Math.random() * next.length)], t: 0, speed: 0.55 + Math.random() * 0.45, hops: 0 });
      }
    };

    const spawnRipple = (x?: number, y?: number) => {
      if (x === undefined || y === undefined) {
        const hubs = nodes.filter((n) => n.hub);
        if (!hubs.length) return;
        const h = hubs[Math.floor(Math.random() * hubs.length)];
        h.energy = 1;
        x = h.x;
        y = h.y;
      }
      ripples.push({ x, y, r: 0, max: Math.min(Math.max(width, height) * 0.45, 460) });
    };

    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const animate = !reduceMotion && dt > 0;
      const s = dt / 1000;

      // Dust layer (drawn first, behind the network)
      const ts = time / 1000;
      for (const d of dust) {
        if (animate) {
          d.x += d.vx * s;
          d.y += d.vy * s;
          // Cursor gently pushes dust aside
          if (pointer.active) {
            const dx = d.x - pointer.x;
            const dy = d.y - pointer.y;
            const dd = Math.hypot(dx, dy);
            if (dd < PUSH_RADIUS && dd > 0.5) {
              const push = (1 - dd / PUSH_RADIUS) ** 2 * 90 * s;
              d.x += (dx / dd) * push;
              d.y += (dy / dd) * push;
            }
          }
          if (d.y < -10) { d.y = height + 10; d.x = Math.random() * width; }
          if (d.x < -10) d.x = width + 10; else if (d.x > width + 10) d.x = -10;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(ts * d.tw + d.phase);
        ctx.fillStyle = d.cyan ? `rgba(${CYAN}, ${d.a * 1.3 * twinkle})` : `rgba(${NAVY}, ${d.a * 1.1 * twinkle})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Move nodes + energy decay
      if (animate) {
        for (const n of nodes) {
          n.x += n.vx * s;
          n.y += n.vy * s;
          // Cursor draws nearby nodes in (stronger for the near layer)
          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dd = Math.hypot(dx, dy);
            if (dd < PULL_RADIUS && dd > 24) {
              const pull = (1 - dd / PULL_RADIUS) * 22 * n.z * s;
              n.x += (dx / dd) * pull;
              n.y += (dy / dd) * pull;
            }
          }
          if (n.x < -30) n.x = width + 30; else if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30; else if (n.y > height + 30) n.y = -30;
          n.energy = Math.max(0, n.energy - s * 1.1);
        }
      }

      // Ripples: expand, draw ring, energise nodes on the wavefront
      if (animate) {
        ripples = ripples.filter((rp) => {
          rp.r += 230 * s;
          if (rp.r > rp.max) return false;
          const fade = 1 - rp.r / rp.max;
          ctx.strokeStyle = `rgba(${CYAN}, ${0.22 * fade})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = `rgba(${SKY}, ${0.1 * fade})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, Math.max(0, rp.r - 5), 0, Math.PI * 2);
          ctx.stroke();
          for (const n of nodes) {
            const d = Math.hypot(n.x - rp.x, n.y - rp.y);
            if (Math.abs(d - rp.r) < 14) n.energy = Math.max(n.energy, 0.9 * fade + 0.1);
          }
          return true;
        });
      }

      // Links (same depth band only → layered look)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          if (Math.abs(a.z - b.z) >= 0.38) continue;
          const d = dist(a, b);
          if (d >= maxDist) continue;
          const closeness = (1 - d / maxDist) ** 1.4;
          const depth = Math.min(a.z, b.z);
          const glow = Math.max(a.energy, b.energy);
          ctx.lineWidth = 0.8 + depth * 0.6 + glow * 0.8;
          ctx.strokeStyle = `rgba(${DEEP}, ${closeness * (0.18 + depth * 0.27 + glow * 0.35)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Thin links from the cursor to nearby nodes (no glow)
      if (pointer.active) {
        ctx.lineWidth = 0.8;
        for (const n of nodes) {
          if (n.z < 0.55) continue;
          const dd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dd < PULL_RADIUS) {
            ctx.strokeStyle = `rgba(${DEEP}, ${0.45 * (1 - dd / PULL_RADIUS)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      const t = time / 1000;
      for (const n of nodes) {
        const pulse = 1 + Math.sin(t * 1.5 + n.phase) * 0.18;
        const e = n.energy;
        if (n.hub || e > 0.05) {
          const haloR = n.r * (n.hub ? 4.2 : 3) * pulse * (1 + e * 0.8);
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
          halo.addColorStop(0, `rgba(${CYAN}, ${(n.hub ? 0.18 : 0) + e * 0.35})`);
          halo.addColorStop(1, `rgba(${CYAN}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }
        const base = n.hub
          ? `rgba(${DEEP}, ${0.7 + 0.3 * n.z})`
          : e > 0.05
            ? `rgba(${CYAN}, ${0.25 + e * 0.6})`
            : `rgba(${NAVY}, ${0.3 + n.z * 0.35})`;
        ctx.fillStyle = base;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse * (1 + e * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }

      // Multi-hop data packets
      if (animate) {
        packetTimer -= dt;
        if (packetTimer <= 0 && packets.length < (width < 768 ? 4 : 10)) {
          spawnPacket();
          packetTimer = 260 + Math.random() * 360;
        }
        const next: Packet[] = [];
        for (const p of packets) {
          const a = nodes[p.from];
          const b = nodes[p.to];
          if (!a || !b || dist(a, b) > maxDist * 1.15) continue;
          p.t += (p.speed * dt) / 1000;

          if (p.t >= 1) {
            b.energy = Math.max(b.energy, 0.7);
            if (p.hops < 4 && Math.random() < 0.7) {
              const options = neighbours(p.to, p.from);
              if (options.length) {
                next.push({ from: p.to, to: options[Math.floor(Math.random() * options.length)], t: 0, speed: p.speed, hops: p.hops + 1 });
              }
            }
            continue;
          }

          const x = a.x + (b.x - a.x) * p.t;
          const y = a.y + (b.y - a.y) * p.t;
          const tail = Math.max(0, p.t - 0.28);
          const tx = a.x + (b.x - a.x) * tail;
          const ty = a.y + (b.y - a.y) * tail;
          const depth = Math.min(a.z, b.z);

          const trail = ctx.createLinearGradient(tx, ty, x, y);
          trail.addColorStop(0, `rgba(${CYAN}, 0)`);
          trail.addColorStop(1, `rgba(${CYAN}, ${0.45 + depth * 0.4})`);
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.2 + depth;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${SKY}, ${0.6 + depth * 0.4})`;
          ctx.beginPath();
          ctx.arc(x, y, 1.4 + depth * 0.9, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
        packets = next;

        // Periodic hub pings
        rippleTimer -= dt;
        if (rippleTimer <= 0) {
          spawnRipple();
          rippleTimer = 3800 + Math.random() * 3200;
        }
      }
    };

    const loop = (time: number) => {
      if (!inView || document.hidden) { rafId = 0; return; }
      // Frame cap on low-power devices: skip frames until enough time has passed
      if (FRAME_MS && lastTime && time - lastTime < FRAME_MS - 1) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      const dt = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      draw(time, dt);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion || rafId || !inView || document.hidden) return;
      lastTime = 0;
      rafId = requestAnimationFrame(loop);
    };

    build();
    draw(0, 0);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      start();
    }, { rootMargin: '120px' });
    io.observe(host);

    const onVisibility = () => start();

    // Cursor tracking (listeners on the footer; the canvas itself ignores pointer events)
    const toLocal = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onDown = (e: PointerEvent) => {
      if (ripples.length >= 4) return;
      const p = toLocal(e);
      spawnRipple(p.x, p.y);
    };
    if (!reduceMotion) {
      host.addEventListener('pointerdown', onDown);
      if (finePointer) {
        host.addEventListener('pointermove', onMove);
        host.addEventListener('pointerleave', onLeave);
      }
    }
    document.addEventListener('visibilitychange', onVisibility);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { build(); draw(0, 0); }, 120);
    });
    ro.observe(host);

    return () => {
      io.disconnect();
      ro.disconnect();
      clearTimeout(resizeTimer);
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden" aria-hidden="true">
      {/* Base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-[#F1F6FB] to-[#E8F0F8]" />
      {/* Aurora blobs */}
      <div className="animate-footer-aurora-a absolute -left-[10%] top-[30%] h-[460px] w-[460px] rounded-full bg-brand/12 blur-[120px]" />
      <div className="animate-footer-aurora-b absolute -right-[8%] bottom-[-10%] h-[520px] w-[520px] rounded-full bg-[#6D5BD0]/10 blur-[130px]" />
      {/* Tech grid, faded toward the edges */}
      <div className="bg-tech-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_60%,black,transparent)]" />
      {/* Network canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />
      {/* Bottom horizon line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent" />
    </div>
  );
}

const SOLUTION_LINKS = [
  'Enterprise Software',
  'Custom Web Applications',
  'Mobile Applications',
  'AI & Automation Solutions',
  'Cyber Security',
  'Cloud Infrastructure',
];

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services & Tech Stack', path: '/services' },
  { name: 'Our Products', path: '/products' },
  { name: 'Our Clients', path: '/clients' },
  { name: 'Contact Us', path: '/contact' },
];

const LEGAL_LINKS = ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'];

const SOCIAL_LINKS: { name: string; href: string; hover: string; icon: ReactNode }[] = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/shmtechnologies/',
    hover: 'text-[#0A66C2] hover:border-[#0A66C2] hover:bg-[#0A66C2]/5',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@SHMTECHNOLOGIES',
    hover: 'text-[#FF0000] hover:border-[#FF0000] hover:bg-[#FF0000]/5',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/shm_technologies/',
    hover: 'hover:border-[#E1306C] hover:bg-[#E1306C]/5',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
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
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/shmtechoffical',
    hover: 'text-black hover:border-black hover:bg-black/5',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="mb-3 flex items-center gap-2.5 font-montserrat text-xs font-extrabold uppercase tracking-widest text-navy sm:mb-5">
      <span className="h-3.5 w-1 rounded-full bg-brand" aria-hidden="true" />
      {children}
    </h4>
  );
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex py-2 text-sm font-medium leading-snug text-slate-600 sm:py-0.5 transition-colors duration-200 hover:text-navy focus:outline-none focus-visible:text-navy focus-visible:ring-2 focus-visible:ring-brand/60 rounded"
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
      />
    </Link>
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
    <footer className="relative z-10 border-t border-slate-200 bg-slate-100 pt-10 pb-28 px-4 sm:pt-16 sm:pb-10 sm:px-6 overflow-hidden">
      {/* Animated aurora + data-network background */}
      <FooterNetworkBackground />

      {/* Top Border Cyan Light Sweep */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand/50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ========================================================================= */}
        {/* PRE-FOOTER ENTERPRISE CTA BANNER                                          */}
        {/* ========================================================================= */}
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-12 overflow-hidden rounded-2xl border border-white/10 bg-navy text-white shadow-[0_30px_80px_-30px_rgba(11,37,69,0.65)] sm:mb-16 sm:rounded-3xl"
        >
          {/* Decorative layers */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy via-[#0D3059] to-[#0F4470]" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_65%)]"
          />
          {/* SHM logo watermark — badge cropped, inverted to light marks, screen-blended into the navy */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-18%] bottom-[-30%] h-[340px] w-[340px] sm:right-[-10%] sm:bottom-[-35%] sm:h-[440px] sm:w-[440px] lg:right-[-4%] lg:top-1/2 lg:bottom-auto lg:h-[520px] lg:w-[520px] lg:-translate-y-1/2 select-none"
          >
            {/* Orbit rings echoing the logo's swoosh */}
            <div className="absolute inset-[-6%] rounded-full border border-dashed border-[#5FD0FF]/20 animate-[footerRingSpin_90s_linear_infinite]" />
            <div className="absolute inset-[-14%] rounded-full border border-white/[0.06]" />
            <img
              src="/logo-384.webp?v=2"
              width={384}
              height={370}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full -rotate-12 object-cover opacity-[0.11] mix-blend-screen [filter:grayscale(1)_invert(1)_contrast(1.4)] [mask-image:radial-gradient(circle_at_60%_50%,black_45%,transparent_72%)]"
              style={{ clipPath: 'circle(43% at 50% 49%)' }}
            />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-brand/25 blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-500/15 blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-8 lg:gap-12 p-5 sm:p-10 lg:p-14">

            {/* Left: message */}
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/35 bg-brand/10 px-3.5 py-1.5 font-orbitron text-[11px] font-bold uppercase tracking-widest text-[#5FD0FF]">
                <Sparkles size={12} aria-hidden="true" />
                Let's Build Something Great
              </span>
              <h3 className="mt-4 sm:mt-5 font-montserrat text-[26px] sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.15] text-white">
                Ready to Accelerate Your{' '}
                <span className="bg-gradient-to-r from-[#5FD0FF] to-brand bg-clip-text text-transparent">
                  Digital Transformation?
                </span>
              </h3>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                Connect with our team to discuss your requirements, architecture, and the right technology solution for your business.
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm font-medium text-slate-200 sm:mt-6 sm:flex sm:flex-wrap sm:gap-x-6">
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
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:p-6 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Get started</p>
                <div className="mt-4 flex flex-col gap-3">
                  <Magnet strength={10} className="w-full">
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="group flex w-full min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 font-orbitron text-xs font-extrabold uppercase tracking-wider text-navy shadow-[0_8px_24px_-6px_rgba(0,168,232,0.6)] transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                    >
                      Start a Project
                      <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </Magnet>
                  <a
                    href="https://wa.me/918985756795"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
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
        </m.div>

        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-12 pb-10 sm:pb-14 text-left">

          {/* COLUMN 1: Brand */}
          <div className="col-span-2 lg:col-span-4 flex flex-col border-b border-slate-200/80 pb-8 sm:border-0 sm:pb-0">
            <Link
              to="/"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-4 self-start rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-100"
              aria-label="SHM Technologies Homepage"
            >
              {/* Logo badge: rotating gradient ring + soft halo, image cropped to the round badge (hides the PNG's dark corners) */}
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <span className="relative h-full w-full overflow-hidden rounded-full p-[2px] shadow-[0_6px_16px_-8px_rgba(11,37,69,0.35)]">
                  <span
                    aria-hidden="true"
                    className="animate-footer-ring absolute -inset-1/2 [background:conic-gradient(from_0deg,#00A8E8,#0B2545_30%,#5FD0FF_55%,#0B2545_80%,#00A8E8)] [animation-play-state:paused] group-hover:[animation-play-state:running]"
                  />
                  <span className="relative block h-full w-full overflow-hidden rounded-full bg-white">
                    <img
                      src="/logo-384.webp?v=2"
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover origin-[50%_49%] scale-[1.12] transition-transform duration-300 ease-out group-hover:scale-[1.18]"
                      style={{ clipPath: 'circle(44.5% at 50% 49%)' }}
                    />
                  </span>
                </span>
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-montserrat text-xl font-extrabold tracking-tight text-navy">
                  SHM <span className="text-[#0077A8]">Technologies</span>
                </span>
                <span className="mt-1 flex items-center gap-2 font-orbitron text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                  <span className="h-px w-5 bg-brand" aria-hidden="true" />
                  Innovating the Future
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
              An enterprise-grade technology company specializing in software engineering, AI systems, cybersecurity infrastructure, and cloud networking solutions.
            </p>

            <p className="mt-7 text-[11px] font-bold uppercase tracking-widest text-slate-500">Follow us</p>
            <ul className="mt-3 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ name, href, hover, icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SHM Technologies on ${name}`}
                    title={name}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm sm:h-10 sm:w-10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 ${hover}`}
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 2: Business Solutions */}
          <nav aria-label="Business solutions" className="col-span-1 lg:col-span-3">
            <FooterHeading>Business Solutions</FooterHeading>
            <ul className="space-y-0.5 sm:space-y-3">
              {SOLUTION_LINKS.map((name) => (
                <li key={name}>
                  <FooterLink to="/services">{name}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 3: Navigation */}
          <nav aria-label="Footer navigation" className="col-span-1 lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="space-y-0.5 sm:space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <FooterLink to={item.path}>{item.name}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 4: Contact & Office Info */}
          <div className="col-span-2 lg:col-span-3">
            <FooterHeading>Get in Touch</FooterHeading>
            <address className="not-italic rounded-2xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur-sm sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href="https://maps.app.goo.gl/JKxEePTKEdZVCcX39"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-brand/10 text-[#0077A8]">
                      <MapPin size={16} aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-navy">
                      <span className="block font-semibold text-navy">Visakhapatnam, AP 530048</span>
                      R985+423, Vinayaka Swamy Temple Rd, Krishna Nagar, Madhurawada
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918985756795"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-700">
                      <Phone size={16} aria-hidden="true" />
                    </span>
                    <span className="text-slate-600 transition-colors duration-200 group-hover:text-navy">
                      <span className="block font-semibold text-navy">+91 8985756795</span>
                      Call or WhatsApp
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/917989264965"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-700">
                      <MessageCircle size={16} aria-hidden="true" />
                    </span>
                    <span className="text-slate-600 transition-colors duration-200 group-hover:text-navy">
                      <span className="block font-semibold text-navy">+91 7989264965</span>
                      Secondary WhatsApp
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@shmtechnologies.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-brand/10 text-[#0077A8]">
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 text-slate-600 transition-colors duration-200 group-hover:text-navy">
                      <span className="block truncate font-semibold text-navy">info@shmtechnologies.com</span>
                      Mon – Fri, 9:00 AM – 5:30 PM IST
                    </span>
                  </a>
                </li>
              </ul>
            </address>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col-reverse items-center justify-between gap-5 border-t border-slate-200 pt-6 sm:pt-7 md:flex-row">
          <p className="text-center text-xs font-medium text-slate-600 md:text-left">
            © {new Date().getFullYear()} SHM Technologies. All rights reserved.
          </p>

          <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:gap-6">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-slate-600">
              {LEGAL_LINKS.map((name) => (
                <li key={name}>
                  <Link to="/" className="inline-flex min-h-[40px] items-center rounded transition-colors duration-200 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60 sm:min-h-0">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-5 sm:h-10 sm:px-4 text-xs font-bold uppercase tracking-wider text-navy shadow-sm transition-colors duration-200 hover:border-brand hover:text-[#0077A8] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60"
              aria-label="Scroll to top of page"
            >
              Back to top
              <ArrowUp size={14} className="transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
