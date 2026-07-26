import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle2, X, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { getNotificationPermissionStatus, requestNotificationPermission, showSystemNotification } from '../lib/notificationService';

export function NotificationPrompt() {
  const [permission, setPermission] = useState('default');
  const [checking, setChecking] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Smooth initial permission status check
    const status = getNotificationPermissionStatus();
    setPermission(status);
    setChecking(false);
  }, []);

  if (dismissed) {
    return null;
  }

  // 1. Initial Checking Loading State (Smooth Transition)
  if (checking) {
    return (
      <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl flex items-center justify-between gap-3 text-xs animate-pulse">
        <div className="flex items-center gap-2 text-slate-500">
          <Loader2 className="w-4 h-4 text-primary animate-spin shrink-0" />
          <span>Memeriksa status izin notifikasi perangkat...</span>
        </div>
      </div>
    );
  }

  // 2. Unsupported Browser
  if (permission === 'unsupported') {
    return (
      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3 text-xs text-slate-600">
        <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
        <span>Browser atau perangkat Anda tidak mendukung HTML5 Notification API.</span>
      </div>
    );
  }

  // 3. Permission Granted State (Clean active badge + Test button)
  if (permission === 'granted') {
    return (
      <div className="p-3.5 bg-emerald-50/80 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-950 transition-all">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-emerald-950">Notifikasi Perangkat: AKTIFF &amp; TERHUBUNG</p>
            <p className="text-[11px] text-emerald-800 mt-0.5">Perangkat ini akan menerima pemberitahuan otomatis saat ada pesanan baru atau SLA timer.</p>
          </div>
        </div>
        <button
          onClick={() => showSystemNotification('Tes Notifikasi System PWA 🔔', { body: 'Sistem notifikasi pada perangkat Anda berfungsi 100% sempurna!' })}
          className="px-3 py-1.5 bg-white border border-emerald-300 hover:border-emerald-500 text-emerald-900 font-bold rounded-lg text-[11px] transition-all shrink-0 flex items-center justify-center gap-1.5 shadow-2xs min-h-[36px]"
        >
          <RefreshCw className="w-3 h-3 text-emerald-600" /> Tes Notifikasi
        </button>
      </div>
    );
  }

  // 4. Permission Denied State
  if (permission === 'denied') {
    return (
      <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex flex-col gap-2 text-xs text-rose-950 transition-all">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-rose-950">Izin Notifikasi Diblokir oleh Browser</p>
            <p className="text-[11px] text-rose-800 mt-0.5 leading-relaxed">
              Anda memblokir akses notifikasi untuk aplikasi ini. Untuk mengaktifkannya kembali, buka <strong>Pengaturan Browser HP / Setelan Situs</strong> dan izinkan notifikasi untuk website ini.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 5. Permission Default State (Request Button with Smooth Loading Spinner)
  const handleEnable = async () => {
    setRequesting(true);
    try {
      const res = await requestNotificationPermission();
      setPermission(res);
      if (res === 'granted') {
        showSystemNotification('Notifikasi HP Aktif! 🔔', {
          body: 'Anda akan menerima pemberitahuan otomatis saat ada pesanan baru, konfirmasi stok, atau update transaksi.',
        });
      }
    } finally {
      setRequesting(false);
    }
  };

  return (
    <div className="p-3.5 bg-primary text-white text-xs rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs transition-all">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
          <Bell className="w-4 h-4 text-amber-300 animate-bounce" />
        </div>
        <span className="leading-relaxed">
          <strong>Aktifkan Notifikasi HP:</strong> Dapatkan pemberitahuan realtime untuk pesanan, konfirmasi stok, &amp; SLA timer di HP Anda.
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleEnable}
          disabled={requesting}
          className="px-3.5 py-2 bg-white text-primary hover:bg-blue-50 font-bold rounded-lg shadow-xs text-xs transition-all flex items-center gap-2 min-h-[40px] disabled:opacity-75"
        >
          {requesting ? (
            <>
              <Loader2 className="w-4 h-4 text-primary animate-spin" />
              <span>Memproses Izin...</span>
            </>
          ) : (
            <>
              <Bell className="w-3.5 h-3.5" />
              <span>Aktifkan Notifikasi</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
