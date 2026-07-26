import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Input } from '../../../Components/UI/Input';
import { Button } from '../../../Components/UI/Button';
import { ArrowLeft, Save, Utensils, Calendar } from 'lucide-react';

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    pokja_type: 'pokja_1',
    title: '',
    description: '',
    location: '',
    dusun_rt_rw: '',
    start_time: '',
    end_time: '',
    cover_image: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('admin.activities.store'));
  };

  return (
    <AdminLayout title="Tambah Agenda Kegiatan PKK — Admin Panel">
      <div className="max-w-3xl mx-auto flex flex-col gap-6 w-full">
        
        {/* Back navigation */}
        <Link
          href={route('admin.activities.index')}
          className="text-xs text-primary hover:underline flex items-center gap-1.5 font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Batal / Kembali ke Manajemen Kegiatan
        </Link>

        {/* Card Form */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[#d9d9d9]">
            <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-primary">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-[#313131]">Tambah Agenda Kegiatan PKK Desa</h1>
              <p className="text-xs text-slate-400">Publikasikan agenda kerja 10 Program Pokok PKK dan alokasi rotasi konsumsi UP2K</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label="Judul Agenda / Program Kegiatan"
              placeholder="Contoh: Pelatihan Kerajinan Ecoprint & Bazar UP2K Pokja II"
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
                className="w-full min-h-[44px] px-3.5 py-2.5 text-xs bg-white border border-[#d9d9d9] rounded-xl text-[#313131] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              >
                <option value="pokja_1">Pokja I (Gotong Royong &amp; Penghayatan Pancasila)</option>
                <option value="pokja_2">Pokja II (Pendidikan, Keterampilan, UP2K-PKK)</option>
                <option value="pokja_3">Pokja III (Pangan, Sandang, Perumahan)</option>
                <option value="pokja_4">Pokja IV (Kesehatan, Posyandu &amp; Lingkungan)</option>
                <option value="umum">Kegiatan Umum PKK Desa</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-[#313131]">Deskripsi &amp; Rincian Agenda</label>
              <textarea
                rows="4"
                placeholder="Tuliskan tujuan, susunan acara, dan rincian kegiatan..."
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#d9d9d9] rounded-xl text-[#313131] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              ></textarea>
              {errors.description && <span className="text-[11px] text-rose-600 font-medium">{errors.description}</span>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Tanggal &amp; Waktu Mulai"
                type="datetime-local"
                value={data.start_time}
                onChange={(e) => setData('start_time', e.target.value)}
                error={errors.start_time}
                required
              />
              <Input
                label="Tanggal &amp; Waktu Selesai"
                type="datetime-local"
                value={data.end_time}
                onChange={(e) => setData('end_time', e.target.value)}
                error={errors.end_time}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Lokasi Gedung / Tempat"
                placeholder="Contoh: Balai Desa Gorontalo"
                value={data.location}
                onChange={(e) => setData('location', e.target.value)}
                error={errors.location}
                required
              />
              <Input
                label="Wilayah Dusun / RT / RW"
                placeholder="Contoh: Dusun Mawar, RT 02 / RW 01"
                value={data.dusun_rt_rw}
                onChange={(e) => setData('dusun_rt_rw', e.target.value)}
                error={errors.dusun_rt_rw}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#313131]">Foto Sampul Kegiatan (Public Blog)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setData('cover_image', e.target.files[0])}
                className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-[#0000ee]"
              />
              {errors.cover_image && <span className="text-[11px] text-rose-600 font-medium">{errors.cover_image}</span>}
              <span className="text-[11px] text-slate-400">Foto ini akan tampil pada postingan Blog Kegiatan Publik di Landing Page Desa.</span>
            </div>

            <Button
              type="submit"
              disabled={processing}
              className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl min-h-[44px] shadow-xs mt-2"
            >
              <Save className="w-4 h-4 mr-2" />
              {processing ? 'Menyimpan...' : 'Simpan &amp; Publikasikan Agenda'}
            </Button>
          </form>
        </div>

      </div>
    </AdminLayout>
  );
}
