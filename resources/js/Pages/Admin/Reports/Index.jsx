import React, { useState } from 'react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { FileText, Download, Calendar, Users, ShoppingBag, DollarSign, Filter, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function ReportsIndex({
  shops = [],
  categories = [],
}) {
  const [activeTab, setActiveTab] = useState('attendance');

  // Filters for Attendance Report
  const [attStartDate, setAttStartDate] = useState('');
  const [attEndDate, setAttEndDate] = useState('');

  // Filters for Sales Report
  const [salesStartDate, setSalesStartDate] = useState('');
  const [salesEndDate, setSalesEndDate] = useState('');
  const [salesShopId, setSalesShopId] = useState('');
  const [salesStatus, setSalesStatus] = useState('');

  // Filters for Products Report
  const [prodCategoryId, setProdCategoryId] = useState('');
  const [prodShopId, setProdShopId] = useState('');

  const openPdf = (url) => {
    window.open(url, '_blank');
  };

  const handleAttendancePdf = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (attStartDate) params.append('start_date', attStartDate);
    if (attEndDate) params.append('end_date', attEndDate);
    openPdf(route('admin.reports.activity-attendance.pdf') + '?' + params.toString());
  };

  const handleSalesPdf = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (salesStartDate) params.append('start_date', salesStartDate);
    if (salesEndDate) params.append('end_date', salesEndDate);
    if (salesShopId) params.append('shop_id', salesShopId);
    if (salesStatus) params.append('status', salesStatus);
    openPdf(route('admin.reports.sales-summary.pdf') + '?' + params.toString());
  };

  const handleKadersPdf = (e) => {
    e.preventDefault();
    openPdf(route('admin.reports.kaders.pdf'));
  };

  const handleProductsPdf = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (prodCategoryId) params.append('category_id', prodCategoryId);
    if (prodShopId) params.append('shop_id', prodShopId);
    openPdf(route('admin.reports.products.pdf') + '?' + params.toString());
  };

  const tabs = [
    { id: 'attendance', label: 'Presensi Kegiatan', icon: Calendar },
    { id: 'sales', label: 'Omset Penjualan', icon: DollarSign },
    { id: 'kaders', label: 'Pendataan Kader', icon: Users },
    { id: 'products', label: 'Katalog Produk', icon: ShoppingBag },
  ];

  return (
    <AdminLayout title="Laporan & Rekapitulasi PDF">
      <Head title="Laporan & Rekapitulasi PDF - Admin Desa" />

      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Laporan &amp; Rekapitulasi PDF</h1>
            <p className="text-xs text-slate-500">Cetak dokumen laporan resmi kegiatan PKK, presensi kader, omset penjualan, dan inventaris produk UP2K</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 border-b border-[#d9d9d9] overflow-x-auto pb-px">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all border-b-2 whitespace-nowrap min-h-[40px] ${
                  isActive
                    ? 'border-primary text-primary bg-white border-t border-x border-[#d9d9d9] shadow-2xs'
                    : 'border-transparent text-slate-500 hover:text-[#313131] hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-2xs">
          
          {/* TAB 1: Presensi Kegiatan */}
          {activeTab === 'attendance' && (
            <form onSubmit={handleAttendancePdf} className="flex flex-col gap-5 max-w-2xl">
              <div>
                <h2 className="text-base font-bold text-[#313131] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" /> Laporan Rekapitulasi Presensi Kegiatan PKK
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Mencetak daftar kegiatan desa, statistik jumlah kader yang hadir, dan persentase partisipasi per periode.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Dari Tanggal (Opsional):</label>
                  <input
                    type="date"
                    value={attStartDate}
                    onChange={(e) => setAttStartDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Sampai Tanggal (Opsional):</label>
                  <input
                    type="date"
                    value={attEndDate}
                    onChange={(e) => setAttEndDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-start">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 min-h-[40px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Cetak PDF Presensi Kegiatan</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: Omset Penjualan */}
          {activeTab === 'sales' && (
            <form onSubmit={handleSalesPdf} className="flex flex-col gap-5 max-w-2xl">
              <div>
                <h2 className="text-base font-bold text-[#313131] flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-primary" /> Laporan Omset &amp; Penjualan Marketplace UP2K
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Mencetak rekapitulasi transaksi PO, omset pendapatan per toko UP2K, dan rincian transaksi penjualan.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Dari Tanggal (Opsional):</label>
                  <input
                    type="date"
                    value={salesStartDate}
                    onChange={(e) => setSalesStartDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Sampai Tanggal (Opsional):</label>
                  <input
                    type="date"
                    value={salesEndDate}
                    onChange={(e) => setSalesEndDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Filter Toko UP2K:</label>
                  <select
                    value={salesShopId}
                    onChange={(e) => setSalesShopId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans bg-white focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Semua Toko UP2K</option>
                    {shops.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Filter Status Transaksi:</label>
                  <select
                    value={salesStatus}
                    onChange={(e) => setSalesStatus(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans bg-white focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Semua Status Transaksi</option>
                    <option value="completed">Completed (Selesai)</option>
                    <option value="paid_to_admin">Paid to Admin (Dibayar ke Admin)</option>
                    <option value="delivered">Delivered (Tiba di Pembeli)</option>
                    <option value="payment_submitted">Payment Submitted (Verifikasi Pembayaran)</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-start">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 min-h-[40px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Cetak PDF Omset Penjualan</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: Pendataan Kader */}
          {activeTab === 'kaders' && (
            <form onSubmit={handleKadersPdf} className="flex flex-col gap-5 max-w-2xl">
              <div>
                <h2 className="text-base font-bold text-[#313131] flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> Laporan Pendataan &amp; Profil Kader PKK Desa
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Mencetak daftar seluruh anggota kader terdaftar, nomor WhatsApp/HP, alamat lengkap, dan akumulasi presensi kegiatan.
                </p>
              </div>

              <div className="p-4 bg-slate-50 border border-[#d9d9d9] rounded-xl text-xs text-slate-600">
                Dokumen PDF ini berisi data profil lengkap seluruh kader PKK desa beserta tingkat keaktifan kehadiran pada kegiatan desa.
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-start">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 min-h-[40px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Cetak PDF Profil Kader PKK</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 4: Katalog Produk */}
          {activeTab === 'products' && (
            <form onSubmit={handleProductsPdf} className="flex flex-col gap-5 max-w-2xl">
              <div>
                <h2 className="text-base font-bold text-[#313131] flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-primary" /> Laporan Katalog Produk &amp; Inventaris UP2K
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Mencetak daftar produk UMKM desa, kategori olahan, harga jual, jumlah stok, dan toko kader pemilik.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Filter Kategori Produk:</label>
                  <select
                    value={prodCategoryId}
                    onChange={(e) => setProdCategoryId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans bg-white focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Semua Kategori Produk</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Filter Toko UP2K:</label>
                  <select
                    value={prodShopId}
                    onChange={(e) => setProdShopId(e.target.value)}
                    className="w-full text-xs p-2.5 border border-[#d9d9d9] rounded-xl font-sans bg-white focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">Semua Toko UP2K</option>
                    {shops.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-start">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-2 min-h-[40px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Cetak PDF Katalog Produk</span>
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </AdminLayout>
  );
}
