import React, { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { Search, Store, ShoppingBag, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export default function Catalog({ products, categories, filters }) {
  const { auth } = usePage().props;
  const [search, setSearch] = useState(filters.search || '');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    router.get(route('warga.marketplace.index'), { search, category: filters.category }, { preserveState: true });
  };

  const handleCategoryClick = (slug) => {
    const nextCat = filters.category === slug ? '' : slug;
    router.get(route('warga.marketplace.index'), { search: filters.search, category: nextCat }, { preserveState: true });
  };

  return (
    <AppLayout title="Katalog Produk UP2K-PKK">
      <div className="flex flex-col gap-5 w-full">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Katalog Produk UP2K Desa</h1>
            <p className="text-xs text-slate-500">Belanja produk olahan pangan, kerajinan, dan hasil kebun kader PKK desa</p>
          </div>
          {auth?.user && (
            <Link href={route('warga.orders.index')}>
              <Button variant="outline" className="text-xs">
                Belanja Saya &rarr;
              </Button>
            </Link>
          )}
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-stretch">
          <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
            <Input
              placeholder="Cari produk olahan UP2K (misal: Binte Biluhuta, Keripik)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" className="shrink-0 min-h-[44px]">
              <Search className="w-4 h-4 mr-1" /> Cari
            </Button>
          </form>
        </div>

        {/* Category & Recommendation Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {/* Filter Rekomendasi (Paling Kiri) */}
          <button
            onClick={() => handleCategoryClick('rekomendasi')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border flex items-center shrink-0 ${
              filters.category === 'rekomendasi'
                ? 'bg-primary text-white border-primary shadow-xs'
                : 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50 hover:border-primary'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 mr-1.5 ${filters.category === 'rekomendasi' ? 'text-amber-300' : 'text-primary'}`} />
            Rekomendasi
          </button>

          {/* Divider Pemisah Filter */}
          <div className="h-5 w-[1px] bg-[#d9d9d9] mx-1 shrink-0 self-center" />

          {/* Filter Semua Produk */}
          <button
            onClick={() => handleCategoryClick('')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border shrink-0 ${
              !filters.category
                ? 'bg-primary text-white border-primary shadow-xs'
                : 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50 hover:border-primary'
            }`}
          >
            Semua Produk
          </button>

          {/* Filter Kategori Lainnya */}
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border shrink-0 ${
                filters.category === cat.slug
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50 hover:border-primary'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {products.data.length === 0 ? (
          <div className="p-12 text-center border border-[#d9d9d9] rounded-2xl bg-white">
            <Store className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Produk Ditampilkan</h3>
            <p className="text-xs text-slate-500 mt-1">Coba ubah kata kunci pencarian atau kategori filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {products.data.map((product) => (
              <div
                key={product.id}
                className="product-card bg-white border border-[#d9d9d9] rounded-xl overflow-hidden flex flex-col hover:border-primary transition-all shadow-xs group relative"
              >
                {/* Similarity Percentage or Popularity Badge */}
                {product.is_popular ? (
                  <div className="absolute top-2 right-2 z-10 bg-amber-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                    🔥 Terlaris
                  </div>
                ) : product.similarity_percentage !== undefined && product.similarity_percentage !== null ? (
                  <div className="absolute top-2 right-2 z-10 bg-primary text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shadow-xs font-mono">
                    {product.similarity_percentage}% Relevan
                  </div>
                ) : null}



                {/* Image */}
                <div className="aspect-square bg-slate-50 relative overflow-hidden">
                  <img
                    src={product.image ? (product.image.startsWith('/storage/') || product.image.startsWith('http') ? product.image : `/storage/${product.image}`) : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
                    }}
                  />

                  {/* Category badge */}
                  {product.category?.name && (
                    <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-semibold text-[#313131] border border-[#d9d9d9] shadow-xs">
                      {product.category.name}
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono block truncate">
                      {product.shop?.name}
                    </span>
                    <h3 className="text-xs font-semibold text-[#313131] line-clamp-2 mt-0.5 leading-snug">
                      {product.name}
                    </h3>
                  </div>

                  <div className="pt-2.5 border-t border-[#d9d9d9] flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-primary font-mono">
                        Rp {Number(product.price).toLocaleString('id-ID')}
                      </p>
                      <span className="text-[10px] text-slate-400">per {product.unit}</span>
                    </div>

                    <Link href={route('warga.marketplace.show', product.uuid)}>
                      <Button className="py-1 px-2.5 min-h-[36px] text-xs font-semibold">
                        <ShoppingBag className="w-3.5 h-3.5 mr-1" /> Detail
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination Links */}
        {products.links.length > 3 && (
          <div className="flex items-center justify-center gap-1 mt-6">
            {products.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`min-w-[36px] min-h-[36px] flex items-center justify-center text-xs rounded-lg border transition-all font-medium ${
                  link.active
                    ? 'bg-primary text-white border-primary shadow-xs'
                    : link.url
                    ? 'bg-white text-[#313131] border-[#d9d9d9] hover:border-primary hover:text-primary'
                    : 'text-slate-300 border-slate-200 pointer-events-none'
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


