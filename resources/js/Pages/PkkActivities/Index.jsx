import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Button } from '../../Components/UI/Button';
import { Calendar, MapPin, Clock, Plus, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Index({ activities, unattendedCount = 0, filters = {} }) {
  const { auth } = usePage().props;

  const currentPokja = filters.pokja || 'semua';
  const currentTab = filters.tab || 'all'; // 'all', 'unattended', 'attended'

  const pokjaTabs = [
    { label: 'Semua Pokja', value: 'semua' },
    { label: 'Pokja I', value: 'pokja_1' },
    { label: 'Pokja II (UP2K)', value: 'pokja_2' },
    { label: 'Pokja III', value: 'pokja_3' },
    { label: 'Pokja IV', value: 'pokja_4' },
    { label: 'Umum', value: 'umum' },
  ];

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AppLayout title="Agenda &amp; Presensi PKK Desa">
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Agenda Kegiatan &amp; Presensi Kader PKK</h1>
            <p className="text-xs text-slate-500">Jadwal kegiatan resmi 10 Program Pokok PKK Desa &amp; pelaporan presensi kehadiran kader</p>
          </div>
        </div>

        {/* Tab Filters: Status Presensi Kader */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 p-3.5 border border-[#d9d9d9] rounded-2xl">
          {/* Main Status Tabs */}
          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#d9d9d9] self-start">
            <Link
              href={route('kader.activities.index', { pokja: currentPokja, tab: 'all' })}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentTab === 'all'
                  ? 'bg-primary text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Semua Kegiatan
            </Link>

            <Link
              href={route('kader.activities.index', { pokja: currentPokja, tab: 'unattended' })}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all inline-flex items-center gap-1.5 ${
                currentTab === 'unattended'
                  ? 'bg-rose-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:bg-rose-50 hover:text-rose-700'
              }`}
            >
              <span>Belum Absensi</span>
              {unattendedCount > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                  currentTab === 'unattended' ? 'bg-white text-rose-700' : 'bg-rose-600 text-white'
                }`}>
                  {unattendedCount}
                </span>
              )}
            </Link>

            <Link
              href={route('kader.activities.index', { pokja: currentPokja, tab: 'attended' })}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                currentTab === 'attended'
                  ? 'bg-emerald-600 text-white shadow-xs font-bold'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              Sudah Absensi
            </Link>
          </div>

          {/* Pokja Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-1">
            {pokjaTabs.map((tab) => {
              const isActive = currentPokja === tab.value;
              return (
                <Link
                  key={tab.value}
                  href={route('kader.activities.index', { pokja: tab.value, tab: currentTab })}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                    isActive
                      ? 'bg-slate-800 text-white border-slate-800 shadow-xs'
                      : 'bg-white text-[#313131] border-[#d9d9d9] hover:border-primary'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Activities List */}
        {activities.data.length === 0 ? (
          <div className="p-12 bg-white border border-[#d9d9d9] rounded-2xl text-center shadow-xs">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Tidak Ada Agenda Kegiatan</h3>
            <p className="text-xs text-slate-500 mt-1">Belum ada jadwal kegiatan PKK untuk kategori &amp; status filter ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activities.data.map((act) => {
              const pokjaStr = act.pokja_type?.value || act.pokja_type || '';
              const myAtt = act.my_attendance;
              const hasAttended = act.has_attended;

              return (
                <div key={act.id} className="bg-white border border-[#d9d9d9] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-primary transition-all shadow-2xs">
                  <div>
                    {/* Header Badges: Pokja & Status Presensi Kader */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-primary-light text-primary border border-blue-200">
                        {pokjaStr.replace('_', ' ').toUpperCase()}
                      </span>

                      {hasAttended ? (
                        myAtt?.is_accept ? (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Presensi Disetujui
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                            Presensi Menunggu Verifikasi
                          </span>
                        )
                      ) : act.is_not_started ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          Belum Dimulai
                        </span>
                      ) : act.is_expired ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-300">
                          Absensi Ditutup (Expired)
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                          Wajib Presensi
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-[#313131] line-clamp-1">{act.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1 leading-relaxed">{act.description}</p>

                    <div className="mt-3 space-y-1.5 text-[11px] text-slate-500">
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>
                          {act.is_not_started ? (
                            <><strong>Mulai Kegiatan:</strong> {formatDate(act.start_time)}</>
                          ) : (
                            <><strong>Batas Absensi:</strong> {formatDate(act.end_time)}</>
                          )}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {act.location} ({act.dusun_rt_rw})
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#d9d9d9] flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">Penyelenggara: {act.created_user?.name || 'PKK Desa'}</span>
                    <Link
                      href={route('kader.activities.show', act.uuid)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl border flex items-center gap-1 transition-all ${
                        !hasAttended && !act.is_not_started && !act.is_expired
                          ? 'bg-primary text-white border-primary shadow-xs hover:bg-blue-700'
                          : 'bg-primary-light text-primary border-blue-200 hover:bg-blue-100'
                      }`}
                    >
                      <span>{!hasAttended && !act.is_not_started && !act.is_expired ? 'Isi Presensi Saya' : 'Lihat Detail Presensi'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </AppLayout>
  );
}

