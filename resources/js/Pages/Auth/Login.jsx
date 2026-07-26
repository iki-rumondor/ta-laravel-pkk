import React, { useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { LogIn, ArrowLeft, ShieldCheck, Shield, Store, Users, User } from 'lucide-react';

const QUICK_ACCOUNTS = [
  {
    roleKey: 'admin',
    label: 'Admin PKK Desa',
    username: 'adminpkk',
    password: 'password123',
    icon: Shield,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    roleKey: 'kader',
    label: 'Kader PKK & UP2K',
    username: 'up2kmawar',
    password: 'password123',
    icon: Store,
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    roleKey: 'warga',
    label: 'Warga Desa',
    username: 'ahmads',
    password: 'password123',
    icon: User,
    badgeColor: 'bg-slate-50 text-slate-700 border-slate-200',
  },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState(null);

  const { data, setData, post, processing, errors } = useForm({
    username: '',
    password: '',
    remember: false,
  });

  const handleSelectRole = (acc) => {
    setSelectedRole(acc.roleKey);
    setData((prev) => ({
      ...prev,
      username: acc.username,
      password: acc.password,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('login'));
  };

  return (
    <AppLayout title="Masuk ke Panel System PKK" hideNavbar={true} fullWidth={true}>
      <div className="w-full min-h-dvh flex flex-col bg-white hero-grid relative">

        {/* Top Back Navigation Bar */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <Link
            href={route('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Landing Page</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>Sistem Terverifikasi Desa</span>
          </div>
        </div>

        {/* Login Main Container */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 pb-16">
          <div className="w-full max-w-md bg-white border border-[#d9d9d9] rounded-2xl p-6 sm:p-8 shadow-sm animate-fade-in-up">
            
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto mb-3 shadow-xs">
                PKK
              </div>
              <h1 className="text-xl font-extrabold text-[#313131] tracking-tight">Masuk ke Panel System</h1>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Pilih peran atau masukkan username &amp; password terdaftar
              </p>
            </div>

            {/* Quick Role Selection Buttons */}
            <div className="mb-6">
              <label className="text-xs font-bold text-[#313131] block mb-2">
                Pilih Akun Demo / Peran Pengguna:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {QUICK_ACCOUNTS.map((acc) => {
                  const Icon = acc.icon;
                  const isSelected = selectedRole === acc.roleKey || data.username === acc.username;

                  return (
                    <button
                      key={acc.roleKey}
                      type="button"
                      onClick={() => handleSelectRole(acc)}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all min-h-[44px] ${
                        isSelected
                          ? 'border-primary bg-primary-light text-primary font-bold shadow-xs'
                          : 'border-[#d9d9d9] bg-white text-[#313131] hover:border-primary hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${acc.badgeColor}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="leading-none overflow-hidden">
                        <p className="text-[11px] font-semibold truncate">{acc.label}</p>
                        <span className="text-[9px] text-slate-400 font-mono block mt-0.5 truncate">{acc.username}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Divider */}
            <div className="relative flex py-1 items-center mb-5">
              <div className="flex-grow border-t border-[#d9d9d9]"></div>
              <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Atau Masukkan Manual</span>
              <div className="flex-grow border-t border-[#d9d9d9]"></div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Username / NIK Warga"
                name="username"
                placeholder="Masukkan username atau NIK terdaftar"
                value={data.username}
                onChange={(e) => {
                  setSelectedRole(null);
                  setData('username', e.target.value);
                }}
                error={errors.username}
                required
              />

              <Input
                label="Kata Sandi (Password)"
                name="password"
                type="password"
                placeholder="Masukkan kata sandi akun Anda"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                error={errors.password}
                required
              />

              <Button
                type="submit"
                disabled={processing}
                className="w-full mt-2 py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl min-h-[44px] shadow-xs"
              >
                <LogIn className="w-4 h-4 mr-2" />
                {processing ? 'Memproses...' : 'Masuk ke Aplikasi'}
              </Button>
            </form>

            {/* Footer Notice */}
            <div className="mt-6 pt-5 border-t border-[#d9d9d9] text-center flex flex-col gap-2">
              <p className="text-xs text-slate-500">
                Belum memiliki akun Warga / Konsumen?{' '}
                <Link href={route('register')} className="font-bold text-primary hover:underline">
                  Daftar Akun Baru
                </Link>
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Untuk pendaftaran akun kader PKK Desa, hubungi Pengurus Sekretariat PKK Desa.
              </p>
            </div>

          </div>
        </div>

        {/* Simple Footer */}
        <footer className="w-full border-t border-[#d9d9d9] py-4 text-center text-[11px] text-slate-400 bg-white">
          &copy; {new Date().getFullYear()} SI PKK &amp; UP2K Desa. Public View — Quick Role Selector.
        </footer>

      </div>
    </AppLayout>
  );
}
