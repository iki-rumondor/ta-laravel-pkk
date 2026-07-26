import React from 'react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { BookOpen, Calendar, Store, Radio, ShoppingBag, ClipboardList, Zap } from 'lucide-react';

export default function Index() {
  return (
    <AppLayout title="Panduan Operasional Kader PKK">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Section (Same as Seller Dashboard & Orders) */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Panduan Operasional Kader PKK &amp; UP2K — Tata Cara Penggunaan Menu</h1>
            <p className="text-xs text-slate-500">Petunjuk teknis pengoperasian menu presensi agenda kegiatan PKK dan toko usaha UP2K desa</p>
          </div>
        </div>

        {/* Menu Guide Cards Grid */}
        <div className="grid grid-cols-1 gap-4">
          
          {/* MENU 1: PANDUAN KADER */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 border border-blue-200">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">1. Menu Panduan Kader (`/kader/guide`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PUSAT PETUNJUK OPERASIONAL KADER</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menyediakan petunjuk lengkap pengoperasian seluruh modul tugas Kader PKK Desa, mulai dari absensi foto kegiatan hingga pemrosesan orderan jualan toko UP2K.
              </p>
            </div>
          </div>

          {/* MENU 2: AGENDA & PRESENSI PKK */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">2. Menu Agenda &amp; Presensi PKK (`/kader/activities`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PENCATATAN KEGIATAN &amp; ABSENSI FOTO</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Menampilkan jadwal kegiatan 10 Program Pokok PKK (Pokja I s/d IV &amp; Umum Desa) serta pelaporan absensi fisik kehadiran kader.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Melakukan Presensi Kegiatan:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Gunakan filter tab Pokja I, Pokja II, Pokja III, Pokja IV, atau Umum untuk memilih agenda yang sedang berlangsung.</li>
                  <li>Klik tombol <strong>Presensi</strong> pada kartu kegiatan.</li>
                  <li>Unggah foto bukti kehadiran fisik Anda di lokasi acara &amp; sertakan catatan ringkas peran Anda, lalu klik <strong>Kirim Presensi</strong> untuk diverifikasi Admin Desa.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 3: USAHA UP2K (DASHBOARD TOKO & TOGGLE ONLINE/OFFLINE) */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
                <Store className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">3. Menu Usaha UP2K (`/kader/dashboard`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PANEL TOKO UP2K &amp; STATUS ONLINE/OFFLINE</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Tempat mengelola profil toko kelompok usaha Dasa Wisma Anda dan mengontrol ketersediaan jualan.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Penggunaan Menu Usaha UP2K:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Tombol Toggle ONLINE / OFFLINE:</strong> Klik tombol status toko untuk mengubah keadaan toko. Saat Anda siap menerima &amp; mengantar pesanan, pastikan status toko <span className="text-emerald-700 font-bold">ONLINE</span>.</li>
                  <li><strong>Pendaftaran Toko Baru:</strong> Jika Anda belum memiliki toko, klik <strong>Buat Toko UP2K Sekarang</strong> untuk mengisi nama kelompok, kategori Pokja, foto lokasi usaha, KTP, dan foto QRIS toko.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 4: PRODUK JUALAN */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center shrink-0 border border-blue-200">
                <ShoppingBag className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">4. Menu Produk Jualan (`/kader/products`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">MANAJEMEN KATALOG BARANG JUALAN</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Mengelola barang jualan produk olahan pangan, kerajinan, atau produk sembako desa Anda.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Menambah &amp; Mengatur Produk:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li>Klik <strong>+ Tambah Produk Baru</strong>.</li>
                  <li>Isi nama produk, pilih kategori Pokja, tentukan harga satuan (Rp), jumlah stok tersedia, dan satuan (porsi/pack/pcs).</li>
                  <li>Unggah foto produk yang menarik dan bersih agar calon pembeli tertarik membeli di katalog desa.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* MENU 5: ORDERAN MASUK */}
          <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 border border-amber-200">
                <ClipboardList className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#313131]">5. Menu Orderan Masuk (`/kader/orders`)</h3>
                <span className="text-[10px] text-slate-400 font-mono">PEMROSESAN PESANAN KONSUMEN &amp; PENGANTARAN</span>
              </div>
            </div>
            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Fungsi Menu:</strong> Tempat memproses pesanan masuk dari warga/pembeli.
              </p>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl space-y-1.5 text-[11px]">
                <p className="font-bold text-[#313131]">Tata Cara Pemrosesan Pesanan Masuk (Escrow Flow):</p>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Tahap 1 (Konfirmasi Stok 10 Menit):</strong> Buka detail pesanan masuk dan klik <strong>Konfirmasi Stok Tersedia &amp; Terima Pesanan</strong> sebelum timer 10 menit berakhir.</li>
                  <li><strong>Tahap 4 (Konfirmasi Siap Antar):</strong> Setelah pembayaran Warga diverifikasi Admin Desa, siapkan produk dan klik <strong>Konfirmasi Siap Antar &amp; Kirim Produk</strong> (opsional sertakan foto bukti pengantaran/resi).</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
