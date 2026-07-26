import React, { useState } from 'react';
import { Dialog } from './UI/Dialog';
import { Input } from './UI/Input';
import { Button } from './UI/Button';
import { QrCode, Scan } from 'lucide-react';

export function QrScannerModal({ isOpen, onClose, onVerifySecret, isLoading = false }) {
  const [manualCode, setManualCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (manualCode.trim()) {
      onVerifySecret(manualCode.trim());
    }
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Verifikasi QR Code Serah Terima">
      <div className="flex flex-col gap-4">
        <div className="p-4 border-2 border-dashed border-primary/40 rounded bg-primary-light/50 flex flex-col items-center justify-center gap-2 text-center">
          <Scan className="w-10 h-10 text-primary animate-pulse" />
          <p className="text-xs text-[#313131] font-medium">Arahkan kamera ke QR Code di HP Kader UP2K</p>
          <span className="text-[11px] text-slate-500">atau ketik kode rahasia di bawah</span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Input
            label="Kode Rahasia Serah Terima (QR Secret)"
            placeholder="Contoh: UP2K-PO-ABCD1234EFGH"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
          />
          <Button type="submit" disabled={isLoading || !manualCode.trim()} className="w-full">
            <QrCode className="w-4 h-4 mr-2" /> Verifikasi Serah Terima
          </Button>
        </form>
      </div>
    </Dialog>
  );
}
