import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Store, Calendar, ClipboardList, User, LogOut, Shield, BookOpen, Package, CheckCircle2, LayoutDashboard, Bell } from 'lucide-react';
import { PwaInstallPrompt } from '../Components/PwaInstallPrompt';

export function AppLayout({ children, title, hideNavbar = false, fullWidth = false }) {
  const { auth, flash } = usePage().props;
  const user = auth?.user;
  const currentPath = window.location.pathname;

  const isKader = user && (user.role === 'kader' || user.role === 'seller' || (typeof user.isKader === 'function' && user.isKader()));
  const isAdmin = user && (user.role === 'admin' || (typeof user.isAdmin === 'function' && user.isAdmin()));

  const roleLabels = {
    admin: 'Admin PKK Desa',
    kader: 'Kader PKK Desa',
    warga: 'Warga Desa',
  };

  // Sub-Header Navigation Links Generator based on User Role (Opsi 1: Sub-Header Pill Tabs)
  const getSubNavItems = () => {
    if (isAdmin) {
      return [
        { label: 'Panduan Admin', routeName: 'admin.guide', pathPrefix: '/admin/guide', icon: BookOpen },
        { label: 'Overview & Metrics', routeName: 'admin.dashboard', pathPrefix: '/admin/dashboard', icon: Shield },
        { label: 'Manajemen Transaksi', routeName: 'admin.transactions.index', pathPrefix: '/admin/transactions', icon: ClipboardList },
        { label: 'Manajemen Kader', routeName: 'admin.kaders.index', pathPrefix: '/admin/kaders', icon: Shield },
        { label: 'Kegiatan PKK', routeName: 'admin.activities.index', pathPrefix: '/admin/activities', icon: Calendar },
      ];
    }

    if (isKader) {
      return [
        { label: 'Panduan Kader', routeName: 'kader.guide', pathPrefix: '/kader/guide', icon: BookOpen },
        { label: 'Beranda', routeName: 'kader.dashboard', pathPrefix: '/kader/dashboard', icon: LayoutDashboard },
        { label: 'Agenda & Presensi PKK', routeName: 'kader.activities.index', pathPrefix: '/kader/activities', icon: Calendar },
        { label: 'Produk Jualan', routeName: 'kader.products.index', pathPrefix: '/kader/products', icon: Store },
        { label: 'Orderan Masuk', routeName: 'kader.orders.index', pathPrefix: '/kader/orders', icon: ClipboardList },
      ];
    }

    // Default / Warga User Navigation Items (Panduan paling kiri, Katalog, Warta Kegiatan, Belanja Saya)
    return [
      { label: 'Panduan Warga', routeName: 'warga.guide', pathPrefix: '/warga/guide', icon: BookOpen },
      { label: 'Katalog UP2K', routeName: 'warga.marketplace.index', pathPrefix: '/warga/marketplace', icon: Store, isHome: true },
      { label: 'Warta Kegiatan', routeName: 'public.activities.index', pathPrefix: '/kegiatan', icon: Calendar },
      ...(user ? [
        { label: 'Belanja Saya', routeName: 'warga.orders.index', pathPrefix: '/warga/orders', icon: ClipboardList },
      ] : []),
    ];
  };


  const subNavItems = getSubNavItems();

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-[#313131] font-sans antialiased">
      {/* Top Navbar Header & Sticky Sub-Header Bar */}
      {!hideNavbar && (
        <header className="sticky top-0 z-40 bg-white border-b border-[#d9d9d9] shadow-2xs">
          
          {/* Main Header Bar */}
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href={user ? (isAdmin ? route('admin.dashboard') : isKader ? route('kader.dashboard') : route('warga.marketplace.index')) : route('home')}
              className="flex items-center gap-2 shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xs shadow-xs">
                PKK
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold text-[#313131] leading-none">
                  SI PKK &amp; UP2K
                </span>
                <span className="text-[10px] text-slate-400 font-mono leading-tight">
                  DESA GORONTALO
                </span>
              </div>
            </Link>

            {/* Auth / User Status Actions */}
            <div className="flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="hidden sm:flex flex-col text-right">
                    <span className="text-xs font-bold text-[#313131] leading-tight">
                      {user.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono uppercase">
                      {roleLabels[user.role] || user.role}
                    </span>
                  </div>

                  {/* Icon Only Notification Button in Top Header */}
                  <Link
                    href={isAdmin ? route('admin.notifications.index') : route('notifications.index')}
                    className={`flex items-center justify-center p-2 rounded-lg border transition-all min-h-[36px] min-w-[36px] ${
                      currentPath.startsWith('/notifications') || currentPath.startsWith('/admin/notifications')
                        ? 'bg-primary text-white border-primary shadow-xs'
                        : 'text-[#313131] bg-white hover:bg-slate-50 border-[#d9d9d9]'
                    }`}
                    title="Pusat Notifikasi"
                  >
                    <Bell className="w-4 h-4" />
                  </Link>

                  <Link
                    href={route('profile.show')}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary-light hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors min-h-[36px]"
                    title="Pengaturan Profil Akun"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Profil</span>
                  </Link>
                  <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200 transition-colors min-h-[36px]"
                    title="Keluar Akun"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Keluar</span>
                  </Link>
                </div>
              ) : (
                <Link
                  href={route('login')}
                  className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-semibold rounded-lg shadow-xs transition-colors min-h-[36px] flex items-center"
                >
                  Masuk ke Panel
                </Link>
              )}
            </div>
          </div>

          {/* Opsi 1: Sub-Header Pill Tabs Bar (Dipisahkan di bawah Main Header) */}
          <div className="bg-slate-100/90 border-t border-slate-200 py-1.5 px-2 sm:px-4">
            <div className="max-w-6xl mx-auto flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
              {subNavItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = currentPath.startsWith(item.pathPrefix) || (item.isHome && (currentPath === '/' || currentPath.startsWith('/marketplace')));

                return (
                  <Link
                    key={idx}
                    href={route(item.routeName)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all whitespace-nowrap min-h-[34px] ${
                      isActive
                        ? 'bg-primary text-white font-bold shadow-xs'
                        : 'bg-white text-[#313131] border border-[#d9d9d9] hover:border-primary hover:text-primary font-medium'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

        </header>
      )}

      {/* Global Flash Messages */}
      {flash?.success && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-900 px-4 py-2 text-xs font-medium text-center">
          ✓ {flash.success}
        </div>
      )}
      {flash?.error && (
        <div className="bg-rose-50 border-b border-rose-200 text-rose-900 px-4 py-2 text-xs font-medium text-center">
          ✕ {flash.error}
        </div>
      )}

      {/* Main Content */}
      <main className={`flex-1 w-full ${fullWidth ? '' : 'max-w-6xl mx-auto p-4 md:p-6 pb-24 md:pb-8'}`}>
        {children}
      </main>

      {/* Mobile Bottom Navigation Bar (Gusto Design System - 44px+ Touch Target) */}
      {!hideNavbar && (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#d9d9d9] flex items-center justify-around h-16 px-1 shadow-lg">
          <Link
            href={user ? (isAdmin ? route('admin.guide') : isKader ? route('kader.guide') : route('warga.guide')) : route('home')}
            className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-all gap-1 ${
              currentPath.includes('/guide') ? 'text-primary font-bold scale-105' : 'text-slate-500 hover:text-primary font-medium'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px]">Panduan</span>
          </Link>

          <Link
            href={isKader ? route('kader.products.index') : route('warga.marketplace.index')}
            className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-all gap-1 ${
              currentPath.includes('/marketplace') || currentPath.includes('/products') || currentPath === '/' ? 'text-primary font-bold scale-105' : 'text-slate-500 hover:text-primary font-medium'
            }`}
          >
            <Store className="w-5 h-5" />
            <span className="text-[10px]">{isKader ? 'Produk' : 'Katalog'}</span>
          </Link>

          {isKader && (
            <Link
              href={route('kader.activities.index')}
              className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-all gap-1 ${
                currentPath.startsWith('/kader/activities') ? 'text-primary font-bold scale-105' : 'text-slate-500 hover:text-primary font-medium'
              }`}
            >
              <Calendar className="w-5 h-5" />
              <span className="text-[10px]">Agenda</span>
            </Link>
          )}

          <Link
            href={user ? (isKader ? route('kader.orders.index') : route('warga.orders.index')) : route('login')}
            className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-all gap-1 ${
              currentPath.includes('/orders') ? 'text-primary font-bold scale-105' : 'text-slate-500 hover:text-primary font-medium'
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            <span className="text-[10px]">{isKader ? 'Orderan' : 'Belanja'}</span>
          </Link>

          <Link
            href={user ? (isKader ? route('kader.dashboard') : isAdmin ? route('admin.dashboard') : route('profile.show')) : route('login')}
            className={`flex flex-col items-center justify-center w-full h-full min-h-[44px] transition-all gap-1 ${
              currentPath.startsWith('/kader/dashboard') || currentPath.startsWith('/admin') || currentPath.startsWith('/user/profile') ? 'text-primary font-bold scale-105' : 'text-slate-500 hover:text-primary font-medium'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px]">{user ? (isKader ? 'Beranda' : isAdmin ? 'Admin' : 'Profil') : 'Masuk'}</span>
          </Link>
        </nav>
      )}

      <PwaInstallPrompt />
    </div>
  );
}
