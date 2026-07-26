import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { LayoutDashboard, Store, RefreshCw, FileText, Calendar, BookOpen, LogOut, Menu, X, DollarSign, Users, User, Bell, Tag } from 'lucide-react';

export function AdminLayout({ children, title }) {
  const { auth, flash } = usePage().props;
  const user = auth?.user;
  const currentPath = window.location.pathname;
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { label: 'Panduan Sistem', href: route('admin.guide'), icon: BookOpen, pathMatch: '/admin/guide' },
    { label: 'Overview & Metrics', href: route('admin.dashboard'), icon: LayoutDashboard, pathMatch: '/admin/dashboard' },
    { label: 'Laporan & Rekap PDF', href: route('admin.reports.index'), icon: FileText, pathMatch: '/admin/reports' },
    { label: 'Manajemen Rekber Transaksi', href: route('admin.transactions.index'), icon: DollarSign, pathMatch: '/admin/transactions' },
    { label: 'Manajemen Kategori Produk', href: route('admin.categories.index'), icon: Tag, pathMatch: '/admin/categories' },
    { label: 'Manajemen Kader PKK', href: route('admin.kaders.index'), icon: Users, pathMatch: '/admin/kaders' },
    { label: 'Manajemen Kegiatan PKK', href: route('admin.activities.index'), icon: Calendar, pathMatch: '/admin/activities' },
  ];


  return (
    <div className="min-h-dvh flex bg-slate-50 text-[#313131] font-sans antialiased">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation (Left Sidebar) */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#d9d9d9] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-[#d9d9d9] flex items-center justify-between">
          <Link href={route('admin.dashboard')} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xs shadow-xs">
              PKK
            </div>
            <div>
              <h2 className="text-xs font-bold text-[#313131]">Admin PKK Desa</h2>
              <span className="text-[10px] text-slate-400 font-mono">PANEL PEMERINTAHAN</span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath.startsWith(item.pathMatch);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-primary-light text-primary border border-blue-200 shadow-xs'
                    : 'text-[#313131] hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#d9d9d9]">
          <div className="p-2.5 mb-2 bg-slate-50 rounded-xl border border-[#d9d9d9] text-[11px]">
            <p className="font-bold text-[#313131] truncate">{user?.name}</p>
            <span className="text-[10px] text-slate-400 font-mono">ADMIN PKK DESA</span>
          </div>
          <Link
            href={route('logout')}
            method="post"
            as="button"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl border border-rose-200 transition-colors min-h-[36px]"
          >
            <LogOut className="w-3.5 h-3.5" /> Keluar Panel
          </Link>
        </div>
      </aside>

      {/* Main Admin Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-[#d9d9d9] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-1 text-slate-600 hover:text-[#313131]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-bold text-[#313131]">{title || 'Admin Dashboard'}</h1>
          </div>
          <div className="flex items-center gap-2">
            {/* Icon Only Notification Button */}
            <Link
              href={route('admin.notifications.index')}
              className={`flex items-center justify-center p-2 rounded-lg border transition-all min-h-[36px] min-w-[36px] ${
                currentPath.startsWith('/admin/notifications')
                  ? 'bg-primary text-white border-primary shadow-xs'
                  : 'text-[#313131] bg-white hover:bg-slate-50 border-[#d9d9d9]'
              }`}
              title="Pusat Notifikasi Admin"
            >
              <Bell className="w-4 h-4" />
            </Link>

            <Link
              href={route('profile.show')}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary bg-primary-light hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors min-h-[36px]"
              title="Pengaturan Profil Akun"
            >
              <User className="w-3.5 h-3.5" />
              <span>Profil</span>
            </Link>
            <Link
              href={route('logout')}
              method="post"
              as="button"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200 transition-colors min-h-[36px]"
              title="Keluar dari Panel Admin"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </Link>
          </div>
        </header>

        {flash?.success && (
          <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-900 px-4 py-2 text-xs font-medium">
            ✓ {flash.success}
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
