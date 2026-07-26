import React from 'react';
import { cn } from '../../lib/utils';

export function Button({
  children,
  className = '',
  variant = 'primary',
  disabled = false,
  type = 'button',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-150 rounded min-h-[44px] px-4 text-xs focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover shadow-sm',
    outline: 'border border-[#d9d9d9] bg-white text-[#313131] hover:bg-slate-50',
    secondary: 'bg-slate-100 text-[#313131] hover:bg-slate-200',
    ghost: 'text-primary hover:bg-primary-light',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(baseStyles, variants[variant] || variants.primary, className)}
      {...props}
    >
      {children}
    </button>
  );
}
