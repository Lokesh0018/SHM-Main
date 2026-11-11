import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
  sweep?: boolean;
  onClick?: () => void;
}

/**
 * Premium glassmorphic Card component.
 * Integrates optional gradient glow effects and clean light sweep indicators on hover.
 */
export function Card({ 
  children, 
  className = '', 
  hoverGlow = true, 
  sweep = true,
  onClick
}: CardProps) {
  return (
    <div 
      onClick={onClick}
      className={`glass-panel p-6 md:p-8 relative ${
        sweep ? 'sweep-container' : ''
      } ${
        hoverGlow 
          ? 'hover:border-[#00A8E8]/50 hover:shadow-[0_12px_35px_0_rgba(11,37,69,0.12)]' 
          : ''
      } ${className}`}
    >
      {/* Dynamic light border overlay helper */}
      <div className="absolute inset-0 rounded-2xl border border-slate-200/60 pointer-events-none" />

      {/* Actual Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
