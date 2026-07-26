import React from 'react';
import { Link, router } from '@inertiajs/react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { Table, TableHeader, TableRow, TableHead, TableCell } from '../../../Components/UI/Table';
import { Button } from '../../../Components/UI/Button';
import { Plus, ShoppingBag, Pencil, Trash2 } from 'lucide-react';

export default function Index({ products }) {
  const handleDeleteProduct = (prod) => {
    if (confirm(`Apakah Anda yakin ingin menghapus produk "${prod.name}"?`)) {
      router.delete(route('kader.products.destroy', prod.uuid));
    }
  };

  return (
    <AppLayout title="Kelola Produk UP2K">
      <div className="flex flex-col gap-5 max-w-6xl mx-auto w-full">
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Katalog Produk Usaha UP2K</h1>
            <p className="text-xs text-slate-500">Kelola daftar produk olahan makanan, kerajinan, &amp; sembako desa Anda</p>
          </div>
          <Link href={route('kader.products.create')}>
            <Button className="text-xs">
              <Plus className="w-4 h-4 mr-1" /> Tambah Produk
            </Button>
          </Link>
        </div>

        {products.data.length === 0 ? (
          <div className="p-12 text-center border border-[#d9d9d9] rounded-2xl bg-white shadow-2xs">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Produk Ditambahkan</h3>
            <p className="text-xs text-slate-500 mt-1">Tambahkan produk pertama Anda untuk dijual di marketplace desa.</p>
          </div>
        ) : (
          <div className="bg-white border border-[#d9d9d9] rounded-2xl overflow-hidden shadow-2xs">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Foto</TableHead>
                  <TableHead>Nama Produk</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead>Harga Satuan</TableHead>
                  <TableHead>Stok</TableHead>
                  <TableHead className="text-right">Opsi Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <tbody>
                {products.data.map((prod) => (
                  <TableRow key={prod.id}>
                    <TableCell>
                      <img
                        src={prod.image ? (prod.image.startsWith('/storage/') || prod.image.startsWith('http') ? prod.image : `/storage/${prod.image}`) : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"}
                        alt={prod.name}
                        className="w-12 h-12 object-cover rounded-xl border border-[#d9d9d9]"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
                        }}
                      />
                    </TableCell>
                    <TableCell className="font-semibold text-[#313131]">{prod.name}</TableCell>
                    <TableCell>{prod.category?.name || '-'}</TableCell>
                    <TableCell className="font-semibold text-primary">
                      Rp {Number(prod.price).toLocaleString('id-ID')} / {prod.unit}
                    </TableCell>
                    <TableCell>{prod.stock} {prod.unit}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={route('kader.products.edit', prod.uuid)}>
                          <button
                            type="button"
                            className="px-3 py-1.5 bg-blue-50 text-primary border border-blue-200 hover:bg-blue-100 rounded-lg text-xs font-bold transition-all flex items-center gap-1 min-h-[34px]"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(prod)}
                          className="px-3 py-1.5 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100 rounded-lg text-xs font-bold transition-all flex items-center gap-1 min-h-[34px]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </tbody>
            </Table>
          </div>
        )}

        {/* Pagination */}
        {products.links.length > 3 && (
          <div className="flex items-center justify-center gap-1 mt-4">
            {products.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`px-3 py-1.5 text-xs rounded-xl border transition-colors ${
                  link.active
                    ? 'bg-primary text-white border-primary font-semibold shadow-2xs'
                    : link.url
                    ? 'bg-white text-[#313131] border-[#d9d9d9] hover:bg-slate-50'
                    : 'text-slate-300 border-slate-200 pointer-events-none'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
