import React, { useState } from 'react';
import { useForm, Link, router } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../../../Components/UI/Table';
import { Button } from '../../../Components/UI/Button';
import { Input } from '../../../Components/UI/Input';
import { Dialog } from '../../../Components/UI/Dialog';
import { Users, UserPlus, Shield, Store, Pencil, Trash2, AlertTriangle, MapPin, Phone, MessageSquare } from 'lucide-react';

export default function Index({ kaders }) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingKader, setEditingKader] = useState(null);
  const [deletingKader, setDeletingKader] = useState(null);

  const pokjaOptions = [
    { value: 'pokja_2', label: 'Pokja II — Pendidikan, Keterampilan & UP2K-PKK' },
    { value: 'pokja_1', label: 'Pokja I — Gotong Royong & Pancasila' },
    { value: 'pokja_3', label: 'Pokja III — Pangan, Sandang & Perumahan' },
    { value: 'pokja_4', label: 'Pokja IV — Kesehatan Posyandu & Lingkungan' },
    { value: 'umum', label: 'Sekretariat / Pengurus Umum PKK' },
  ];

  const getPokjaBadge = (pokjaVal) => {
    switch (pokjaVal) {
      case 'pokja_2':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">Pokja II (UP2K)</span>;
      case 'pokja_1':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">Pokja I</span>;
      case 'pokja_3':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">Pokja III</span>;
      case 'pokja_4':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-800 border border-rose-200">Pokja IV</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">Pengurus Umum</span>;
    }
  };

  // Form for Creating New Kader
  const createForm = useForm({
    name: '',
    username: '',
    password: '',
    phone_number: '',
    address: '',
    shop_name: '',
    pokja_category: 'pokja_2',
  });

  // Form for Editing Kader
  const editForm = useForm({
    name: '',
    username: '',
    password: '',
    phone_number: '',
    address: '',
    shop_name: '',
    pokja_category: 'pokja_2',
  });

  const handleCreateKader = (e) => {
    e.preventDefault();
    createForm.post(route('admin.kaders.store'), {
      onSuccess: () => {
        setIsCreateModalOpen(false);
        createForm.reset();
      },
    });
  };

  const handleOpenEditModal = (kader) => {
    setEditingKader(kader);
    editForm.setData({
      name: kader.name || '',
      username: kader.username || '',
      password: '',
      phone_number: kader.phone_number || kader.shop?.phone_number || '',
      address: kader.address || kader.shop?.address || '',
      shop_name: kader.shop?.name || `Toko UP2K - ${kader.name}`,
      pokja_category: kader.shop?.pokja_category?.value || kader.shop?.pokja_category || 'pokja_2',
    });
  };

  const handleUpdateKader = (e) => {
    e.preventDefault();
    if (!editingKader) return;

    editForm.put(route('admin.kaders.update', editingKader.uuid), {
      onSuccess: () => {
        setEditingKader(null);
        editForm.reset();
      },
    });
  };

  const handleConfirmDeleteKader = () => {
    if (!deletingKader) return;

    router.delete(route('admin.kaders.destroy', deletingKader.uuid), {
      onSuccess: () => {
        setDeletingKader(null);
      },
    });
  };

  return (
    <AdminLayout title="Manajemen Kader PKK Desa">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Title & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Manajemen Kader PKK Desa</h1>
            <p className="text-xs text-slate-500">Pendaftaran &amp; pengelolaan akun resmi Kader PKK yang berhak presensi kegiatan &amp; mengelola Toko UP2K</p>
          </div>

          <Button onClick={() => setIsCreateModalOpen(true)} className="text-xs font-semibold py-1.5 px-3.5 min-h-[40px] shrink-0">
            <UserPlus className="w-4 h-4 mr-1.5" /> Tambah Kader PKK Baru
          </Button>
        </div>

        {/* Table Interface */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Kader &amp; Akun</TableHead>
                <TableHead>Sub-Pokja PKK</TableHead>
                <TableHead>Toko UP2K Terverifikasi</TableHead>
                <TableHead>Kontak WhatsApp</TableHead>
                <TableHead>Alamat Dusun/RT/RW</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {kaders.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-400 text-xs">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Belum ada Kader PKK terdaftar di sistem desa.
                  </TableCell>
                </TableRow>
              ) : (
                kaders.data.map((kader) => {
                  const phone = kader.phone_number || kader.shop?.phone_number;
                  const cleanPhone = phone ? phone.replace(/[^0-9]/g, '') : null;
                  const waUrl = cleanPhone ? `https://wa.me/${cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone}` : null;
                  const pokjaVal = kader.shop?.pokja_category?.value || kader.shop?.pokja_category || 'pokja_2';

                  return (
                    <TableRow key={kader.id} className="hover:bg-slate-50/80 transition-colors">
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-bold text-[#313131] text-xs">{kader.name}</span>
                          <span className="font-mono text-[11px] text-primary">@{kader.username}</span>
                        </div>
                      </TableCell>

                      <TableCell className="text-xs">
                        {getPokjaBadge(pokjaVal)}
                      </TableCell>

                      <TableCell className="text-xs">
                        {kader.shop ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 font-bold text-emerald-800 text-xs">
                              <Store className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {kader.shop.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {(kader.shop.is_currently_online ?? kader.shop.is_online) ? '🟢 ONLINE' : '⚪ OFFLINE'} &bull; TERVERIFIKASI
                            </span>
                          </div>
                        ) : (
                          <span className="text-[11px] text-slate-400">Otomatis Aktif</span>
                        )}
                      </TableCell>

                      <TableCell className="text-xs text-slate-600">
                        {waUrl ? (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline text-xs bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200"
                          >
                            <MessageSquare className="w-3 h-3 text-emerald-600" />
                            <span>{phone}</span>
                          </a>
                        ) : (
                          <span className="text-slate-400 text-[11px]">-</span>
                        )}
                      </TableCell>

                      <TableCell className="text-xs text-slate-600 max-w-[180px] truncate" title={kader.address || kader.shop?.address || '-'}>
                        {kader.address || kader.shop?.address || '-'}
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleOpenEditModal(kader)}
                            className="py-1 px-2.5 min-h-[34px] text-[11px] font-semibold"
                          >
                            <Pencil className="w-3.5 h-3.5 mr-1 text-slate-600" /> Edit
                          </Button>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setDeletingKader(kader)}
                            className="py-1 px-2.5 min-h-[34px] text-[11px] font-semibold text-rose-600 border-rose-200 hover:bg-rose-50"
                          >
                            <Trash2 className="w-3.5 h-3.5 mr-1" /> Hapus
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {kaders.links.length > 3 && (
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {kaders.links.map((link, idx) => (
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

      {/* Modal Pendaftaran Kader Baru (Extra Wide max-w-4xl 2-Column Layout) */}
      <Dialog
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Pendaftaran Akun Kader PKK &amp; Akses Toko UP2K Baru"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleCreateKader} className="flex flex-col gap-4 text-xs">
          <p className="text-slate-500 text-[11px] pb-2 border-b border-slate-100">
            Akun Kader PKK dibuat secara sah oleh Admin Desa. Setiap Kader otomatis mendapatkan akun presensi kegiatan PKK dan Toko UP2K terverifikasi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Kolom 1: Informasi Akun Login */}
            <div className="flex flex-col gap-3.5 bg-slate-50/60 p-3.5 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                <Users className="w-4 h-4" /> 1. Identitas &amp; Akun Login Kader
              </h4>

              <Input
                label="Nama Lengkap Kader"
                placeholder="Contoh: Ibu Hj. Rahmawati, S.Pd"
                value={createForm.data.name}
                onChange={(e) => createForm.setData('name', e.target.value)}
                error={createForm.errors.name}
                required
              />

              <Input
                label="Username Login"
                placeholder="Contoh: kaderrahma"
                value={createForm.data.username}
                onChange={(e) => createForm.setData('username', e.target.value)}
                error={createForm.errors.username}
                required
              />

              <Input
                label="Kata Sandi (Password)"
                type="password"
                placeholder="Minimal 6 karakter"
                value={createForm.data.password}
                onChange={(e) => createForm.setData('password', e.target.value)}
                error={createForm.errors.password}
                required
              />

              <Input
                label="Nomor WhatsApp / Kontak HP"
                placeholder="Contoh: 081234567890"
                value={createForm.data.phone_number}
                onChange={(e) => createForm.setData('phone_number', e.target.value)}
                error={createForm.errors.phone_number}
              />
            </div>

            {/* Kolom 2: Pokja & Informasi Toko UP2K */}
            <div className="flex flex-col gap-3.5 bg-slate-50/60 p-3.5 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <Store className="w-4 h-4 text-emerald-600" /> 2. Penugasan Pokja &amp; Toko UP2K
              </h4>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Kelompok Kerja (Pokja PKK)</label>
                <select
                  value={createForm.data.pokja_category}
                  onChange={(e) => createForm.setData('pokja_category', e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  {pokjaOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <Input
                label="Nama Toko UP2K Kader"
                placeholder="Contoh: Toko Olahan Melati"
                value={createForm.data.shop_name}
                onChange={(e) => createForm.setData('shop_name', e.target.value)}
                error={createForm.errors.shop_name}
              />

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Alamat Dusun / RT / RW</label>
                <textarea
                  rows={3}
                  placeholder="Contoh: Dusun I, RT 02 / RW 01 Desa Gorontalo"
                  value={createForm.data.address}
                  onChange={(e) => createForm.setData('address', e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                />
                {createForm.errors.address && (
                  <span className="text-[11px] text-rose-600">{createForm.errors.address}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#d9d9d9]">
            <Button type="button" variant="outline" onClick={() => setIsCreateModalOpen(false)} className="py-2 px-4 text-xs min-h-[40px]">
              Batal
            </Button>
            <Button type="submit" disabled={createForm.processing} className="py-2 px-5 text-xs font-bold bg-primary hover:bg-primary-hover text-white min-h-[40px]">
              <UserPlus className="w-4 h-4 mr-1.5" /> Daftarkan Akun &amp; Akses Toko
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Modal Edit Data Kader (Extra Wide max-w-4xl 2-Column Layout) */}
      <Dialog
        isOpen={!!editingKader}
        onClose={() => setEditingKader(null)}
        title={`Edit Informasi Kader PKK &amp; Toko UP2K — ${editingKader?.name}`}
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleUpdateKader} className="flex flex-col gap-4 text-xs">
          <p className="text-slate-500 text-[11px] pb-2 border-b border-slate-100">
            Perbarui informasi akun login, Pokja PKK, dan nama Toko UP2K Kader. Kosongkan kata sandi jika tidak ingin mengganti password.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Kolom 1: Akun Login */}
            <div className="flex flex-col gap-3.5 bg-slate-50/60 p-3.5 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
                <Users className="w-4 h-4" /> 1. Identitas &amp; Akun Login Kader
              </h4>

              <Input
                label="Nama Lengkap Kader"
                placeholder="Contoh: Ibu Hj. Rahmawati, S.Pd"
                value={editForm.data.name}
                onChange={(e) => editForm.setData('name', e.target.value)}
                error={editForm.errors.name}
                required
              />

              <Input
                label="Username Login"
                placeholder="Contoh: kaderrahma"
                value={editForm.data.username}
                onChange={(e) => editForm.setData('username', e.target.value)}
                error={editForm.errors.username}
                required
              />

              <Input
                label="Kata Sandi Baru (Opsional)"
                type="password"
                placeholder="Kosongkan jika tidak diubah"
                value={editForm.data.password}
                onChange={(e) => editForm.setData('password', e.target.value)}
                error={editForm.errors.password}
              />

              <Input
                label="Nomor WhatsApp / Kontak HP"
                placeholder="Contoh: 081234567890"
                value={editForm.data.phone_number}
                onChange={(e) => editForm.setData('phone_number', e.target.value)}
                error={editForm.errors.phone_number}
              />
            </div>

            {/* Kolom 2: Pokja & Toko UP2K */}
            <div className="flex flex-col gap-3.5 bg-slate-50/60 p-3.5 rounded-xl border border-slate-200">
              <h4 className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <Store className="w-4 h-4 text-emerald-600" /> 2. Penugasan Pokja &amp; Toko UP2K
              </h4>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Kelompok Kerja (Pokja PKK)</label>
                <select
                  value={editForm.data.pokja_category}
                  onChange={(e) => editForm.setData('pokja_category', e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  {pokjaOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <Input
                label="Nama Toko UP2K Kader"
                placeholder="Contoh: Toko Olahan Melati"
                value={editForm.data.shop_name}
                onChange={(e) => editForm.setData('shop_name', e.target.value)}
                error={editForm.errors.shop_name}
              />

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Alamat Dusun / RT / RW</label>
                <textarea
                  rows={3}
                  placeholder="Contoh: Dusun I, RT 02 / RW 01 Desa Gorontalo"
                  value={editForm.data.address}
                  onChange={(e) => editForm.setData('address', e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                />
                {editForm.errors.address && (
                  <span className="text-[11px] text-rose-600">{editForm.errors.address}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#d9d9d9]">
            <Button type="button" variant="outline" onClick={() => setEditingKader(null)} className="py-2 px-4 text-xs min-h-[40px]">
              Batal
            </Button>
            <Button type="submit" disabled={editForm.processing} className="py-2 px-5 text-xs font-bold bg-primary hover:bg-primary-hover text-white min-h-[40px]">
              Simpan Perubahan
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Modal Konfirmasi Hapus Kader */}
      <Dialog
        isOpen={!!deletingKader}
        onClose={() => setDeletingKader(null)}
        title="Konfirmasi Hapus Akun Kader PKK"
        className="max-w-md"
      >
        <div className="flex flex-col gap-4 text-xs">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Perhatian Integritas Relasi Data!</p>
              <p className="text-[11px] text-amber-800 leading-relaxed">
                Akun Kader tidak dapat dihapus jika masih memiliki data terikat (Toko UP2K, Absensi Presensi, Agenda PKK, atau Riwayat Transaksi).
              </p>
            </div>
          </div>

          <p className="text-slate-600">
            Apakah Anda yakin ingin menghapus akun Kader PKK <strong>{deletingKader?.name}</strong> (@{deletingKader?.username})?
          </p>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#d9d9d9]">
            <Button type="button" variant="outline" onClick={() => setDeletingKader(null)} className="py-1.5 px-3 text-xs">
              Batal
            </Button>
            <Button
              type="button"
              onClick={handleConfirmDeleteKader}
              className="py-1.5 px-4 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white border-rose-700"
            >
              Hapus Akun Kader
            </Button>
          </div>
        </div>
      </Dialog>
    </AdminLayout>
  );
}
