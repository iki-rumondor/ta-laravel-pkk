import React from 'react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { InteractiveGuide } from '../../../Components/Guide/InteractiveGuide';
import { LayoutDashboard, Calendar, Store, ClipboardList } from 'lucide-react';

export default function Index() {
  const sections = [
    // 1. Menu Beranda (Toko UP2K & Saklar Online/Offline)
    {
      id: 'dashboard',
      title: 'Beranda',
      routePath: '/kader/dashboard',
      routeName: 'kader.dashboard',
      icon: LayoutDashboard,
      actionLabel: 'Buka Menu Beranda',
      summary: 'Pusat operasional toko kelompok Dasa Wisma Anda untuk mengontrol jam buka/tutup toko dan memantau ringkasan pesanan masuk serta omzet.',
      steps: [
        {
          title: 'Toko Otomatis Aktif',
          desc: 'Toko UP2K kelompok Anda otomatis aktif begitu akun kader diterbitkan oleh Admin Desa. Anda dapat langsung mengatur profil toko dan mulai berjualan.',
        },
        {
          title: 'Saklar Buka / Tutup (ONLINE / OFFLINE)',
          desc: 'Klik tombol toggle status toko. Pasang ONLINE saat siap memproduksi dan mengantar pesanan, serta OFFLINE saat istirahat/stok kosong.',
        },
        {
          title: 'Pantau Statistik Penjualan',
          desc: 'Cek jumlah pesanan yang perlu diproses, pesanan selesai, dan akumulasi omzet penjualan kelompok usaha UP2K Anda.',
        },
      ],
      keyNote: {
        title: 'Disiplin Status Buka Toko',
        desc: 'Ubah toko ke status OFFLINE jika Anda sedang bepergian atau bahan olahan sedang kosong untuk mencegah pembatalan pesanan otomatis.',
      },
    },

    // 2. Menu Agenda & Presensi PKK
    {
      id: 'activities',
      title: 'Agenda & Presensi PKK',
      routePath: '/kader/activities',
      routeName: 'kader.activities.index',
      icon: Calendar,
      actionLabel: 'Buka Menu Agenda & Presensi PKK',
      summary: 'Daftar jadwal kegiatan 10 Program Pokok PKK desa serta sarana pelaporan bukti presensi kehadiran fisik kader di lokasi kegiatan.',
      steps: [
        {
          title: 'Pilih Jadwal Kegiatan Aktif',
          desc: 'Gunakan tab filter Pokja I s/d IV atau Umum untuk menemukan agenda kegiatan PKK yang sedang diselenggarakan.',
        },
        {
          title: 'Ambil Foto Kehadiran Fisik',
          desc: 'Klik tombol Presensi, lalu ambil atau unggah foto selfie dokumentasi langsung di lokasi acara kegiatan.',
        },
        {
          title: 'Kirim Catatan Presensi',
          desc: 'Tulis ringkasan peran kehadiran Anda pada kegiatan tersebut, lalu klik "Kirim Presensi" untuk diverifikasi oleh Admin Desa.',
        },
      ],
      keyNote: {
        title: 'Verifikasi Admin Desa',
        desc: 'Presensi Anda akan ditinjau Admin Desa terlebih dahulu sebelum tercatat sah sebagai rekapitulasi kehadiran resmi tahunan.',
      },
    },

    // 3. Menu Produk Jualan
    {
      id: 'products',
      title: 'Produk Jualan',
      routePath: '/kader/products',
      routeName: 'kader.products.index',
      icon: Store,
      actionLabel: 'Buka Menu Produk Jualan',
      summary: 'Tempat menambahkan dan memperbarui produk jualan kelompok UP2K Anda agar tampil di etalase pasar digital warga desa.',
      steps: [
        {
          title: 'Tambah Produk Baru',
          desc: 'Klik "+ Tambah Produk Baru", isi nama produk, pilih kategori Pokja, tentukan harga satuan (Rp), dan pilih satuan (porsi/pack/pcs).',
        },
        {
          title: 'Unggah Foto yang Menarik',
          desc: 'Sertakan foto produk yang jelas, bersih, dan tampak lezat/rapi agar calon pembeli tertarik memesan di katalog desa.',
        },
        {
          title: 'Kelola Stok Ketersediaan',
          desc: 'Perbarui jumlah stok yang tersedia secara berkala. Jika stok habis, pasang angka 0 agar warga tidak memesan produk tersebut.',
        },
      ],
      keyNote: {
        title: 'Penetapan Harga',
        desc: 'Cantumkan harga wajar dan jujur sesuai porsi atau satuan yang ditentukan kelompok UP2K Anda.',
      },
    },

    // 4. Menu Orderan Masuk
    {
      id: 'orders',
      title: 'Orderan Masuk',
      routePath: '/kader/orders',
      routeName: 'kader.orders.index',
      icon: ClipboardList,
      actionLabel: 'Buka Menu Orderan Masuk',
      summary: 'Daftar pesanan belanja dari warga desa yang membutuhkan konfirmasi stok dan pengantaran barang ke pemesan.',
      steps: [
        {
          title: 'Konfirmasi Stok (Batas Waktu 10 Menit)',
          desc: 'Buka rincian pesanan baru, lalu klik "Konfirmasi Stok Tersedia & Terima Pesanan" sebelum timer 10 menit berakhir.',
        },
        {
          title: 'Menunggu Verifikasi Bayar Kas Desa',
          desc: 'Setelah Anda konfirmasi, pembeli mentransfer ke Kas Desa. Tunggu Admin Desa menyetujui bukti bayar sebelum mulai mengirim barang.',
        },
        {
          title: 'Antar Pesanan & Konfirmasi Siap Antar',
          desc: 'Siapkan produk, antarkan ke alamat pemesan, lalu klik "Konfirmasi Siap Antar / Kirim Produk". Dana akan cair setelah pembeli menerima barang.',
        },
      ],
      keyNote: {
        title: 'Penting: Batas Waktu 10 Menit',
        desc: 'Jika dalam 10 menit Anda tidak mengonfirmasi pesanan baru, sistem akan membatalkan orderan secara otomatis untuk kenyamanan warga.',
      },
    },
  ];

  return (
    <AppLayout title="Panduan Operasional Kader PKK">
      <InteractiveGuide
        title="Panduan Operasional Kader PKK & UP2K — Tata Cara Penggunaan Menu"
        subtitle="Petunjuk teknis pengoperasian menu presensi agenda kegiatan PKK dan toko usaha UP2K desa"
        sections={sections}
      />
    </AppLayout>
  );
}
