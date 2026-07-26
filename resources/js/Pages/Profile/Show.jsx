import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { AdminLayout } from '../../Layouts/AdminLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { Badge } from '../../Components/UI/Badge';
import { User, Lock, Key, Shield, Store, CheckCircle2 } from 'lucide-react';

export default function Show({ user }) {
  const { auth } = usePage().props;
  const currentUser = auth?.user || user;
  const isAdmin = currentUser?.role === 'admin' || currentUser?.is_admin;

  const roleLabels = {
    admin: 'Admin PKK Desa Gorontalo',
    kader: 'Kader PKK & Penjual UP2K',
    warga: 'Warga / Pembeli Marketplace',
  };

  const { data, setData, post, processing, errors, reset } = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    post(route('profile.password.update'), {
      onSuccess: () => reset(),
    });
  };

  const mainCards = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      
      {/* CARD 1: INFORMASI PROFIL AKUN (NON-EDITABLE) */}
      <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary-light text-primary flex items-center justify-center border border-blue-200">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#313131]">Informasi Akun (Non-Editable)</h3>
              <span className="text-[10px] text-slate-400 font-mono">DIBATASI SISTEM</span>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">NAMA LENGKAP</label>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl font-bold text-[#313131]">
                {currentUser.name}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">USERNAME (AKUN LOGIN)</label>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl font-mono text-primary font-bold">
                @{currentUser.username}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">HAK AKSES / ROLE</label>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl flex items-center justify-between">
                <span className="font-bold text-[#313131]">
                  {roleLabels[currentUser.role] || currentUser.role}
                </span>
                <Badge status="completed">TERVERIFIKASI</Badge>
              </div>
            </div>

            {currentUser.shop && (
              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">TOKO UP2K-PKK TERIKAT</label>
                <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-900 font-bold">
                  <Store className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{currentUser.shop.name}</span>
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">TANGGAL TERDAFTAR</label>
              <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl font-mono text-slate-600">
                {new Date(currentUser.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border border-[#d9d9d9] rounded-xl text-[11px] text-slate-500 flex items-start gap-2">
          <Shield className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <p>
            Data profil utama dilindungi dan bersifat <strong>Non-Editable</strong>. Hubungi Admin Desa jika memerlukan perubahan identitas resmi.
          </p>
        </div>
      </div>

      {/* CARD 2: FORMULIR UBAH KATA SANDI (EDITABLE) */}
      <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-xs flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#313131]">Ganti Kata Sandi (Editable)</h3>
              <span className="text-[10px] text-slate-400 font-mono">PENGATURAN KEAMANAN</span>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4 text-xs">
            <Input
              label="Kata Sandi Saat Ini"
              type="password"
              placeholder="Masukkan kata sandi lama Anda"
              value={data.current_password}
              onChange={(e) => setData('current_password', e.target.value)}
              error={errors.current_password}
              required
            />

            <Input
              label="Kata Sandi Baru"
              type="password"
              placeholder="Minimal 6 karakter"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              error={errors.password}
              required
            />

            <Input
              label="Konfirmasi Kata Sandi Baru"
              type="password"
              placeholder="Ulangi kata sandi baru"
              value={data.password_confirmation}
              onChange={(e) => setData('password_confirmation', e.target.value)}
              error={errors.password_confirmation}
              required
            />

            <Button
              type="submit"
              disabled={processing}
              className="w-full py-3 text-xs font-bold bg-primary hover:bg-primary-hover text-white mt-2"
            >
              <Lock className="w-4 h-4 mr-2" /> Simpan Perubahan Kata Sandi
            </Button>
          </form>
        </div>

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-900 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p>
            Kata sandi baru akan langsung aktif setelah berhasil disimpan.
          </p>
        </div>
      </div>

    </div>
  );

  // Admin Panel Layout Styling (Matches Admin/Dashboard & Admin/Kaders/Index)
  if (isAdmin) {
    return (
      <AdminLayout title="Profil Akun Saya">
        <div className="flex flex-col gap-5 max-w-6xl mx-auto">
          <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
            <div>
              <h1 className="text-base font-bold text-[#313131]">Profil Akun Saya</h1>
              <p className="text-xs text-slate-500">Informasi profil akun (Non-Editable) dan formulir perubahan kata sandi</p>
            </div>
          </div>
          {mainCards}
        </div>
      </AdminLayout>
    );
  }

  // Warga & Kader Layout Styling (Matches Warga/Marketplace & Kader/Dashboard)
  return (
    <AppLayout title="Profil Akun Saya">
      <div className="flex flex-col gap-5 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Profil Akun Saya</h1>
            <p className="text-xs text-slate-500">Informasi profil akun (Non-Editable) dan formulir perubahan kata sandi</p>
          </div>
        </div>
        {mainCards}
      </div>
    </AppLayout>
  );
}
