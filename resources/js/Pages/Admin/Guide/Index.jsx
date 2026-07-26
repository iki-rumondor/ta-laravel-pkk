import React from 'react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { BookOpen, LayoutDashboard, FileText, Users, Store, Calendar } from 'lucide-react';

export default function Index() {
  return (
    <AdminLayout title="Panduan Operasional Admin Desa">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Section (Same as Admin Dashboard & Transactions) */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Panduan Operasional Admin Desa &amp; PKK — Tata Cara Penggunaan Menu</h1>
            <p className="text-xs text-slate-500">Petunjuk fungsi dan tata cara operasional seluruh menu sistem pemerintahan desa</p>
          </div>
        </div>

        {/* Menu Guide Cards Grid */}
        <div className="grid grid-cols-1 gap-4">
          
          {/* MENU 1: PANDUAN ADMIN */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 border border-blue-200">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">1. Menu Panduan Admin (`/admin/guide`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PUSAT PETUNJUK ADMINISTRASI DESA</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menyediakan petunjuk pengoperasian teknis untuk seluruh fungsi menu di dalam panel admin pemerintahan desa.
              </p>
            </div>
          </div>

          {/* MENU 2: OVERVIEW */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                <LayoutDashboard className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">2. Menu Overview (`/admin/dashboard`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">DASHBOARD RINGKASAN &amp; METRIK DESA</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menampilkan kartu indikator utama desa, meliputi total Agenda Kegiatan PKK, Toko Terdaftar, Transaksi Warga, dan Presensi Pending yang membutuhkan approval.
              </p>
            </div>
          </div>

          {/* MENU 3: MANAJEMEN TRANSAKSI */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 border border-indigo-200">
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">3. Menu Manajemen Rekber Transaksi (`/admin/transactions`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PENGELOLAAN ESCROW &amp; KAS REKBER DESA</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Mengelola lalu lintas uang masuk dan keluar Rekber Kas Desa dengan 4 tab pengelompokan proses:
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Penggunaan Tab Transaksi:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Tab Verifikasi Bayar Warga:</strong> Tinjau foto struk transfer Warga, lalu klik <strong>Verifikasi Pembayaran</strong> agar transaksi berlanjut ke tahap pengantaran oleh penjual.</li>
                  <li><strong>Tab Perlu Refund Warga:</strong> Jika transaksi dibatalkan/timeout, unggah foto bukti transfer balik pengembalian dana ke Warga.</li>
                  <li><strong>Tab Perlu Pencairan Toko:</strong> Setelah Warga menerima barang, unggah foto bukti transfer pencairan dana kas ke rekening/QRIS Toko Penjual (`COMPLETED`).</li>
                  <li><strong>Tab Semua Transaksi:</strong> Audit log riwayat transaksi desa secara transparan.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 4: MANAJEMEN KADER */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200">
                <Users className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">4. Menu Manajemen Kader PKK (`/admin/kaders`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PENDAFTARAN &amp; KELOLA AKUN KADER</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Akun Kader PKK Desa bersifat resmi dan **hanya dapat dibuat oleh Admin Desa**.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Pendaftaran Akun Kader PKK Baru:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Klik tombol <strong>+ Tambah Kader PKK Baru</strong>.</li>
                  <li>Isi Nama Lengkap, Username login, Password, Nomor WhatsApp aktif, dan Alamat Dusun/RT/RW kader.</li>
                  <li>Setelah disimpan, berikan username &amp; password tersebut kepada Kader yang bersangkutan.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 5: VERIFIKASI TOKO */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                <Store className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">5. Menu Verifikasi Toko UP2K (`/admin/shops`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">VERIFIKASI PERMOHONAN USALAN TOKO KADER</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Meninjau permohonan pendaftaran toko usaha UP2K yang diajukan oleh kader PKK.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Verifikasi Toko UP2K:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Periksa kelengkapan foto tempat usaha, KTP kader penanggung jawab, dan foto QRIS toko.</li>
                  <li>Klik <strong>Verifikasi Toko</strong> untuk menyetujui. Toko kader akan berubah status menjadi `VERIFIED` dan produknya langsung aktif di katalog publik.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 6: KEGIATAN PKK */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">6. Menu Kegiatan PKK (`/admin/activities`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">AGENDA BLOG PUBLIK &amp; APPROVAL PRESENSI</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Mengelola publikasi 10 Program Pokok PKK (tampil sebagai artikel blog publik di landing page desa) dan menyetujui foto absensi kader.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Penggunaan Menu Kegiatan PKK:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Input Agenda Baru:</strong> Klik <strong>+ Tambah Agenda Baru</strong> untuk mengisi judul, kategori Pokja (I s/d IV), tanggal, lokasi, dan foto artikel blog desa.</li>
                  <li><strong>Approval Foto Presensi:</strong> Klik <strong>Detail &amp; Review Presensi</strong> pada kegiatan untuk meninjau foto bukti kehadiran fisik kader, lalu klik <strong>Setujui Presensi</strong>.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AdminLayout>
  );
}
