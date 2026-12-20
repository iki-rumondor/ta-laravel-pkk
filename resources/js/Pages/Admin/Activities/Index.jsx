import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Button } from '../../../Components/UI/Button';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../../../Components/UI/Table';
import { Calendar, Plus, MapPin, Clock, Users, CheckCircle2 } from 'lucide-react';

const pokjaLabels = {
  pokja_1: 'Pokja I (Gotong Royong)',
  pokja_2: 'Pokja II (Keterampilan/UP2K)',
  pokja_3: 'Pokja III (Pangan/Perumahan)',
  pokja_4: 'Pokja IV (Kesehatan/Posyandu)',
  umum: 'Kegiatan Umum Desa',
};

export default function Index({ activities, totalKadersCount, filters = {} }) {
  const { auth } = usePage().props;

  const currentPokja = filters.pokja || 'semua';
  const currentStatus = filters.status || 'semua';
  const [searchTerm, setSearchTerm] = React.useState(filters.search || '');

  const pokjaOptions = [
    { label: 'Semua Pokja', value: 'semua' },
    { label: 'Pokja I', value: 'pokja_1' },
    { label: 'Pokja II', value: 'pokja_2' },
    { label: 'Pokja III', value: 'pokja_3' },
    { label: 'Pokja IV', value: 'pokja_4' },
    { label: 'Umum', value: 'umum' },
  ];

  const statusOptions = [
    { label: 'Semua Status', value: 'semua' },
    { label: 'Belum Dimulai', value: 'akan_datang' },
    { label: 'Sedang Berlangsung', value: 'berlangsung' },
    { label: 'Selesai / Kadaluarsa', value: 'selesai' },
  ];

  const applyFilters = (newFilters) => {
    router.get(
      route('admin.activities.index'),
      {
        pokja: currentPokja,
        status: currentStatus,
        search: searchTerm,
        ...newFilters,
      },
      { preserveState: true }
    );
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    applyFilters({ search: searchTerm });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AdminLayout title="Manajemen Kegiatan PKK Desa">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Title & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Manajemen Agenda Kegiatan PKK</h1>
            <p className="text-xs text-slate-500">Kelola 10 Program Pokok PKK, artikel blog publik, dan pemantauan presensi seluruh kader desa</p>
          </div>

          <Link href={route('admin.activities.create')}>
            <Button className="text-xs font-semibold py-1.5 px-3 min-h-[36px]">
              <Plus className="w-4 h-4 mr-1" /> Tambah Agenda Baru
            </Button>
          </Link>
        </div>

        {/* Filter Controls: Pokja, Status, Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-slate-50 border border-[#d9d9d9] p-3.5 rounded-2xl">
          {/* Pokja & Status Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
              {pokjaOptions.map((pokja) => (
                <button
                  key={pokja.value}
                  onClick={() => applyFilters({ pokja: pokja.value })}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                    currentPokja === pokja.value
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50 hover:border-primary'
                  }`}
                >
                  {pokja.label}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-slate-300 hidden md:block" />

            <div className="flex items-center gap-1">
              {statusOptions.map((st) => (
                <button
                  key={st.value}
                  onClick={() => applyFilters({ status: st.value })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all ${
                    currentStatus === st.value
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-white text-slate-600 border-[#d9d9d9] hover:bg-slate-100'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search input */}
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari judul kegiatan..."
              className="text-xs py-1.5 px-3 border border-[#d9d9d9] rounded-xl focus:ring-1 focus:ring-primary focus:border-primary w-full md:w-52"
            />
            <Button type="submit" variant="outline" className="text-xs py-1.5 px-3 shrink-0">
              Cari
            </Button>
          </form>
        </div>

        {/* Table-Based Management Interface */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[320px]">Judul &amp; Deskripsi Kegiatan</TableHead>
                <TableHead>Pokja / Bidang</TableHead>
                <TableHead>Waktu &amp; Lokasi</TableHead>
                <TableHead className="text-center">Kehadiran Kader PKK</TableHead>
                <TableHead className="text-right">Aksi Panel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-slate-400 text-xs">
                    <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Belum ada agenda kegiatan PKK terdaftar untuk filter ini.
                  </TableCell>
                </TableRow>
              ) : (
                activities.data.map((act) => {
                  const totalAttendances = act.attended_count ?? (act.attendances?.length || 0);
                  const approvedCount = act.approved_count ?? (act.attendances?.filter(a => a.is_accept).length || 0);
                  const totalKaders = act.total_kaders_count || totalKadersCount || 0;

                  return (
                    <TableRow key={act.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Judul */}
                      <TableCell className="font-medium">
                        <p className="text-xs font-bold text-[#313131] line-clamp-2 leading-snug">{act.title}</p>
                        <span className="text-[11px] text-slate-400 block line-clamp-1 mt-0.5">{act.description || '-'}</span>
                      </TableCell>

                      {/* Pokja */}
                      <TableCell>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-light text-primary border border-blue-200 inline-block whitespace-nowrap">
                          {pokjaLabels[act.pokja_type] || act.pokja_type}
                        </span>
                      </TableCell>

                      {/* Waktu & Tempat */}
                      <TableCell>
                        <div className="flex flex-col gap-1 text-[11px] text-slate-600">
                          <span className="flex items-center gap-1 font-semibold text-[#313131]">
                            <Clock className="w-3 h-3 text-primary shrink-0" />
                            {formatDate(act.start_time)}
                          </span>
                          <span className="flex items-center gap-1 text-slate-500">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            {act.location || '-'}
                          </span>
                        </div>
                      </TableCell>

                      {/* Presensi */}
                      <TableCell className="text-center">
                        <div className="inline-flex flex-col items-center">
                          <span className="text-xs font-bold text-[#313131]">
                            {totalAttendances} / {totalKaders} Kader
                          </span>
                          <span className="text-[10px] text-slate-500 mt-0.5">
                            ({approvedCount} Disetujui)
                          </span>
                        </div>
                      </TableCell>

                      {/* Aksi */}
                      <TableCell className="text-right">
                        <Link href={route('admin.activities.show', act.uuid)}>
                          <Button variant="outline" className="py-1 px-2.5 text-[11px] font-semibold min-h-[32px]">
                            Detail &amp; Review Kader &rarr;
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {activities.links.length > 3 && (
          <div className="flex items-center justify-center gap-1.5 mt-4">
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
    </AdminLayout>
  );
}

