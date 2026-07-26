import React from 'react';
import { Link } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { NotificationPrompt } from '../../../Components/NotificationPrompt';
import { Bell, Clock, CheckCircle2, AlertTriangle, ShieldCheck, ArrowRight, DollarSign } from 'lucide-react';

export default function Index({ notifications }) {
  const getIcon = (type) => {
    switch (type) {
      case 'warning':
        return <Clock className="w-5 h-5 text-amber-600 shrink-0" />;
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />;
      default:
        return <Bell className="w-5 h-5 text-primary shrink-0" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'warning':
        return 'border-amber-200 bg-amber-50/50';
      case 'success':
        return 'border-emerald-200 bg-emerald-50/50';
      case 'alert':
        return 'border-rose-200 bg-rose-50/50';
      default:
        return 'border-blue-200 bg-blue-50/50';
    }
  };

  return (
    <AdminLayout title="Pusat Notifikasi &amp; Alert Pemerintahan Desa">
      <div className="flex flex-col gap-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Pusat Notifikasi Admin Desa</h1>
            <p className="text-xs text-slate-500">Pemberitahuan real-time verifikasi pembayaran, pencairan dana, &amp; SLA pengantaran</p>
          </div>
        </div>

        {/* Dedicated Notification Permission Prompt Card (HANYA ADA DI HALAMAN INI) */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-4 shadow-xs">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h2 className="text-xs font-bold text-[#313131]">Pengaturan Izin Notifikasi Push HP / Browser Admin</h2>
            </div>
            <NotificationPrompt />
          </div>
        </div>

        {/* Notification History Timeline List */}
        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-bold text-[#313131] uppercase tracking-wider font-mono">
            LOG PEMBERITAHUAN REKBER DESA TERKINI ({notifications.length})
          </h2>

          {notifications.length === 0 ? (
            <div className="p-12 text-center border border-[#d9d9d9] rounded-2xl bg-white shadow-xs">
              <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Notifikasi Transaksi</h3>
              <p className="text-xs text-slate-500 mt-1">Pemberitahuan verifikasi pembayaran &amp; pencairan kas akan muncul di sini.</p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`p-4 border rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all shadow-2xs ${getBorderColor(item.type)}`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 bg-white rounded-xl border border-[#d9d9d9] shadow-2xs">
                    {getIcon(item.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xs font-bold text-[#313131]">{item.title}</h3>
                      <span className="text-[10px] text-slate-400 font-mono">&bull; {item.created_at}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.message}</p>
                  </div>
                </div>

                <Link
                  href={item.target_url}
                  className="px-3.5 py-2 text-xs font-bold text-primary bg-white border border-[#d9d9d9] hover:border-primary rounded-xl flex items-center justify-center gap-1.5 transition-all shrink-0 min-h-[44px] shadow-2xs"
                >
                  <span>Proses Transaksi</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))
          )}
        </div>

      </div>
    </AdminLayout>
  );
}
