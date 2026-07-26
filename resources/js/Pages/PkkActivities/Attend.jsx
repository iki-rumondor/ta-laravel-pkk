import React, { useState } from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Input } from '../../Components/UI/Input';
import { Button } from '../../Components/UI/Button';
import { ArrowLeft, Camera, CheckCircle2 } from 'lucide-react';

export default function Attend({ activity }) {
  const [imagePreview, setImagePreview] = useState(null);

  const { data, setData, post, processing, errors } = useForm({
    attendance_image: null,
    notes: '',
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setData('attendance_image', file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('kader.activities.attend', activity.uuid));
  };

  return (
    <AppLayout title={`Presensi Kehadiran - ${activity.title}`}>
      <div className="max-w-md mx-auto flex flex-col gap-6">
        <Link href={route('kader.activities.show', activity.uuid)} className="text-xs text-[#0000ee] hover:underline flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" /> Batal / Kembali ke Detail
        </Link>

        <div className="bg-white border border-[#d9d9d9] rounded p-6">
          <div className="mb-4 pb-3 border-b border-[#d9d9d9]">
            <span className="text-[10px] font-mono font-semibold uppercase text-[#0000ee]">
              {activity.pokja_type.replace('_', ' ')}
            </span>
            <h1 className="text-base font-bold text-[#313131] mt-0.5">{activity.title}</h1>
            <p className="text-xs text-slate-500">{activity.location} &bull; {activity.dusun_rt_rw}</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Camera Capture Input Container */}
            <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-[#d9d9d9] rounded bg-slate-50 relative">
              {imagePreview ? (
                <div className="relative w-full aspect-video rounded overflow-hidden border border-[#d9d9d9]">
                  <img src={imagePreview} alt="Foto Presensi" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
                  <Camera className="w-10 h-10 text-[#0000ee]" />
                  <p className="text-xs font-semibold text-[#313131]">Ambil Foto Swafoto / Bukti Kehadiran</p>
                  <span className="text-[11px] text-slate-500">Gunakan kamera HP PWA atau pilih gambar</span>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleImageChange}
                className="mt-3 text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#0000ee] file:text-white hover:file:bg-[#0000cc] cursor-pointer"
                required
              />
              {errors.attendance_image && (
                <span className="text-[11px] text-rose-600 font-medium mt-1">{errors.attendance_image}</span>
              )}
            </div>

            <Input
              label="Catatan Kegiatan (Opsional)"
              placeholder="Contoh: Menghadiri Posyandu balita Dusun 1"
              value={data.notes}
              onChange={(e) => setData('notes', e.target.value)}
              error={errors.notes}
            />

            <Button type="submit" disabled={processing || !data.attendance_image} className="w-full py-3">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Kirim Foto Presensi Kehadiran
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
