import React, { useState, useRef } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import {
  Search,
  Store,
  ShoppingBag,
  ArrowRight,
  Package,
  MapPin,
  ShieldCheck,
  Calendar,
  LogOut,
  LayoutDashboard,
  CheckCircle2,
  HeartHandshake,
  Utensils,
  Clock,
  ChevronDown,
  Users,
} from 'lucide-react';

/* ─── Pokja Label Helper ─── */
const pokjaLabels = {
  pokja_1: 'Pokja I',
  pokja_2: 'Pokja II (UP2K)',
  pokja_3: 'Pokja III',
  pokja_4: 'Pokja IV',
  umum: 'Kegiatan Umum',
};

/* ─── Stat chip shown in hero ─── */
function StatChip({ icon: Icon, label, value, delay = 0 }) {
  return (
    <div
      className="flex items-center gap-3 bg-white border border-[#d9d9d9] rounded-xl p-3.5 shadow-xs animate-fade-in-up hover:border-primary transition-colors"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <div>
        <p className="text-[11px] text-slate-400 font-medium leading-none">{label}</p>
        <p className="text-xs font-bold text-[#313131] leading-tight mt-1">{value}</p>
      </div>
    </div>
  );
}

/* ─── Category pill ─── */
function CategoryPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border min-h-[38px] ${
        active
          ? 'bg-primary text-white border-primary shadow-sm shadow-primary/20'
          : 'bg-white text-[#313131] border-[#d9d9d9] hover:border-primary hover:text-primary'
      }`}
    >
      {label}
    </button>
  );
}

/* ─── Product Card ─── */
function ProductCard({ product, index, user }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const isWargaUser = user && (user.is_warga || user.role === 'warga');
  const targetRoute = user ? (isWargaUser ? route('warga.marketplace.show', product.uuid) : '#') : route('login');

  return (
    <div
      className="product-card bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden flex flex-col group active:scale-[0.98] transition-all duration-200 shadow-2xs"
      style={{ animationDelay: `${(index % 10) * 50}ms` }}
    >
      {/* Thumbnail */}
      <Link href={targetRoute} className="relative aspect-square bg-slate-50 overflow-hidden block">
        {!imgLoaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={product.image ? (product.image.startsWith('/storage/') || product.image.startsWith('http') ? product.image : `/storage/${product.image}`) : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-300 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
            setImgLoaded(true);
          }}
        />

        {/* Category badge */}
        {product.category?.name && (
          <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold text-[#313131] border border-[#d9d9d9] shadow-xs">
            {product.category.name}
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <p className="text-[10px] text-slate-400 font-mono truncate leading-tight">
            Toko: {product.shop?.name}
          </p>
          <h3 className="text-xs font-bold text-[#313131] line-clamp-2 mt-0.5 leading-snug">
            {product.name}
          </h3>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-primary leading-tight font-mono">
              Rp {Number(product.price).toLocaleString('id-ID')}
            </p>
            <span className="text-[10px] text-slate-400">/ {product.unit}</span>
          </div>

          <Link href={targetRoute}>
            <button className="flex items-center gap-1 px-3 py-2 text-xs font-bold bg-primary text-white hover:bg-primary-hover rounded-xl shadow-2xs transition-all duration-200 shrink-0 min-h-[44px]">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Beli</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Activity Card Component ─── */
function ActivityCard({ activity, user }) {
  const isKader = user && (user.role === 'kader' || user.is_kader);
  const isAdmin = user && (user.role === 'admin' || user.is_admin);

  const targetRoute = isAdmin
    ? route('admin.activities.show', activity.uuid)
    : isKader
    ? route('kader.activities.show', activity.uuid)
    : route('public.activities.show', activity.uuid);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-white border border-[#d9d9d9] rounded-xl p-5 flex flex-col justify-between hover:border-primary transition-all shadow-xs group">
      <div>
        {/* Title & Description */}
        <h3 className="text-sm font-bold text-[#313131] group-hover:text-primary transition-colors line-clamp-2 leading-snug">
          {activity.title}
        </h3>
        <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
          {activity.description || 'Tidak ada deskripsi rincian kegiatan.'}
        </p>
      </div>

      {/* Meta Info & CTA */}
      <div className="mt-5 pt-4 border-t border-[#d9d9d9] flex flex-col gap-3">
        <div className="flex flex-col gap-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{formatDate(activity.start_time)}</span>
          </div>
          {activity.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{activity.location} {activity.dusun_rt_rw ? `(${activity.dusun_rt_rw})` : ''}</span>
            </div>
          )}
        </div>

        <Link href={targetRoute} className="w-full">
          <button className="w-full py-2 px-3 bg-slate-50 hover:bg-primary hover:text-white border border-[#d9d9d9] text-[#313131] rounded-lg text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 min-h-[36px]">
            <span>Lihat Detail Agenda</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </Link>
      </div>
    </div>
  );
}

/* ─── Empty State ─── */
function EmptyState({ search }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center mb-4">
        <Store className="w-8 h-8 text-primary opacity-70" />
      </div>
      <h3 className="text-base font-semibold text-[#313131]">
        {search ? `Tidak ditemukan hasil untuk "${search}"` : 'Belum Ada Produk'}
      </h3>
      <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
        {search
          ? 'Coba ubah kata kunci pencarian atau hapus filter kategori.'
          : 'Belum ada produk yang dipublikasikan saat ini. Silakan kunjungi kembali nanti.'}
      </p>
    </div>
  );
}

/* ─── Main Landing Page ─── */
export default function Index({ products, categories, activities = [], filters }) {
  const { auth } = usePage().props;
  const user = auth?.user;
  const [search, setSearch] = useState(filters.search || '');
  const searchRef = useRef(null);

  const isKader = user && (user.role === 'kader' || user.role === 'seller' || (typeof user.isKader === 'function' && user.isKader()));
  const isAdmin = user && (user.role === 'admin' || (typeof user.isAdmin === 'function' && user.isAdmin()));

  const roleLabels = {
    admin: 'Admin PKK Desa',
    kader: 'Kader PKK Desa',
    warga: 'Warga Desa',
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    router.get(route('warga.marketplace.index'), { search, category: filters.category }, { preserveState: true });
  };

  const handleCategoryClick = (slug) => {
    const nextCat = filters.category === slug ? '' : slug;
    router.get(route('warga.marketplace.index'), { search: filters.search, category: nextCat }, { preserveState: true });
  };

  const getDashboardRoute = () => {
    if (isAdmin) return route('admin.dashboard');
    if (isKader) return route('kader.dashboard');
    return route('warga.orders.index');
  };

  const scrollToActivities = () => {
    const element = document.getElementById('pkk-activities');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AppLayout title="SI PKK & UP2K Desa — Landing Page" hideNavbar={true} fullWidth={true}>
      <div className="w-full min-h-dvh flex flex-col bg-white">

        {/* ═══════════════════════════════════════
            FULL WIDTH HERO SECTION (NO NAVBAR)
        ═══════════════════════════════════════ */}
        <section className="w-full bg-white border-b border-[#d9d9d9] hero-grid relative overflow-hidden pt-8 pb-16 md:pt-12 md:pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Seamless Top Branding & User Action Row */}
            <div className="flex items-center justify-between pb-8 md:pb-12">
              <Link href={route('home')} className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:bg-primary-hover transition-colors">
                  PKK
                </div>
                <div className="leading-none">
                  <h2 className="text-base font-extrabold text-[#313131]">SI PKK &amp; UP2K Desa</h2>
                  <span className="text-[11px] text-slate-400 font-medium">Platform Pemberdayaan Ekonomi Desa</span>
                </div>
              </Link>

              {/* Trigger 1: Tombol menuju Panel / Login */}
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block text-right leading-tight">
                    <p className="text-xs font-bold text-[#313131] truncate max-w-[140px]">{user.name}</p>
                    <span className="text-[10px] text-slate-400 font-medium">{roleLabels[user.role] || user.role}</span>
                  </div>

                  <Link
                    href={getDashboardRoute()}
                    className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-xs transition-all min-h-[40px]"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Panel Saya</span>
                  </Link>

                  <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center border border-[#d9d9d9]"
                    title="Keluar"
                  >
                    <LogOut className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <Link
                  href={route('login')}
                  className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-xs transition-all duration-200 min-h-[40px]"
                >
                  <span>Masuk ke Panel</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            {/* Main Hero Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pt-2">

              {/* Left Column: Hero Text */}
              <div className="lg:col-span-7 flex flex-col items-start">

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#313131] leading-[1.15] tracking-tight animate-fade-in-up delay-100">
                  Pasar Digital Produk <br />
                  <span className="text-primary">Olahan UP2K‑PKK</span> Desa
                </h1>

                <p className="mt-4 text-sm md:text-base text-slate-500 leading-relaxed max-w-2xl animate-fade-in-up delay-200">
                  Mendukung usaha ekonomi kreatif ibu-ibu kader PKK desa. Beli olahan kuliner tradisional, kerajinan tangan khas desa, dan penuhi konsumsi kegiatan resmi desa langsung dari produsen lokal.
                </p>

                <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500 animate-fade-in-up delay-300">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>Produk terverifikasi oleh Pengurus PKK &amp; Pemerintah Desa</span>
                </div>

                {/* Primary CTA Row */}
                <div className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto animate-fade-in-up delay-400">
                  <button
                    onClick={() => searchRef.current?.focus()}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-hover transition-all duration-200 shadow-sm shadow-primary/20 min-h-[44px]"
                  >
                    <Search className="w-4 h-4" />
                    Jelajahi Produk Usaha
                  </button>
                  <button
                    onClick={scrollToActivities}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3.5 border border-[#d9d9d9] text-sm font-semibold text-[#313131] rounded-xl hover:border-primary hover:text-primary transition-all duration-200 bg-white min-h-[44px]"
                  >
                    <Calendar className="w-4 h-4 text-slate-400" />
                    Agenda Kegiatan PKK <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

              </div>

              {/* Right Column: Key Metrics Stack */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 animate-fade-in-up delay-300">
                <StatChip
                  icon={Package}
                  label="Total Produk UP2K"
                  value={`${products.total ?? products.data.length}+ Produk Asli Desa`}
                  delay={100}
                />
                <StatChip
                  icon={Utensils}
                  label="Pengadaan Konsumsi Acara"
                  value="Rotasi Pengadaan Kegiatan Desa"
                  delay={200}
                />
                <StatChip
                  icon={Store}
                  label="Kelompok Dasa Wisma"
                  value="Usaha Mikro Kader PKK"
                  delay={300}
                />
                <StatChip
                  icon={HeartHandshake}
                  label="Ekosistem Terintegrasi"
                  value="Pembayaran &amp; Rekonsiliasi Otomatis"
                  delay={400}
                />
              </div>

            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            VALUE PROPOSITION CARDS (FULL WIDTH)
        ═══════════════════════════════════════ */}
        <section className="w-full bg-[#f8fafc] border-b border-[#d9d9d9] py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="bg-white p-6 rounded-2xl border border-[#d9d9d9] flex flex-col justify-between hover:border-primary transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary mb-4">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#313131]">Kuliner &amp; Kerajinan Otentik</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Diproduksi secara higienis dan alami oleh kelompok Usaha Peningkatan Pendapatan Keluarga (UP2K) PKK Desa.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Produk Warga Desa
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#d9d9d9] flex flex-col justify-between hover:border-primary transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary mb-4">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#313131]">Pengadaan Event &amp; Konsumsi</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Dukungan sistem rotasi pemesanan otomatis untuk kebutuhan snack box dan konsumsi rapat/kegiatan desa.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verifikasi QR Code &amp; H-1 Proof
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#d9d9d9] flex flex-col justify-between hover:border-primary transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#313131]">Transparan &amp; Terverifikasi</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Setiap toko UP2K diverifikasi oleh Pengurus PKK Desa untuk menjamin mutu produk dan integritas transaksi.
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Pencairan Dana Transparan
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
            KEGIATAN PKK DESA SECTION (PUBLIC VIEW)
        ═══════════════════════════════════════ */}
        <section id="pkk-activities" className="w-full bg-white border-b border-[#d9d9d9] py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#d9d9d9] gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#313131]">Agenda Kegiatan PKK Desa</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
                  Informasi terbuka seputar program kerja Pokja I s/d Pokja IV, sosialisasi kesehatan, jurnal kegiatan, dan rotasi konsumsi UP2K Desa.
                </p>
              </div>

            </div>

            {/* Activities List / Grid */}
            {activities.length === 0 ? (
              <div className="p-12 text-center border border-[#d9d9d9] rounded-2xl bg-slate-50">
                <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Agenda Kegiatan Published</h3>
                <p className="text-xs text-slate-500 mt-1">Jadwal kegiatan PKK akan diperbarui secara berkala oleh pengurus desa.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activities.map((act) => (
                  <ActivityCard key={act.id} activity={act} user={user} />
                ))}
              </div>
            )}

          </div>
        </section>

        {/* ═══════════════════════════════════════
            FULL WIDTH STICKY SEARCH & FILTER BAR
        ═══════════════════════════════════════ */}
        <section className="w-full sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#d9d9d9] px-4 sm:px-6 lg:px-8 py-3.5 shadow-xs">
          <div className="max-w-7xl mx-auto flex flex-col gap-3">

            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="flex gap-2.5 items-stretch">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Cari produk olahan UP2K... (misal: Binte Biluhuta, Keripik Pisang)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs border border-[#d9d9d9] rounded-xl bg-white text-[#313131] placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all min-h-[42px]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary-hover transition-all min-h-[42px] shrink-0"
              >
                Cari Produk
              </button>
            </form>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5">
              <CategoryPill
                label="Semua Produk"
                active={!filters.category}
                onClick={() => handleCategoryClick('')}
              />
              {categories.map((cat) => (
                <CategoryPill
                  key={cat.id}
                  label={cat.name}
                  active={filters.category === cat.slug}
                  onClick={() => handleCategoryClick(cat.slug)}
                />
              ))}
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════
            FULL WIDTH CATALOG PRODUCT GRID
        ═══════════════════════════════════════ */}
        <section className="w-full px-4 sm:px-6 lg:px-8 py-10 flex-1">
          <div className="max-w-7xl mx-auto">

            {/* Result Stats Bar */}
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#d9d9d9]">
              <p className="text-xs text-slate-500 font-medium">
                {filters.search || filters.category ? (
                  <>
                    Ditemukan <span className="font-bold text-[#313131]">{products.total}</span> produk
                    {filters.search && <> untuk kata kunci <span className="font-bold text-primary">"{filters.search}"</span></>}
                    {filters.category && <> pada kategori <span className="font-bold text-primary">{categories.find(c => c.slug === filters.category)?.name}</span></>}
                  </>
                ) : (
                  <>
                    Menampilkan <span className="font-bold text-[#313131]">{products.data.length}</span> dari <span className="font-bold text-[#313131]">{products.total}</span> total produk terdaftar
                  </>
                )}
              </p>

              {(filters.search || filters.category) && (
                <button
                  onClick={() => {
                    setSearch('');
                    router.get(route('warga.marketplace.index'), {}, { preserveState: false });
                  }}
                  className="text-xs text-primary hover:underline font-semibold"
                >
                  Reset Filter
                </button>
              )}
            </div>

            {/* Grid display */}
            {products.data.length === 0 ? (
              <EmptyState search={filters.search} />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                {products.data.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} user={user} />
                ))}
              </div>
            )}

            {/* Pagination Links */}
            {products.links?.length > 3 && (
              <div className="flex items-center justify-center gap-1.5 mt-10">
                {products.links.map((link, idx) => (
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
        </section>

        {/* ═══════════════════════════════════════
            FULL WIDTH FOOTER
        ═══════════════════════════════════════ */}
        <footer className="w-full bg-[#313131] text-white border-t border-slate-800 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

              <div className="md:col-span-2">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xs">
                    PKK
                  </div>
                  <span className="text-sm font-bold tracking-tight">SI PKK &amp; UP2K Desa</span>
                </div>
                <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                  Sistem Informasi Pemberdayaan dan Kesejahteraan Keluarga (PKK) serta Marketplace Usaha Peningkatan Pendapatan Keluarga (UP2K) Desa.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Informasi Publik</h4>
                <ul className="space-y-2 text-xs text-slate-400 font-medium">
                  <li><button onClick={() => searchRef.current?.focus()} className="hover:text-white transition-colors">Katalog UP2K</button></li>
                  <li><button onClick={scrollToActivities} className="hover:text-white transition-colors">Agenda Kegiatan PKK</button></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Hak Cipta</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  &copy; {new Date().getFullYear()} Pemerintah Desa &amp; TP-PKK Desa. Seluruh hak cipta dilindungi.
                </p>
              </div>

            </div>

            <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p>Platform Pemberdayaan Ekonomi &amp; Akuntabilitas Publik Desa</p>
              <p className="font-mono">Gusto Design System Spec #0000ee</p>
            </div>
          </div>
        </footer>

      </div>
    </AppLayout>
  );
}
