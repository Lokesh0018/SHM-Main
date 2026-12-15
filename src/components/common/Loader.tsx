import { useEffect, useState } from 'react';
import { m } from 'framer-motion';

// Single short step: the page is already loading underneath, so keep the intro brief (~0.3s + fade)
const LOADING_STEPS = [
  "SHM Technologies"
];
const TYPE_MS = 8;
const HOLD_MS = 180;

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  /* ── Ultra-fast typing sequencer (sub-second launch) ── */
  useEffect(() => {
    let t: number;
    const cur = LOADING_STEPS[stepIndex];
    if (!isDeleting) {
      if (displayedText.length < cur.length) {
        t = window.setTimeout(() =>
          setDisplayedText(cur.slice(0, displayedText.length + 1)), TYPE_MS);
      } else if (stepIndex === LOADING_STEPS.length - 1) {
        t = window.setTimeout(onComplete, HOLD_MS);
      } else {
        t = window.setTimeout(() => setIsDeleting(true), 250);
      }
    } else {
      if (displayedText.length > 0) {
        t = window.setTimeout(() =>
          setDisplayedText(displayedText.slice(0, -1)), 6);
      } else {
        setIsDeleting(false);
        setStepIndex(p => p + 1);
      }
    }
    return () => clearTimeout(t);
  }, [displayedText, isDeleting, stepIndex, onComplete]);

  return (
    <m.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 40%, #FFFFFF 0%, #F8FAFC 65%, #E2E8F0 100%)'
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {/* ── CSS STYLES FOR THE ANIMATED STAGE ── */}
      <style>{`
        .loader-stage {
          width: min(80vw, 400px);
          aspect-ratio: 1/1;
          perspective: 1600px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .loader-card {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: loaderFloat 5s ease-in-out infinite;
          transition: transform 0.15s ease-out;
          transform: rotateX(0deg) rotateY(-16deg);
        }

        @keyframes loaderFloat {
          0%, 100% { margin-top: 0px; }
          50% { margin-top: -14px; }
        }

        .loader-glow {
          position: absolute;
          inset: -10%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(63,169,221,0.55) 0%, rgba(63,169,221,0.0) 68%);
          filter: blur(14px);
          animation: loaderGlowPulse 5s ease-in-out infinite;
          transform: translateZ(-40px);
          z-index: 0;
          pointer-events: none;
        }

        @keyframes loaderGlowPulse {
          0%, 100% { opacity: 0.5; transform: translateZ(-40px) scale(0.96); }
          50% { opacity: 0.95; transform: translateZ(-40px) scale(1.06); }
        }

        .loader-shadow-ellipse {
          position: absolute;
          left: 50%;
          bottom: -6%;
          width: 70%;
          height: 8%;
          background: radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 75%);
          transform: translateX(-50%);
          animation: loaderShadowPulse 5s ease-in-out infinite;
          z-index: 0;
          pointer-events: none;
        }

        @keyframes loaderShadowPulse {
          0%, 100% { opacity: 0.55; transform: translateX(-50%) scale(1); }
          50% { opacity: 0.3; transform: translateX(-50%) scale(0.82); }
        }

        .loader-logo-img {
          position: relative;
          width: 100%;
          height: 100%;
          display: block;
          border-radius: 50%;
          z-index: 1;
          -webkit-user-drag: none;
          user-select: none;
          pointer-events: none;
          filter: drop-shadow(0 10px 25px rgba(0,0,0,0.3));
        }

        .loader-sweep-clip {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          overflow: hidden;
          z-index: 3;
          pointer-events: none;
        }

        .loader-sweep {
          position: absolute;
          top: -20%;
          left: -60%;
          width: 45%;
          height: 140%;
          background: linear-gradient(75deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 45%, rgba(255,255,255,0) 100%);
          transform: rotate(8deg);
          animation: loaderSweepMove 4.2s ease-in-out infinite;
          animation-delay: 0.6s;
        }

        .loader-sweep2 {
          position: absolute;
          top: -20%;
          left: -80%;
          width: 22%;
          height: 140%;
          background: linear-gradient(75deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0) 100%);
          transform: rotate(8deg);
          animation: loaderSweepMove 4.2s ease-in-out infinite;
          animation-delay: 2.7s;
        }

        @keyframes loaderSweepMove {
          0%   { left: -60%; opacity: 0; }
          12%  { opacity: 0.9; }
          45%  { left: 120%; opacity: 0.9; }
          60%  { opacity: 0; }
          100% { left: 120%; opacity: 0; }
        }

        /* flowing data-cubes above the H, streaming down into it */
        .loader-cube-flow {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 4;
          pointer-events: none;
        }

        .loader-cube {
          position: absolute;
          opacity: 0;
          background: #46aade;
          border-radius: 2px;
          filter: drop-shadow(0 0 4px rgba(70,170,220,1));
          animation-name: loaderCubeFall;
          animation-timing-function: cubic-bezier(.35,.6,.35,1);
          animation-iteration-count: infinite;
        }

        @keyframes loaderCubeFall {
          0%   { opacity: 0; transform: translate(10px, -22px) scale(0.5); }
          15%  { opacity: 1; transform: translate(6px, -12px) scale(0.85); }
          45%  { opacity: 1; transform: translate(0px, 0px) scale(1); }
          70%  { opacity: 0.85; transform: translate(-3px, 6px) scale(1.05); }
          100% { opacity: 0; transform: translate(-3px, 10px) scale(1.05); }
        }

        /* glowing streaks raining down into the logo */
        .loader-streak {
          position: absolute;
          opacity: 0;
          width: 1.5px;
          background: linear-gradient(to bottom, rgba(70,170,220,0), rgba(70,170,220,0.85));
          animation-name: loaderStreakFall;
          animation-timing-function: ease-out;
          animation-iteration-count: infinite;
          filter: drop-shadow(0 0 3px rgba(70,170,220,0.6));
        }

        @keyframes loaderStreakFall {
          0%   { opacity: 0; transform: translateY(-14px) scaleY(0.6); }
          20%  { opacity: 0.5; }
          60%  { opacity: 0.25; transform: translateY(4px) scaleY(1); }
          100% { opacity: 0; transform: translateY(10px) scaleY(1); }
        }

        /* central H glow ellipse */
        .loader-h-glow {
          position: absolute;
          left: 44.5%;
          top: 49.5%;
          width: 12%;
          height: 16.5%;
          background: radial-gradient(ellipse, rgba(120,215,255,0.95) 0%, rgba(120,215,255,0.0) 72%);
          mix-blend-mode: screen;
          animation: loaderHPulse 2.6s ease-in-out infinite;
          z-index: 2;
          pointer-events: none;
        }

        @keyframes loaderHPulse {
          0%, 100% { opacity: 0.25; transform: scale(0.92); }
          50% { opacity: 1; transform: scale(1.12); }
        }

        /* spinning orbit ring wrapper */
        .loader-ring-spin-wrap {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 4;
          pointer-events: none;
          animation: loaderRingSpin 2.4s linear infinite;
          transform-origin: 50.1% 49.1%;
        }

        @keyframes loaderRingSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        /* sparkle pops popping around */
        .loader-sparkle {
          position: absolute;
          opacity: 0;
          background: #ffffff;
          border-radius: 50%;
          filter: drop-shadow(0 0 3px #78d7ff);
          animation-name: loaderSparklePop;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        @keyframes loaderSparklePop {
          0%   { opacity: 0; transform: scale(0.2); }
          50%  { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.2); }
        }

        /* glowing orbiting shine ring traveling exactly along the emblem ring */
        .loader-overlay-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 5;
          pointer-events: none;
        }

        .loader-overlay-svg-circle {
          stroke: #ffffff;
          stroke-width: 9px;
          fill: none;
          stroke-linecap: round;
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.95));
          stroke-dasharray: 924; /* 2 * PI * 147 */
          animation: loaderCircleTrace 2.2s ease-in-out infinite;
          transform-origin: 49.89% 44.32%;
          transform: rotate(-90deg);
        }

        @keyframes loaderCircleTrace {
          0% {
            stroke-dashoffset: 924;
            transform: rotate(-90deg);
          }
          50% {
            stroke-dashoffset: 0;
            transform: rotate(90deg);
          }
          100% {
            stroke-dashoffset: -924;
            transform: rotate(270deg);
          }
        }
      `}</style>

      {/* ── 3D Stage Container ── */}
      <div className="loader-stage" style={{ width: 'min(80vw, 420px)', aspectRatio: '457/440' }}>
        <div className="loader-card">
          {/* Cyan glow element behind the logo */}
          <div className="loader-glow" />

          {/* Under-logo dynamic shadow */}
          <div className="loader-shadow-ellipse" />

          {/* White Circular SHM Logo Image */}
          <img
            className="loader-logo-img"
            src="/logo-384.webp?v=2" width={384} height={370}
            alt="SHM Technologies"
          />

          {/* Orbiting blue shine arc traveling exactly along the existing ring */}
          <svg className="loader-overlay-svg" viewBox="0 0 457 440" xmlns="http://www.w3.org/2000/svg">
            <circle
              cx="228"
              cy="195"
              r="147"
              className="loader-overlay-svg-circle"
            />
          </svg>

          {/* Reflective sweep container with double sweep shine */}
          <div className="loader-sweep-clip">
            <div className="loader-sweep" />
            <div className="loader-sweep2" />
          </div>

          {/* Flowing data-cubes & streaks streaming above the H */}
          <div className="loader-cube-flow">
            {/* Cube 1 */}
            <div className="loader-cube" style={{ left: '50.5%', top: '34%', width: '9px', height: '9px', animationDuration: '3.0s', animationDelay: '0.1s' }} />
            {/* Cube 2 */}
            <div className="loader-cube" style={{ left: '51.8%', top: '32%', width: '7px', height: '7px', animationDuration: '3.4s', animationDelay: '0.6s' }} />
            {/* Cube 3 */}
            <div className="loader-cube" style={{ left: '49.2%', top: '36%', width: '8px', height: '8px', animationDuration: '2.7s', animationDelay: '1.3s' }} />
            {/* Cube 4 */}
            <div className="loader-cube" style={{ left: '52.5%', top: '33%', width: '10px', height: '10px', animationDuration: '3.8s', animationDelay: '0.9s' }} />
            {/* Cube 5 */}
            <div className="loader-cube" style={{ left: '50.0%', top: '35%', width: '8px', height: '8px', animationDuration: '3.1s', animationDelay: '2.0s' }} />
            {/* Cube 6 */}
            <div className="loader-cube" style={{ left: '53.1%', top: '34%', width: '9px', height: '9px', animationDuration: '2.8s', animationDelay: '2.4s' }} />
            {/* Cube 7 */}
            <div className="loader-cube" style={{ left: '48.5%', top: '31%', width: '7px', height: '7px', animationDuration: '3.6s', animationDelay: '1.7s' }} />
            {/* Cube 8 */}
            <div className="loader-cube" style={{ left: '51.2%', top: '35%', width: '8px', height: '8px', animationDuration: '3.0s', animationDelay: '2.9s' }} />

            {/* Streaks */}
            <div className="loader-streak" style={{ left: '50.0%', top: '28%', height: '22px', animationDuration: '2.5s', animationDelay: '0.2s' }} />
            <div className="loader-streak" style={{ left: '51.5%', top: '30%', height: '18px', animationDuration: '2.9s', animationDelay: '1.0s' }} />
            <div className="loader-streak" style={{ left: '48.8%', top: '26%', height: '26px', animationDuration: '2.2s', animationDelay: '1.8s' }} />
            <div className="loader-streak" style={{ left: '52.2%', top: '29%', height: '20px', animationDuration: '3.2s', animationDelay: '0.6s' }} />
          </div>

          {/* Central H glow ellipse */}
          <div className="loader-h-glow" />

          {/* Rotating orbit ring wrapper */}
          <div className="loader-ring-spin-wrap">
            <svg viewBox="0 0 500 500" className="w-full h-full">
              <ellipse
                cx="250"
                cy="250"
                rx="164"
                ry="76"
                transform="rotate(-14, 250, 250)"
                stroke="rgba(120,215,255,0.38)"
                strokeWidth="1.6"
                fill="none"
                strokeDasharray="40 20 10 20"
              />
            </svg>
          </div>

          {/* Sparkles popping around the emblem */}
          <div className="loader-sparkle" style={{ left: '26%', top: '38%', width: '4px', height: '4px', animationDuration: '2.2s', animationDelay: '0.3s' }} />
          <div className="loader-sparkle" style={{ left: '72%', top: '28%', width: '5px', height: '5px', animationDuration: '1.9s', animationDelay: '1.1s' }} />
          <div className="loader-sparkle" style={{ left: '22%', top: '58%', width: '3px', height: '3px', animationDuration: '2.5s', animationDelay: '1.7s' }} />
          <div className="loader-sparkle" style={{ left: '78%', top: '64%', width: '4px', height: '4px', animationDuration: '2.8s', animationDelay: '0.7s' }} />
        </div>
      </div>

      {/* ── Typing welcome indicator text ── */}
      <div className="mt-8 h-8 flex items-center justify-center z-10">
        <span className="font-orbitron font-extrabold tracking-[0.25em] text-xs md:text-sm text-navy">
          {displayedText}
          <span
            className="inline-block w-[6px] h-[16px] ml-1 align-middle animate-pulse"
            style={{ background: '#00a8e8' }}
          />
        </span>
      </div>
    </m.div>
  );
}
