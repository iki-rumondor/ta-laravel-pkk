import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { Button } from './UI/Button';

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-auto md:right-4 z-40 max-w-sm bg-white border border-[#d9d9d9] rounded shadow-lg p-4 flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-200">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded bg-primary-light text-primary flex items-center justify-center font-bold text-xs">
          PKK
        </div>
        <div>
          <h4 className="text-xs font-semibold text-[#313131]">Pasang Aplikasi PKK Desa</h4>
          <p className="text-[11px] text-slate-500">Akses cepat & presensi offline di HP</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button onClick={handleInstallClick} className="py-1 px-3 min-h-[36px] text-[11px]">
          <Download className="w-3.5 h-3.5 mr-1" /> Pasang
        </Button>
        <button onClick={() => setIsVisible(false)} className="p-1 text-slate-400 hover:text-[#313131]">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
