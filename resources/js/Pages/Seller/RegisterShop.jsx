import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { ArrowLeft, Store } from 'lucide-react';

export default function RegisterShop() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    owner_name: '',
    pokja_category: 'pokja_2',
    address: '',
    phone_number: '',
    shop_image: null,
    identity_image: null,
    qris_image: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('kader.store-shop'));
  };

  return (
    <AppLayout title="Daftar Toko UP2K">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <Link href={route('kader.dashboard')} className="text-xs text-primary hover:underline flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" /> Batal / Kembali
        </Link>

        <div className="bg-white border border-[#d9d9d9] rounded p-6">
          <h1 className="text-base font-bold text-[#313131] mb-4 pb-3 border-b border-[#d9d9d9]">
            Pendaftaran Toko UP2K-PKK Desa
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nama Toko / Kelompok UP2K"
              placeholder="Contoh: UP2K Dasa Wisma Mawar 1"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              error={errors.name}
              required
            />

            <Input
              label="Nama Pemilik / Penanggung Jawab"
              placeholder="Contoh: Ibu Maria Utami"
              value={data.owner_name}
              onChange={(e) => setData('owner_name', e.target.value)}
              error={errors.owner_name}
              required
            />

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-[#313131]">Kategori Pokja Bidang Usaha</label>
              <select
                value={data.pokja_category}
                onChange={(e) => setData('pokja_category', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="pokja_2">Pokja II (Keterampilan & UP2K-PKK)</option>
                <option value="pokja_3">Pokja III (Pangan & Sandang)</option>
                <option value="pokja_1">Pokja I (Gotong Royong)</option>
                <option value="pokja_4">Pokja IV (Kesehatan)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Alamat Lengkap Dusun / RT / RW"
                placeholder="Contoh: Dusun 1, RT 02 / RW 01"
                value={data.address}
                onChange={(e) => setData('address', e.target.value)}
                error={errors.address}
                required
              />
              <Input
                label="Nomor Telepon / WhatsApp"
                placeholder="Contoh: 081234567890"
                value={data.phone_number}
                onChange={(e) => setData('phone_number', e.target.value)}
                error={errors.phone_number}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Foto Tempat/Tempat Usaha</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setData('shop_image', e.target.files[0])}
                  className="text-xs text-slate-500 file:py-1 file:px-2 file:rounded file:border-0 file:bg-primary-light file:text-primary text-[11px]"
                  required
                />
                {errors.shop_image && <span className="text-[10px] text-rose-600">{errors.shop_image}</span>}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Foto KTP Pemilik</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setData('identity_image', e.target.files[0])}
                  className="text-xs text-slate-500 file:py-1 file:px-2 file:rounded file:border-0 file:bg-primary-light file:text-primary text-[11px]"
                  required
                />
                {errors.identity_image && <span className="text-[10px] text-rose-600">{errors.identity_image}</span>}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#313131]">Foto Kode QRIS Toko</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setData('qris_image', e.target.files[0])}
                  className="text-xs text-slate-500 file:py-1 file:px-2 file:rounded file:border-0 file:bg-primary-light file:text-primary text-[11px]"
                  required
                />
                {errors.qris_image && <span className="text-[10px] text-rose-600">{errors.qris_image}</span>}
              </div>
            </div>

            <Button type="submit" disabled={processing} className="w-full py-3">
              <Store className="w-4 h-4 mr-2" /> Kirim Pendaftaran Toko UP2K
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
