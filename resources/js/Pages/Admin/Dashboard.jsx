import React from 'react';
import { Link } from '@inertiajs/react';
import { AdminLayout } from '../../Layouts/AdminLayout';
import { Button } from '../../Components/UI/Button';
import { Calendar, Store, FileText, CheckCircle2, UserCheck } from 'lucide-react';

export default function Dashboard({ metrics }) {
  return (
    <AdminLayout title="Overview & Metrics Pemerintahan Desa">
      <div className="flex flex-col gap-6">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-white border border-[#d9d9d9] rounded flex flex-col justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">AGENDA PKK DESA</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#313131]">{metrics.totalActivities}</span>
              <Calendar className="w-6 h-6 text-[#0000ee]" />
            </div>
            <Link href={route('admin.activities.index')} className="text-[11px] text-[#0000ee] hover:underline font-medium">
              Lihat Agenda &rarr;
            </Link>
          </div>

          <div className="p-4 bg-white border border-[#d9d9d9] rounded flex flex-col justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">TOKO UP2K TERDAFTAR</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#313131]">{metrics.totalShops}</span>
              <Store className="w-6 h-6 text-emerald-600" />
            </div>
            <Link href={route('admin.shops.index')} className="text-[11px] text-[#0000ee] hover:underline font-medium">
              Kelola Toko ({metrics.unverifiedShops} unverified) &rarr;
            </Link>
          </div>

          <div className="p-4 bg-white border border-[#d9d9d9] rounded flex flex-col justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">TRANSAKSI WARGA</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#313131]">{metrics.totalTransactions}</span>
              <FileText className="w-6 h-6 text-indigo-600" />
            </div>
            <Link href={route('admin.transactions.index')} className="text-[11px] text-[#0000ee] hover:underline font-medium">
              Lihat Transaksi &rarr;
            </Link>
          </div>

          <div className="p-4 bg-white border border-[#d9d9d9] rounded flex flex-col justify-between gap-2">
            <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">PRESENSI KADER PENDING</span>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-[#313131]">{metrics.pendingAttendances || 0}</span>
              <UserCheck className="w-6 h-6 text-amber-600" />
            </div>
            <Link href={route('admin.activities.index')} className="text-[11px] text-[#0000ee] hover:underline font-medium">
              Verifikasi Presensi &rarr;
            </Link>
          </div>
        </div>

        {/* Quick Action Navigation */}
        <div className="p-6 bg-white border border-[#d9d9d9] rounded flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-[#313131]">Publikasi Agenda Kegiatan PKK Desa</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Input agenda kegiatan terbaru untuk ditampilkan sebagai Blog Kegiatan Publik di Landing Page Desa.
            </p>
          </div>
          <Link href={route('admin.activities.create')}>
            <Button className="text-xs">
              <CheckCircle2 className="w-4 h-4 mr-1" /> Input Agenda Baru
            </Button>
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}
