import React, { useEffect } from 'react';
import { cn } from '../../lib/utils';
import { X } from 'lucide-react';

export function Dialog({ isOpen, onClose, title, children, className = '', maxWidth = 'max-w-md' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:py-8 bg-black/40 backdrop-blur-xs transition-opacity overflow-y-auto">
      <div className={cn('relative w-full bg-white border border-[#d9d9d9] rounded-2xl shadow-xl p-5 md:p-6 my-auto max-h-[88vh] flex flex-col animate-in fade-in zoom-in-95 duration-150', maxWidth, className)}>
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#d9d9d9] shrink-0">
          <h3 className="text-sm font-bold text-[#313131]">{title}</h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-[#313131] hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pr-1 text-xs">{children}</div>
      </div>
    </div>
  );
}
