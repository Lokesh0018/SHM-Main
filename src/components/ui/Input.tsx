import { forwardRef } from 'react';
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  counter?: { current: number; max: number } | string;
}

/**
 * Styled Glassmorphic Input element supporting error borders, character counters, and accessibility attributes.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, counter, className = '', id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/[^a-z0-9]/g, '-') : undefined);
    const errorId = inputId ? `${inputId}-error` : undefined;
    const hintId = inputId ? `${inputId}-hint` : undefined;

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        <div className="flex items-center justify-between">
          {label && (
            <label htmlFor={inputId} className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
              {label}
            </label>
          )}
          {counter && (
            <span className="text-[11px] font-mono font-medium text-slate-400">
              {typeof counter === 'string' ? counter : `${counter.current} / ${counter.max}`}
            </span>
          )}
        </div>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`w-full px-4 py-3.5 bg-white border rounded-xl text-[#0B2545] placeholder-slate-400 focus:outline-none focus:border-[#00A8E8] transition-all font-sans text-sm focus:ring-2 focus:ring-[#00A8E8]/20 shadow-sm font-medium ${
            error ? 'border-red-500 bg-red-50/50' : 'border-slate-300 hover:border-slate-400'
          } ${className}`}
          {...props}
        />
        {hint && !error && (
          <span id={hintId} className="text-[11px] text-slate-500 font-medium">
            {hint}
          </span>
        )}
        {error && (
          <span id={errorId} role="alert" className="text-xs text-red-600 font-medium tracking-wide flex items-center gap-1 mt-0.5">
            <span className="inline-block w-1 h-1 rounded-full bg-red-600"></span>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  counter?: { current: number; max: number } | string;
}

/**
 * Styled Glassmorphic Textarea element supporting error borders, character counters, and accessibility attributes.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, counter, className = '', id, rows = 4, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/[^a-z0-9]/g, '-') : undefined);
    const errorId = inputId ? `${inputId}-error` : undefined;
    const hintId = inputId ? `${inputId}-hint` : undefined;

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        <div className="flex items-center justify-between">
          {label && (
            <label htmlFor={inputId} className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
              {label}
            </label>
          )}
          {counter && (
            <span className="text-[11px] font-mono font-medium text-slate-400">
              {typeof counter === 'string' ? counter : `${counter.current} / ${counter.max}`}
            </span>
          )}
        </div>
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`w-full px-4 py-3.5 bg-white border rounded-xl text-[#0B2545] placeholder-slate-400 focus:outline-none focus:border-[#00A8E8] transition-all font-sans text-sm resize-none focus:ring-2 focus:ring-[#00A8E8]/20 shadow-sm font-medium ${
            error ? 'border-red-500 bg-red-50/50' : 'border-slate-300 hover:border-slate-400'
          } ${className}`}
          {...props}
        />
        {hint && !error && (
          <span id={hintId} className="text-[11px] text-slate-500 font-medium">
            {hint}
          </span>
        )}
        {error && (
          <span id={errorId} role="alert" className="text-xs text-red-600 font-medium tracking-wide flex items-center gap-1 mt-0.5">
            <span className="inline-block w-1 h-1 rounded-full bg-red-600"></span>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
