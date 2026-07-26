import React from 'react';
import { ShieldAlert, Server, Calendar, AlertTriangle } from 'lucide-react';

export default function HostingExpired({ expirationDate = '31 Agustus 2026' }) {
  return (
    <div className="min-h-[100dvh] bg-slate-50 flex items-center justify-center p-4 font-sans text-[#313131] antialiased select-none">
      <div className="max-w-xl w-full flex flex-col gap-6">
        
        {/* Main Static Card */}
        <div className="bg-white border border-[#d9d9d9] rounded-3xl p-6 md:p-8 shadow-xs flex flex-col gap-6 text-center items-center">
          
          {/* Lock Icon Badge */}
          <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shadow-2xs">
            <ShieldAlert className="w-8 h-8" />
          </div>

          {/* Title & Status Badge */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-mono font-extrabold tracking-widest uppercase px-3 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
              MASA AKTIF HOSTING BERAKHIR
            </span>
            <h1 className="text-xl md:text-2xl font-black text-[#313131] leading-snug">
              Layanan Hosting Membutuhkan Perpanjangan
            </h1>
            <p className="text-xs text-slate-500 max-w-md leading-relaxed">
              Sistem Informasi PKK Desa &amp; Marketplace UP2K-PKK telah melewati batas masa aktif operasional layanan hosting yang ditentukan.
            </p>
          </div>

          {/* Information Grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs pt-2">
            <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-2xl flex items-center gap-3">
              <Calendar className="w-5 h-5 text-rose-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase block">TANGGAL KADALUARSA</span>
                <span className="font-bold text-[#313131]">{expirationDate}</span>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-2xl flex items-center gap-3">
              <Server className="w-5 h-5 text-rose-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase block">STATUS SISTEM</span>
                <span className="font-bold text-rose-700">Akses Ditangguhkan</span>
              </div>
            </div>
          </div>

          {/* Alert Notice */}
          <div className="w-full p-4 bg-amber-50/70 border border-amber-200 rounded-2xl text-left flex items-start gap-3 text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px]">
              Seluruh akses fitur aplikasi dan database desa sementara ditangguhkan. Silakan hubungi <strong>Web Developer / Pengelola Server Hosting</strong> Anda untuk melakukan perpanjangan layanan.
            </p>
          </div>

        </div>

        {/* Footer */}
        <p className="text-[11px] text-slate-400 text-center font-mono">
          &copy; 2026 Sistem Informasi PKK Desa &bull; Hosting Expiration Notice
        </p>

      </div>
    </div>
  );
}
