import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import type { ReactNode, ButtonHTMLAttributes } from 'react';

// Avoid key clashes between React's HTML button handlers and Framer Motion's drag events
type OmittedHTMLProps = 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'style';

interface CustomButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export type ButtonProps = CustomButtonProps & 
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, OmittedHTMLProps> &
  Omit<HTMLMotionProps<'button'>, 'children' | 'style'>;

/**
 * Premium UI Button component with interactive Framer Motion animation triggers.
 */
export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  className = '', 
  ...props 
}: ButtonProps) {
  
  const baseStyles = 'inline-flex items-center justify-center font-sans font-bold rounded-full tracking-wide uppercase transition-all duration-300 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-cyan/50';
  
  const sizeStyles = {
    sm: 'text-xs px-4 py-2',
    md: 'text-xs px-6 py-3 tracking-wider',
    lg: 'text-sm px-8 py-4 tracking-widest'
  };

  const variantStyles = {
    primary: 'bg-[#0B2545] hover:bg-[#00A8E8] text-white border border-[#0B2545] shadow-md hover:shadow-lg',
    secondary: 'bg-white hover:bg-slate-100 text-[#0B2545] border border-slate-300 hover:border-[#0B2545] shadow-sm',
    outline: 'bg-transparent border-2 border-[#0B2545] hover:bg-[#0B2545] text-[#0B2545] hover:text-white',
    accent: 'bg-gradient-to-r from-[#00A8E8] to-[#0B2545] hover:from-[#0090C8] hover:to-[#091E38] text-white border-none shadow-md hover:shadow-lg'
  };

  // Separate standard button variables to avoid event type clashes inside motion tags
  const { type, onClick, disabled, ...rest } = props;

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className} ${
        isLoading ? 'opacity-70 cursor-not-allowed' : ''
      }`}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
}

