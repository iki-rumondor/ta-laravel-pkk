<?php

namespace App\Http\Controllers;

use App\Enums\TransactionStatusEnum;
use App\Http\Requests\StoreTransactionRequest;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\User;
use App\Services\FileStorageService;
use App\Services\ProductTransactionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ProductTransactionController extends Controller
{
    public function index(Request $request, ProductTransactionService $service): Response
    {
        /** @var User $user */
        $user = Auth::user();

        $service->sweepExpiredTransactions(userId: $user->isAdmin() ? null : $user->id);

        $transactions = ProductTransaction::query()
            ->with(['product.shop', 'user'])
            ->when(!$user->isAdmin(), function ($q) use ($user) {
                $q->where('user_id', $user->id);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Orders/Index', [
            'transactions' => $transactions,
        ]);
    }

    public function checkout(Product $product, ProductTransactionService $service): Response|RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();

        if ($user && $user->isKader()) {
            return redirect()->route('warga.marketplace.index')->with('error', 'Kader PKK tidak dapat melakukan pembelian belanja menggunakan akun Kader. Silakan buat/masuk dengan akun Warga terpisah.');
        }

        $service->sweepExpiredTransactions(productId: $product->id);
        $product->refresh();
        $product->load('shop');

        return Inertia::render('Marketplace/Checkout', [
            'product' => $product,
            'user' => $user,
        ]);
    }



    public function store(StoreTransactionRequest $request, ProductTransactionService $service): RedirectResponse
    {
        $validated = $request->validated();
        $product = Product::with('shop')->findOrFail($validated['product_id']);

        /** @var User $user */
        $user = Auth::user();

        try {
            $transaction = $service->createTransaction($user, $product, $validated['quantity']);
            return redirect()->route('warga.orders.show', $transaction->uuid)
                ->with('success', 'Pesanan berhasil dibuat. Menunggu konfirmasi ketersediaan stok dari Penjual (10 Menit).');
        } catch (\InvalidArgumentException $e) {
            return back()->withErrors(['quantity' => $e->getMessage()]);
        }
    }

    public function show(ProductTransaction $transaction, ProductTransactionService $service): Response
    {
        // Auto check 10-min & 2-hr timeouts
        $transaction = $service->check10MinTimeouts($transaction);
        $transaction->load(['product.shop', 'user']);

        return Inertia::render('Orders/Show', [
            'transaction' => $transaction,
        ]);
    }



    /**
     * Tahap 1: Penjual mengonfirmasi stok (< 10 Menit)
     */
    public function sellerConfirmStock(ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        try {
            $service->confirmSellerStock($transaction);
            return back()->with('success', 'Stok berhasil dikonfirmasi. Pembeli dapat melanjutkan ke tahap pembayaran ke Rekber Admin Desa.');
        } catch (\Exception $e) {
            return back()->with('error', $e->getMessage());
        }
    }

    /**
     * Tahap 2: Warga upload foto struk bayar ke Rekber Admin (Bukti Wajib 1)
     */
    public function uploadProof(Request $request, ProductTransaction $transaction, FileStorageService $storage, ProductTransactionService $service): RedirectResponse
    {
        $request->validate([
            'proof_file' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ]);

        $transaction = $service->check10MinTimeouts($transaction);
        if ($transaction->status === TransactionStatusEnum::CANCELLED_TIMEOUT) {
            return back()->with('error', 'Batas waktu pembayaran 10 menit telah habis. Pesanan dibatalkan otomatis.');
        }
        if (!in_array($transaction->status, [TransactionStatusEnum::SELLER_CONFIRMED, TransactionStatusEnum::PENDING_PAYMENT], true)) {
            return back()->with('error', 'Status pesanan tidak berlaku untuk unggah bukti pembayaran.');
        }

        $path = $storage->upload($request->file('proof_file'), 'event_proofs');

        try {
            $service->submitWargaPayment($transaction, $path);
        } catch (\InvalidArgumentException $e) {
            $storage->delete($path);
            return back()->with('error', $e->getMessage());
        }

        return back()->with('success', 'Bukti pembayaran ke Rekber Admin Desa berhasil diunggah. Menunggu verifikasi Admin.');
    }

    /**
     * Tahap 3: Admin memverifikasi uang masuk ke Rekber
     */
    public function verifyAdminPayment(ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        $service->verifyAdminPayment($transaction);
        return back()->with('success', 'Pembayaran Rekber terverifikasi. Penjual mempunyai waktu 2 jam untuk mengantar produk & mengunggah foto serah terima.');
    }

    /**
     * Tahap 4: Penjual mengunggah foto bukti serah terima (Wajah Penerima + Produk UP2K - Bukti Wajib 2)
     */
    public function confirmDelivery(Request $request, ProductTransaction $transaction, FileStorageService $storage, ProductTransactionService $service): RedirectResponse
    {
        $request->validate([
            'delivery_proof' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
        ]);

        $transaction = $service->check10MinTimeouts($transaction);
        if ($transaction->status === TransactionStatusEnum::REFUND_PENDING) {
            return back()->with('error', 'Batas waktu pengantaran (SLA 2 jam) telah habis. Pesanan dialihkan ke antrean refund.');
        }
        if (!in_array($transaction->status, [TransactionStatusEnum::PAID_TO_ADMIN, TransactionStatusEnum::DELIVERY_IN_PROGRESS], true)) {
            return back()->with('error', 'Status pesanan tidak berlaku untuk konfirmasi serah terima.');
        }

        $proofPath = $storage->upload($request->file('delivery_proof'), 'delivery_proofs');

        try {
            $service->confirmSellerDelivery($transaction, $proofPath);
        } catch (\InvalidArgumentException $e) {
            $storage->delete($proofPath);
            return back()->with('error', $e->getMessage());
        }

        return back()->with('success', 'Foto bukti serah terima (Wajah Penerima & Produk UP2K) berhasil diunggah. Pesanan otomatis ditandai Diterima (DELIVERED)!');
    }

    /**
     * Tahap 5: Konfirmasi barang diterima Warga
     */
    public function confirmReceived(ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        $service->confirmDelivered($transaction);
        return back()->with('success', 'Penerimaan barang telah dikonfirmasi. Menunggu pencairan dana dari Admin Desa ke Penjual.');
    }

    /**
     * Tahap 6: Admin mencairkan dana ke Penjual + Upload Struk Transfer -> COMPLETED
     */
    public function disburseToSeller(Request $request, ProductTransaction $transaction, FileStorageService $storage, ProductTransactionService $service): RedirectResponse
    {
        $request->validate([
            'disbursement_proof' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'admin_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $proofPath = $storage->upload($request->file('disbursement_proof'), 'disbursement_proofs');
        $service->disburseToSeller($transaction, $proofPath, $request->input('admin_notes'));

        return back()->with('success', 'Dana kas Rekber berhasil dicairkan ke Toko Penjual. Transaksi Selesai Sempurna (COMPLETED)!');
    }

    /**
     * Tahap Refund: Admin mentransfer kembali uang ke Warga
     */
    public function refundToBuyer(Request $request, ProductTransaction $transaction, FileStorageService $storage, ProductTransactionService $service): RedirectResponse
    {
        $request->validate([
            'refund_proof' => ['required', 'image', 'mimes:jpeg,jpg,png,webp', 'max:2048'],
            'admin_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $proofPath = $storage->upload($request->file('refund_proof'), 'refund_proofs');
        $service->refundToWarga($transaction, $proofPath, $request->input('admin_notes'));

        return back()->with('success', 'Dana berhasil dikembalikan (Refunded) ke Pembeli beserta foto bukti transfer.');
    }

    /**
     * Batal Pesanan
     */
    public function cancel(ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        $service->cancelOrder($transaction, TransactionStatusEnum::CANCELLED);
        return back()->with('success', 'Pesanan berhasil dibatalkan.');
    }

    /**
     * Admin membatalkan pesanan berstatus Siap Diantar (PAID_TO_ADMIN)
     * ketika penjual tidak mengirimkan pesanan dalam waktu yang wajar.
     */
    public function adminCancel(Request $request, ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        if (!$user || !$user->isAdmin()) {
            abort(403, 'Hanya Admin Desa yang berhak membatalkan pesanan ini.');
        }

        if ($transaction->status !== TransactionStatusEnum::PAID_TO_ADMIN) {
            return back()->with('error', 'Hanya pesanan dengan status Pesanan Diproses / Siap Diantar yang dapat dibatalkan oleh Admin.');
        }

        $validated = $request->validate([
            'admin_notes' => ['nullable', 'string', 'max:500'],
        ]);

        $service->cancelOrder(
            $transaction,
            TransactionStatusEnum::CANCELLED,
            $validated['admin_notes'] ?? null
        );

        $shortUuid = substr($transaction->uuid, 0, 8);

        return back()->with('success', "Pesanan #{$shortUuid} berhasil dibatalkan. Stok produk dikembalikan dan transaksi masuk ke antrean Perlu Refund Admin Desa.");
    }

    /**
     * Hapus satu data transaksi (Khusus Admin Desa untuk membersihkan data tidak valid).
     */
    public function destroy(Request $request, ProductTransaction $transaction, ProductTransactionService $service): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        if (!$user || !$user->isAdmin()) {
            abort(403, 'Hanya Admin Desa yang berhak menghapus data transaksi.');
        }

        $restoreStock = $request->boolean('restore_stock', true);
        $shortUuid = substr($transaction->uuid, 0, 8);

        $service->deleteTransaction($transaction, $restoreStock);

        return back()->with('success', "Data transaksi #{$shortUuid} berhasil dibersihkan dari sistem.");
    }

    /**
     * Hapus massal beberapa data transaksi sekaligus (Khusus Admin Desa).
     */
    public function bulkDestroy(Request $request, ProductTransactionService $service): RedirectResponse
    {
        /** @var User $user */
        $user = Auth::user();
        if (!$user || !$user->isAdmin()) {
            abort(403, 'Hanya Admin Desa yang berhak menghapus data transaksi.');
        }

        $validated = $request->validate([
            'uuids' => ['required', 'array', 'min:1'],
            'uuids.*' => ['required', 'string'],
            'restore_stock' => ['nullable', 'boolean'],
        ]);

        $restoreStock = $request->boolean('restore_stock', true);
        $deletedCount = $service->bulkDeleteTransactions($validated['uuids'], $restoreStock);

        return back()->with('success', "Sebanyak {$deletedCount} data transaksi berhasil dibersihkan dari sistem.");
    }
}
