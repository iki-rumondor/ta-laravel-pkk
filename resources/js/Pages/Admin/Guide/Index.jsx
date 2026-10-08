import React from 'react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { InteractiveGuide } from '../../../Components/Guide/InteractiveGuide';
import { LayoutDashboard, FileText, DollarSign, Tag, Users, Calendar } from 'lucide-react';

export default function Index() {
  const sections = [
    // 1. Menu Riil di Sidebar Admin (Sort Order & Nama sama persis dengan Sidebar)
    {
      id: 'dashboard',
      title: 'Overview & Metrics',
      routePath: '/admin/dashboard',
      routeName: 'admin.dashboard',
      icon: LayoutDashboard,
      actionLabel: 'Buka Menu Overview & Metrics',
      summary: 'Pusat pantauan statistik desa secara realtime untuk melihat ringkasan kegiatan PKK, toko UP2K aktif, transaksi belanja warga, dan antrean verifikasi harian.',
      steps: [
        {
          title: 'Pantau Metrik Indikator',
          desc: 'Cek angka total agenda PKK aktif, toko usaha binaan, volume perputaran kas rekber, dan jumlah presensi masuk.',
        },
        {
          title: 'Tinjau Antrean Tindakan',
          desc: 'Perhatikan notifikasi pembayaran belanja warga yang menunggu approval serta foto absensi kader yang belum diverifikasi.',
        },
        {
          title: 'Gunakan Tautan Pintas',
          desc: 'Klik tautan shortcut pada dashboard untuk langsung membuka tabel data yang memerlukan verifikasi cepat.',
        },
      ],
      keyNote: {
        title: 'Rekomendasi Rutin',
        desc: 'Awali jam kerja dengan membuka dashboard agar proses transaksi belanja dan verifikasi presensi kader tertangani tanpa delay.',
      },
    },
    {
      id: 'reports',
      title: 'Laporan & Rekap PDF',
      routePath: '/admin/reports',
      routeName: 'admin.reports.index',
      icon: FileText,
      actionLabel: 'Buka Menu Laporan & Rekap PDF',
      summary: 'Fasilitas ekspor data resmi ke format dokumen PDF berstandar dinas pemerintahan desa, siap cetak untuk arsip dinas atau rapat pertanggungjawaban.',
      steps: [
        {
          title: 'Pilih Jenis Rekapitulasi',
          desc: 'Pilih laporan yang diinginkan: Penjualan UP2K, Presensi Kegiatan Kader, Katalog Produk Jualan, atau Direktori Kader.',
        },
        {
          title: 'Tentukan Periode & Filter',
          desc: 'Tentukan rentang tanggal transaksi atau filter berdasarkan kategori Pokja tertentu sesuai kebutuhan evaluasi.',
        },
        {
          title: 'Unduh Berkas PDF Resmi',
          desc: 'Klik tombol cetak untuk mengunduh dokumen PDF lengkap dengan kop surat resmi desa dan kolom tanda tangan pengurus PKK.',
        },
      ],
      keyNote: {
        title: 'Standar Arsip Pemerintahan',
        desc: 'Dokumen PDF telah diformat rapi sesuai standar administrasi dinas untuk lampiran musrenbangdes atau pelaporan berkala.',
      },
    },
    {
      id: 'transactions',
      title: 'Manajemen Rekber Transaksi',
      routePath: '/admin/transactions',
      routeName: 'admin.transactions.index',
      icon: DollarSign,
      actionLabel: 'Buka Menu Manajemen Rekber Transaksi',
      summary: 'Modul pengelolaan lalu lintas dana rekening bersama (Rekber) Kas Desa meliputi verifikasi transfer warga, pencairan ke toko, dan refund pesanan batal.',
      steps: [
        {
          title: 'Tab Verifikasi Bayar Warga',
          desc: 'Periksa foto bukti transfer dari pembeli. Cocokkan nominal tagihan, lalu klik "Verifikasi Pembayaran" agar toko segera menyiapkan barang.',
        },
        {
          title: 'Tab Perlu Pencairan Toko',
          desc: 'Setelah pembeli mengonfirmasi barang diterima, transfer dana kas ke QRIS/rekening toko penjual dan unggah bukti transfer pencairan.',
        },
        {
          title: 'Tab Perlu Refund Warga',
          desc: 'Jika pesanan dibatalkan atau stok tidak mencukupi, transfer pengembalian dana penuh ke warga pemesan dan unggah struk pengembalian.',
        },
      ],
      keyNote: {
        title: 'Audit Kas Desa',
        desc: 'Setiap mutasi memiliki riwayat tanggal, nama pembeli, nama toko, dan lampiran foto struk yang dapat diaudit secara transparan.',
      },
    },
    {
      id: 'categories',
      title: 'Manajemen Kategori Produk',
      routePath: '/admin/categories',
      routeName: 'admin.categories.index',
      icon: Tag,
      actionLabel: 'Buka Menu Manajemen Kategori Produk',
      summary: 'Tempat mengatur kategori kelompok produk jualan UP2K di pasar digital desa (seperti Kuliner Olahan, Kerajinan Tangan, Minuman Herbal, dan Sembako).',
      steps: [
        {
          title: 'Tinjau Daftar Kategori',
          desc: 'Lihat seluruh kategori produk aktif yang tersedia di katalog belanja marketplace desa.',
        },
        {
          title: 'Tambah Kategori Baru',
          desc: 'Klik "+ Tambah Kategori Baru", masukkan nama kategori yang relevan dengan potensi usaha Dasa Wisma desa.',
        },
        {
          title: 'Kelola & Sinkronkan',
          desc: 'Perbarui nama kategori atau hapus kategori lama yang sudah tidak digunakan oleh kelompok usaha.',
        },
      ],
      keyNote: {
        title: 'Struktur Belanja Teratur',
        desc: 'Kategori yang tertata rapi memudahkan warga menemukan produk lokal sesuai kebutuhan mereka.',
      },
    },
    {
      id: 'kaders',
      title: 'Manajemen Kader PKK',
      routePath: '/admin/kaders',
      routeName: 'admin.kaders.index',
      icon: Users,
      actionLabel: 'Buka Menu Manajemen Kader PKK',
      summary: 'Pengelolaan akun resmi kader PKK desa. Akun kader bersifat resmi dan hanya dapat diterbitkan serta dikontrol oleh Admin Desa.',
      steps: [
        {
          title: 'Pendaftaran Akun Baru',
          desc: 'Klik "+ Tambah Kader PKK", isi Nama Lengkap, Username login unik, Password awal, Nomor WhatsApp, dan alamat Dusun/RT/RW.',
        },
        {
          title: 'Serahkan Akses ke Kader',
          desc: 'Berikan username dan password kepada kader yang bersangkutan agar dapat login untuk absensi atau mengelola toko UP2K.',
        },
        {
          title: 'Kelola Data & Reset Sandi',
          desc: 'Perbarui nomor kontak atau reset sandi akun jika kader lupa kata sandi saat hendak mengakses aplikasi.',
        },
      ],
      keyNote: {
        title: 'Keamanan Akun',
        desc: 'Akun kader terhubung langsung dengan rekapitulasi kehadiran 10 Program Pokok PKK desa.',
      },
    },
    {
      id: 'activities',
      title: 'Manajemen Kegiatan PKK',
      routePath: '/admin/activities',
      routeName: 'admin.activities.index',
      icon: Calendar,
      actionLabel: 'Buka Menu Manajemen Kegiatan PKK',
      summary: 'Tempat mempublikasikan agenda 10 Program Pokok PKK desa serta meninjau dan mengesahkan bukti absensi foto para kader.',
      steps: [
        {
          title: 'Terbitkan Agenda Baru',
          desc: 'Klik "+ Tambah Agenda Baru", pilih Pokja (I s/d IV) atau Umum, tentukan tanggal, tempat, serta unggah foto dokumentasi kegiatan.',
        },
        {
          title: 'Tinjau Bukti Foto Presensi',
          desc: 'Buka rincian agenda, periksa foto kehadiran fisik kader di lokasi dan catatan ringkas peran yang dilaporkan.',
        },
        {
          title: 'Klik Setujui Presensi',
          desc: 'Klik tombol "Setujui Presensi" agar kehadiran kader sah dan tercatat otomatis dalam buku besar rekapitulasi desa.',
        },
      ],
      keyNote: {
        title: 'Publikasi Blog Desa',
        desc: 'Setiap agenda kegiatan yang diterbitkan admin otomatis tampil sebagai artikel warta desa di halaman depan publik.',
      },
    },
  ];

  return (
    <AdminLayout title="Panduan Operasional Admin Desa">
      <InteractiveGuide
        title="Panduan Operasional Admin Desa & PKK — Tata Cara Penggunaan Menu"
        subtitle="Petunjuk fungsi dan tata cara operasional seluruh menu sistem pemerintahan desa"
        sections={sections}
      />
    </AdminLayout>
  );
}
