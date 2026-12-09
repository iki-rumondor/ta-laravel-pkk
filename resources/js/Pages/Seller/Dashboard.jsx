import React from 'react';
import { Link, router } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Button } from '../../Components/UI/Button';
import { Badge } from '../../Components/UI/Badge';
import { Store, ShoppingBag, Plus, Radio, ClipboardList, Calendar, CheckCircle2, ArrowRight, Camera } from 'lucide-react';

export default function Dashboard({ shop, metrics }) {
  if (!shop) {
    return (
      <AppLayout title="Beranda Kader PKK">
        <div className="max-w-md mx-auto my-8 p-6 bg-white border border-[#d9d9d9] rounded-2xl text-center shadow-xs">
          <Store className="w-12 h-12 text-primary mx-auto mb-3" />
          <h2 className="text-base font-bold text-[#313131]">Akses Usaha UP2K-PKK Anda</h2>
          <p className="text-xs text-slate-500 mt-1 mb-5 leading-relaxed">
            Mulai jualan produk olahan makanan, jajanan, atau kerajinan tangan Anda di aplikasi desa.
          </p>
          <Link href={route('kader.products.index')}>
            <Button className="w-full">
              <Plus className="w-4 h-4 mr-1" /> Kelola Produk UP2K Sekarang
            </Button>
          </Link>
        </div>
      </AppLayout>
    );
  }

  const isOnline = shop.is_currently_online ?? shop.is_online;

  const handleToggleOnline = () => {
    router.post(route('kader.toggle-online'), { is_online: !isOnline }, { preserveScroll: true });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      router.post(route('kader.shop.update-image'), {
        shop_image: file,
      }, {
        preserveScroll: true,
      });
    }
  };

  const productsCount = metrics?.productsCount ?? shop.products?.length ?? 0;
  const completedOrdersCount = metrics?.completedOrdersCount ?? 0;
  const totalActivitiesCount = metrics?.totalActivitiesCount ?? 0;

  return (
    <AppLayout title="Beranda Utama Kader">
      <div className="flex flex-col gap-5 w-full max-w-6xl mx-auto">
        
        {/* Header Toko & Toggle Status Online/Offline */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-4">
            {/* Interactive Shop Image with Camera Upload Overlay */}
            <div className="relative group shrink-0">
              <img
                src={shop.shop_image ? (shop.shop_image.startsWith('/storage/') || shop.shop_image.startsWith('http') ? shop.shop_image : `/storage/${shop.shop_image}`) : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"}
                alt={shop.name}
                className="w-16 h-16 rounded-xl object-cover border border-[#d9d9d9] shadow-xs"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
                }}
              />
              <label
                htmlFor="shop-image-upload"
                className="absolute inset-0 bg-black/50 rounded-xl flex flex-col items-center justify-center text-white text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer p-1 text-center"
                title="Ganti Sampul Toko UP2K"
              >
                <Camera className="w-4 h-4 mb-0.5 text-white" />
                <span>Ubah Foto</span>
              </label>
              <input
                id="shop-image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base font-bold text-[#313131]">{shop.name}</h1>
                <Badge status="completed">
                  SIAP BERJUALAN
                </Badge>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Penanggung Jawab: {shop.owner_name} &bull; Pokja: {shop.pokja_category?.value ? shop.pokja_category.value.toUpperCase() : String(shop.pokja_category).toUpperCase()}
              </p>
              <label
                htmlFor="shop-image-upload"
                className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline font-bold mt-1 cursor-pointer"
              >
                <Camera className="w-3 h-3" />
                <span>Ubah Sampul Toko UP2K</span>
              </label>
            </div>
          </div>

          {/* Online/Offline Toggle Button */}
          <div className="flex items-center gap-3 p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl shrink-0">
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-400 font-mono">STATUS TOKO</span>
              <span className={`text-xs font-bold ${isOnline ? 'text-emerald-700' : 'text-amber-700'}`}>
                {isOnline ? 'ONLINE (BUKA)' : 'OFFLINE (TUTUP)'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleToggleOnline}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 ${
                isOnline
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700'
                  : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300'
              }`}
            >
              <Radio className={`w-3.5 h-3.5 ${isOnline ? 'animate-pulse' : ''}`} />
              <span>{isOnline ? 'Ubah ke Offline' : 'Buka Toko (Online)'}</span>
            </button>
          </div>
        </div>

        {/* Overview Metric Information Cards Grid (3 Cards with Text Buttons) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Jumlah Produk Jualan */}
          <div className="p-5 bg-white border border-[#d9d9d9] rounded-2xl flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">PRODUK JUALAN TOKO</span>
              <div className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center border border-blue-200">
                <ShoppingBag className="w-4.5 h-4.5" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-[#313131]">{productsCount}</span>
              <p className="text-xs text-slate-500 mt-0.5">Produk olahan pangan/kerajinan aktif</p>
            </div>
            <Link
              href={route('kader.products.index')}
              className="pt-3 border-t border-slate-100 text-xs font-bold text-primary hover:underline flex items-center justify-between group"
            >
              <span>Lihat Produk Jualan</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Card 2: Jumlah Orderan Selesai */}
          <div className="p-5 bg-white border border-[#d9d9d9] rounded-2xl flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">ORDERAN SELESAI</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                <CheckCircle2 className="w-4.5 h-4.5" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-[#313131]">{completedOrdersCount}</span>
              <p className="text-xs text-slate-500 mt-0.5">Pesanan berhasil dicairkan Rekber</p>
            </div>
            <Link
              href={route('kader.orders.index')}
              className="pt-3 border-t border-slate-100 text-xs font-bold text-emerald-700 hover:underline flex items-center justify-between group"
            >
              <span>Lihat Orderan Masuk</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Card 3: Informasi Agenda PKK */}
          <div className="p-5 bg-white border border-[#d9d9d9] rounded-2xl flex flex-col justify-between gap-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">AGENDA KEGIATAN PKK</span>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
                <Calendar className="w-4.5 h-4.5" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-[#313131]">{totalActivitiesCount}</span>
              <p className="text-xs text-slate-500 mt-0.5">Agenda 10 Program Pokok PKK desa</p>
            </div>
            <Link
              href={route('kader.activities.index')}
              className="pt-3 border-t border-slate-100 text-xs font-bold text-blue-700 hover:underline flex items-center justify-between group"
            >
              <span>Lihat Agenda &amp; Presensi</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
