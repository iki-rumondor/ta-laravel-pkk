import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { ArrowLeft, Save } from 'lucide-react';

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    pokja_type: 'pokja_1',
    title: '',
    description: '',
    location: '',
    dusun_rt_rw: '',
    start_time: '',
    end_time: '',
    budget_allocation: 0,
    is_supply_needed: false,
    portions_needed: 0,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('admin.activities.store'));
  };

  return (
    <AppLayout title="Tambah Agenda Kegiatan PKK">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <Link href={route('admin.activities.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" /> Batal / Kembali
        </Link>

        <div className="bg-white border border-[#d9d9d9] rounded p-6">
          <h1 className="text-base font-bold text-[#313131] mb-4 pb-3 border-b border-[#d9d9d9]">
            Tambah Agenda Kegiatan PKK Desa
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Judul Agenda / Program Kegiatan"
              placeholder="Contoh: Pelatihan Kerajinan Ecoprint Pokja II"
              value={data.title}
              onChange={(e) => setData('title', e.target.value)}
              error={errors.title}
              required
            />

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-[#313131]">Kategori Pokja PKK</label>
              <select
                value={data.pokja_type}
                onChange={(e) => setData('pokja_type', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="pokja_1">Pokja I (Gotong Royong & Penghayatan Pancasila)</option>
                <option value="pokja_2">Pokja II (Pendidikan, Keterampilan, UP2K-PKK)</option>
                <option value="pokja_3">Pokja III (Pangan, Sandang, Perumahan)</option>
                <option value="pokja_4">Pokja IV (Kesehatan, Kelestarian Lingkungan)</option>
                <option value="umum">Kegiatan Umum PKK Desa</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-[#313131]">Deskripsi & Rincian Agenda</label>
              <textarea
                rows="3"
                placeholder="Tuliskan tujuan dan sasaran kegiatan..."
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
              {errors.description && <span className="text-[11px] text-rose-600 font-medium">{errors.description}</span>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Tanggal & Waktu Mulai"
                type="datetime-local"
                value={data.start_time}
                onChange={(e) => setData('start_time', e.target.value)}
                error={errors.start_time}
                required
              />
              <Input
                label="Tanggal & Waktu Selesai"
                type="datetime-local"
                value={data.end_time}
                onChange={(e) => setData('end_time', e.target.value)}
                error={errors.end_time}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Lokasi Gedung / Balai Desa"
                placeholder="Contoh: Balai Desa / Rumah Kader RT 03"
                value={data.location}
                onChange={(e) => setData('location', e.target.value)}
                error={errors.location}
                required
              />
              <Input
                label="Wilayah Dusun / RT / RW"
                placeholder="Contoh: Dusun 2, RT 04 / RW 02"
                value={data.dusun_rt_rw}
                onChange={(e) => setData('dusun_rt_rw', e.target.value)}
                error={errors.dusun_rt_rw}
                required
              />
            </div>

            {/* Opsi Pengadaan Konsumsi Rotasi UP2K */}
            <div className="p-4 border border-[#d9d9d9] rounded bg-slate-50 flex flex-col gap-3 my-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-emerald-700" />
                  <h4 className="text-xs font-semibold text-primary">Pengadaan Konsumsi Kegiatan Desa</h4>
                </div>
                <input
                  type="checkbox"
                  id="is_supply_needed"
                  checked={data.is_supply_needed}
                  onChange={(e) => setData('is_supply_needed', e.target.checked)}
                  className="w-4 h-4 text-primary rounded border-[#d9d9d9] focus:ring-primary"
                />
              </div>

              {data.is_supply_needed && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-blue-200/60">
                  <Input
                    label="Jumlah Porsi Konsumsi Needed"
                    type="number"
                    min="1"
                    placeholder="Contoh: 30 porsi"
                    value={data.portions_needed}
                    onChange={(e) => setData('portions_needed', parseInt(e.target.value) || 0)}
                    error={errors.portions_needed}
                  />
                  <Input
                    label="Alokasi Budget Kas Desa (Rp)"
                    type="number"
                    min="0"
                    placeholder="Contoh: 300000"
                    value={data.budget_allocation}
                    onChange={(e) => setData('budget_allocation', parseInt(e.target.value) || 0)}
                    error={errors.budget_allocation}
                  />
                </div>
              )}
            </div>

            <Button type="submit" disabled={processing} className="w-full py-3">
              <Save className="w-4 h-4 mr-2" /> Simpan Agenda Kegiatan
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
