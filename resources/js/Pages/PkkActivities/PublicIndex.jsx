import React, { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Button } from '../../Components/UI/Button';
import { Calendar, MapPin, Clock, ArrowRight, Search, FileText } from 'lucide-react';

const pokjaLabels = {
  pokja_1: 'Pokja I (Gotong Royong & Penghayatan Pancasila)',
  pokja_2: 'Pokja II (Pendidikan & Keterampilan UP2K)',
  pokja_3: 'Pokja III (Pangan, Sandang & Perumahan)',
  pokja_4: 'Pokja IV (Kesehatan, Posyandu & Lingkungan)',
  umum: 'Kegiatan Umum Desa',
};

export default function PublicIndex({ activities, filters = {} }) {
  const { auth } = usePage().props;
  const currentPokja = filters.pokja || 'semua';
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  const pokjaOptions = [
    { label: 'Semua Kategori', value: 'semua' },
    { label: 'Pokja I', value: 'pokja_1' },
    { label: 'Pokja II', value: 'pokja_2' },
    { label: 'Pokja III', value: 'pokja_3' },
    { label: 'Pokja IV', value: 'pokja_4' },
    { label: 'Umum', value: 'umum' },
  ];

  const handleFilterChange = (pokjaVal) => {
    router.get(
      route('public.activities.index'),
      { pokja: pokjaVal, search: searchTerm },
      { preserveState: true }
    );
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    router.get(
      route('public.activities.index'),
      { pokja: currentPokja, search: searchTerm },
      { preserveState: true }
    );
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AppLayout title="Warta & Agenda Kegiatan PKK Desa">
      <div className="flex flex-col gap-6 max-w-6xl mx-auto py-2">
        
        {/* Banner Section */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-6 md:p-8 flex flex-col gap-3 shadow-sm border border-blue-950">
          <span className="text-[11px] font-mono font-extrabold uppercase tracking-widest text-blue-200 bg-white/10 px-3 py-1 rounded-full w-fit backdrop-blur-xs">
            DOKUMENTASI &amp; AGENDA DESA
          </span>
          <h1 className="text-xl md:text-2xl font-black text-white leading-snug">
            Warta &amp; Jurnal Kegiatan PKK Desa
          </h1>
          <p className="text-xs md:text-sm text-blue-100 max-w-2xl leading-relaxed opacity-90">
            Informasi lengkap seluruh program pelaksanaan 10 Program Pokok PKK, gerakan posyandu, pelatihan UP2K, serta dokumentasi kegiatan kemasyarakatan desa.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-4 border border-[#d9d9d9] rounded-2xl shadow-2xs">
          {/* Pokja Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 md:pb-0">
            {pokjaOptions.map((pokja) => (
              <button
                key={pokja.value}
                onClick={() => handleFilterChange(pokja.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  currentPokja === pokja.value
                    ? 'bg-primary text-white border-primary shadow-xs font-bold'
                    : 'bg-slate-50 text-[#313131] border-[#d9d9d9] hover:bg-slate-100 hover:border-primary'
                }`}
              >
                {pokja.label}
              </button>
            ))}
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 shrink-0">
            <div className="relative w-full md:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari kegiatan PKK..."
                className="text-xs py-1.5 pl-8 pr-3 border border-[#d9d9d9] rounded-xl focus:ring-1 focus:ring-primary focus:border-primary w-full"
              />
            </div>
            <Button type="submit" variant="outline" className="text-xs py-1.5 px-3 min-h-[34px]">
              Cari
            </Button>
          </form>
        </div>

        {/* Grid List Kegiatan Publik */}
        {activities.data.length === 0 ? (
          <div className="p-16 bg-white border border-[#d9d9d9] rounded-2xl text-center shadow-xs">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-[#313131]">Belum Ada Dokumentasi Kegiatan</h3>
            <p className="text-xs text-slate-500 mt-1">Belum ada rilis berita atau agenda kegiatan PKK untuk pencarian ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activities.data.map((act) => {
              const pokjaStr = act.pokja_type?.value || act.pokja_type || '';

              return (
                <div
                  key={act.id}
                  className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-primary transition-all duration-200 shadow-2xs group"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="w-full h-44 bg-slate-100 relative overflow-hidden">
                      <img
                        src={act.cover_image || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'}
                        alt={act.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80';
                        }}
                      />
                      <span className="absolute top-3 left-3 text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full bg-white/90 text-primary border border-blue-200 shadow-xs backdrop-blur-xs">
                        {pokjaStr.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex flex-col gap-2">
                      <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                        {formatDate(act.start_time)}
                      </span>

                      <h3 className="text-sm font-extrabold text-[#313131] group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {act.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-0.5">
                        {act.description || 'Tidak ada deskripsi singkat.'}
                      </p>

                      <div className="mt-2 text-[11px] text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{act.location} ({act.dusun_rt_rw})</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="p-4 border-t border-[#d9d9d9] bg-slate-50/50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">Oleh: {act.created_user?.name || 'PKK Desa'}</span>
                    <Link
                      href={route('public.activities.show', act.uuid)}
                      className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-xl border border-primary hover:bg-blue-700 flex items-center gap-1.5 shadow-xs transition-all"
                    >
                      <span>Baca Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Links */}
        {activities.links && activities.links.length > 3 && (
          <div className="flex items-center justify-center gap-1.5 mt-6">
            {activities.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`min-w-[36px] min-h-[36px] flex items-center justify-center text-xs rounded-xl border transition-all font-medium ${
                  link.active
                    ? 'bg-primary text-white border-primary shadow-xs font-semibold'
                    : link.url
                    ? 'bg-white text-[#313131] border-[#d9d9d9] hover:border-primary hover:text-primary'
                    : 'text-slate-300 border-slate-200 pointer-events-none opacity-50'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}

      </div>
    </AppLayout>
  );
}
