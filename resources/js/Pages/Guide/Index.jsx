import React, { useState } from 'react';
import { AppLayout } from '../../Layouts/AppLayout';
import { ShoppingBag, Store, Calendar, ArrowRight, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Index() {
  const [activeTab, setActiveTab] = useState('marketplace');

  const guideTopics = [
    { id: 'marketplace', label: 'Belanja Marketplace', icon: ShoppingBag, desc: 'Panduan belanja produk olahan lokal warga' },
    { id: 'seller', label: 'Usaha UP2K (Penjual)', icon: Store, desc: 'Panduan mendaftarkan toko & produk UP2K' },
    { id: 'kader', label: 'Kader PKK (Presensi)', icon: Calendar, desc: 'Panduan mengikuti kegiatan & absensi foto' },
  ];

  return (
    <AppLayout title="Panduan Penggunaan Sistem">
      <div className="flex flex-col gap-5 w-full">
        
        {/* Page Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Panduan Penggunaan Sistem SI PKK &amp; UP2K</h1>
            <p className="text-xs text-slate-500">Petunjuk praktis langkah demi langkah untuk Warga, Penjual UP2K, dan Kader PKK Desa</p>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {guideTopics.map((topic) => {
            const Icon = topic.icon;
            const isActive = activeTab === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setActiveTab(topic.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                  isActive
                    ? 'bg-white border-primary shadow-sm ring-2 ring-primary/10'
                    : 'bg-white border-[#d9d9d9] hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-primary text-white shadow-xs' : 'bg-slate-100 text-slate-500'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-xs font-bold ${isActive ? 'text-primary' : 'text-[#313131]'}`}>
                    {topic.label}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{topic.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Content Section: Marketplace Warga */}
        {activeTab === 'marketplace' && (
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs">
              <h2 className="text-sm font-bold text-[#313131] mb-1 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary" /> Alur Pemesanan &amp; Pembelian Produk Warga
              </h2>
              <p className="text-xs text-slate-500 mb-6">Empat langkah mudah membeli produk pangan dan kerajinan olahan UP2K desa.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Step 1 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 01
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Pilih Produk di Katalog UP2K</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Buka menu <strong>Katalog UP2K</strong>. Gunakan pencarian nama produk atau filter kategori (Kuliner, Kerajinan, Herbal, Hasil Kebun). Klik tombol <strong>Detail</strong>.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 02
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Isi Form Checkout &amp; Jumlah</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Tentukan jumlah porsi/unit yang dibeli. Alamat dan nomor kontak pengiriman warga terisi otomatis dari data profil Anda.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 03
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Transfer QRIS &amp; Unggah Bukti Bayar</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Scan kode QRIS toko UP2K atau transfer ke nomor rekening yang tertera. Unggah foto struk/bukti bayar pada halaman transaksi.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      LANGKAH 04
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Terima Pesanan &amp; Konfirmasi</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Pantau status pesanan di menu <strong>Pesanan Saya</strong>. Setelah barang/makanan diantarkan, klik tombol <strong>Konfirmasi Terima</strong>.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Content Section: Usaha UP2K (Penjual) */}
        {activeTab === 'seller' && (
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs">
              <h2 className="text-sm font-bold text-[#313131] mb-1 flex items-center gap-2">
                <Store className="w-4 h-4 text-primary" /> Alur Pendaftaran &amp; Penjualan Usaha UP2K
              </h2>
              <p className="text-xs text-slate-500 mb-6">Panduan mendaftarkan toko kelompok usaha Dasa Wisma hingga siap jualan produk di marketplace desa.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Step 1 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 01
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Daftar Usaha UP2K</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Akses form pendaftaran toko. Isi nama kelompok Dasa Wisma, kategori Pokja (Pokja I s/d IV), alamat usaha, dan nomor kontak aktif.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 02
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Unggah Foto KTP &amp; QRIS Toko</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Unggah bukti kelengkapan usaha: Foto lokasi usaha, Foto KTP kader penanggung jawab, dan gambar QRIS / nomor rekening toko.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 03
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Verifikasi Admin Desa</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Admin PKK Desa akan memverifikasi keabsahan data toko. Setelah status toko <strong>VERIFIED</strong>, toko Anda resmi aktif.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      LANGKAH 04
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Tambah Produk &amp; Terima Pesanan</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Tambahkan katalog produk olahan atau kerajinan Anda, kelola stok, dan terima pesanan masuk dari warga desa.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Content Section: Kader PKK */}
        {activeTab === 'kader' && (
          <div className="flex flex-col gap-4">
            <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs">
              <h2 className="text-sm font-bold text-[#313131] mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> Alur Presensi Kehadiran Kader PKK
              </h2>
              <p className="text-xs text-slate-500 mb-6">Panduan pelaporan dan absensi foto kehadiran kegiatan 10 Program Pokok PKK.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Step 1 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 01
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Lihat Jadwal di Agenda PKK</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Buka menu <strong>Agenda PKK</strong>. Pilih kegiatan berdasarkan Pokja I s/d IV atau kegiatan umum desa yang sedang berjalan.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 02
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Klik Form Presensi</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Klik tombol <strong>Presensi / Ikuti Kegiatan</strong> pada kartu agenda kegiatan yang bersangkutan.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-light text-primary border border-blue-200">
                      LANGKAH 03
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Unggah Foto Kehadiran &amp; Catatan</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Unggah foto bukti kehadiran fisik Anda di lokasi kegiatan dan tuliskan catatan ringkas peran / hasil pertemuan.
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="p-4 rounded-xl border border-[#d9d9d9] bg-slate-50/50 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      LANGKAH 04
                    </span>
                    <h3 className="text-xs font-bold text-[#313131] mt-2">Persetujuan Admin Desa</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Foto presensi Anda akan diverifikasi oleh Admin/Pengurus Desa. Status akan berubah menjadi <strong>DISETUJUI</strong> pada tabel jurnal kegiatan.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
