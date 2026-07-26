import React from 'react';
import { cn } from '../../lib/utils';

export function Badge({ children, status, className = '' }) {
  // Status colors mapped to data enums (No random decorative badges per AGENTS.md)
  const statusStyles = {
    // Transaction Status Enum Mappings
    pending_payment: 'bg-amber-50 text-amber-900 border-amber-300',
    pending_seller_confirmation: 'bg-amber-50 text-amber-900 border-amber-300',
    seller_confirmed: 'bg-blue-50 text-blue-900 border-blue-300',
    payment_submitted: 'bg-amber-100 text-amber-950 border-amber-400 font-semibold',
    paid_to_admin: 'bg-emerald-50 text-emerald-900 border-emerald-300',
    refund_pending: 'bg-rose-100 text-rose-950 border-rose-400 font-semibold',
    refunded_to_buyer: 'bg-slate-100 text-slate-700 border-slate-300',
    delivery_in_progress: 'bg-indigo-50 text-indigo-900 border-indigo-300',
    delivered: 'bg-teal-100 text-teal-950 border-teal-400 font-semibold',
    disbursed_to_seller: 'bg-purple-50 text-purple-900 border-purple-300',
    completed: 'bg-emerald-100 text-emerald-950 border-emerald-400 font-semibold',
    cancelled_timeout: 'bg-rose-50 text-rose-900 border-rose-300',
    cancelled: 'bg-rose-50 text-rose-900 border-rose-300',
    // Fallback legacy statuses
    pending: 'bg-amber-50 text-amber-900 border-amber-300',
    verified: 'bg-emerald-50 text-emerald-900 border-emerald-300',
  };

  const currentStyle = statusStyles[status?.toLowerCase()] || 'bg-slate-100 text-[#313131] border-slate-300';

  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono border uppercase tracking-wider', currentStyle, className)}>
      {children || status}
    </span>
  );
}
