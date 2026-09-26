import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../../../Components/UI/Table';
import { Badge } from '../../../Components/UI/Badge';
import { Button } from '../../../Components/UI/Button';
import { Dialog } from '../../../Components/UI/Dialog';
import { DollarSign, ShieldCheck, RefreshCw, CheckCircle2, AlertTriangle, Eye, Upload, Store, User, ShoppingBag, Truck, Image as ImageIcon, CreditCard, Banknote } from 'lucide-react';

export default function Index({ transactions, currentTab, counts }) {
  const [selectedTx, setSelectedTx] = useState(null);
  const [detailModalTx, setDetailModalTx] = useState(null);
  const [actionModalType, setActionModalType] = useState(null); // 'verify', 'disburse', 'refund'
  const [proofFile, setProofFile] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');

  const tabs = [
    { id: 'all', label: 'Semua Transaksi', count: counts.all },
    { id: 'verify_payment', label: '1. Verifikasi Bayar Warga', count: counts.verify_payment, badgeColor: 'bg-amber-100 text-amber-900 border-amber-300' },
    { id: 'disburse_pending', label: '2. Perlu Pencairan Toko', count: counts.disburse_pending, badgeColor: 'bg-blue-100 text-blue-900 border-blue-300' },
    { id: 'refund_pending', label: '3. Perlu Refund Warga', count: counts.refund_pending, badgeColor: 'bg-rose-100 text-rose-900 border-rose-300' },
  ];

  const handleTabChange = (tabId) => {
    router.get(route('admin.transactions.index'), { tab: tabId }, { preserveState: true });
  };

  const openActionModal = (tx, type) => {
    setSelectedTx(tx);
    setActionModalType(type);
    setProofFile(null);
    setAdminNotes('');
  };

  const handleConfirmVerifyPayment = () => {
    if (!selectedTx) return;
    router.post(route('admin.orders.verify-payment', selectedTx.uuid), {}, {
      onSuccess: () => {
        setActionModalType(null);
        setDetailModalTx(null);
      },
    });
  };

  const handleConfirmDisburse = (e) => {
    e.preventDefault();
    if (!selectedTx || !proofFile) return;

    const formData = new FormData();
    formData.append('disbursement_proof', proofFile);
    formData.append('admin_notes', adminNotes);

    router.post(route('admin.orders.disburse', selectedTx.uuid), formData, {
      onSuccess: () => {
        setActionModalType(null);
        setDetailModalTx(null);
      },
    });
  };

  const handleConfirmRefund = (e) => {
    e.preventDefault();
    if (!selectedTx || !proofFile) return;

    const formData = new FormData();
    formData.append('refund_proof', proofFile);
    formData.append('admin_notes', adminNotes);

    router.post(route('admin.orders.refund', selectedTx.uuid), formData, {
      onSuccess: () => {
        setActionModalType(null);
        setDetailModalTx(null);
      },
    });
  };

  return (
    <AdminLayout title="Manajemen Rekber Transaksi Desa">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Manajemen Rekber Transaksi Desa</h1>
            <p className="text-xs text-slate-500">Verifikasi uang masuk Warga, pencairan dana kas ke Penjual, dan refund pengembalian dana pembeli</p>
          </div>
        </div>

        {/* Alur & Tahapan Rekber Transaksi Guide (Streamlined 3 Steps Hover Tooltip Bar) */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h2 className="text-xs font-bold text-[#313131]">Alur Streamlined 3-Step Rekber Transaksi Desa</h2>
            </div>
            <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">ARAHKAN MOUSE UNTUK DETAIL PENJELASAN TAHAP</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Step 1 */}
            <div className="relative group cursor-help">
              <div className="flex items-center gap-2.5 p-3 bg-slate-50 border border-[#d9d9d9] hover:border-primary hover:bg-blue-50/50 rounded-xl transition-all">
                <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-xs">
                  1
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[#313131] truncate">1. Pesan &amp; Bayar (Warga)</p>
                  <span className="text-[10px] text-slate-400 font-mono block">Checkout &bull; Timer 15m Struk</span>
                </div>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-primary-light">Tahap 1: Pesan &amp; Bayar (Warga)</span>
                Warga memilih produk UP2K ➔ Transfer ke Rekber Admin ➔ Upload foto struk bayar (Timer 15 Menit untuk upload struk).
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group cursor-help">
              <div className="flex items-center gap-2.5 p-3 bg-amber-50/80 border border-amber-300 hover:border-amber-500 rounded-xl transition-all shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-amber-200 text-amber-950 flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-xs">
                  2
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-amber-950 truncate">2. Verifikasi &amp; Antar (Admin &amp; Toko)</p>
                  <span className="text-[10px] text-amber-800 font-mono font-bold block">AKSI ADMIN DESA &bull; SLA 2 Jam</span>
                </div>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-amber-300">Tahap 2: Verifikasi &amp; Antar (Admin &amp; Penjual)</span>
                Admin verifikasi uang masuk (1-klik) ➔ Pesanan langsung diteruskan ke Penjual untuk diantar (SLA Pengantaran 2 Jam).
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group cursor-help">
              <div className="flex items-center gap-2.5 p-3 bg-emerald-50/80 border border-emerald-300 hover:border-emerald-500 rounded-xl transition-all shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-emerald-200 text-emerald-950 flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-xs">
                  3
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-emerald-950 truncate">3. Terima &amp; Pencairan (Admin)</p>
                  <span className="text-[10px] text-emerald-800 font-mono font-bold block">AKSI ADMIN DESA &bull; Auto 24h</span>
                </div>
              </div>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-emerald-300">Tahap 3: Terima &amp; Pencairan Dana (Warga &amp; Admin)</span>
                Warga terima barang (Auto-confirm 24 Jam) ➔ Admin mencairkan dana kas ke Penjual (atau Refund Warga jika batal/timeout).
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
              </div>
            </div>

          </div>
        </div>

        {/* Tab Filter Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTabChange(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all flex items-center gap-2 ${
                currentTab === t.id
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50'
              }`}
            >
              <span>{t.label}</span>
              {t.count > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  currentTab === t.id ? 'bg-white/20 text-white' : (t.badgeColor || 'bg-slate-100 text-slate-700')
                }`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Table Interface */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">ID &amp; Tanggal</TableHead>
                <TableHead>Produk &amp; Toko Penjual</TableHead>
                <TableHead>Pembeli (Warga)</TableHead>
                <TableHead>Total Rekber</TableHead>
                <TableHead>Status Rekber</TableHead>
                <TableHead className="text-right">Aksi Admin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-400 text-xs">
                    <DollarSign className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Tidak ada data transaksi untuk kategori filter ini.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.data.map((tx) => (
                  <TableRow key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <TableCell className="font-mono text-xs">
                      <span className="font-bold text-[#313131]">#{tx.uuid.substring(0, 8)}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {new Date(tx.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </TableCell>

                    <TableCell>
                      <p className="text-xs font-bold text-[#313131] line-clamp-1">{tx.product?.name}</p>
                      <span className="text-[11px] text-slate-500 block">Toko: {tx.product?.shop?.name}</span>
                    </TableCell>

                    <TableCell className="text-xs">
                      <span className="font-semibold text-[#313131]">{tx.user?.name}</span>
                      <span className="text-[10px] text-slate-400 block font-mono">@{tx.user?.username}</span>
                    </TableCell>

                    <TableCell className="font-mono text-xs font-extrabold text-primary">
                      Rp {Number(tx.total_revenue).toLocaleString('id-ID')}
                    </TableCell>

                    <TableCell>
                      <Badge status={tx.status?.value || tx.status}>
                        {tx.status_label}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setDetailModalTx(tx)}
                          className="py-1 px-2.5 text-[11px] min-h-[32px]"
                        >
                          <Eye className="w-3.5 h-3.5 mr-1" /> Detail
                        </Button>

                        {/* Admin Action Shortcuts */}
                        {tx.status === 'payment_submitted' && (
                          <Button
                            onClick={() => openActionModal(tx, 'verify')}
                            className="py-1 px-2.5 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white min-h-[32px]"
                          >
                            Verifikasi Bayar
                          </Button>
                        )}

                        {tx.status === 'delivered' && (
                          <Button
                            onClick={() => openActionModal(tx, 'disburse')}
                            className="py-1 px-2.5 text-[11px] font-bold bg-primary hover:bg-primary-hover text-white min-h-[32px]"
                          >
                            Cairkan Uang
                          </Button>
                        )}

                        {tx.status === 'refund_pending' && (
                          <Button
                            onClick={() => openActionModal(tx, 'refund')}
                            className="py-1 px-2.5 text-[11px] font-bold bg-rose-600 hover:bg-rose-700 text-white min-h-[32px]"
                          >
                            Upload Refund
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {transactions.links.length > 3 && (
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {transactions.links.map((link, idx) => (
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

      {/* Modal Detail Transaksi Khusus Admin */}
      <Dialog
        isOpen={!!detailModalTx}
        onClose={() => setDetailModalTx(null)}
        title={`Rincian Transaksi Rekber #${detailModalTx?.uuid?.substring(0, 8)}`}
        className="max-w-2xl"
      >
        {detailModalTx && (
          <div className="flex flex-col gap-5 text-xs">
            
            {/* Status & Header Info */}
            <div className="p-4 bg-slate-50 border border-[#d9d9d9] rounded-xl flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase block">STATUS TRANSAKSI REKBER</span>
                <div className="mt-1">
                  <Badge status={detailModalTx.status?.value || detailModalTx.status}>
                    {detailModalTx.status_label}
                  </Badge>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">TANGGAL PESANAN</span>
                <span className="font-mono text-xs font-semibold text-[#313131]">
                  {new Date(detailModalTx.created_at).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>

            {/* Section 1: Produk & Tagihan */}
            <div className="p-4 border border-[#d9d9d9] rounded-xl flex items-start gap-4 bg-white">
              <img
                src={`/storage/${detailModalTx.product?.image}`}
                alt={detailModalTx.product?.name}
                className="w-16 h-16 rounded-lg object-cover border border-[#d9d9d9] shrink-0"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/100/100'; }}
              />
              <div className="flex-1">
                <h4 className="font-bold text-sm text-[#313131]">{detailModalTx.product?.name}</h4>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Jumlah: {detailModalTx.quantity} {detailModalTx.product?.unit} &bull; Harga: Rp {Number(detailModalTx.product?.price || 0).toLocaleString('id-ID')} / {detailModalTx.product?.unit}
                </span>
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-500">TOTAL REKBER KAS DESA:</span>
                  <span className="font-mono text-sm font-extrabold text-primary">
                    Rp {Number(detailModalTx.total_revenue).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            </div>

            {/* Section 2: Informasi Pembeli & Toko Penjual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Pembeli Warga */}
              <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[#313131] pb-1 border-b border-slate-200">
                  <User className="w-3.5 h-3.5 text-primary" /> Pembeli (Warga)
                </div>
                <p className="font-semibold text-[#313131]">{detailModalTx.user?.name}</p>
                <p className="text-[11px] text-slate-500 font-mono">@{detailModalTx.user?.username}</p>
                <p className="text-[11px] text-slate-600 mt-1">Alamat: {detailModalTx.user_address || detailModalTx.user?.address || '-'}</p>
                <p className="text-[11px] text-slate-600">No HP: {detailModalTx.user_phone || detailModalTx.user?.phone_number || '-'}</p>
              </div>

              {/* Toko UP2K Kader */}
              <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 font-bold text-[#313131] pb-1 border-b border-slate-200">
                  <Store className="w-3.5 h-3.5 text-emerald-600" /> Penjual (Toko UP2K)
                </div>
                <p className="font-semibold text-[#313131]">{detailModalTx.product?.shop?.name}</p>
                <p className="text-[11px] text-slate-500">Penanggung Jawab: {detailModalTx.product?.shop?.owner_name}</p>
                <p className="text-[11px] text-slate-600 mt-1">Pokja: {detailModalTx.product?.shop?.pokja_category?.replace('_', ' ')?.toUpperCase()}</p>
                <p className="text-[11px] text-slate-600">No WA Toko: {detailModalTx.product?.shop?.phone_number || '-'}</p>
              </div>
            </div>

            {/* Section 3: Evidence Struk / Bukti Transaksi */}
            <div className="p-4 border border-[#d9d9d9] rounded-xl bg-white flex flex-col gap-3">
              <span className="font-bold text-xs text-[#313131] flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-primary" /> Struk &amp; Bukti Foto Transaksi
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                {/* Struk Bayar Warga */}
                <div className="p-2.5 bg-slate-50 border border-[#d9d9d9] rounded-lg flex flex-col items-center text-center gap-2">
                  <span className="font-semibold text-slate-700">Struk Bayar Warga</span>
                  {(detailModalTx.proof_file || detailModalTx.payment_proof) ? (
                    <a href={`/storage/${detailModalTx.proof_file || detailModalTx.payment_proof}`} target="_blank" rel="noopener noreferrer" className="group">
                      <img
                        src={`/storage/${detailModalTx.proof_file || detailModalTx.payment_proof}`}
                        alt="Struk Pembayaran"
                        className="w-20 h-20 object-cover rounded border border-[#d9d9d9] group-hover:opacity-80 transition-opacity"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/200/200'; }}
                      />
                      <span className="text-[10px] text-primary underline block mt-1">Lihat Struk Full</span>
                    </a>
                  ) : (
                    <span className="text-slate-400 py-6 text-[10px]">Belum diunggah</span>
                  )}
                </div>

                {/* Bukti Pengantaran Penjual */}
                <div className="p-2.5 bg-slate-50 border border-[#d9d9d9] rounded-lg flex flex-col items-center text-center gap-2">
                  <span className="font-semibold text-slate-700">Bukti Pengantaran</span>
                  {detailModalTx.delivery_proof ? (
                    <a href={`/storage/${detailModalTx.delivery_proof}`} target="_blank" rel="noopener noreferrer" className="group">
                      <img
                        src={`/storage/${detailModalTx.delivery_proof}`}
                        alt="Bukti Pengantaran"
                        className="w-20 h-20 object-cover rounded border border-[#d9d9d9] group-hover:opacity-80 transition-opacity"
                      />
                      <span className="text-[10px] text-primary underline block mt-1">Lihat Bukti Full</span>
                    </a>
                  ) : (
                    <span className="text-slate-400 py-6 text-[10px]">Belum diunggah</span>
                  )}
                </div>

                {/* Struk Pencairan / Refund Admin */}
                <div className="p-2.5 bg-slate-50 border border-[#d9d9d9] rounded-lg flex flex-col items-center text-center gap-2">
                  <span className="font-semibold text-slate-700">Struk Kas Admin</span>
                  {detailModalTx.disbursement_proof || detailModalTx.refund_proof ? (
                    <a href={`/storage/${detailModalTx.disbursement_proof || detailModalTx.refund_proof}`} target="_blank" rel="noopener noreferrer" className="group">
                      <img
                        src={`/storage/${detailModalTx.disbursement_proof || detailModalTx.refund_proof}`}
                        alt="Struk Admin"
                        className="w-20 h-20 object-cover rounded border border-[#d9d9d9] group-hover:opacity-80 transition-opacity"
                      />
                      <span className="text-[10px] text-primary underline block mt-1">Lihat Struk Full</span>
                    </a>
                  ) : (
                    <span className="text-slate-400 py-6 text-[10px]">Belum diunggah</span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Shortcuts inside Detail Modal */}
            <div className="flex items-center justify-between pt-3 border-t border-[#d9d9d9]">
              <Button variant="outline" onClick={() => setDetailModalTx(null)} className="py-1.5 px-4 text-xs font-semibold">
                Tutup Detail
              </Button>

              <div className="flex items-center gap-2">
                {detailModalTx.status === 'payment_submitted' && (
                  <Button
                    onClick={() => openActionModal(detailModalTx, 'verify')}
                    className="py-1.5 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    Verifikasi Pembayaran
                  </Button>
                )}

                {detailModalTx.status === 'delivered' && (
                  <Button
                    onClick={() => openActionModal(detailModalTx, 'disburse')}
                    className="py-1.5 px-4 text-xs font-bold bg-primary hover:bg-primary-hover text-white"
                  >
                    Cairkan Uang ke Toko
                  </Button>
                )}

                {detailModalTx.status === 'refund_pending' && (
                  <Button
                    onClick={() => openActionModal(detailModalTx, 'refund')}
                    className="py-1.5 px-4 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white"
                  >
                    Upload Struk Refund
                  </Button>
                )}
              </div>
            </div>

          </div>
        )}
      </Dialog>

      {/* Action Dialog Modal */}
      <Dialog
        isOpen={!!actionModalType}
        onClose={() => setActionModalType(null)}
        title={
          actionModalType === 'verify' ? 'Verifikasi Pembayaran Rekber Warga' :
          actionModalType === 'disburse' ? 'Upload Struk Pencairan Dana ke Penjual' :
          'Upload Struk Refund Pengembalian Uang Pembeli'
        }
        className="max-w-lg"
      >
        {selectedTx && (
          <div className="flex flex-col gap-4 text-xs">
            <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-1.5">
              <span className="text-[10px] text-slate-400 font-mono block">TRANSAKSI ID: {selectedTx.uuid}</span>
              <p className="font-bold text-[#313131]">{selectedTx.product?.name} ({selectedTx.quantity} {selectedTx.product?.unit})</p>
              <p className="text-slate-600">Total Nominal: <span className="font-bold text-primary font-mono">Rp {Number(selectedTx.total_revenue).toLocaleString('id-ID')}</span></p>
              <p className="text-slate-500">Toko: <span className="font-semibold">{selectedTx.product?.shop?.name}</span> &bull; Pembeli: <span className="font-semibold">{selectedTx.user?.name}</span></p>
            </div>

            {/* Verification Form */}
            {actionModalType === 'verify' && (
              <div className="flex flex-col gap-3">
                <p className="text-slate-600 leading-snug">
                  Pastikan dana sebesar Rp {Number(selectedTx.total_revenue).toLocaleString('id-ID')} telah masuk ke Rekening/QRIS Rekber Admin Desa. Konfirmasi ini akan meneruskan pesanan ke Penjual (10 Menit).
                </p>

                {(selectedTx.proof_file || selectedTx.payment_proof) ? (
                  <div className="p-3 bg-white border border-[#d9d9d9] rounded-xl flex flex-col items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-700">Foto Struk Pembayaran Warga:</span>
                    <a
                      href={`/storage/${selectedTx.proof_file || selectedTx.payment_proof}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <img
                        src={`/storage/${selectedTx.proof_file || selectedTx.payment_proof}`}
                        alt="Struk Pembayaran Warga"
                        className="max-h-56 object-contain rounded-lg border border-[#d9d9d9] group-hover:opacity-80 transition-opacity"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/200'; }}
                      />
                      <span className="text-[10px] text-primary underline block mt-1 text-center font-semibold">
                        Buka Ukuran Penuh &nearr;
                      </span>
                    </a>
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-center text-xs">
                    Warga belum mengunggah foto struk transfer.
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                  <Button variant="outline" onClick={() => setActionModalType(null)} className="py-1.5 px-3">Batal</Button>
                  <Button onClick={handleConfirmVerifyPayment} className="py-1.5 px-4 font-bold bg-emerald-600 hover:bg-emerald-700 text-white">
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Konfirmasi Uang Masuk Rekber
                  </Button>
                </div>
              </div>
            )}

            {/* Disbursement Form */}
            {actionModalType === 'disburse' && (
              <form onSubmit={handleConfirmDisburse} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-semibold text-[#313131]">Foto Struk Transfer Pencairan ke Penjual:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProofFile(e.target.files[0])}
                    className="text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-primary"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                  <Button type="button" variant="outline" onClick={() => setActionModalType(null)} className="py-1.5 px-3">Batal</Button>
                  <Button type="submit" disabled={!proofFile} className="py-1.5 px-4 font-bold bg-primary hover:bg-primary-hover text-white">
                    <Upload className="w-4 h-4 mr-1" /> Cairkan Dana &amp; Selesaikan (COMPLETED)
                  </Button>
                </div>
              </form>
            )}

            {/* Refund Form */}
            {actionModalType === 'refund' && (
              <form onSubmit={handleConfirmRefund} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-semibold text-rose-900">Foto Struk Transfer Refund ke Pembeli:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProofFile(e.target.files[0])}
                    className="text-xs file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-rose-50 file:text-rose-700"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                  <Button type="button" variant="outline" onClick={() => setActionModalType(null)} className="py-1.5 px-3">Batal</Button>
                  <Button type="submit" disabled={!proofFile} className="py-1.5 px-4 font-bold bg-rose-600 hover:bg-rose-700 text-white">
                    <Upload className="w-4 h-4 mr-1" /> Upload Struk Refund
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Dialog>
    </AdminLayout>
  );
}
