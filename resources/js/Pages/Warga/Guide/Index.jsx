import React from 'react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { Store, ClipboardList, BookOpen, ShieldCheck, CheckCircle2, Radio, AlertTriangle } from 'lucide-react';

export default function Index() {
  return (
    <AppLayout title="Panduan Belanja Warga">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Section (Same as Orders/Index & Marketplace) */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Panduan Belanja Warga — Tata Cara Penggunaan Menu</h1>
            <p className="text-xs text-slate-500">Petunjuk fungsi dan cara pengoperasian seluruh menu antarmuka Warga / Pembeli</p>
          </div>
        </div>

        {/* Notice Rekber Kas Desa */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl text-blue-950 flex items-start gap-3 text-xs shadow-xs">
          <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-xs">Jaminan Keamanan Rekber Kas Desa</h4>
            <p className="text-[11px] mt-0.5 text-blue-800 leading-relaxed">
              Seluruh pembayaran belanja Warga disimpan dengan aman di <strong>Rekber Kas Desa</strong>. Uang baru dicairkan ke Toko Penjual setelah Anda mengonfirmasi barang telah diterima dengan baik.
            </p>
          </div>
        </div>

        {/* Menu Guide Cards Grid */}
        <div className="grid grid-cols-1 gap-4">
          
          {/* MENU 1: PANDUAN WARGA */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 border border-blue-200">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">1. Menu Panduan Warga (`/warga/guide`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PUSAT PETUNJUK APLIKASI</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menyediakan penjelasan detail fungsi dan tata cara pengoperasian setiap menu yang ada pada antarmuka Warga / Pembeli.
              </p>
              <p>
                <strong>Penggunaan:</strong> Akses menu ini kapan saja untuk membaca panduan bertransaksi, aturan status toko online/offline, dan alur konfirmasi terima barang.
              </p>
            </div>
          </div>

          {/* MENU 2: KATALOG UP2K */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                <Store className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">2. Menu Katalog UP2K (`/warga/marketplace`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PASAR DIGITAL UP2K DESA</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Tempat menelusuri seluruh barang jualan produk olahan pangan, kerajinan tangan, minuman herbal, dan hasil kebun buatan kelompok Dasa Wisma kader PKK desa.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Penggunaan Menu Katalog:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Pencarian &amp; Filter:</strong> Gunakan kolom pencarian untuk mengetik nama produk atau klik filter Pokja (Kuliner Olahan, Kerajinan, Herbal, Sembako).</li>
                  <li><strong>Pemeriksaan Status Toko:</strong> Perhatikan badge status toko (<span className="text-emerald-700 font-bold">ONLINE</span> vs <span className="text-amber-700 font-bold">OFFLINE</span>). Jika toko sedang offline, saat mengeklik checkout akan muncul modal peringatan bahwa potensi konfirmasi terlambat cukup tinggi.</li>
                  <li><strong>Melakukan Checkout:</strong> Klik tombol <strong>Beli Sekarang</strong> pada produk untuk menentukan jumlah porsi/unit dan mendapatkan QRIS/Rekening Rekber Kas Desa.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 3: BELANJA SAYA */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                <ClipboardList className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">3. Menu Belanja Saya (`/warga/orders`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">RIWAYAT TRANSAKSI PEMBELIAN</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menampilkan daftar riwayat seluruh pesanan belanja pribadi yang sedang berjalan maupun yang sudah selesai.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Penggunaan Menu Belanja Saya:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Mengunggah Struk Transfer:</strong> Setelah mentransfer pembayaran tagihan ke Rekber Kas Desa, klik <strong>Detail Belanja</strong> lalu unggah foto struk/screenshot pembayaran Anda.</li>
                  <li><strong>Memantau Pengantaran:</strong> Lihat progres timeline transaksi (Tahap 1 Konfirmasi Stok Penjual &rarr; Tahap 2 Pembayaran &rarr; Tahap 3 Verifikasi Admin &rarr; Tahap 4 &amp; 5 Pengantaran Barang).</li>
                  <li><strong>Konfirmasi Barang Diterima:</strong> Setelah produk fisik diantarkan oleh penjual ke lokasi Anda, klik tombol <strong>Konfirmasi Produk Telah Diterima</strong> untuk mencairkan dana kas ke toko penjual.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
