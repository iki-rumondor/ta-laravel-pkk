import React from 'react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { InteractiveGuide } from '../../../Components/Guide/InteractiveGuide';
import { Store, ClipboardList, ShieldCheck } from 'lucide-react';

export default function Index() {
  const sections = [
    // 1. Menu Riil di Navbar Warga (Sort Order & Nama sama persis dengan Navbar)
    {
      id: 'marketplace',
      title: 'Katalog UP2K',
      routePath: '/warga/marketplace',
      routeName: 'warga.marketplace.index',
      icon: Store,
      actionLabel: 'Buka Menu Katalog UP2K',
      summary: 'Tempat menelusuri seluruh produk olahan pangan, kerajinan tangan, minuman herbal, dan hasil bumi buatan kelompok Dasa Wisma PKK desa.',
      steps: [
        {
          title: 'Pencarian & Filter Pokja',
          desc: 'Ketik nama barang pada kolom cari atau gunakan filter kategori (Kuliner, Kerajinan, Herbal, Sembako) untuk menemukan produk lokal.',
        },
        {
          title: 'Pemeriksaan Status Toko',
          desc: 'Perhatikan tanda toko bertanda ONLINE (siap proses & kirim cepat) atau OFFLINE (toko sedang tutup atau slow respon).',
        },
        {
          title: 'Checkout & Buat Pesanan',
          desc: 'Klik tombol Beli pada produk, tentukan jumlah porsi/unit belanjaan Anda, lalu lanjutkan untuk mendapatkan tagihan pembayaran Rekber.',
        },
      ],
      keyNote: {
        title: 'Tips Berbelanja',
        desc: 'Prioritaskan memesan dari toko yang berstatus ONLINE agar konfirmasi stok dan pengantaran dilakukan dengan segera.',
      },
    },
    {
      id: 'orders',
      title: 'Belanja Saya',
      routePath: '/warga/orders',
      routeName: 'warga.orders.index',
      icon: ClipboardList,
      actionLabel: 'Buka Menu Belanja Saya',
      summary: 'Daftar riwayat seluruh pesanan belanja Anda, tempat mengunggah bukti pembayaran transfer dan mengonfirmasi penerimaan barang.',
      steps: [
        {
          title: 'Unggah Bukti Pembayaran',
          desc: 'Setelah mentransfer dana ke rekening Kas Desa, buka detail pesanan Anda lalu upload foto struk transfer atau screenshot QRIS.',
        },
        {
          title: 'Pantau Tahapan Pengantaran',
          desc: 'Pantau timeline pesanan secara bertahap: Menunggu Verifikasi Kas Desa → Toko Menyiapkan Barang → Pesanan Sedang Diantar.',
        },
        {
          title: 'Konfirmasi Produk Telah Diterima',
          desc: 'Setelah kurir atau kader mengantarkan barang fisik dan Anda telah memeriksanya, klik "Konfirmasi Produk Telah Diterima" untuk mencairkan kas ke penjual.',
        },
      ],
      keyNote: {
        title: 'Perhatian Penting',
        desc: 'Jangan menekan tombol "Konfirmasi Produk Telah Diterima" sebelum barang fisik benar-benar sampai di tangan Anda dalam kondisi baik.',
      },
    },

    // 2. Informasi Khusus (Bukan Menu Navbar, Ditandai Khusus)
    {
      id: 'escrow-rule',
      title: 'Alur Belanja Aman Rekber',
      isSpecial: true,
      icon: ShieldCheck,
      summary: 'Penjelasan sistem rekening bersama (Rekber) Kas Desa yang menjamin keamanan 100% uang belanja warga dari risiko penipuan transaksi.',
      steps: [
        {
          title: 'Uang Disimpan di Kas Desa',
          desc: 'Saat Anda membayar, dana belanja ditampung aman oleh Kas Desa dan tidak langsung diteruskan ke penjual.',
        },
        {
          title: 'Batas Konfirmasi Toko 10 Menit',
          desc: 'Penjual diberikan batas waktu 10 menit untuk memastikan ketersediaan bahan/stok sebelum pesanan diproses lebih lanjut.',
        },
        {
          title: 'Garansi Refund Jika Batal',
          desc: 'Jika penjual kehabisan stok atau pesanan kedaluwarsa, dana Anda akan dikembalikan utuh (refund) oleh Admin Desa ke rekening Anda.',
        },
      ],
      keyNote: {
        title: 'Jaminan Transaksi Rekber',
        desc: 'Dana baru dicairkan oleh kas desa ke toko penjual setelah Anda mengonfirmasi bahwa produk telah diterima dengan baik.',
      },
    },
  ];

  return (
    <AppLayout title="Panduan Belanja Warga">
      <InteractiveGuide
        title="Panduan Belanja Warga — Tata Cara Penggunaan Menu"
        subtitle="Petunjuk fungsi dan cara pengoperasian seluruh menu antarmuka Warga / Pembeli"
        sections={sections}
      />
    </AppLayout>
  );
}
