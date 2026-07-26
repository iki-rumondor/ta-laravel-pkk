import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { ArrowLeft, Clock, MapPin, Calendar, Share2, Tag, ShieldCheck } from 'lucide-react';

const pokjaLabels = {
  pokja_1: 'Pokja I (Gotong Royong & Penghayatan Pancasila)',
  pokja_2: 'Pokja II (Pendidikan & Keterampilan UP2K)',
  pokja_3: 'Pokja III (Pangan, Sandang & Perumahan)',
  pokja_4: 'Pokja IV (Kesehatan, Posyandu & Lingkungan)',
  umum: 'Kegiatan Umum Desa',
};

export default function PublicShow({ activity }) {
  const { auth } = usePage().props;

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

  return (
    <AppLayout title={activity.title}>
      <div className="w-full flex flex-col gap-6 max-w-4xl mx-auto py-2">
        
        {/* Back Link */}
        <Link href={route('public.activities.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold w-fit">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Warta Kegiatan PKK
        </Link>

        {/* Main Article Container */}
        <article className="bg-white border border-[#d9d9d9] rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-xs">
          
          {/* Header */}
          <div className="flex flex-col gap-3 pb-6 border-b border-[#d9d9d9]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase text-primary px-3 py-1 rounded-full bg-primary-light border border-blue-200">
                {pokjaLabels[pokjaVal] || pokjaVal.replace('_', ' ').toUpperCase()}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                &bull; Dipublikasikan oleh {activity.created_user?.name || 'PKK Desa'}
              </span>
            </div>

            <h1 className="text-xl md:text-2xl font-black text-[#313131] leading-tight">
              {activity.title}
            </h1>
          </div>

          {/* Activity Cover Image (Foto Kegiatan) */}
          <div className="w-full max-h-[420px] rounded-2xl overflow-hidden border border-[#d9d9d9] bg-slate-100 shadow-2xs">
            <img
              src={activity.cover_image || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80'}
              alt={activity.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80';
              }}
            />
          </div>

          {/* Activity Metadata Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-3 p-4 bg-slate-50 border border-[#d9d9d9] rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono block uppercase">JADWAL PELAKSANAAN</span>
                <span className="font-bold text-[#313131] text-xs">
                  {formatDate(activity.start_time)} s/d {formatDate(activity.end_time)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-slate-50 border border-[#d9d9d9] rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono block uppercase">LOKASI &amp; WILAYAH DESA</span>
                <p className="font-bold text-[#313131] text-xs">{activity.location} {activity.dusun_rt_rw ? `(${activity.dusun_rt_rw})` : ''}</p>
              </div>
            </div>
          </div>

          {/* Detailed Content */}
          <div className="flex flex-col gap-3 text-xs md:text-sm text-slate-700 leading-relaxed border-t border-[#d9d9d9] pt-6">
            <h3 className="text-sm font-bold text-[#313131]">Rincian &amp; Narasi Kegiatan:</h3>
            <p className="whitespace-pre-line leading-relaxed text-slate-600 bg-slate-50/70 p-5 rounded-2xl border border-slate-200">
              {activity.description || 'Tidak ada uraian narasi tambahan untuk kegiatan ini.'}
            </p>
          </div>

          {/* Footer note */}
          <div className="p-4 bg-blue-50/50 border border-blue-200 rounded-2xl flex items-center gap-3 text-xs text-blue-900">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
            <p className="leading-snug text-[11px]">
              Warta kegiatan ini merupakan laporan dokumentasi publik resmi Penggerak PKK Desa.
            </p>
          </div>

        </article>

      </div>
    </AppLayout>
  );
}
