import React, { useState, useEffect, useRef } from 'react';
import { useForm, Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Badge } from '../../Components/UI/Badge';
import { Button } from '../../Components/UI/Button';
import { QrCodeViewer } from '../../Components/QrCodeViewer';
import { showSystemNotification } from '../../lib/notificationService';
import { ArrowLeft, Upload, CheckCircle2, Clock, AlertTriangle, Store, ShieldCheck, Truck, DollarSign, CheckSquare, Zap, Camera, Sparkles } from 'lucide-react';

export default function Show({ transaction }) {
  const { auth } = usePage().props;
  const user = auth?.user;

  const isKader = user && (user.is_kader || user.role === 'kader');
  const isAdmin = user && (user.is_admin || user.role === 'admin');
  const isSeller = user && (transaction.product?.shop?.user_id === user.id || isKader);
  const isBuyer = user && (transaction.user_id === user.id);

  // Form states
  const { data: proofData, setData: setProofData, post: postProof, processing: processingProof, errors: proofErrors } = useForm({ proof_file: null });
  const { data: deliveryData, setData: setDeliveryData, post: postDelivery, processing: processingDelivery, errors: deliveryErrors } = useForm({ delivery_proof: null });
  const { data: disburseData, setData: setDisburseData, post: postDisburse, processing: processingDisburse, errors: disburseErrors } = useForm({ disbursement_proof: null, admin_notes: '' });
  const { data: refundData, setData: setRefundData, post: postRefund, processing: processingRefund, errors: refundErrors } = useForm({ refund_proof: null, admin_notes: '' });

  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState('');
  const reloadedKeyRef = useRef(null);

  useEffect(() => {
    const timedStatuses = ['pending_seller_confirmation', 'pending_payment', 'seller_confirmed', 'paid_to_admin'];
    if (!transaction.expires_at || !timedStatuses.includes(transaction.status)) {
      setTimeLeft('');
      return;
    }

    const targetTime = new Date(transaction.expires_at);
    const currentKey = `${transaction.uuid}:${transaction.status}:${transaction.expires_at}`;
    let reloadTimerId = null;
    let intervalId = null;

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetTime.getTime() - now;

      if (difference <= 0) {
        setTimeLeft('00:00 (Waktu Habis / Expired)');
        if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
        if (reloadedKeyRef.current !== currentKey) {
          reloadedKeyRef.current = currentKey;
          reloadTimerId = setTimeout(() => {
            router.reload({ only: ['transaction'], preserveScroll: true });
          }, 1500);
        }
        return true;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      if (hours > 0) {
        setTimeLeft(`${hours}j ${minutes}m ${seconds}s`);
      } else {
        setTimeLeft(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
      }
      return false;
    };

    const expiredImmediately = updateCountdown();
    if (!expiredImmediately) {
      intervalId = setInterval(updateCountdown, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (reloadTimerId) clearTimeout(reloadTimerId);
    };
  }, [transaction.uuid, transaction.expires_at, transaction.status]);

  // Handler functions
  const handleSellerConfirmStock = () => {
    router.post(route('kader.orders.seller-confirm', transaction.uuid), {}, {
      onSuccess: () => {
        showSystemNotification('Stok Pesanan Dikonfirmasi! ✅', {
          body: `Stok pesanan #${transaction.uuid.substring(0, 8)} berhasil dikonfirmasi. Membuka tahap pembayaran Warga (10m).`,
        });
      }
    });
  };

  const handleUploadPaymentProof = (e) => {
    e.preventDefault();
    postProof(route('warga.orders.upload-proof', transaction.uuid), {
      onSuccess: () => {
        showSystemNotification('Struk Bayar Terkirim! 💳', {
          body: `Bukti pembayaran pesanan #${transaction.uuid.substring(0, 8)} telah dikirim ke Kas Rekber Admin Desa.`,
        });
      }
    });
  };

  const handleVerifyAdminPayment = () => {
    router.post(route('admin.orders.verify-payment', transaction.uuid), {}, {
      onSuccess: () => {
        showSystemNotification('Pembayaran Terverifikasi! 🛡️', {
          body: `Pembayaran pesanan #${transaction.uuid.substring(0, 8)} terverifikasi. Notifikasi dikirim ke Penjual (SLA 2 Jam).`,
        });
      }
    });
  };

  const handleSellerDelivery = (e) => {
    e.preventDefault();
    postDelivery(route('kader.orders.confirm-delivery', transaction.uuid), {
      onSuccess: () => {
        showSystemNotification('Serah Terima Produk Berhasil! 📸', {
          body: `Foto bukti serah terima pesanan #${transaction.uuid.substring(0, 8)} berhasil diunggah. Pesanan Diterima (DELIVERED).`,
        });
      }
    });
  };

  const handleAdminDisburse = (e) => {
    e.preventDefault();
    postDisburse(route('admin.orders.disburse', transaction.uuid), {
      onSuccess: () => {
        showSystemNotification('Dana Kas Dicairkan! 💰', {
          body: `Dana transaksi #${transaction.uuid.substring(0, 8)} telah dicairkan ke Toko Penjual (COMPLETED).`,
        });
      }
    });
  };

  const handleAdminRefund = (e) => {
    e.preventDefault();
    postRefund(route('admin.orders.refund', transaction.uuid), {
      onSuccess: () => {
        showSystemNotification('Dana Refund Dikirim! 💸', {
          body: `Dana transaksi #${transaction.uuid.substring(0, 8)} telah dikembalikan ke Pembeli.`,
        });
      }
    });
  };

  return (
    <AppLayout title={`Pesanan #${transaction.uuid.substring(0, 8)}`}>
      <div className="max-w-3xl mx-auto flex flex-col gap-6 pb-20 md:pb-6">
        
        {/* Back Link */}
        <Link href={isKader ? route('kader.orders.index') : route('warga.orders.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Pesanan
        </Link>

        {/* Main Card */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-4 sm:p-6 flex flex-col gap-6 shadow-xs">


            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#d9d9d9]">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block uppercase">TRANSAKSI ID: {transaction.uuid}</span>
                <h1 className="text-base sm:text-lg font-extrabold text-[#313131] mt-0.5">{transaction.product?.name}</h1>
                <p className="text-xs text-slate-500 mt-0.5">Toko: <span className="font-semibold">{transaction.product?.shop?.name}</span> &bull; Pembeli: <span className="font-semibold">{transaction.user?.name}</span></p>
              </div>
              <Badge status={transaction.status?.value || transaction.status}>
                {transaction.status_label}
              </Badge>
            </div>


          {/* SLA / Countdown Alert Banner */}
          {timeLeft && (
            <div className="p-3.5 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between gap-3 text-amber-900">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600 animate-spin shrink-0" />
                <span className="text-xs font-semibold">
                  {transaction.status === 'pending_seller_confirmation'
                    ? 'Batas Waktu Konfirmasi Pesanan Penjual (10 Menit):'
                    : transaction.status === 'seller_confirmed'
                    ? 'Batas Waktu Pembayaran & Upload Struk Warga (10 Menit):'
                    : 'SLA Pengantaran & Upload Foto Serah Terima (2 Jam):'}
                </span>
              </div>
              <span className="text-sm font-mono font-extrabold text-amber-900 bg-amber-200/60 px-3 py-1 rounded-lg border border-amber-300">
                {timeLeft}
              </span>
            </div>
          )}

          {/* Product & Invoice Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-[#d9d9d9]">
            <div>
              <span className="text-slate-400 block text-[10px] font-mono">JUMLAH BARANG</span>
              <span className="font-bold text-[#313131]">{transaction.quantity} {transaction.product?.unit}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] font-mono">HARGA SATUAN</span>
              <span className="font-bold text-[#313131]">Rp {Number(transaction.unit_price).toLocaleString('id-ID')}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] font-mono">TOTAL REKBER ADMIN</span>
              <span className="font-extrabold text-primary text-sm font-mono">Rp {Number(transaction.total_revenue).toLocaleString('id-ID')}</span>
            </div>
          </div>

          {/* TAHAP 1: PENDING_SELLER_CONFIRMATION (Kader Penjual Konfirmasi Stok 10 Menit) */}
          {transaction.status === 'pending_seller_confirmation' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex flex-col gap-3">
              <div className="flex items-center gap-2 text-blue-900">
                <Zap className="w-4 h-4 text-primary shrink-0" />
                <h3 className="text-xs font-bold">Tahap 1: Konfirmasi Pesanan oleh Penjual</h3>
              </div>
              <p className="text-xs text-blue-800 leading-relaxed">
                Penjual toko UP2K memiliki batas waktu <strong>10 menit</strong> untuk mengonfirmasi pesanan sebelum pembeli dapat mentransfer pembayaran.
              </p>
              {isSeller ? (
                <Button onClick={handleSellerConfirmStock} className="py-2.5 px-4 text-xs font-bold bg-primary hover:bg-primary-hover text-white min-h-[44px] rounded-xl shadow-xs">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Konfirmasi Stok Tersedia &amp; Terima Pesanan
                </Button>
              ) : (
                <p className="text-[11px] text-slate-500 italic">Menunggu konfirmasi ketersediaan stok dari Penjual Toko UP2K (Batas Waktu: 10 Menit)...</p>
              )}
            </div>
          )}

          {/* TAHAP 2: SELLER_CONFIRMED (Warga Transfer & Upload Struk Bayar - BUKTI WAJIB 1) */}
          {transaction.status === 'seller_confirmed' && (
            <div className="p-4.5 bg-emerald-50/70 border border-emerald-200 rounded-xl flex flex-col gap-4">
              <h3 className="text-xs font-bold text-emerald-950 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" /> Tahap 2: Pembayaran QRIS / Rekening Rekber Kas Desa (Bukti Wajib 1)
              </h3>
              
              {isBuyer ? (
                <div className="flex flex-col gap-4">
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    Penjual telah mengonfirmasi stok! Silakan scan QRIS di bawah ini atau transfer sebesar <strong className="text-emerald-950 font-mono text-sm">Rp {Number(transaction.total_revenue).toLocaleString('id-ID')}</strong> ke Rekening Kas Rekber Desa, lalu unggah foto struk pembayaran.
                  </p>

                  {/* QRIS & Rekening Rekber Admin Desa Card */}
                  <div className="p-4 bg-white border border-emerald-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
                    <div className="flex flex-col items-center text-center">
                      <span className="text-[11px] font-bold text-[#313131] mb-1.5">QRIS Rekber Admin Desa</span>
                      <QrCodeViewer secret={`REKBER-DESA-${transaction.uuid}-${transaction.total_revenue}`} size={140} />
                      <span className="text-[10px] text-slate-400 font-mono mt-1">SCAN VIA BCA/MANDIRI/GOPAY/SHOPEEPAY</span>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs text-slate-700 sm:border-l sm:border-slate-100 sm:pl-5 w-full sm:w-auto">
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">REKENING TRANSFER REKBER</span>
                      <p className="font-bold text-[#313131]">Bank BDG (Bank Desa)</p>
                      <p className="font-mono font-extrabold text-primary text-sm">123-456-7890</p>
                      <p className="text-[11px] text-slate-500">a.n. Kas Rekber PKK Desa</p>
                      <div className="mt-1 p-2 bg-emerald-50 rounded text-[11px] text-emerald-900 border border-emerald-200 font-semibold">
                        Nominal Transfer: Rp {Number(transaction.total_revenue).toLocaleString('id-ID')}
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleUploadPaymentProof} className="flex flex-col gap-3 pt-3 border-t border-emerald-200">
                    <label className="text-[11px] font-bold text-emerald-950">Unggah Struk Pembayaran Wajib (Format Image):</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setProofData('proof_file', e.target.files[0])}
                      className="text-xs text-slate-500 file:mr-2 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-emerald-100 file:text-emerald-900"
                      required
                    />
                    {proofErrors.proof_file && <span className="text-[11px] text-rose-600">{proofErrors.proof_file}</span>}
                    <Button type="submit" disabled={processingProof || !proofData.proof_file} className="py-2.5 min-h-[44px] text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-xs">
                      <Upload className="w-4 h-4 mr-1.5" /> Unggah Struk Pembayaran Wajib
                    </Button>
                  </form>
                </div>
              ) : (
                <div className="p-3 bg-white border border-emerald-200 rounded-lg text-emerald-900 text-xs leading-relaxed">
                  <p className="font-semibold text-emerald-950 mb-0.5">Penjual Telah Mengonfirmasi Stok!</p>
                  <p className="text-slate-600">Menunggu Warga Pembeli melakukan pembayaran sebesar <strong>Rp {Number(transaction.total_revenue).toLocaleString('id-ID')}</strong> &amp; mengunggah foto struk bayar ke Rekber Admin Desa.</p>
                </div>
              )}
            </div>
          )}

          {/* TAHAP 3: PAYMENT_SUBMITTED (Admin Verifikasi Uang Masuk) */}
          {transaction.status === 'payment_submitted' && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex flex-col gap-3">
              <h3 className="text-xs font-bold text-blue-950 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" /> Tahap 3: Verifikasi Uang Masuk Rekber oleh Admin Desa
              </h3>
              <p className="text-xs text-blue-800 leading-relaxed">
                Warga telah mengunggah bukti bayar. Admin Desa sedang mengonfirmasi masuknya uang ke Kas Rekber Desa.
              </p>
              {isAdmin && (
                <Button onClick={handleVerifyAdminPayment} className="py-2 px-4 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Verifikasi Pembayaran Uang Masuk
                </Button>
              )}
            </div>
          )}

          {/* TAHAP 4: PAID_TO_ADMIN (Penjual Mengantar & Upload Foto Serah Terima Wajah Penerima + Produk - BUKTI WAJIB 2) */}
          {transaction.status === 'paid_to_admin' && (
            <div className="p-4 bg-amber-50 border border-amber-300 rounded-xl flex flex-col gap-3 text-amber-950">
              <h3 className="text-xs font-bold flex items-center gap-2">
                <Camera className="w-4 h-4 text-amber-700" /> Tahap 4: Serah Terima Produk &amp; Upload Foto Penerima (SLA 2 Jam)
              </h3>
              <p className="text-xs text-amber-900 leading-relaxed">
                Pembayaran terverifikasi! Penjual toko UP2K wajib mengantarkan barang ke lokasi pembeli dalam batas waktu <strong>2 jam</strong> dan mengunggah foto serah terima fisik (wajah penerima &amp; produk).
              </p>
              {isSeller ? (
                <form onSubmit={handleSellerDelivery} className="flex flex-col gap-3 pt-2 border-t border-amber-200">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-bold text-amber-950">Unggah Foto Serah Terima (Wajib Memperlihatkan Wajah Penerima &amp; Produk):</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setDeliveryData('delivery_proof', e.target.files[0])}
                      className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-100 file:text-amber-900"
                      required
                    />
                    {deliveryErrors.delivery_proof && <span className="text-[11px] text-rose-600">{deliveryErrors.delivery_proof}</span>}
                  </div>
                  <Button type="submit" disabled={processingDelivery || !deliveryData.delivery_proof} className="py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Camera className="w-3.5 h-3.5 mr-1.5" /> Unggah Bukti Serah Terima &amp; Selesaikan Pengantaran (DELIVERED)
                  </Button>
                </form>
              ) : (
                <p className="text-[11px] text-slate-500 italic">Penjual toko UP2K sedang mengantarkan pesanan ke rumah Anda &amp; memfoto serah terima barang di lokasi (SLA 2 Jam)...</p>
              )}
            </div>
          )}

          {/* TAHAP 5: DELIVERED (Barang Diterima, Admin Cairkan Uang Kas ke Penjual -> COMPLETED) */}
          {transaction.status === 'delivered' && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl flex flex-col gap-3 text-emerald-950">
              <h3 className="text-xs font-bold flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-700" /> Tahap 5: Verifikasi 2 Bukti Sah &amp; Pencairan Kas oleh Admin
              </h3>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Produk telah diserahkan secara fisik di lokasi pembeli! Admin Desa memeriksa 2 foto bukti sah (Foto Struk Transfer &amp; Foto Serah Terima Wajah Penerima) untuk mencairkan dana kas ke Penjual (**COMPLETED**).
              </p>
              {isAdmin && (
                <form onSubmit={handleAdminDisburse} className="flex flex-col gap-3 pt-2 border-t border-emerald-200">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-semibold text-emerald-950">Foto Struk Transfer Pencairan ke Penjual (Opsional):</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setDisburseData('disbursement_proof', e.target.files[0])}
                      className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-100 file:text-emerald-900"
                    />
                  </div>
                  <Button type="submit" disabled={processingDisburse} className="py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" /> Cairkan Dana &amp; Selesaikan Transaksi (COMPLETED)
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* JALUR REFUND: REFUND_PENDING (Penjual SLA Timeout / Batal, Admin Transfer Balik Uang Warga) */}
          {transaction.status === 'refund_pending' && (
            <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl flex flex-col gap-3 text-rose-950">
              <h3 className="text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" /> Tahap Refund: Pengembalian Uang ke Pembeli
              </h3>
              <p className="text-xs text-rose-800 leading-relaxed">
                Penjual tidak mengantar pesanan dalam waktu yang wajar atau pesanan dibatalkan. Admin Desa wajib mentransfer kembali dana kas sebesar **Rp {Number(transaction.total_revenue).toLocaleString('id-ID')}** ke Pembeli.
              </p>
              {transaction.admin_notes && (
                <div className="p-2.5 bg-white/80 border border-rose-200 rounded-lg text-xs text-rose-950">
                  <span className="font-bold">Catatan Admin:</span> {transaction.admin_notes}
                </div>
              )}
              {isAdmin && (
                <form onSubmit={handleAdminRefund} className="flex flex-col gap-3 pt-2 border-t border-rose-200">
                  <div className="flex flex-col gap-1">
                    <label className="text-[11px] font-semibold text-rose-950">Foto Struk Transfer Pengembalian Dana ke Warga:</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setRefundData('refund_proof', e.target.files[0])}
                      className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-rose-100 file:text-rose-900"
                      required
                    />
                    {refundErrors.refund_proof && <span className="text-[11px] text-rose-600">{refundErrors.refund_proof}</span>}
                  </div>
                  <Button type="submit" disabled={processingRefund || !refundData.refund_proof} className="py-2 text-xs font-bold bg-rose-700 hover:bg-rose-800 text-white">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" /> Unggah Struk Refund &amp; Tutup Transaksi
                  </Button>
                </form>
              )}
            </div>
          )}

          {/* TIMEOUT CANCELLED BANNER */}
          {transaction.status === 'cancelled_timeout' && (
            <div className="p-4 bg-rose-50 border border-rose-300 rounded-xl text-rose-950 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs">TRANSAKSI DIBATALKAN OTOMATIS (TIMEOUT)</h4>
                <p className="text-xs text-rose-800 mt-0.5">
                  {transaction.seller_confirmed_at
                    ? 'Pembeli tidak mengunggah bukti pembayaran dalam batas waktu 10 menit. Stok produk telah dikembalikan ke katalog toko.'
                    : 'Penjual tidak mengonfirmasi stok pesanan dalam batas waktu 10 menit. Stok produk telah dikembalikan ke katalog toko.'}
                </p>
              </div>
            </div>
          )}

          {/* COMPLETED BANNER */}
          {(transaction.status === 'completed' || transaction.status === 'disbursed_to_seller') && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-950 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs">TRANSAKSI SELESAI SEMPURNA (COMPLETED)</h4>
                <p className="text-xs text-emerald-800 mt-0.5">Produk telah diserahkan secara fisik dan 2 bukti sah telah terverifikasi. Dana kas telah sukses dicairkan ke toko UP2K penjual.</p>
              </div>
            </div>
          )}

          {/* DISPLAY OF ALL UPLOADED PROOFS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#d9d9d9]">
            {transaction.proof_file && (
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-slate-500 font-bold">BUKTI WAJIB 1: STRUK BAYAR WARGA</span>
                <img
                  src={`/storage/${transaction.proof_file}`}
                  alt="Bukti Transfer Warga"
                  className="max-h-48 object-cover rounded-lg border border-[#d9d9d9] bg-white p-1"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/200'; }}
                />
              </div>
            )}

            {transaction.delivery_proof && (
              <div className="p-3 bg-emerald-50/70 border border-emerald-300 rounded-xl flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-emerald-800 font-bold">BUKTI WAJIB 2: FOTO SERAH TERIMA (WAJAH &amp; PRODUK)</span>
                <img
                  src={`/storage/${transaction.delivery_proof}`}
                  alt="Foto Serah Terima Wajah Penerima + Produk"
                  className="max-h-48 object-cover rounded-lg border border-emerald-300 bg-white p-1"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/200'; }}
                />
              </div>
            )}

            {transaction.refund_proof && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-rose-600 font-bold">STRUK REFUND ADMIN KE WARGA</span>
                <img
                  src={`/storage/${transaction.refund_proof}`}
                  alt="Struk Refund"
                  className="max-h-48 object-cover rounded-lg border border-rose-200 bg-white p-1"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/200'; }}
                />
              </div>
            )}

            {transaction.disbursement_proof && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col gap-1.5">
                <span className="text-[10px] font-mono text-emerald-700 font-bold">STRUK PENCAIRAN ADMIN KE PENJUAL</span>
                <img
                  src={`/storage/${transaction.disbursement_proof}`}
                  alt="Struk Pencairan"
                  className="max-h-48 object-cover rounded-lg border border-emerald-200 bg-white p-1"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/300/200'; }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}


