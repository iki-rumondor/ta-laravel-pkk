import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../Components/UI/Table';
import { Badge } from '../../Components/UI/Badge';
import { Button } from '../../Components/UI/Button';
import { QrCodeViewer } from '../../Components/QrCodeViewer';
import { ArrowLeft, CheckCircle2, MapPin, Calendar, Utensils, Clock } from 'lucide-react';

export default function Show({ activity }) {
  const { auth } = usePage().props;
  const user = auth?.user;

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const pokjaVal = activity?.pokja_type?.value || activity?.pokja_type || '';
  const myAtt = activity.my_attendance;
  const hasAttended = activity.has_attended;

  return (
    <AppLayout title={activity.title}>
      <div className="w-full flex flex-col gap-6 max-w-4xl mx-auto">
        <Link href={route('kader.activities.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Agenda Kegiatan
        </Link>

        {/* Main Activity Details Card */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 flex flex-col gap-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d9d9d9]">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase text-primary px-2.5 py-1 rounded-full bg-primary-light border border-blue-200">
                POKJA {pokjaVal.replace('pokja_', '').toUpperCase()}
              </span>
              <h1 className="text-xl font-extrabold text-[#313131] mt-2.5">{activity.title}</h1>
            </div>

            {hasAttended ? (
              myAtt?.is_accept ? (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Presensi Disetujui Admin
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                  <Clock className="w-4 h-4 text-amber-600" /> Menunggu Verifikasi Admin
                </span>
              )
            ) : activity.is_not_started ? (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                <Clock className="w-4 h-4 text-amber-600" /> Kegiatan Belum Dimulai
              </span>
            ) : activity.is_expired ? (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-300 shrink-0">
                <Clock className="w-4 h-4" /> Absensi Selesai (Expired)
              </span>
            ) : (
              <Link href={route('kader.activities.attend-form', activity.uuid)}>
                <Button className="text-xs font-bold py-2 px-4 shadow-xs bg-primary hover:bg-blue-700">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Unggah Presensi Saya
                </Button>
              </Link>
            )}
          </div>

          {/* Activity Cover Image (if available) */}
          {activity.cover_image && (
            <div className="w-full max-h-80 rounded-2xl overflow-hidden border border-[#d9d9d9]">
              <img
                src={activity.cover_image}
                alt={activity.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          )}

          {/* Activity Description */}
          {activity.description && (
            <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-[#d9d9d9]">
              <h4 className="font-bold text-[#313131] mb-1">Rincian Kegiatan:</h4>
              <p>{activity.description}</p>
            </div>
          )}

          {/* Activity Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] font-mono uppercase">BATAS WAKTU ABSENSI</span>
                <span className="font-bold text-[#313131] text-xs">
                  {formatDate(activity.start_time)} s/d {formatDate(activity.end_time)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block font-mono uppercase">LOKASI DESA</span>
                <p className="font-bold text-[#313131] text-xs">{activity.location} {activity.dusun_rt_rw ? `(${activity.dusun_rt_rw})` : ''}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section Presensi Khusus Kader Login */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs">
          <h2 className="text-sm font-bold text-[#313131] mb-4 pb-2 border-b border-[#d9d9d9] flex items-center justify-between">
            <span>Status Presensi Kehadiran Saya</span>
            <span className="text-xs font-normal text-slate-500">Nama Kader: <strong>{user?.name}</strong></span>
          </h2>

          {hasAttended && myAtt ? (
            <div className="flex flex-col sm:flex-row items-start gap-4 p-4 bg-slate-50 border border-[#d9d9d9] rounded-2xl">
              {myAtt.attendance_image && (
                <img
                  src={`/storage/${myAtt.attendance_image}`}
                  alt="Bukti Presensi Saya"
                  className="w-32 h-32 object-cover rounded-xl border border-[#d9d9d9] shadow-xs shrink-0"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/300'; }}
                />
              )}

              <div className="flex flex-col gap-2 text-xs flex-1">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">STATUS VERIFIKASI</span>
                  {myAtt.is_accept ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 mt-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Presensi Disahkan oleh Admin Desa
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 font-bold text-xs bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 mt-1">
                      <Clock className="w-4 h-4 text-amber-600" /> Menunggu Persetujuan Admin Desa
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-mono block">WAKTU DIUNGGAH</span>
                  <span className="font-semibold text-[#313131]">{formatDate(myAtt.created_at)}</span>
                </div>

                {myAtt.notes && (
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block">CATATAN KEHADIRAN</span>
                    <p className="text-slate-600 italic bg-white p-2 rounded-lg border border-slate-200 mt-0.5">{myAtt.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ) : activity.is_not_started ? (
            <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-2xl text-center">
              <Clock className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <h3 className="text-xs font-bold text-amber-800">Kegiatan Belum Dimulai</h3>
              <p className="text-xs text-amber-700 mt-1">
                Presensi untuk kegiatan ini baru dibuka mulai <strong>{formatDate(activity.start_time)}</strong> sampai <strong>{formatDate(activity.end_time)}</strong>.
              </p>
            </div>
          ) : activity.is_expired ? (
            <div className="p-5 bg-slate-50 border border-slate-300 rounded-2xl text-center">
              <Clock className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <h3 className="text-xs font-bold text-slate-700">Presensi Sudah Ditutup</h3>
              <p className="text-xs text-slate-500 mt-1">
                Batas waktu pengunggahan presensi untuk kegiatan ini telah berakhir pada <strong>{formatDate(activity.end_time)}</strong>. Anda belum melakukan presensi untuk kegiatan ini.
              </p>
            </div>
          ) : (
            <div className="p-6 bg-blue-50/60 border border-blue-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-[#313131]">Anda Belum Mengirim Foto Presensi</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Silakan ambil foto bukti kehadiran fisik Anda pada kegiatan PKK ini sebelum batas waktu <strong>{formatDate(activity.end_time)}</strong>.
                </p>
              </div>

              <Link href={route('kader.activities.attend-form', activity.uuid)}>
                <Button className="text-xs font-bold py-2 px-4 shadow-xs shrink-0 whitespace-nowrap bg-primary hover:bg-blue-700">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Unggah Presensi Sekarang
                </Button>
              </Link>
            </div>
          )}
        </div>

      </div>
    </AppLayout>
  );
}

