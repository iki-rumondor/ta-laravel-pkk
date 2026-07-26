import React from 'react';
import { cn } from '../../lib/utils';

export function Input({
  label,
  error,
  type = 'text',
  className = '',
  id,
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-[#313131]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={cn(
          'w-full min-h-[44px] px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded text-[#313131] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-1 focus:border-transparent transition-all',
          error && 'border-rose-500 focus:ring-rose-500',
          className
        )}
        {...props}
      />
      {error && <span className="text-[11px] text-rose-600 font-medium">{error}</span>}
    </div>
  );
}
