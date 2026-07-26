import React from 'react';
import { Link } from '@inertiajs/react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '../../../Components/UI/Table';
import { Badge } from '../../../Components/UI/Badge';
import { Button } from '../../../Components/UI/Button';
import { Store, ClipboardList, Eye, Clock, ArrowRight, ShieldCheck, Truck, Camera, Zap } from 'lucide-react';

export default function Index({ transactions, shop }) {
  return (
    <AppLayout title="Pesanan Masuk — Toko UP2K">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Pesanan Masuk — {shop?.name}</h1>
            <p className="text-xs text-slate-500">Kelola konfirmasi stok (10m), pengantaran &amp; upload foto serah terima (SLA 2 jam)</p>
          </div>

          <Link href={route('kader.dashboard')} className="text-xs text-primary font-semibold hover:underline">
            &larr; Kembali ke Dashboard Toko
          </Link>
        </div>

        {/* Alur Streamlined 3-Step Rekber Hover Guide Bar */}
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
              <div className="flex items-center gap-2.5 p-3 bg-blue-50/80 border border-blue-200 hover:border-blue-400 rounded-xl transition-all shadow-2xs">
                <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 shadow-xs">
                  1
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-[#313131] truncate">1. Konfirmasi Stok &amp; Bayar</p>
                  <span className="text-[10px] text-primary font-mono font-bold block">AKSI KADER &bull; Timer 10m</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-primary-light">Tahap 1: Konfirmasi Stok (10m) &amp; Transfer Bayar</span>
                Penjual konfirmasi stok (Timer 10m) ➔ Warga transfer ke Rekber Admin Desa &amp; upload foto struk bayar.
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
                  <p className="font-bold text-xs text-amber-950 truncate">2. Antar &amp; Foto Serah Terima</p>
                  <span className="text-[10px] text-amber-800 font-mono font-bold block">AKSI KADER &bull; SLA 2 Jam Foto</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-amber-300">Tahap 2: Antar &amp; Foto Serah Terima (SLA 2 Jam)</span>
                Admin verifikasi bayar ➔ Penjual mengantar barang ke Warga &amp; **WAJIB Upload Foto Wajah Penerima + Produk** ➔ Status otomatis `DELIVERED`.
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
                  <p className="font-bold text-xs text-emerald-950 truncate">3. Verifikasi &amp; Pencairan Kas</p>
                  <span className="text-[10px] text-emerald-800 font-mono font-bold block">Admin Desa &bull; COMPLETED</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-emerald-300">Tahap 3: Verifikasi 2 Bukti &amp; Pencairan Kas</span>
                Admin memverifikasi 2 bukti sah (Foto Struk Transfer &amp; Foto Serah Terima Penerima) ➔ Cairkan dana kas ke Penjual (`COMPLETED`).
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
              </div>
            </div>
          </div>
        </div>

        {/* Table Interface */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">ID &amp; Tanggal</TableHead>
                <TableHead>Produk Dipesan</TableHead>
                <TableHead>Pembeli (Warga)</TableHead>
                <TableHead>Total Nilai Produk</TableHead>
                <TableHead>Status Pesanan</TableHead>
                <TableHead className="text-right">Aksi Penjual</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-400 text-xs">
                    <ClipboardList className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    Belum ada pesanan pembeli yang masuk ke toko Anda.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.data.map((tx) => {
                  const statusVal = tx.status?.value || tx.status;

                  return (
                    <TableRow key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                      <TableCell className="font-mono text-xs">
                        <span className="font-bold text-[#313131]">#{tx.uuid.substring(0, 8)}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          {new Date(tx.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </TableCell>

                      <TableCell>
                        <p className="text-xs font-bold text-[#313131] line-clamp-1">{tx.product?.name}</p>
                        <span className="text-[11px] text-slate-500 block">{tx.quantity} {tx.product?.unit}</span>
                      </TableCell>

                      <TableCell className="text-xs">
                        <span className="font-semibold text-[#313131]">{tx.user?.name}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">@{tx.user?.username}</span>
                      </TableCell>

                      <TableCell className="font-mono text-xs font-extrabold text-primary">
                        Rp {Number(tx.total_revenue).toLocaleString('id-ID')}
                      </TableCell>

                      <TableCell>
                        <Badge status={statusVal}>
                          {tx.status_label}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-right">
                        <Link href={route('kader.orders.show', tx.uuid)}>
                          {statusVal === 'pending_seller_confirmation' ? (
                            <Button className="py-1 px-3 text-[11px] font-bold min-h-[32px] bg-primary hover:bg-primary-hover text-white">
                              <Zap className="w-3.5 h-3.5 mr-1" /> Konfirmasi Stok (10m) &rarr;
                            </Button>
                          ) : statusVal === 'paid_to_admin' ? (
                            <Button className="py-1 px-3 text-[11px] font-bold min-h-[32px] bg-amber-600 hover:bg-amber-700 text-white">
                              <Camera className="w-3.5 h-3.5 mr-1" /> Upload Serah Terima (2j) &rarr;
                            </Button>
                          ) : (
                            <Button variant="outline" className="py-1 px-3 text-[11px] font-semibold min-h-[32px] text-slate-700 hover:bg-slate-50">
                              <Eye className="w-3.5 h-3.5 mr-1" /> Detail Pesanan
                            </Button>
                          )}
                        </Link>
                      </TableCell>
                    </TableRow>
                  );
                })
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
    </AppLayout>
  );
}
