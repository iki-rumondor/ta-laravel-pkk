import React, { useState } from 'react';
import { useForm, router, Link } from '@inertiajs/react';
import { AdminLayout } from '../../../Layouts/AdminLayout';
import { Button } from '../../../Components/UI/Button';
import { Tag, Plus, Edit2, Trash2, ShieldAlert, Package, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function Index({ categories }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const { data, setData, post, put, delete: destroy, processing, errors, reset, clearErrors } = useForm({
    name: '',
  });

  const handleOpenCreateModal = () => {
    setEditingCategory(null);
    reset();
    clearErrors();
    setModalOpen(true);
  };

  const handleOpenEditModal = (category) => {
    setEditingCategory(category);
    setData('name', category.name);
    clearErrors();
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingCategory(null);
    reset();
    clearErrors();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingCategory) {
      put(route('admin.categories.update', editingCategory.uuid), {
        onSuccess: () => handleCloseModal(),
      });
    } else {
      post(route('admin.categories.store'), {
        onSuccess: () => handleCloseModal(),
      });
    }
  };

  const handleDelete = (category) => {
    if (category.products_count > 0) {
      alert(`Kategori "${category.name}" tidak dapat dihapus karena masih digunakan oleh ${category.products_count} produk UP2K.`);
      return;
    }

    if (confirm(`Apakah Anda yakin ingin menghapus kategori "${category.name}"?`)) {
      destroy(route('admin.categories.destroy', category.uuid));
    }
  };


  const totalCategories = categories.total || categories.data.length;
  const categoriesInUse = categories.data.filter(c => c.products_count > 0).length;
  const emptyCategories = categories.data.filter(c => c.products_count === 0).length;

  return (
    <AdminLayout title="Manajemen Kategori Produk">
      <div className="flex flex-col gap-6 max-w-7xl mx-auto w-full">
        
        {/* Header Title Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-xl font-bold text-[#313131] flex items-center gap-2">
              <Tag className="w-5 h-5 text-primary" /> Manajemen Kategori Produk UP2K
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Atur taksonomi dan pengelompokan olahan produk UP2K-PKK Desa.
            </p>
          </div>

          <Button
            onClick={handleOpenCreateModal}
            className="py-2.5 px-4 text-xs font-bold bg-primary hover:bg-primary-hover text-white rounded-xl shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" /> Tambah Kategori Baru
          </Button>
        </div>

        {/* Overview Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 flex items-center justify-between shadow-2xs">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">TOTAL KATEGORI</span>
              <p className="text-2xl font-extrabold font-mono text-[#313131] mt-0.5">{totalCategories}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary border border-blue-100 flex items-center justify-center">
              <Tag className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 flex items-center justify-between shadow-2xs">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">AKTIF DIGUNAKAN</span>
              <p className="text-2xl font-extrabold font-mono text-emerald-600 mt-0.5">{categoriesInUse}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 flex items-center justify-between shadow-2xs">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">KATEGORI KOSONG</span>
              <p className="text-2xl font-extrabold font-mono text-amber-600 mt-0.5">{emptyCategories}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Main Data Table */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-xs">
          <div className="p-4 border-b border-[#d9d9d9] bg-slate-50/50 flex items-center justify-between">
            <span className="text-xs font-bold text-[#313131] uppercase tracking-wider">
              Daftar Kategori Produk ({categories.data.length})
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#d9d9d9] text-[10px] font-extrabold font-mono text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-4">NO</th>
                  <th className="py-3 px-4">NAMA KATEGORI</th>
                  <th className="py-3 px-4">SLUG DOKUMEN</th>
                  <th className="py-3 px-4 text-center">TOTAL PRODUK TERIKAT</th>
                  <th className="py-3 px-4 text-right">AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9d9d9]/60 text-xs">
                {categories.data && categories.data.length > 0 ? (
                  categories.data.map((category, index) => (
                    <tr key={category.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-slate-400 text-[11px]">
                        {(categories.current_page - 1) * categories.per_page + index + 1}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#313131]">
                        {category.name}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="bg-slate-100 border border-[#d9d9d9] text-slate-600 text-[10px] font-mono px-2 py-0.5 rounded-md">
                          {category.slug}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-flex items-center gap-1 text-[11px] font-bold font-mono px-2.5 py-0.5 rounded-full ${
                          category.products_count > 0
                            ? 'bg-blue-50 text-primary border border-blue-200'
                            : 'bg-slate-100 text-slate-400 border border-[#d9d9d9]'
                        }`}>
                          <Package className="w-3 h-3" /> {category.products_count} Produk
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEditModal(category)}
                            className="p-1.5 text-slate-600 hover:text-primary hover:bg-primary-light/50 rounded-lg transition-all border border-transparent hover:border-blue-200"
                            title="Edit Kategori"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(category)}
                            className={`p-1.5 rounded-lg transition-all border border-transparent ${
                              category.products_count > 0
                                ? 'text-slate-300 cursor-not-allowed'
                                : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200'
                            }`}
                            disabled={category.products_count > 0}
                            title={category.products_count > 0 ? "Kategori masih dipakai oleh produk" : "Hapus Kategori"}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="py-10 text-center text-xs text-slate-400">
                      Belum ada data kategori produk.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {categories.links && categories.links.length > 3 && (
            <div className="p-4 border-t border-[#d9d9d9] flex items-center justify-between bg-slate-50/50">
              <span className="text-[11px] text-slate-500 font-mono">
                Menampilkan {categories.from} - {categories.to} dari {categories.total} Kategori
              </span>
              <div className="flex items-center gap-1">
                {categories.links.map((link, i) => (
                  <Link
                    key={i}
                    href={link.url || '#'}
                    className={`px-3 py-1 text-xs rounded-lg font-semibold transition-all ${
                      link.active
                        ? 'bg-primary text-white'
                        : link.url
                        ? 'bg-white border border-[#d9d9d9] text-[#313131] hover:border-primary'
                        : 'text-slate-300 cursor-not-allowed'
                    }`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Create/Edit Category */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white border border-[#d9d9d9] rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-xl flex flex-col gap-4 relative animate-in fade-in zoom-in-95 duration-150">
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 text-slate-400 hover:text-[#313131] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <h3 className="text-base font-bold text-[#313131] flex items-center gap-2">
                  <Tag className="w-5 h-5 text-primary" />
                  {editingCategory ? 'Edit Kategori Produk' : 'Tambah Kategori Produk Baru'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {editingCategory
                    ? `Perbarui nama taksonomi kategori "${editingCategory.name}".`
                    : 'Kategori baru akan langsung dapat dipilih saat Kader membuat produk UP2K.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#313131]">
                    Nama Kategori <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    placeholder="Contoh: Kerajinan Tangan, Minuman Herbal, dll"
                    className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#d9d9d9] focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-[#313131]"
                  />
                  {errors.name && <span className="text-[11px] text-rose-600 font-semibold">{errors.name}</span>}
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#d9d9d9]">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseModal}
                    className="py-2 px-4 text-xs font-bold"
                  >
                    Batal
                  </Button>
                  <Button
                    type="submit"
                    disabled={processing}
                    className="py-2 px-4 text-xs font-bold bg-primary hover:bg-primary-hover text-white rounded-xl shadow-xs"
                  >
                    {editingCategory ? 'Simpan Perubahan' : 'Tambah Kategori'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </AdminLayout>
  );
}
