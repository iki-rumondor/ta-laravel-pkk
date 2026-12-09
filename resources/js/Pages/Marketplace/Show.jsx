import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Button } from '../../Components/UI/Button';
import { Dialog } from '../../Components/UI/Dialog';
import { Store, ShieldCheck, ArrowLeft, ShoppingBag, AlertTriangle, Radio, Sparkles } from 'lucide-react';

export default function Show({ product, similarProducts = [] }) {
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState(false);

  const isShopOnline = product.shop?.is_currently_online ?? product.shop?.is_online;

  useEffect(() => {
    const refreshShopStatus = () => {
      if (document.visibilityState === 'visible') {
        router.reload({
          only: ['product'],
          preserveScroll: true,
          preserveState: true,
        });
      }
    };

    const intervalId = setInterval(refreshShopStatus, 60000);
    document.addEventListener('visibilitychange', refreshShopStatus);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', refreshShopStatus);
    };
  }, [product.uuid]);

  const handleBuyClick = () => {
    if (!isShopOnline) {
      setIsOfflineModalOpen(true);
    } else {
      router.get(route('warga.marketplace.checkout', product.uuid));
    }
  };

  const handleProceedCheckout = () => {
    setIsOfflineModalOpen(false);
    router.get(route('warga.marketplace.checkout', product.uuid));
  };

  return (
    <AppLayout title={product.name}>
      <div className="max-w-7xl mx-auto flex flex-col gap-6 pb-20 md:pb-6">

        <Link href={route('warga.marketplace.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Katalog Produk
        </Link>

        {/* 2-Column Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Kolom Kiri: Detail Produk Utama (Span 8 - Extra Wide) */}
          <div className="lg:col-span-8 bg-white border border-[#d9d9d9] rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Image View */}
              <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden border border-[#d9d9d9]">
                <img
                  src={product.image ? (product.image.startsWith('/storage/') || product.image.startsWith('http') ? product.image : `/storage/${product.image}`) : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
                  }}
                />
              </div>

              {/* Product Details */}
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono font-bold text-primary uppercase tracking-wider">
                    {product.category?.name}
                  </span>
                  <h1 className="text-lg font-extrabold text-[#313131] mt-0.5">{product.name}</h1>
                  
                  <div className="my-3 p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl">
                    <span className="text-xs text-slate-500 block">Harga Produk</span>
                    <p className="text-xl font-bold text-primary font-mono">
                      Rp {Number(product.price).toLocaleString('id-ID')}
                      <span className="text-xs font-normal text-slate-500"> / {product.unit}</span>
                    </p>
                  </div>

                  {/* Shop Seller Info & Online/Offline Status */}
                  <div className="p-3 border border-[#d9d9d9] rounded-xl flex items-center justify-between gap-2 mb-3 bg-white">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-primary-light text-primary flex items-center justify-center shrink-0">
                        <Store className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="text-xs font-bold text-[#313131] truncate">{product.shop?.name}</h3>
                          {product.shop?.is_verified && (
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" title="Toko UP2K Terverifikasi" />
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 truncate">Pemilik: {product.shop?.owner_name}</p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      {isShopOnline ? (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          <Radio className="w-2.5 h-2.5 text-emerald-600 animate-pulse" /> ONLINE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                          <Radio className="w-2.5 h-2.5 text-amber-600" /> OFFLINE
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p><span className="font-semibold text-[#313131]">Stok Tersedia:</span> {product.stock} {product.unit}</p>
                    {product.description && (
                      <p className="mt-2 text-slate-500 leading-relaxed text-[11px] line-clamp-4">{product.description}</p>
                    )}
                  </div>
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:block">
                  <Button onClick={handleBuyClick} className="w-full text-xs font-bold py-3 min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover text-white shadow-xs">
                    <ShoppingBag className="w-4 h-4 mr-2" /> Beli Produk Ini Sekarang
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Rekomendasi Produk Serupa (Span 4 - Tanpa Outer Card, 1 Produk 1 Kolom Memanjang ke Bawah) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="pb-3 border-b border-[#d9d9d9]">
              <h2 className="text-xs font-extrabold text-[#313131] flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-primary" /> Produk UP2K Serupa
              </h2>
              <p className="text-[11px] text-slate-500">Rekomendasi algoritma Cosine Similarity berdasarkan atribut produk</p>
            </div>

            {similarProducts && similarProducts.length > 0 ? (
              <div className="flex flex-col gap-3">
                {similarProducts.map((simProduct) => (
                  <div key={simProduct.id} className="p-3 bg-white border border-[#d9d9d9] rounded-xl flex items-center justify-between gap-3 hover:border-primary transition-all shadow-xs group">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-lg bg-slate-100 overflow-hidden border border-[#d9d9d9] shrink-0 relative">
                        <img
                          src={`/storage/${simProduct.image}`}
                          alt={simProduct.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-all"
                          onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"; }}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[9px] font-mono text-slate-400 truncate">{simProduct.shop?.name}</span>
                          {simProduct.similarity_percentage !== undefined && (
                            <span className="text-[9px] font-mono font-extrabold text-primary bg-primary-light/50 px-1.5 py-0.2 rounded-full shrink-0">
                              {simProduct.similarity_percentage}% Relevan
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-[#313131] truncate">{simProduct.name}</h4>
                        <p className="text-xs font-bold text-primary font-mono mt-0.5">
                          Rp {Number(simProduct.price).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>

                    <Link href={route('warga.marketplace.show', simProduct.uuid)} className="shrink-0">
                      <Button variant="outline" className="py-1 px-2.5 min-h-[36px] text-[11px] font-bold">
                        Detail &rarr;
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-slate-400 bg-white border border-dashed border-[#d9d9d9] rounded-xl">
                Belum ada produk serupa lainnya.
              </div>
            )}
          </div>



        </div>

        {/* Mobile Sticky Bottom CTA Purchase Bar */}
        <div className="md:hidden fixed bottom-16 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#d9d9d9] p-3 flex items-center justify-between gap-3 shadow-lg">
          <div>
            <span className="text-[10px] text-slate-400 font-mono">TOTAL HARGA</span>
            <p className="text-base font-extrabold text-primary font-mono">
              Rp {Number(product.price).toLocaleString('id-ID')}
            </p>
          </div>
          <Button onClick={handleBuyClick} className="flex-1 text-xs font-bold py-2.5 min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover text-white shadow-xs">
            <ShoppingBag className="w-4 h-4 mr-1.5" /> Beli Sekarang
          </Button>
        </div>

        {/* Dialog Warning Offline Store */}
        <Dialog isOpen={isOfflineModalOpen} onClose={() => setIsOfflineModalOpen(false)} title="Pemberitahuan Toko Sedang Tutup / Offline">
          <div className="flex flex-col gap-4 text-xs">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-amber-900">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-950">Toko UP2K ({product.shop?.name}) Sedang Tutup</p>
                <p className="mt-1 text-[11px] leading-relaxed">
                  Penjual toko ini sedang tidak online di sistem. Anda tetap dapat melanjutkan pesanan, namun waktu konfirmasi stok (10 menit) baru dihitung saat Penjual membuka kembali toko.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <Button variant="outline" onClick={() => setIsOfflineModalOpen(false)} className="text-xs min-h-[44px]">
                Batal
              </Button>
              <Button onClick={handleProceedCheckout} className="text-xs font-bold bg-primary hover:bg-primary-hover text-white min-h-[44px]">
                Tetap Buat Pesanan
              </Button>
            </div>
          </div>
        </Dialog>

      </div>
    </AppLayout>
  );
}


