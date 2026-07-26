import React from 'react';

export function QrCodeViewer({ secret, size = 160 }) {
  // SVG-based barcode/QR visualizer using secret String
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(secret)}`;

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-4 bg-white border border-[#d9d9d9] rounded">
      <img src={qrApiUrl} alt={`QR ${secret}`} width={size} height={size} className="rounded" />
      <span className="text-[11px] font-mono font-semibold text-[#313131] tracking-wider select-all">
        {secret}
      </span>
    </div>
  );
}
