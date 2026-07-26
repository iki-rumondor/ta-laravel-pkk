import React from 'react';
import { cn } from '../../lib/utils';

export function Table({ className = '', children }) {
  return (
    <div className="w-full overflow-x-auto border border-[#d9d9d9] rounded-xl bg-white shadow-xs">
      <table className={cn('w-full text-left text-xs text-[#313131]', className)}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }) {
  return <thead className="bg-slate-50 border-b border-[#d9d9d9] text-[11px] font-semibold text-[#313131] uppercase tracking-wider">{children}</thead>;
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-[#d9d9d9]">{children}</tbody>;
}

export function TableRow({ children, className = '' }) {
  return <tr className={cn('border-b border-[#d9d9d9] last:border-b-0 hover:bg-slate-50/80 transition-colors', className)}>{children}</tr>;
}

export function TableHead({ children, className = '' }) {
  return <th className={cn('px-4 py-3 font-semibold', className)}>{children}</th>;
}

export function TableCell({ children, className = '' }) {
  return <td className={cn('px-4 py-3 align-middle', className)}>{children}</td>;
}
