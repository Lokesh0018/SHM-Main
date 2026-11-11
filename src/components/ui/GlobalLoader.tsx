import React from 'react';

/**
 * GlobalLoader (Route Transition Indicator)
 * Ultra-lightweight, non-blocking top progress bar.
 * Appears seamlessly at the top edge during async route transitions
 * without blocking the viewport with a dark screen or causing visual lag.
 */
export const GlobalLoader: React.FC = () => {
  return (
    <div 
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none h-[3px] overflow-hidden bg-transparent"
      aria-hidden="true"
    >
      <div className="w-full h-full bg-gradient-to-r from-transparent via-[#00A8E8] to-[#38bdf8] animate-[routeProgress_1s_ease-in-out_infinite] shadow-[0_0_12px_rgba(0,168,232,0.9)] origin-left" />
      <style>{`
        @keyframes routeProgress {
          0% {
            transform: translateX(-100%) scaleX(0.2);
          }
          50% {
            transform: translateX(0%) scaleX(0.8);
          }
          100% {
            transform: translateX(100%) scaleX(0.2);
          }
        }
      `}</style>
    </div>
  );
};

export default GlobalLoader;
