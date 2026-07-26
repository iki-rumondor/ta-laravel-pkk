import React from 'react';
import { Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../Components/UI/Table';
import { Badge } from '../../Components/UI/Badge';
import { Button } from '../../Components/UI/Button';
import { Eye, ShoppingBag, ShieldCheck, Upload, ArrowRight, Store } from 'lucide-react';

export default function Index({ transactions }) {
  return (
    <AppLayout title="Belanja Saya">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto pb-20 md:pb-6">
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Belanja Saya — Riwayat Pembelian Produk UP2K</h1>
            <p className="text-xs text-slate-500">Daftar transaksi belanja produk olahan desa Anda</p>
          </div>
          <Link href={route('warga.marketplace.index')}>
            <Button variant="outline" className="text-xs font-semibold py-1.5 px-3 min-h-[36px]">
              <ShoppingBag className="w-3.5 h-3.5 mr-1" /> Belanja Lagi
            </Button>
          </Link>
        </div>

        {/* Alur Streamlined 3-Step Rekber Hover Guide Bar */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-3.5 shadow-xs">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h2 className="text-xs font-bold text-[#313131]">Alur Transaksi Belanja Desa (Zero-Friction Warga)</h2>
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
                  <p className="font-bold text-xs text-[#313131] truncate">1. Pesan &amp; Upload Struk Bayar</p>
                  <span className="text-[10px] text-primary font-mono font-bold block">SATU-SATUNYA AKSI WARGA</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-primary-light">Tahap 1: Pesan &amp; Upload Struk Bayar</span>
                Pilih produk UP2K ➔ Penjual konfirmasi stok (10m) ➔ Transfer ke Rekber Admin Desa &amp; **Upload Struk Bayar (Bukti Wajib 1)**.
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
                  <p className="font-bold text-xs text-amber-950 truncate">2. Verifikasi &amp; Antar Barang</p>
                  <span className="text-[10px] text-amber-800 font-mono font-bold block">Admin &amp; SLA 2 Jam Toko</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-amber-300">Tahap 2: Verifikasi &amp; Antar (Admin &amp; Toko)</span>
                Admin verifikasi bayar ➔ Penjual mengantar barang ke lokasi Anda &amp; **memfoto serah terima fisik (Wajah &amp; Produk)**.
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
                  <p className="font-bold text-xs text-emerald-950 truncate">3. Selesai &amp; Pencairan Kas</p>
                  <span className="text-[10px] text-emerald-800 font-mono font-bold block">Admin Desa &bull; COMPLETED</span>
                </div>
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-all z-30 leading-relaxed text-center">
                <span className="font-bold block mb-0.5 text-emerald-300">Tahap 3: Selesai &amp; Pencairan Kas</span>
                Admin memverifikasi 2 foto bukti sah ➔ Dana kas dicairkan ke Toko Penjual (`COMPLETED`).
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
              </div>
            </div>
          </div>
        </div>

        {transactions.data.length === 0 ? (
          <div className="p-12 text-center border border-[#d9d9d9] rounded-2xl bg-white shadow-xs">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Riwayat Belanja</h3>
            <p className="text-xs text-slate-500 mt-1">Anda belum melakukan transaksi belanja produk UP2K desa.</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Transaksi</TableHead>
                    <TableHead>Produk &amp; Toko UP2K</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Total Rekber Admin</TableHead>
                    <TableHead>Status Pembelian</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.data.map((tx) => {
                    const statusVal = tx.status?.value || tx.status;
                    const isNeedUpload = statusVal === 'seller_confirmed';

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
                          <span className="text-[11px] text-slate-500">Toko: {tx.product?.shop?.name}</span>
                        </TableCell>
                        <TableCell className="text-xs font-medium">{tx.quantity} {tx.product?.unit}</TableCell>
                        <TableCell className="font-mono text-xs font-extrabold text-primary">
                          Rp {Number(tx.total_revenue).toLocaleString('id-ID')}
                        </TableCell>
                        <TableCell>
                          <Badge status={statusVal}>
                            {tx.status_label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Link href={route('warga.orders.show', tx.uuid)}>
                            {isNeedUpload ? (
                              <Button className="py-1 px-3 text-[11px] font-bold min-h-[36px] bg-primary hover:bg-primary-hover text-white">
                                <Upload className="w-3.5 h-3.5 mr-1" /> Upload Struk &rarr;
                              </Button>
                            ) : (
                              <Button variant="outline" className="py-1 px-2.5 min-h-[36px] text-[11px] font-semibold text-slate-700 hover:bg-slate-50">
                                <Eye className="w-3.5 h-3.5 mr-1" /> Detail Belanja
                              </Button>
                            )}
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Mobile Card List View (Gusto Design System - 44px+ Touch Targets) */}
            <div className="md:hidden flex flex-col gap-3">
              {transactions.data.map((tx) => {
                const statusVal = tx.status?.value || tx.status;
                const isNeedUpload = statusVal === 'seller_confirmed';

                return (
                  <div key={tx.id} className="bg-white border border-[#d9d9d9] rounded-2xl p-4 flex flex-col gap-3 shadow-2xs active:border-primary transition-all">
                    <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400">#{tx.uuid.substring(0, 8)}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          {new Date(tx.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <Badge status={statusVal}>
                        {tx.status_label}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3">
                      <img
                        src={`/storage/${tx.product?.image}`}
                        alt={tx.product?.name}
                        className="w-14 h-14 object-cover rounded-xl border border-[#d9d9d9] shrink-0"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/150/150'; }}
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-[#313131] truncate">{tx.product?.name}</h4>
                        <p className="text-[11px] text-slate-500 truncate">Toko: {tx.product?.shop?.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-[11px] text-slate-600 font-medium">{tx.quantity} {tx.product?.unit}</span>
                          <span className="text-xs font-mono font-extrabold text-primary">Rp {Number(tx.total_revenue).toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>

                    <Link href={route('warga.orders.show', tx.uuid)} className="w-full">
                      {isNeedUpload ? (
                        <Button className="w-full py-2.5 min-h-[44px] text-xs font-bold bg-primary hover:bg-primary-hover text-white rounded-xl shadow-xs">
                          <Upload className="w-4 h-4 mr-1.5" /> Upload Struk Pembayaran &rarr;
                        </Button>
                      ) : (
                        <Button variant="outline" className="w-full py-2.5 min-h-[44px] text-xs font-semibold text-slate-700 hover:bg-slate-50 rounded-xl">
                          <Eye className="w-4 h-4 mr-1.5" /> Lihat Detail Transaksi
                        </Button>
                      )}
                    </Link>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Pagination */}
        {transactions.links.length > 3 && (
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {transactions.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`min-w-[40px] min-h-[40px] flex items-center justify-center text-xs rounded-xl border transition-all font-medium ${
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
