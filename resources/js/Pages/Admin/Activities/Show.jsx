import React, { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../Components/UI/Table';
import { Button } from '../../../Components/UI/Button';
import { Dialog } from '../../../Components/UI/Dialog';
import { ArrowLeft, CheckCircle2, MapPin, Clock, Users, AlertTriangle } from 'lucide-react';

const pokjaLabels = {
  pokja_1: 'Pokja I (Gotong Royong & Pancasila)',
  pokja_2: 'Pokja II (Pendidikan, Keterampilan, UP2K)',
  pokja_3: 'Pokja III (Pangan, Sandang, Perumahan)',
  pokja_4: 'Pokja IV (Kesehatan, Posyandu & Lingkungan)',
  umum: 'Kegiatan Umum Desa',
};

export default function Show({ activity, kaderAttendanceList = [], totalKadersCount = 0, attendedCount = 0 }) {
  const { auth } = usePage().props;
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [selectedKaderName, setSelectedKaderName] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'attended', 'unattended'

  const openApproveModal = (att, kaderName) => {
    setSelectedAttendance(att);
    setSelectedKaderName(kaderName);
    setIsAgreed(false);
    setIsModalOpen(true);
  };

  const handleConfirmApprove = () => {
    if (!selectedAttendance || !isAgreed) return;

    const routeKey = selectedAttendance.uuid || selectedAttendance.id;

    router.post(
      route('admin.activities.approve-attendance', routeKey),
      {},
      {
        onSuccess: () => {
          setIsModalOpen(false);
          setSelectedAttendance(null);
        },
      }
    );
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredKaders = kaderAttendanceList.filter((kader) => {
    if (activeTab === 'attended') return kader.has_attended;
    if (activeTab === 'unattended') return !kader.has_attended;
    return true;
  });

  const actualAttendedCount = attendedCount || kaderAttendanceList.filter(k => k.has_attended).length;
  const actualTotalCount = totalKadersCount || kaderAttendanceList.length;

  return (
    <AdminLayout title={`Detail & Review: ${activity.title}`}>
      <div className="w-full flex flex-col gap-6">
        
        {/* Back Link */}
        <Link
          href={route('admin.activities.index')}
          className="text-xs text-primary hover:underline flex items-center gap-1.5 font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Manajemen Kegiatan
        </Link>

        {/* Main Details Card */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 flex flex-col gap-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d9d9d9]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary-light text-primary border border-blue-200 inline-block mb-2">
                {pokjaLabels[activity.pokja_type] || activity.pokja_type}
              </span>
              <h1 className="text-xl font-extrabold text-[#313131]">{activity.title}</h1>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-2xl">{activity.description || 'Tidak ada deskripsi rincian kegiatan.'}</p>
            </div>

            {activity.is_expired ? (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-300 shrink-0">
                <Clock className="w-3.5 h-3.5" /> Absensi Selesai / Kadaluarsa
              </span>
            ) : activity.is_not_started ? (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                <Clock className="w-3.5 h-3.5" /> Kegiatan Belum Dimulai
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" /> Absensi Masih Dibuka
              </span>
            )}
          </div>

          {/* Activity Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center text-primary shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">WAKTU PELAKSANAAN &amp; BATAS ABSENSI</span>
                <span className="font-bold text-[#313131]">{formatDate(activity.start_time)} s/d {formatDate(activity.end_time)}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-mono block">LOKASI &amp; WILAYAH DESA</span>
                <p className="font-bold text-[#313131]">{activity.location} {activity.dusun_rt_rw ? `(${activity.dusun_rt_rw})` : ''}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabel Presensi Seluruh Kader PKK (Review Admin) */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 mb-4 border-b border-[#d9d9d9] gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h2 className="text-sm font-bold text-[#313131]">
                Daftar Kehadiran Seluruh Kader PKK ({actualAttendedCount} dari {actualTotalCount} Kader Sudah Absensi)
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-[#d9d9d9]">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === 'all'
                    ? 'bg-white text-[#313131] shadow-xs'
                    : 'text-slate-500 hover:text-[#313131]'
                }`}
              >
                Semua Kader ({actualTotalCount})
              </button>
              <button
                onClick={() => setActiveTab('attended')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === 'attended'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-emerald-700'
                }`}
              >
                Sudah Absensi ({actualAttendedCount})
              </button>
              <button
                onClick={() => setActiveTab('unattended')}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === 'unattended'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-slate-500 hover:text-rose-700'
                }`}
              >
                Belum Absensi ({actualTotalCount - actualAttendedCount})
              </button>
            </div>
          </div>

          {filteredKaders.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-8">Tidak ada kader yang sesuai dengan filter ini.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Kader PKK</TableHead>
                  <TableHead>Status Presensi</TableHead>
                  <TableHead>Foto Bukti Presensi</TableHead>
                  <TableHead>Catatan Kader</TableHead>
                  <TableHead className="text-right">Aksi Review Admin</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredKaders.map((item) => (
                  <TableRow key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Nama Kader */}
                    <TableCell className="font-bold text-[#313131]">
                      <div>
                        <p className="text-xs font-bold text-[#313131]">{item.name}</p>
                        <span className="text-[11px] text-slate-400 block font-normal">{item.phone_number || item.address || '-'}</span>
                      </div>
                    </TableCell>

                    {/* Status Presensi */}
                    <TableCell>
                      {item.has_attended ? (
                        item.attendance?.is_accept ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> DISETUJUI
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-amber-800 bg-amber-50 rounded-full border border-amber-200">
                            MENUNGGU APPROVAL
                          </span>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-rose-800 bg-rose-50 rounded-full border border-rose-200">
                          BELUM ABSENSI
                        </span>
                      )}
                    </TableCell>

                    {/* Foto Bukti */}
                    <TableCell>
                      {item.has_attended && item.attendance?.attendance_image ? (
                        <img
                          src={`/storage/${item.attendance.attendance_image}`}
                          alt="Foto Presensi"
                          className="w-12 h-12 object-cover rounded-lg border border-[#d9d9d9] shadow-xs"
                          onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/100/100'; }}
                        />
                      ) : (
                        <span className="text-xs text-slate-300 font-mono">-</span>
                      )}
                    </TableCell>

                    {/* Catatan Kader */}
                    <TableCell className="text-xs text-slate-600 max-w-xs">
                      {item.has_attended ? (item.attendance?.notes || '-') : '-'}
                    </TableCell>

                    {/* Aksi Review Admin */}
                    <TableCell className="text-right">
                      {item.has_attended ? (
                        !item.attendance?.is_accept ? (
                          <Button
                            onClick={() => openApproveModal(item.attendance, item.name)}
                            className="py-1 px-3 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white min-h-[32px] shadow-xs"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Setujui Presensi
                          </Button>
                        ) : (
                          <span className="text-[11px] text-emerald-600 font-bold flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Terverifikasi
                          </span>
                        )
                      ) : (
                        <span className="text-[11px] text-slate-400 font-medium italic">Belum mengunggah</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Modal Konfirmasi Approval Presensi Kader */}
        <Dialog
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Konfirmasi Approval Presensi Kader"
          className="max-w-lg"
        >
          {selectedAttendance && (
            <div className="flex flex-col gap-4 text-xs">
              
              {/* Summary Card Data Presensi */}
              <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-3">
                <div className="pb-2 border-b border-slate-200">
                  <span className="text-[10px] text-slate-400 font-mono block">AGENDA KEGIATAN</span>
                  <h4 className="font-bold text-[#313131] text-xs">{activity.title}</h4>
                </div>

                <div className="flex items-start gap-3">
                  <img
                    src={`/storage/${selectedAttendance.attendance_image}`}
                    alt="Foto Presensi"
                    className="w-20 h-20 object-cover rounded-xl border border-[#d9d9d9] shrink-0"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/200/200'; }}
                  />
                  <div className="flex flex-col gap-1 text-[11px]">
                    <div>
                      <span className="text-slate-400 block">Nama Kader PKK:</span>
                      <span className="font-bold text-[#313131] text-xs">{selectedKaderName || selectedAttendance.user?.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Catatan Kehadiran:</span>
                      <span className="text-slate-600">{selectedAttendance.notes || 'Tidak ada catatan.'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Warning Alert */}
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  Persetujuan presensi ini mengonfirmasi keikutsertaan fisik kader dalam jurnal kegiatan PKK desa secara sah.
                </p>
              </div>

              {/* Checkbox Persetujuan */}
              <label className="flex items-start gap-2.5 p-3 border border-[#d9d9d9] rounded-xl bg-white cursor-pointer hover:border-primary transition-all">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                  className="w-4 h-4 text-primary rounded border-[#d9d9d9] focus:ring-primary mt-0.5 shrink-0"
                />
                <span className="text-[11px] font-semibold text-[#313131] leading-snug">
                  Saya telah memeriksa foto bukti kehadiran kader ini dan mengonfirmasi keabsahan presensinya. Saya memahami bahwa tindakan persetujuan ini tidak dapat dibatalkan atau diulang kembali.
                </span>
              </label>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="py-1.5 px-3 text-xs"
                >
                  Batal
                </Button>
                <Button
                  type="button"
                  disabled={!isAgreed}
                  onClick={handleConfirmApprove}
                  className="py-1.5 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Setujui &amp; Sahkan Presensi
                </Button>
              </div>

            </div>
          )}
        </Dialog>

      </div>
    </AdminLayout>
  );
}

