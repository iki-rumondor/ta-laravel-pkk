<?php

namespace App\Services;

use App\Enums\TransactionStatusEnum;
use App\Models\Product;
use App\Models\ProductTransaction;
use App\Models\User;
use App\Services\FileStorageService;
use Illuminate\Support\Facades\DB;

class ProductTransactionService
{
    public function __construct(
        protected ?FileStorageService $fileStorage = null
    ) {
        $this->fileStorage = $fileStorage ?? app(FileStorageService::class);
    }
    /**
     * Creates a new transaction (status: pending_seller_confirmation, expires_at: +10m) and decrements product stock.
     */
    public function createTransaction(User $user, Product $product, int $quantity): ProductTransaction
    {
        return DB::transaction(function () use ($user, $product, $quantity) {
            if ($product->stock < $quantity) {
                throw new \InvalidArgumentException('Stok produk tidak mencukupi untuk jumlah pesanan ini.');
            }

            // Decrement stock
            $product->decrement('stock', $quantity);

            $totalRevenue = $product->price * $quantity;

            return ProductTransaction::create([
                'user_id' => $user->id,
                'product_id' => $product->id,
                'quantity' => $quantity,
                'unit_price' => $product->price,
                'total_revenue' => $totalRevenue,
                'status' => TransactionStatusEnum::PENDING_SELLER_CONFIRMATION,
                'expires_at' => now()->addMinutes(10),
            ]);
        });
    }

    /**
     * Tahap 1: Penjual mengonfirmasi pesanan/stok (< 10 Menit) -> sets expires_at +10m for Warga payment
     */
    public function confirmSellerStock(ProductTransaction $transaction): ProductTransaction
    {
        return DB::transaction(function () use ($transaction) {
            if ($transaction->status !== TransactionStatusEnum::PENDING_SELLER_CONFIRMATION) {
                throw new \InvalidArgumentException('Status pesanan tidak berlaku untuk konfirmasi stok penjual.');
            }

            $transaction->update([
                'status' => TransactionStatusEnum::SELLER_CONFIRMED,
                'seller_confirmed_at' => now(),
                'expires_at' => now()->addMinutes(10),
            ]);

            return $transaction;
        });
    }

    /**
     * Tahap 2: Warga mengunggah foto struk bayar ke Rekber Admin (Bukti Wajib 1) -> clears expires_at
     */
    public function submitWargaPayment(ProductTransaction $transaction, string $proofFilePath): ProductTransaction
    {
        return DB::transaction(function () use ($transaction, $proofFilePath) {
            $transaction->update([
                'status' => TransactionStatusEnum::PAYMENT_SUBMITTED,
                'proof_file' => $proofFilePath,
                'expires_at' => null,
            ]);

            return $transaction;
        });
    }

    /**
     * Tahap 3: Admin memverifikasi uang masuk ke Kas Rekber Admin -> sets expires_at +2h for delivery SLA
     */
    public function verifyAdminPayment(ProductTransaction $transaction): ProductTransaction
    {
        return DB::transaction(function () use ($transaction) {
            $transaction->update([
                'status' => TransactionStatusEnum::PAID_TO_ADMIN,
                'paid_to_admin_at' => now(),
                'expires_at' => now()->addHours(2),
            ]);

            return $transaction;
        });
    }

    /**
     * Tahap 4: Penjual mengunggah Foto Bukti Serah Terima Wajah Penerima + Produk (Bukti Wajib 2)
     * Status otomatis berubah menjadi DELIVERED -> clears expires_at
     */
    public function confirmSellerDelivery(ProductTransaction $transaction, string $deliveryProofPath): ProductTransaction
    {
        return DB::transaction(function () use ($transaction, $deliveryProofPath) {
            $now = now();
            $transaction->update([
                'status' => TransactionStatusEnum::DELIVERED,
                'delivery_proof' => $deliveryProofPath,
                'delivery_started_at' => $now,
                'delivered_at' => $now,
                'expires_at' => null,
            ]);

            return $transaction;
        });
    }

    /**
     * Tahap 5: Admin mencairkan dana kas ke Penjual + Upload Struk -> COMPLETED
     */
    public function disburseToSeller(ProductTransaction $transaction, string $disbursementProofPath, ?string $notes = null): ProductTransaction
    {
        return DB::transaction(function () use ($transaction, $disbursementProofPath, $notes) {
            $now = now();
            $transaction->update([
                'status' => TransactionStatusEnum::COMPLETED,
                'disbursed_at' => $now,
                'disbursement_proof' => $disbursementProofPath,
                'completed_at' => $now,
                'admin_notes' => $notes,
                'expires_at' => null,
            ]);

            return $transaction;
        });
    }

    /**
     * Tahap Refund: Admin mentransfer kembali uang ke Warga
     */
    public function refundToWarga(ProductTransaction $transaction, string $refundProofPath, ?string $notes = null): ProductTransaction
    {
        return DB::transaction(function () use ($transaction, $refundProofPath, $notes) {
            // Restore product stock if not already restored
            if (!in_array($transaction->status, [TransactionStatusEnum::CANCELLED, TransactionStatusEnum::CANCELLED_TIMEOUT])) {
                $transaction->product->increment('stock', $transaction->quantity);
            }

            $transaction->update([
                'status' => TransactionStatusEnum::REFUNDED_TO_BUYER,
                'refunded_at' => now(),
                'refund_proof' => $refundProofPath,
                'admin_notes' => $notes,
                'expires_at' => null,
            ]);

            return $transaction;
        });
    }

    /**
     * Cancel Order & Restore Stock
     */
    public function cancelOrder(ProductTransaction $transaction, TransactionStatusEnum $cancelStatus = TransactionStatusEnum::CANCELLED, ?string $adminNotes = null): ProductTransaction
    {
        return DB::transaction(function () use ($transaction, $cancelStatus, $adminNotes) {
            $isPaidToAdmin = in_array($transaction->status, [
                TransactionStatusEnum::PAID_TO_ADMIN,
                TransactionStatusEnum::DELIVERY_IN_PROGRESS,
            ]);

            // Restore stock if not completed
            if (!in_array($transaction->status, [TransactionStatusEnum::COMPLETED, TransactionStatusEnum::REFUNDED_TO_BUYER, TransactionStatusEnum::CANCELLED, TransactionStatusEnum::CANCELLED_TIMEOUT])) {
                $transaction->product?->increment('stock', $transaction->quantity);
            }

            $extraAttributes = [];
            if ($adminNotes !== null && trim($adminNotes) !== '') {
                $extraAttributes['admin_notes'] = trim($adminNotes);
            }

            // If money is with admin, transition to REFUND_PENDING
            if ($isPaidToAdmin) {
                $transaction->update(array_merge([
                    'status' => TransactionStatusEnum::REFUND_PENDING,
                    'refund_requested_at' => now(),
                    'expires_at' => null,
                ], $extraAttributes));
            } else {
                $transaction->update(array_merge([
                    'status' => $cancelStatus,
                    'expires_at' => null,
                ], $extraAttributes));
            }

            return $transaction;
        });
    }

    /**
     * Auto Pengecekan Expiration menggunakan kolom database `expires_at`
     */
    public function check10MinTimeouts(ProductTransaction $transaction): ProductTransaction
    {
        if ($transaction->isExpired()) {
            if ($transaction->status === TransactionStatusEnum::PAID_TO_ADMIN) {
                return $this->cancelOrder($transaction, TransactionStatusEnum::REFUND_PENDING);
            }
            return $this->cancelOrder($transaction, TransactionStatusEnum::CANCELLED_TIMEOUT);
        }

        return $transaction;
    }

    /**
     * Hapus transaksi, bersihkan file bukti transfer/pengantaran, dan kembalikan stok produk jika perlu.
     */
    public function deleteTransaction(ProductTransaction $transaction, bool $restoreStock = true): void
    {
        DB::transaction(function () use ($transaction, $restoreStock) {
            // Kembalikan stok produk jika diminta dan produk masih tersedia
            if ($restoreStock && $transaction->product) {
                $stockAlreadyRestored = in_array($transaction->status, [
                    TransactionStatusEnum::CANCELLED,
                    TransactionStatusEnum::CANCELLED_TIMEOUT,
                    TransactionStatusEnum::REFUNDED_TO_BUYER,
                ]);

                if (!$stockAlreadyRestored) {
                    $transaction->product->increment('stock', $transaction->quantity);
                }
            }

            // Hapus file-file bukti yang tersimpan di storage
            $this->fileStorage->delete($transaction->proof_file);
            $this->fileStorage->delete($transaction->refund_proof);
            $this->fileStorage->delete($transaction->delivery_proof);
            $this->fileStorage->delete($transaction->disbursement_proof);

            // Hapus record transaksi
            $transaction->delete();
        });
    }

    /**
     * Hapus massal beberapa transaksi berdasarkan array UUID.
     *
     * @param array<string> $uuids
     * @return int Jumlah transaksi yang berhasil dihapus
     */
    public function bulkDeleteTransactions(array $uuids, bool $restoreStock = true): int
    {
        return DB::transaction(function () use ($uuids, $restoreStock) {
            $transactions = ProductTransaction::with('product')->whereIn('uuid', $uuids)->get();
            $count = 0;
            foreach ($transactions as $transaction) {
                $this->deleteTransaction($transaction, $restoreStock);
                $count++;
            }
            return $count;
        });
    }
}
