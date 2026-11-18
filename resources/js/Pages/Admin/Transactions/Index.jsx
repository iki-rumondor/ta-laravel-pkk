import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../../../Components/UI/Table';
import { Badge } from '../../../Components/UI/Badge';
import { Button } from '../../../Components/UI/Button';
import { Dialog } from '../../../Components/UI/Dialog';
import { DollarSign, ShieldCheck, RefreshCw, CheckCircle2, AlertTriangle, Eye, Upload, Store, User, ShoppingBag, Truck, Image as ImageIcon, CreditCard, Banknote, Trash2 } from 'lucide-react';

export default function Index({ transactions, currentTab, counts }) {
  const [selectedTx, setSelectedTx] = useState(null);
  const [detailModalTx, setDetailModalTx] = useState(null);
  const [actionModalType, setActionModalType] = useState(null); // 'verify', 'disburse', 'refund', 'cancel'
  const [proofFile, setProofFile] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  // State untuk Pembersihan / Penghapusan Data Transaksi
  const [selectedUuids, setSelectedUuids] = useState([]);
  const [deleteModalTx, setDeleteModalTx] = useState(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [restoreStock, setRestoreStock] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  const tabs = [
    { id: 'all', label: 'Semua Transaksi', count: counts.all },
    { id: 'verify_payment', label: '1. Verifikasi Bayar Warga', count: counts.verify_payment, badgeColor: 'bg-amber-100 text-amber-900 border-amber-300' },
    { id: 'ready_delivery', label: 'Siap Diantar', count: counts.ready_delivery, badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
    { id: 'disburse_pending', label: '2. Perlu Pencairan Toko', count: counts.disburse_pending, badgeColor: 'bg-blue-100 text-blue-900 border-blue-300' },
    { id: 'refund_pending', label: '3. Perlu Refund Warga', count: counts.refund_pending, badgeColor: 'bg-rose-100 text-rose-900 border-rose-300' },
  ];

  const handleTabChange = (tabId) => {
    setSelectedUuids([]);
    router.get(route('admin.transactions.index'), { tab: tabId }, { preserveState: true });
  };

  const handleToggleSelectAll = () => {
    const pageUuids = transactions.data.map((tx) => tx.uuid);
    const allSelected = pageUuids.length > 0 && pageUuids.every((id) => selectedUuids.includes(id));

    if (allSelected) {
      setSelectedUuids(selectedUuids.filter((id) => !pageUuids.includes(id)));
    } else {
      const combined = Array.from(new Set([...selectedUuids, ...pageUuids]));
      setSelectedUuids(combined);
    }
  };

  const handleToggleSelectRow = (uuid) => {
    if (selectedUuids.includes(uuid)) {
      setSelectedUuids(selectedUuids.filter((id) => id !== uuid));
    } else {
      setSelectedUuids([...selectedUuids, uuid]);
    }
  };

  const handleConfirmDeleteSingle = () => {
    if (!deleteModalTx) return;
    setIsDeleting(true);
    router.delete(route('admin.transactions.destroy', deleteModalTx.uuid), {
      data: { restore_stock: restoreStock },
      preserveScroll: true,
      onSuccess: () => {
        setSelectedUuids((prev) => prev.filter((id) => id !== deleteModalTx.uuid));
        setDeleteModalTx(null);
      },
      onFinish: () => setIsDeleting(false),
    });
  };

  const handleConfirmBulkDelete = () => {
    if (selectedUuids.length === 0) return;
    setIsDeleting(true);
    router.post(route('admin.transactions.bulk-destroy'), {
      uuids: selectedUuids,
      restore_stock: restoreStock,
    }, {
      preserveScroll: true,
      onSuccess: () => {
        setSelectedUuids([]);
        setIsBulkDeleteOpen(false);
      },
      onFinish: () => setIsDeleting(false),
    });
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

  const handleConfirmCancel = (e) => {
    e.preventDefault();
    if (!selectedTx) return;

    setIsCancelling(true);
    router.post(route('admin.orders.cancel', selectedTx.uuid), {
      admin_notes: adminNotes,
    }, {
      preserveScroll: true,
      onSuccess: () => {
        setActionModalType(null);
        setDetailModalTx(null);
      },
      onFinish: () => setIsCancelling(false),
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

        {/* Bulk Action Bar (muncul saat ada transaksi yang dicentang) */}
        {selectedUuids.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-rose-50/80 border border-rose-200 rounded-2xl animate-in fade-in duration-150 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
              <p className="text-xs font-bold text-rose-950">
                {selectedUuids.length} transaksi dipilih
              </p>
              <span className="text-[11px] text-rose-700 hidden sm:inline font-mono">
                &bull; Bersihkan beberapa data tidak valid sekaligus
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedUuids([])}
                className="py-1 px-3 text-xs min-h-[32px] text-slate-600 bg-white"
              >
                Batal Pilihan
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={() => {
                  setRestoreStock(true);
                  setIsBulkDeleteOpen(true);
                }}
                className="py-1 px-3.5 text-xs min-h-[32px] font-bold"
              >
                <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                Hapus Terpilih ({selectedUuids.length})
              </Button>
            </div>
          </div>
        )}

        {/* Table Interface */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[44px] px-3 text-center">
                  <input
                    type="checkbox"
                    checked={transactions.data.length > 0 && transactions.data.every((tx) => selectedUuids.includes(tx.uuid))}
                    onChange={handleToggleSelectAll}
                    className="w-4 h-4 rounded border-[#d9d9d9] text-primary focus:ring-primary cursor-pointer align-middle"
                    aria-label="Pilih semua transaksi"
                  />
                </TableHead>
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
                  <TableCell colSpan={7} className="text-center py-12 text-slate-400 text-xs">
                    <DollarSign className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Tidak ada data transaksi untuk kategori filter ini.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.data.map((tx) => (
                  <TableRow
                    key={tx.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      selectedUuids.includes(tx.uuid) ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <TableCell className="px-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedUuids.includes(tx.uuid)}
                        onChange={() => handleToggleSelectRow(tx.uuid)}
                        className="w-4 h-4 rounded border-[#d9d9d9] text-primary focus:ring-primary cursor-pointer align-middle"
                        aria-label={`Pilih transaksi #${tx.uuid.substring(0, 8)}`}
                      />
                    </TableCell>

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

                        {/* Tombol Hapus Transaksi */}
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setDeleteModalTx(tx);
                            setRestoreStock(true);
                          }}
                          className="py-1 px-2 text-[11px] min-h-[32px] text-rose-600 border-rose-200 hover:bg-rose-50 hover:border-rose-300"
                          title="Hapus / Bersihkan Transaksi"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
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

            {/* Catatan Admin (Jika ada) */}
            {detailModalTx.admin_notes && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950">
                <span className="text-[10px] font-mono uppercase text-amber-700 block font-bold">Catatan Admin</span>
                <p className="text-xs mt-0.5">{detailModalTx.admin_notes}</p>
              </div>
            )}

            {/* Action Shortcuts inside Detail Modal */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#d9d9d9]">
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setDetailModalTx(null)} className="py-1.5 px-4 text-xs font-semibold">
                  Tutup Detail
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    const target = detailModalTx;
                    setDetailModalTx(null);
                    setDeleteModalTx(target);
                    setRestoreStock(true);
                  }}
                  className="py-1.5 px-3 text-xs text-rose-600 border-rose-200 hover:bg-rose-50 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1" /> Hapus Transaksi Ini
                </Button>
              </div>

              <div className="flex items-center gap-2">
                {detailModalTx.status === 'payment_submitted' && (
                  <Button
                    onClick={() => openActionModal(detailModalTx, 'verify')}
                    className="py-1.5 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    Verifikasi Pembayaran
                  </Button>
                )}

                {detailModalTx.status === 'paid_to_admin' && (
                  <Button
                    type="button"
                    variant="danger"
                    onClick={() => openActionModal(detailModalTx, 'cancel')}
                    className="py-1.5 px-4 text-xs font-bold"
                  >
                    Batalkan Pesanan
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
        onClose={() => !isCancelling && setActionModalType(null)}
        title={
          actionModalType === 'verify' ? 'Verifikasi Pembayaran Rekber Warga' :
          actionModalType === 'disburse' ? 'Upload Struk Pencairan Dana ke Penjual' :
          actionModalType === 'cancel' ? 'Batalkan Pesanan Siap Diantar' :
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

            {/* Admin Cancel Order Form (Status: paid_to_admin) */}
            {actionModalType === 'cancel' && (
              <form onSubmit={handleConfirmCancel} className="flex flex-col gap-3">
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-950">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1 text-[11px] leading-relaxed">
                    <p className="font-bold">Konfirmasi Pembatalan Pesanan</p>
                    <p className="text-rose-900">
                      Pembayaran warga sebesar <span className="font-bold font-mono">Rp {Number(selectedTx.total_revenue).toLocaleString('id-ID')}</span> sudah masuk ke Kas Rekber. Membatalkan pesanan ini akan mengembalikan stok produk (+{selectedTx.quantity} {selectedTx.product?.unit}) dan memindahkan transaksi ke antrean <strong>Perlu Refund Admin Desa</strong>.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="admin-cancel-notes" className="font-semibold text-[#313131]">
                    Alasan Pembatalan (Opsional)
                  </label>
                  <textarea
                    id="admin-cancel-notes"
                    rows={3}
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Contoh: Penjual tidak mengirimkan pesanan dalam waktu yang wajar."
                    maxLength={500}
                    className="w-full rounded-xl border border-[#d9d9d9] px-3 py-2 text-xs text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActionModalType(null)}
                    disabled={isCancelling}
                    className="py-1.5 px-3"
                  >
                    Tutup
                  </Button>
                  <Button
                    type="submit"
                    variant="danger"
                    disabled={isCancelling}
                    className="py-1.5 px-4 font-bold"
                  >
                    {isCancelling ? 'Membatalkan...' : 'Ya, Batalkan & Proses Refund'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Dialog>

      {/* Modal Konfirmasi Hapus Single Transaksi */}
      <Dialog
        isOpen={!!deleteModalTx}
        onClose={() => !isDeleting && setDeleteModalTx(null)}
        title={`Hapus Transaksi Rekber #${deleteModalTx?.uuid?.substring(0, 8)}`}
        className="max-w-md"
      >
        {deleteModalTx && (
          <div className="flex flex-col gap-4 text-xs">
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <p className="font-bold">Apakah Anda yakin ingin menghapus data transaksi ini?</p>
                <p className="text-[11px] text-rose-800 leading-snug">
                  Data transaksi ini akan dihapus permanen. Seluruh file foto struk/bukti transfer yang tersimpan juga akan otomatis dibersihkan dari server.
                </p>
              </div>
            </div>

            {/* Ringkasan Pesanan */}
            <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-1.5">
              <div className="flex justify-between items-center pb-1 border-b border-slate-200">
                <span className="text-[10px] text-slate-400 font-mono">UUID: #{deleteModalTx.uuid.substring(0, 8)}</span>
                <Badge status={deleteModalTx.status?.value || deleteModalTx.status}>
                  {deleteModalTx.status_label}
                </Badge>
              </div>
              <p className="font-bold text-[#313131] mt-1">{deleteModalTx.product?.name}</p>
              <p className="text-slate-600">
                Toko: <span className="font-semibold">{deleteModalTx.product?.shop?.name}</span> &bull; Pembeli: <span className="font-semibold">{deleteModalTx.user?.name}</span>
              </p>
              <p className="text-slate-600">
                Jumlah: <span className="font-semibold font-mono">{deleteModalTx.quantity} {deleteModalTx.product?.unit}</span> &bull; Total: <span className="font-bold text-primary font-mono">Rp {Number(deleteModalTx.total_revenue).toLocaleString('id-ID')}</span>
              </p>
            </div>

            {/* Opsi Kembalikan Stok */}
            <label className="flex items-start gap-2.5 p-2.5 border border-[#d9d9d9] rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
              <input
                type="checkbox"
                checked={restoreStock}
                onChange={(e) => setRestoreStock(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-[#d9d9d9] text-primary focus:ring-primary cursor-pointer shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-bold text-[#313131]">Kembalikan stok produk (+{deleteModalTx.quantity} {deleteModalTx.product?.unit})</span>
                <span className="text-[10px] text-slate-500 leading-tight">Centang jika transaksi ini tidak valid/batal dan stok produk belum dikembalikan ke toko</span>
              </div>
            </label>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
              <Button
                variant="outline"
                onClick={() => setDeleteModalTx(null)}
                disabled={isDeleting}
                className="py-1.5 px-3 min-h-[36px]"
              >
                Batal
              </Button>
              <Button
                variant="danger"
                onClick={handleConfirmDeleteSingle}
                disabled={isDeleting}
                className="py-1.5 px-4 font-bold min-h-[36px]"
              >
                <Trash2 className="w-4 h-4 mr-1.5" />
                {isDeleting ? 'Menghapus...' : 'Ya, Hapus Transaksi'}
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Modal Konfirmasi Hapus Bulk Transaksi */}
      <Dialog
        isOpen={isBulkDeleteOpen}
        onClose={() => !isDeleting && setIsBulkDeleteOpen(false)}
        title={`Hapus Massal ${selectedUuids.length} Transaksi Terpilih`}
        className="max-w-md"
      >
        <div className="flex flex-col gap-4 text-xs">
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-rose-900">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <p className="font-bold">Apakah Anda yakin ingin menghapus {selectedUuids.length} data transaksi terpilih?</p>
              <p className="text-[11px] text-rose-800 leading-snug">
                Data transaksi yang dipilih akan dibersihkan permanen dari sistem beserta seluruh berkas foto bukti terkait.
              </p>
            </div>
          </div>

          {/* Opsi Kembalikan Stok */}
          <label className="flex items-start gap-2.5 p-2.5 border border-[#d9d9d9] rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <input
              type="checkbox"
              checked={restoreStock}
              onChange={(e) => setRestoreStock(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-[#d9d9d9] text-primary focus:ring-primary cursor-pointer shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-bold text-[#313131]">Kembalikan stok produk</span>
              <span className="text-[10px] text-slate-500 leading-tight">Stok produk akan otomatis ditambah kembali untuk transaksi yang belum selesai/dibatalkan</span>
            </div>
          </label>

          <div className="flex justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
            <Button
              variant="outline"
              onClick={() => setIsBulkDeleteOpen(false)}
              disabled={isDeleting}
              className="py-1.5 px-3 min-h-[36px]"
            >
              Batal
            </Button>
            <Button
              variant="danger"
              onClick={handleConfirmBulkDelete}
              disabled={isDeleting}
              className="py-1.5 px-4 font-bold min-h-[36px]"
            >
              <Trash2 className="w-4 h-4 mr-1.5" />
              {isDeleting ? 'Membersihkan...' : `Ya, Hapus (${selectedUuids.length}) Transaksi`}
            </Button>
          </div>
        </div>
      </Dialog>
    </AdminLayout>
  );
}
