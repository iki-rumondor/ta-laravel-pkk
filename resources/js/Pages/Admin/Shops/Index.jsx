import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../../Components/UI/Table';
import { Badge } from '../../../Components/UI/Badge';
import { Button } from '../../../Components/UI/Button';
import { Dialog } from '../../../Components/UI/Dialog';
import { Store, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function Index({ shops }) {
  const [selectedShop, setSelectedShop] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);

  const openVerifyModal = (shop) => {
    setSelectedShop(shop);
    setIsAgreed(false);
    setIsModalOpen(true);
  };

  const handleConfirmVerify = () => {
    if (!selectedShop || !isAgreed) return;

    router.post(
      route('admin.shops.verify', selectedShop.uuid),
      {},
      {
        onSuccess: () => {
          setIsModalOpen(false);
          setSelectedShop(null);
        },
      }
    );
  };

  return (
    <AdminLayout title="Verifikasi Toko UP2K-PKK">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Kelola &amp; Verifikasi Toko UP2K Desa</h1>
            <p className="text-xs text-slate-500">Verifikasi kelayakan unit usaha kader PKK sebelum dapat menerima rotasi pengadaan</p>
          </div>
        </div>

        {shops.data.length === 0 ? (
          <div className="p-12 text-center border border-[#d9d9d9] rounded bg-white">
            <Store className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Toko Terdaftar</h3>
            <p className="text-xs text-slate-500 mt-1">Belum ada kader yang mendaftarkan usaha UP2K-PKK.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Toko &amp; Pemilik</TableHead>
                <TableHead>Kategori Pokja</TableHead>
                <TableHead>Alamat &amp; Kontak</TableHead>
                <TableHead>Foto Usaha / KTP</TableHead>
                <TableHead>Status Verifikasi</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shops.data.map((shop) => (
                <TableRow key={shop.id}>
                  <TableCell>
                    <p className="font-bold text-[#313131]">{shop.name}</p>
                    <span className="text-[11px] text-slate-500">Pemilik: {shop.owner_name}</span>
                  </TableCell>
                  <TableCell className="font-mono text-xs uppercase">{shop.pokja_category?.replace('_', ' ')}</TableCell>
                  <TableCell>
                    <p className="text-xs">{shop.address}</p>
                    <span className="text-[11px] text-slate-500">{shop.phone_number}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <img
                        src={`/storage/${shop.shop_image}`}
                        alt="Toko"
                        className="w-10 h-10 object-cover rounded-lg border border-[#d9d9d9]"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/100/100'; }}
                      />
                      <img
                        src={`/storage/${shop.identity_image}`}
                        alt="KTP"
                        className="w-10 h-10 object-cover rounded-lg border border-[#d9d9d9]"
                        onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/100/100'; }}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge status={shop.is_verified ? 'completed' : 'pending'}>
                      {shop.is_verified ? 'VERIFIED' : 'UNVERIFIED'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {!shop.is_verified ? (
                      <Button
                        onClick={() => openVerifyModal(shop)}
                        className="py-1 px-2.5 min-h-[32px] text-[11px] font-semibold"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Verifikasi Toko
                      </Button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-semibold">✓ Terverifikasi</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* Modal Konfirmasi Verifikasi Toko */}
        <Dialog
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Konfirmasi Verifikasi Toko UP2K-PKK"
          className="max-w-lg"
        >
          {selectedShop && (
            <div className="flex flex-col gap-4 text-xs">
              
              {/* Summary Card Data Toko */}
              <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex flex-col gap-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <div>
                    <h4 className="font-bold text-[#313131] text-sm">{selectedShop.name}</h4>
                    <p className="text-[11px] text-slate-500">Pemilik: {selectedShop.owner_name}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase bg-amber-50 text-amber-800 border border-amber-200">
                    {selectedShop.pokja_category?.replace('_', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600">
                  <div>
                    <span className="text-slate-400 block">Alamat Usaha:</span>
                    <span className="font-medium text-[#313131]">{selectedShop.address}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Nomor Kontak:</span>
                    <span className="font-medium text-[#313131]">{selectedShop.phone_number}</span>
                  </div>
                </div>

                {/* Thumbnail Dokumen */}
                <div className="pt-2 border-t border-slate-200 flex items-center gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1">Foto Tempat Usaha:</span>
                    <img
                      src={`/storage/${selectedShop.shop_image}`}
                      alt="Usaha"
                      className="w-16 h-12 object-cover rounded-lg border border-[#d9d9d9]"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/200/150'; }}
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block mb-1">Foto KTP Kader:</span>
                    <img
                      src={`/storage/${selectedShop.identity_image}`}
                      alt="KTP"
                      className="w-16 h-12 object-cover rounded-lg border border-[#d9d9d9]"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/200/150'; }}
                    />
                  </div>
                </div>
              </div>

              {/* Warning alert */}
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  Verifikasi akan memasukkan toko UP2K ini ke dalam sistem rotasi otomatis pengadaan konsumsi desa.
                </p>
              </div>

              {/* Checkbox persetujuan */}
              <label className="flex items-start gap-2.5 p-3 border border-[#d9d9d9] rounded-xl bg-white cursor-pointer hover:border-primary transition-all">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                  className="w-4 h-4 text-primary rounded border-[#d9d9d9] focus:ring-primary mt-0.5 shrink-0"
                />
                <span className="text-[11px] font-semibold text-[#313131] leading-snug">
                  Saya telah memeriksa keabsahan data toko ini dan menyetujui verifikasi. Saya memahami bahwa tindakan ini tidak dapat dibatalkan atau diulang kembali.
                </span>
              </label>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#d9d9d9]">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="py-1.5 px-3 text-xs"
                >
                  Batal
                </Button>
                <Button
                  type="button"
                  disabled={!isAgreed}
                  onClick={handleConfirmVerify}
                  className="py-1.5 px-4 text-xs font-bold bg-primary hover:bg-primary-hover text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShieldCheck className="w-4 h-4 mr-1" /> Setujui &amp; Verifikasi Toko
                </Button>
              </div>

            </div>
          )}
        </Dialog>

        {/* Pagination */}
        {shops.links.length > 3 && (
          <div className="flex items-center justify-center gap-1 mt-4">
            {shops.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  link.active
                    ? 'bg-primary text-white border-primary font-semibold'
                    : link.url
                    ? 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50'
                    : 'text-slate-300 border-slate-200 pointer-events-none'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
