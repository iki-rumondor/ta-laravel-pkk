import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { Input } from '../../../Components/UI/Input';
import { Button } from '../../../Components/UI/Button';
import { ArrowLeft, Save } from 'lucide-react';

export default function Form({ categories = [], product = null }) {
  const isEditing = !!product;

  const { data, setData, post, processing, errors } = useForm({
    category_id: product?.category_id || categories[0]?.id || '',
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || 10000,
    stock: product?.stock || 20,
    unit: product?.unit || 'pcs',
    image: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      post(route('kader.products.update', product.uuid));
    } else {
      post(route('kader.products.store'));
    }
  };

  return (
    <AppLayout title={isEditing ? "Edit Produk UP2K" : "Tambah Produk UP2K"}>
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <Link href={route('kader.products.index')} className="text-xs text-primary hover:underline flex items-center gap-1 font-medium">
          <ArrowLeft className="w-3.5 h-3.5" /> Batal / Kembali
        </Link>

        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-6 shadow-2xs">
          <h1 className="text-base font-bold text-[#313131] mb-4 pb-3 border-b border-[#d9d9d9]">
            {isEditing ? `Edit Produk UP2K: ${product.name}` : "Form Produk UP2K Baru"}
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-[#313131]">Kategori Produk</label>
              <select
                value={data.category_id}
                onChange={(e) => setData('category_id', e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded-xl text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <Input
              label="Nama Produk Olahan / Kerajinan"
              placeholder="Contoh: Nasi Binte Biluhuta Khas Gorontalo"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              error={errors.name}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                label="Harga Satuan (Rp)"
                type="number"
                min="100"
                value={data.price}
                onChange={(e) => setData('price', parseInt(e.target.value) || 0)}
                error={errors.price}
                required
              />
              <Input
                label="Jumlah Stok"
                type="number"
                min="0"
                value={data.stock}
                onChange={(e) => setData('stock', parseInt(e.target.value) || 0)}
                error={errors.stock}
                required
              />
              <Input
                label="Satuan (Porsi/Pack/Pcs)"
                placeholder="porsi"
                value={data.unit}
                onChange={(e) => setData('unit', e.target.value)}
                error={errors.unit}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#313131]">
                Foto Produk Olahan {isEditing && '(Kosongkan jika tidak ingin mengubah foto)'}
              </label>
              {isEditing && product.image && (
                <div className="w-16 h-16 rounded-xl border border-[#d9d9d9] overflow-hidden mb-1">
                  <img
                    src={product.image.startsWith('/') ? product.image : `/storage/${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setData('image', e.target.files[0])}
                className="text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-primary"
                required={!isEditing}
              />
              {errors.image && <span className="text-[11px] text-rose-600">{errors.image}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#313131]">Deskripsi Produk (Opsional)</label>
              <textarea
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                placeholder="Penjelasan rincian rasa, bahan, atau varian produk..."
                rows={3}
                className="w-full px-3 py-2 text-xs bg-white border border-[#d9d9d9] rounded-xl text-[#313131] focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <Button type="submit" disabled={processing} className="w-full py-3">
              <Save className="w-4 h-4 mr-2" /> {isEditing ? 'Perbarui Produk UP2K' : 'Simpan Produk UP2K'}
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
