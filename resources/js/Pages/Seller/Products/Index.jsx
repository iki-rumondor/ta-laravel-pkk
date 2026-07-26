import React from 'react';
import { Link } from '@inertiajs/react';
import { AppLayout } from '../../../Layouts/AppLayout';
import { Table, TableHeader, TableRow, TableHead, TableCell } from '../../../Components/UI/Table';
import { Button } from '../../../Components/UI/Button';
import { Plus, ShoppingBag } from 'lucide-react';

export default function Index({ products }) {
  return (
    <AppLayout title="Kelola Produk UP2K">
      <div className="flex flex-col gap-5 w-full">
        <div className="flex items-center justify-between pb-3 border-b border-[#d9d9d9]">
          <div>
            <h1 className="text-base font-bold text-[#313131]">Katalog Produk Usaha UP2K</h1>
            <p className="text-xs text-slate-500">Kelola daftar produk olahan makanan, kerajinan, & sembako desa Anda</p>
          </div>
          <Link href={route('kader.products.create')}>
            <Button className="text-xs">
              <Plus className="w-4 h-4 mr-1" /> Tambah Produk
            </Button>
          </Link>
        </div>

        {products.data.length === 0 ? (
          <div className="p-12 text-center border border-[#d9d9d9] rounded bg-white">
            <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-sm font-semibold text-[#313131]">Belum Ada Produk Ditambahkan</h3>
            <p className="text-xs text-slate-500 mt-1">Tambahkan produk pertama Anda untuk dijual di marketplace desa.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Foto</TableHead>
                <TableHead>Nama Produk</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Harga Satuan</TableHead>
                <TableHead>Stok</TableHead>
              </TableRow>
            </TableHeader>
            <tbody>
              {products.data.map((prod) => (
                <TableRow key={prod.id}>
                  <TableCell>
                    <img
                      src={`/storage/${prod.image}`}
                      alt={prod.name}
                      className="w-12 h-12 object-cover rounded border border-[#d9d9d9]"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://picsum.photos/100/100'; }}
                    />
                  </TableCell>
                  <TableCell className="font-semibold text-[#313131]">{prod.name}</TableCell>
                  <TableCell>{prod.category?.name}</TableCell>
                  <TableCell className="font-semibold text-[#0000ee]">
                    Rp {Number(prod.price).toLocaleString('id-ID')} / {prod.unit}
                  </TableCell>
                  <TableCell>{prod.stock} {prod.unit}</TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        )}

        {/* Pagination */}
        {products.links.length > 3 && (
          <div className="flex items-center justify-center gap-1 mt-4">
            {products.links.map((link, idx) => (
              <Link
                key={idx}
                href={link.url || '#'}
                className={`px-3 py-1.5 text-xs rounded border transition-colors ${
                  link.active
                    ? 'bg-[#0000ee] text-white border-[#0000ee] font-semibold'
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
