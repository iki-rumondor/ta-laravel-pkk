import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { UserPlus, ArrowLeft, ShieldCheck, Zap, User } from 'lucide-react';

export default function Register() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    username: '',
    password: '',
    phone_number: '',
    address: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('register'));
  };

  const handleQuickDemo = () => {
    post(route('register.quick-demo'));
  };

  return (
    <AppLayout title="Pendaftaran Akun Warga / Konsumen" hideNavbar={true} fullWidth={true}>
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

        {/* Main Register Container */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-6 pb-16">
          <div className="w-full max-w-md bg-white border border-[#d9d9d9] rounded-2xl p-6 sm:p-8 shadow-sm animate-fade-in-up">
            
            {/* Header */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-lg mx-auto mb-3 shadow-xs">
                <User className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-extrabold text-[#313131] tracking-tight">Daftar Akun Warga / Konsumen</h1>
              <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                Buat akun pembeli untuk bertransaksi dengan Kader UP2K-PKK Desa
              </p>
            </div>

            {/* Quick Random Test Account Generator Button */}
            <div className="mb-6 p-4 rounded-xl border border-blue-200 bg-blue-50/70 text-blue-900 flex flex-col gap-2.5">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary shrink-0" />
                <h3 className="text-xs font-bold">Uji Coba Cepat (Testing Only)</h3>
              </div>
              <p className="text-[11px] text-blue-800 leading-snug">
                Klik tombol di bawah untuk membuat akun Warga dummy unik secara otomatis dan langsung masuk ke aplikasi tanpa mengisi form.
              </p>
              <Button
                type="button"
                onClick={handleQuickDemo}
                disabled={processing}
                className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-lg shadow-xs"
              >
                <Zap className="w-3.5 h-3.5 mr-1.5 fill-white" /> Generasikan Akun Test Random &amp; Direct Login
              </Button>
            </div>

            {/* Divider */}
            <div className="relative flex py-1 items-center mb-5">
              <div className="flex-grow border-t border-[#d9d9d9]"></div>
              <span className="flex-shrink mx-3 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Atau Isi Form Pendaftaran</span>
              <div className="flex-grow border-t border-[#d9d9d9]"></div>
            </div>

            {/* Register Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Nama Lengkap"
                name="name"
                placeholder="Contoh: Ibu Rina Wardani"
                value={data.name}
                onChange={(e) => setData('name', e.target.value)}
                error={errors.name}
                required
              />

              <Input
                label="Username (Untuk Login)"
                name="username"
                placeholder="Contoh: rinawardani"
                value={data.username}
                onChange={(e) => setData('username', e.target.value)}
                error={errors.username}
                required
              />

              <Input
                label="Kata Sandi (Password)"
                name="password"
                type="password"
                placeholder="Minimal 6 karakter"
                value={data.password}
                onChange={(e) => setData('password', e.target.value)}
                error={errors.password}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Nomor WhatsApp"
                  name="phone_number"
                  placeholder="Contoh: 081234567890"
                  value={data.phone_number}
                  onChange={(e) => setData('phone_number', e.target.value)}
                  error={errors.phone_number}
                />
                <Input
                  label="Alamat Lengkap"
                  name="address"
                  placeholder="Contoh: Dusun 1 / Luar Desa"
                  value={data.address}
                  onChange={(e) => setData('address', e.target.value)}
                  error={errors.address}
                />
              </div>

              <Button
                type="submit"
                disabled={processing}
                className="w-full mt-2 py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl min-h-[44px] shadow-xs"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                {processing ? 'Mendaftarkan...' : 'Daftar Akun Sekarang'}
              </Button>
            </form>

            {/* Footer Link to Login */}
            <div className="mt-6 pt-5 border-t border-[#d9d9d9] text-center">
              <p className="text-xs text-slate-500">
                Sudah memiliki akun terdaftar?{' '}
                <Link href={route('login')} className="font-bold text-primary hover:underline">
                  Masuk di sini
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
