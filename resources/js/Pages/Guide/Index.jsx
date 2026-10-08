import React from 'react';
import { AppLayout } from '../../Layouts/AppLayout';
import { InteractiveGuide } from '../../Components/Guide/InteractiveGuide';
import { ShoppingBag, Store, Calendar } from 'lucide-react';

export default function Index() {
  const sections = [
    {
      id: 'marketplace',
      title: 'Belanja Produk UP2K (Warga)',
      subtitle: 'Alur pemesanan aman rekber kas desa',
      icon: ShoppingBag,
      actionLabel: 'Lihat Katalog UP2K',
      routePath: '/warga/marketplace',
      routeName: 'warga.marketplace.index',
      summary: 'Panduan berbelanja produk olahan pangan, kerajinan tangan, dan herbal hasil karya kelompok Dasa Wisma PKK desa dengan perlindungan Rekber Kas Desa.',
      steps: [
        {
          title: 'Pilih Produk di Katalog',
          desc: 'Telusuri produk berdasarkan kategori Pokja (Kuliner, Kerajinan, Herbal, Sembako) dan periksa status ketersediaan toko.',
        },
        {
          title: 'Checkout & Transfer Kas Desa',
          desc: 'Tentukan jumlah unit/porsi pesanan, lalu transfer pembayaran ke nomor rekening atau QRIS resmi Kas Desa.',
        },
        {
          title: 'Terima Pesanan & Konfirmasi',
          desc: 'Setelah pesanan fisik diantarkan penjual ke alamat Anda, tekan tombol konfirmasi terima agar dana dicairkan ke penjual.',
        },
      ],
      keyNote: {
        title: 'Jaminan Transaksi Rekber',
        desc: 'Uang Anda aman di rekening kas desa. Pedagang baru menerima pembayaran setelah Anda mengonfirmasi pesanan telah sampai.',
      },
    },
    {
      id: 'seller',
      title: 'Pendaftaran Usaha UP2K (Penjual)',
      subtitle: 'Registrasi kelompok usaha binaan desa',
      icon: Store,
      actionLabel: 'Buka Dashboard Usaha',
      routePath: '/kader/dashboard',
      routeName: 'kader.dashboard',
      summary: 'Langkah mendaftarkan unit usaha kelompok Dasa Wisma hingga siap memasarkan aneka produk di pasar digital desa.',
      steps: [
        {
          title: 'Toko Otomatis Diterbitkan',
          desc: 'Setiap akun kader PKK yang dibuat Admin Desa otomatis memiliki toko UP2K aktif yang siap digunakan untuk berjualan.',
        },
        {
          title: 'Unggah Produk & Atur Harga',
          desc: 'Tambahkan katalog olahan pangan, herbal, atau kerajinan tangan lengkap dengan foto menarik dan harga satuan.',
        },
        {
          title: 'Atur Status Toko ONLINE / OFFLINE',
          desc: 'Aktifkan status toko ONLINE saat kelompok Anda siap menerima pesanan, dan ubah ke OFFLINE saat sedang tutup.',
        },
      ],
      keyNote: {
        title: 'Keaktifan Usaha',
        desc: 'Kelola stok secara berkala dan pastikan hanya mengaktifkan toko saat persediaan bahan olahan siap diproduksi.',
      },
    },
    {
      id: 'kader',
      title: 'Presensi Kehadiran Kader PKK',
      subtitle: 'Pelaporan kegiatan 10 Program Pokok',
      icon: Calendar,
      actionLabel: 'Buka Agenda PKK',
      routePath: '/kader/activities',
      routeName: 'kader.activities.index',
      summary: 'Tata cara mencatat kehadiran fisik dan peran aktif kader pada setiap agenda 10 Program Pokok PKK desa.',
      steps: [
        {
          title: 'Pilih Agenda Kegiatan Aktif',
          desc: 'Buka menu Agenda PKK dan pilih kegiatan yang sedang berlangsung sesuai bidang Pokja Anda.',
        },
        {
          title: 'Unggah Foto Kehadiran',
          desc: 'Klik tombol Presensi, ambil foto selfie di lokasi acara kegiatan sebagai bukti kehadiran fisik yang valid.',
        },
        {
          title: 'Persetujuan Admin Desa',
          desc: 'Tulis ringkasan peran pertemuan, kirim, dan tunggu verifikasi persetujuan resmi dari Admin Desa.',
        },
      ],
      keyNote: {
        title: 'Rekapitulasi Resmi',
        desc: 'Presensi yang telah disetujui admin otomatis tercatat dalam rekapitulasi buku kegiatan tahunan PKK desa.',
      },
    },
  ];

  return (
    <AppLayout title="Panduan Penggunaan Sistem">
      <InteractiveGuide
        title="Panduan Sistem SI PKK & UP2K"
        subtitle="Petunjuk praktis langkah demi langkah untuk Warga, Penjual UP2K, dan Kader PKK Desa."
        roleLabel="Panduan Umum"
        sections={sections}
      />
    </AppLayout>
  );
}
