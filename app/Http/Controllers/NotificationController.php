<?php

namespace App\Http\Controllers;

use App\Models\ProductTransaction;
use App\Services\ProductTransactionService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    /**
     * Display Notification Center page with user notification logs.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $transactionService = new ProductTransactionService();

        // Query user related transactions
        $query = ProductTransaction::with(['product.shop', 'user']);

        if ($user->role === 'kader' || $user->role === 'seller') {
            // Kader: Transactions where shop belongs to kader OR created by user
            $query->whereHas('product.shop', function ($q) use ($user) {
                $q->where('user_id', $user->id);
            })->orWhere('user_id', $user->id);
        } elseif ($user->role === 'admin') {
            // Admin: All transactions
        } else {
            // Warga: Transactions created by user
            $query->where('user_id', $user->id);
        }

        $transactions = $query->latest('updated_at')->take(20)->get();

        // Map transactions to readable notification timeline items
        $notifications = $transactions->map(function ($tx) use ($transactionService, $user) {
            // Auto check 10 min timeouts
            $transactionService->check10MinTimeouts($tx);

            $isBuyer = $tx->user_id === $user->id;
            $statusVal = $tx->status->value;

            $title = "Update Transaksi #{$tx->uuid_short}";
            $message = "Status pesanan {$tx->product?->name}: {$tx->status_label}";
            $type = "info"; // info, warning, success, alert

            if ($statusVal === 'pending_seller_confirmation') {
                $title = $isBuyer ? "Menunggu Konfirmasi Stok Penjual" : "⚡ Pesanan Masuk! Konfirmasi Stok (10m)";
                $message = $isBuyer 
                    ? "Pesanan Anda untuk {$tx->product?->name} sedang ditinjau ketersediaan stoknya oleh toko {$tx->product?->shop?->name} (Timer 10m)."
                    : "Warga {$tx->user?->name} memesan {$tx->quantity} {$tx->product?->unit} {$tx->product?->name}. Segera konfirmasi stok dalam 10 menit!";
                $type = "warning";
            } elseif ($statusVal === 'seller_confirmed') {
                $title = $isBuyer ? "✅ Stok Dikonfirmasi! Silakan Transfer (10m)" : "Menunggu Pembayaran Warga";
                $message = $isBuyer 
                    ? "Stok {$tx->product?->name} dikonfirmasi! Transfer Rp " . number_format($tx->total_revenue, 0, ',', '.') . " & unggah foto struk bayar dalam 10 menit."
                    : "Stok {$tx->product?->name} telah Anda konfirmasi. Menunggu Warga {$tx->user?->name} mentransfer pembayaran ke Rekber Kas Desa.";
                $type = "success";
            } elseif ($statusVal === 'payment_submitted') {
                $title = "💳 Struk Bayar Diunggah";
                $message = "Pembayaran untuk {$tx->product?->name} sebesar Rp " . number_format($tx->total_revenue, 0, ',', '.') . " sedang diverifikasi oleh Admin Desa.";
                $type = "info";
            } elseif ($statusVal === 'paid_to_admin') {
                $title = $isBuyer ? "🛡️ Pembayaran Terverifikasi Admin" : "📸 Upload Foto Serah Terima (SLA 2 Jam)";
                $message = $isBuyer 
                    ? "Uang masuk Kas Rekber Desa terverifikasi. Penjual sedang mengantar barang ke lokasi Anda (SLA 2 Jam)."
                    : "Pembayaran terverifikasi! Segera antarkan {$tx->product?->name} ke {$tx->user?->name} & upload foto serah terima (Wajah Penerima & Produk) dalam 2 jam.";
                $type = "warning";
            } elseif ($statusVal === 'delivered') {
                $title = "🎉 Pesanan Sampai (DELIVERED)";
                $message = "Produk {$tx->product?->name} telah diserahkan di lokasi! Menunggu verifikasi 2 foto bukti oleh Admin Desa untuk pencairan kas.";
                $type = "success";
            } elseif ($statusVal === 'completed' || $statusVal === 'disbursed_to_seller') {
                $title = "💰 Dana Kas Dicairkan (COMPLETED)";
                $message = "Transaksi {$tx->product?->name} selesai sempurna! Dana kas sebesar Rp " . number_format($tx->total_revenue, 0, ',', '.') . " telah dicairkan ke Penjual.";
                $type = "success";
            } elseif ($statusVal === 'cancelled_timeout') {
                $title = "⚠️ Transaksi Dibatalkan Otomatis (Timeout)";
                $message = "Transaksi {$tx->product?->name} dibatalkan karena batas waktu terlewati. Stok produk telah dikembalikan.";
                $type = "alert";
            } elseif ($statusVal === 'refund_pending' || $statusVal === 'refunded_to_buyer') {
                $title = "💸 Pengembalian Dana (Refund)";
                $message = "Pengembalian dana untuk pesanan {$tx->product?->name} sebesar Rp " . number_format($tx->total_revenue, 0, ',', '.') . " ke Pembeli.";
                $type = "alert";
            }

            return [
                'id' => $tx->id,
                'uuid' => $tx->uuid,
                'title' => $title,
                'message' => $message,
                'type' => $type,
                'status' => $statusVal,
                'status_label' => $tx->status_label,
                'created_at' => $tx->updated_at->diffForHumans(),
                'expires_at' => $tx->expires_at?->toIso8601String(),
                'target_url' => ($user->role === 'kader' || $user->role === 'seller')
                    ? route('kader.orders.show', $tx->uuid)
                    : route('warga.orders.show', $tx->uuid),
            ];
        });

        return Inertia::render('Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }

    /**
     * Display Notification Center page specifically for Admin using AdminLayout.
     */
    public function adminNotificationsIndex(Request $request): Response
    {
        $user = $request->user();
        $transactionService = new ProductTransactionService();

        // Admin sees all transactions notifications
        $transactions = ProductTransaction::with(['product.shop', 'user'])->latest('updated_at')->take(30)->get();

        $notifications = $transactions->map(function ($tx) use ($transactionService) {
            $transactionService->check10MinTimeouts($tx);

            $statusVal = $tx->status->value;

            $title = "Update Transaksi Rekber #{$tx->uuid_short}";
            $message = "Status pesanan {$tx->product?->name}: {$tx->status_label}";
            $type = "info";

            if ($statusVal === 'pending_seller_confirmation') {
                $title = "⚡ Pesanan Masuk Penjual (10m)";
                $message = "Warga {$tx->user?->name} memesan {$tx->quantity} {$tx->product?->unit} {$tx->product?->name} di toko {$tx->product?->shop?->name}.";
                $type = "warning";
            } elseif ($statusVal === 'seller_confirmed') {
                $title = "⏳ Stok Dikonfirmasi - Menunggu Bayar Warga";
                $message = "Penjual {$tx->product?->shop?->name} konfirmasi stok. Menunggu Warga {$tx->user?->name} mentransfer ke Rekber Kas Desa.";
                $type = "info";
            } elseif ($statusVal === 'payment_submitted') {
                $title = "💳 PERLU VERIFIKASI ADMIN: Struk Bayar Diunggah";
                $message = "Warga {$tx->user?->name} mengunggah struk bayar sebesar Rp " . number_format($tx->total_revenue, 0, ',', '.') . ". Segera verifikasi uang masuk ke Kas Rekber!";
                $type = "warning";
            } elseif ($statusVal === 'paid_to_admin') {
                $title = "📸 Menunggu Serah Terima (SLA 2 Jam)";
                $message = "Pembayaran terverifikasi! Penjual {$tx->product?->shop?->name} sedang mengantar barang & memfoto serah terima.";
                $type = "info";
            } elseif ($statusVal === 'delivered') {
                $title = "🎉 PERLU PENCAIRAN DANA: Pesanan Sampai (DELIVERED)";
                $message = "Foto serah terima penerima & produk diunggah! Periksa 2 bukti sah untuk mencairkan dana kas ke Penjual.";
                $type = "success";
            } elseif ($statusVal === 'completed' || $statusVal === 'disbursed_to_seller') {
                $title = "💰 Dana Kas Dicairkan (COMPLETED)";
                $message = "Dana kas sebesar Rp " . number_format($tx->total_revenue, 0, ',', '.') . " telah dicairkan ke Toko UP2K {$tx->product?->shop?->name}.";
                $type = "success";
            } elseif ($statusVal === 'cancelled_timeout') {
                $title = "⚠️ Transaksi Timeout Dibatalkan";
                $message = "Transaksi {$tx->product?->name} dibatalkan karena batas waktu terlewati.";
                $type = "alert";
            } elseif ($statusVal === 'refund_pending' || $statusVal === 'refunded_to_buyer') {
                $title = "💸 PERLU REFUND: Pengembalian Uang ke Warga";
                $message = "Penjual SLA timeout. Admin wajib mentransfer kembali Rp " . number_format($tx->total_revenue, 0, ',', '.') . " ke Warga {$tx->user?->name}.";
                $type = "alert";
            }

            return [
                'id' => $tx->id,
                'uuid' => $tx->uuid,
                'title' => $title,
                'message' => $message,
                'type' => $type,
                'status' => $statusVal,
                'status_label' => $tx->status_label,
                'created_at' => $tx->updated_at->diffForHumans(),
                'expires_at' => $tx->expires_at?->toIso8601String(),
                'target_url' => route('admin.transactions.index'),
            ];
        });

        return Inertia::render('Admin/Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }
}
