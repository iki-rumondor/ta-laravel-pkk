import React from 'react';
import { useForm, Link } from '@inertiajs/react';
import { AppLayout } from '../../Layouts/AppLayout';
import { Button } from '../../Components/UI/Button';
import { ArrowLeft, CheckCircle, ShieldCheck, Minus, Plus } from 'lucide-react';

export default function Checkout({ product, user }) {
  const { data, setData, post, processing, errors } = useForm({
    product_id: product.id,
    quantity: 1,
  });

  const totalPayment = product.price * data.quantity;

  const handleIncrement = () => {
    if (data.quantity < product.stock) {
      setData('quantity', data.quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (data.quantity > 1) {
      setData('quantity', data.quantity - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('warga.transactions.store'));
  };

  return (
    <AppLayout title="Checkout Produk UP2K">
      <div className="max-w-2xl mx-auto flex flex-col gap-6 pb-20 md:pb-6">
        <Link href={route('warga.marketplace.show', product.uuid)} className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold">
          <ArrowLeft className="w-4 h-4" /> Batal / Kembali ke Detail Produk
        </Link>

        {/* Clean Centered Checkout Form Card */}
        <div className="bg-white border border-[#d9d9d9] rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col gap-5">
          <h1 className="text-base font-bold text-[#313131] pb-3 border-b border-[#d9d9d9]">
            Checkout Pesanan Produk UP2K
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Ringkasan Produk */}
            <div className="p-3.5 bg-slate-50 border border-[#d9d9d9] rounded-xl flex items-center gap-3">
              <img
                src={`/storage/${product.image}`}
                alt={product.name}
                className="w-16 h-16 object-cover rounded-lg border border-[#d9d9d9]"
                onError={(e) => { e.target.onerror = null; e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 24 24' fill='%23f1f5f9' stroke='%2394a3b8' stroke-width='1.5'><rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>"; }}
              />
              <div>
                <h3 className="text-xs font-bold text-[#313131]">{product.name}</h3>
                <p className="text-[11px] text-slate-500">Toko: <span className="font-semibold">{product.shop?.name}</span></p>
                <p className="text-xs font-bold text-primary mt-0.5 font-mono">
                  Rp {Number(product.price).toLocaleString('id-ID')} / {product.unit}
                </p>
              </div>
            </div>

            {/* Touch Quantity Stepper */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#313131] flex justify-between">
                <span>Jumlah Pesanan ({product.unit})</span>
                <span className="text-[11px] text-slate-400 font-normal">Stok Maks: {product.stock}</span>
              </label>

              <div className="flex items-center gap-3 p-2 bg-slate-50 border border-[#d9d9d9] rounded-xl">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={data.quantity <= 1}
                  className="w-11 h-11 rounded-lg bg-white border border-[#d9d9d9] text-[#313131] hover:border-primary hover:text-primary flex items-center justify-center font-bold disabled:opacity-40 shadow-2xs transition-all shrink-0 active:scale-95"
                >
                  <Minus className="w-5 h-5" />
                </button>

                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={data.quantity}
                  onChange={(e) => setData('quantity', Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                  className="w-full text-center text-base font-extrabold font-mono bg-transparent border-0 focus:ring-0 text-[#313131]"
                />

                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={data.quantity >= product.stock}
                  className="w-11 h-11 rounded-lg bg-white border border-[#d9d9d9] text-[#313131] hover:border-primary hover:text-primary flex items-center justify-center font-bold disabled:opacity-40 shadow-2xs transition-all shrink-0 active:scale-95"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              {errors.quantity && <span className="text-[11px] text-rose-600">{errors.quantity}</span>}
            </div>

            {/* Total Pembayaran & Info SLA */}
            <div className="p-4 border border-blue-200 rounded-xl bg-blue-50/50 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Estimasi Total Belanja:</span>
                <span className="text-lg font-mono font-extrabold text-primary">
                  Rp {Number(totalPayment).toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex items-start gap-2 pt-2 border-t border-blue-200 text-blue-900 text-[11px] leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <p>
                  Membuat pesanan akan mengunci stok produk selama <strong>10 menit</strong> untuk dikonfirmasi oleh Penjual. Setelah dikonfirmasi, Anda dapat melakukan pembayaran via QRIS/Rekening Rekber Admin Desa.
                </p>
              </div>
            </div>

            <Button type="submit" disabled={processing} className="w-full py-3.5 min-h-[44px] text-xs font-bold bg-primary hover:bg-primary-hover text-white rounded-xl shadow-xs">
              <CheckCircle className="w-4 h-4 mr-2" /> Konfirmasi Pesanan &amp; Kunci Stok (10m)
            </Button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}
