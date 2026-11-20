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
        $this->sweepExpiredTransactions(productId: $product->id);

        return DB::transaction(function () use ($user, $product, $quantity) {
            $lockedProduct = Product::lockForUpdate()->findOrFail($product->id);

            if ($lockedProduct->stock < $quantity) {
                throw new \InvalidArgumentException('Stok produk tidak mencukupi untuk jumlah pesanan ini.');
            }

            // Decrement stock
            $lockedProduct->decrement('stock', $quantity);

            $totalRevenue = $lockedProduct->price * $quantity;

            return ProductTransaction::create([
                'user_id' => $user->id,
                'product_id' => $lockedProduct->id,
                'quantity' => $quantity,
                'unit_price' => $lockedProduct->price,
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
        $this->check10MinTimeouts($transaction);

        DB::transaction(function () use ($transaction) {
            $locked = ProductTransaction::lockForUpdate()->findOrFail($transaction->id);

            if ($locked->status === TransactionStatusEnum::CANCELLED_TIMEOUT) {
                throw new \InvalidArgumentException('Pesanan telah dibatalkan otomatis karena melewati batas waktu konfirmasi 10 menit.');
            }

            if ($locked->status !== TransactionStatusEnum::PENDING_SELLER_CONFIRMATION) {
                throw new \InvalidArgumentException('Status pesanan tidak berlaku untuk konfirmasi stok penjual.');
            }

            $locked->update([
                'status' => TransactionStatusEnum::SELLER_CONFIRMED,
                'seller_confirmed_at' => now(),
                'expires_at' => now()->addMinutes(10),
            ]);
        });

        $transaction->refresh();

        return $transaction;
    }

    /**
     * Tahap 2: Warga mengunggah foto struk bayar ke Rekber Admin (Bukti Wajib 1) -> clears expires_at
     */
    public function submitWargaPayment(ProductTransaction $transaction, string $proofFilePath): ProductTransaction
    {
        $this->check10MinTimeouts($transaction);

        DB::transaction(function () use ($transaction, $proofFilePath) {
            $locked = ProductTransaction::lockForUpdate()->findOrFail($transaction->id);

            if ($locked->status === TransactionStatusEnum::CANCELLED_TIMEOUT) {
                throw new \InvalidArgumentException('Batas waktu pembayaran 10 menit telah habis. Pesanan telah dibatalkan otomatis.');
            }

            if (!in_array($locked->status, [TransactionStatusEnum::SELLER_CONFIRMED, TransactionStatusEnum::PENDING_PAYMENT], true)) {
                throw new \InvalidArgumentException('Status pesanan tidak berlaku untuk unggah bukti pembayaran.');
            }

            $locked->update([
                'status' => TransactionStatusEnum::PAYMENT_SUBMITTED,
                'proof_file' => $proofFilePath,
                'expires_at' => null,
            ]);
        });

        $transaction->refresh();

        return $transaction;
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
        $this->check10MinTimeouts($transaction);

        DB::transaction(function () use ($transaction, $deliveryProofPath) {
            $locked = ProductTransaction::lockForUpdate()->findOrFail($transaction->id);

            if ($locked->status === TransactionStatusEnum::REFUND_PENDING) {
                throw new \InvalidArgumentException('Batas waktu pengantaran (SLA 2 jam) telah habis. Pesanan masuk antrean refund.');
            }

            if (!in_array($locked->status, [TransactionStatusEnum::PAID_TO_ADMIN, TransactionStatusEnum::DELIVERY_IN_PROGRESS], true)) {
                throw new \InvalidArgumentException('Status pesanan tidak berlaku untuk konfirmasi serah terima.');
            }

            $now = now();
            $locked->update([
                'status' => TransactionStatusEnum::DELIVERED,
                'delivery_proof' => $deliveryProofPath,
                'delivery_started_at' => $now,
                'delivered_at' => $now,
                'expires_at' => null,
            ]);
        });

        $transaction->refresh();

        return $transaction;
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
            $stockAlreadyRestored = in_array($transaction->status, [
                TransactionStatusEnum::CANCELLED,
                TransactionStatusEnum::CANCELLED_TIMEOUT,
                TransactionStatusEnum::REFUND_PENDING,
                TransactionStatusEnum::REFUNDED_TO_BUYER,
            ], true);

            // Restore product stock if not already restored
            if (!$stockAlreadyRestored) {
                $transaction->product?->increment('stock', $transaction->quantity);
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
        DB::transaction(function () use ($transaction, $cancelStatus, $adminNotes) {
            $locked = ProductTransaction::with('product')->lockForUpdate()->findOrFail($transaction->id);

            $terminalOrAlreadyRestored = [
                TransactionStatusEnum::COMPLETED,
                TransactionStatusEnum::DISBURSED_TO_SELLER,
                TransactionStatusEnum::REFUND_PENDING,
                TransactionStatusEnum::REFUNDED_TO_BUYER,
                TransactionStatusEnum::CANCELLED,
                TransactionStatusEnum::CANCELLED_TIMEOUT,
            ];

            if (in_array($locked->status, $terminalOrAlreadyRestored, true)) {
                return;
            }

            $isPaidToAdmin = in_array($locked->status, [
                TransactionStatusEnum::PAID_TO_ADMIN,
                TransactionStatusEnum::DELIVERY_IN_PROGRESS,
            ], true);

            // Restore stock once
            $locked->product?->increment('stock', $locked->quantity);

            $extraAttributes = [];
            if ($adminNotes !== null && trim($adminNotes) !== '') {
                $extraAttributes['admin_notes'] = trim($adminNotes);
            }

            // If money is with admin, transition to REFUND_PENDING
            if ($isPaidToAdmin) {
                $locked->update(array_merge([
                    'status' => TransactionStatusEnum::REFUND_PENDING,
                    'refund_requested_at' => now(),
                    'expires_at' => null,
                ], $extraAttributes));
            } else {
                $locked->update(array_merge([
                    'status' => $cancelStatus,
                    'expires_at' => null,
                ], $extraAttributes));
            }
        });

        $transaction->refresh();

        return $transaction;
    }

    /**
     * Auto Pengecekan Expiration menggunakan kolom database `expires_at` (atau fallback timestamp fase aktif)
     */
    public function check10MinTimeouts(ProductTransaction $transaction): ProductTransaction
    {
        if ($transaction->isExpired()) {
            if ($transaction->status === TransactionStatusEnum::PAID_TO_ADMIN) {
                return $this->cancelOrder($transaction, TransactionStatusEnum::REFUND_PENDING);
            }
            return $this->cancelOrder($transaction, TransactionStatusEnum::CANCELLED_TIMEOUT);
        }

        if ($transaction->expires_at === null && ($deadline = $transaction->effectiveExpiresAt()) !== null) {
            $transaction->update(['expires_at' => $deadline]);
            $transaction->refresh();
        }

        return $transaction;
    }

    /**
     * Sweep & proses seluruh transaksi aktif yang telah melewati batas waktu kadaluarsa.
     */
    public function sweepExpiredTransactions(?int $userId = null, ?int $shopId = null, ?int $productId = null): int
    {
        $now = now();
        $tenMinutesAgo = $now->copy()->subMinutes(10);
        $twoHoursAgo = $now->copy()->subHours(2);
        $timedStatusValues = array_map(
            static fn (TransactionStatusEnum $status): string => $status->value,
            ProductTransaction::timedStatuses()
        );

        $candidates = ProductTransaction::query()
            ->with('product')
            ->whereIn('status', $timedStatusValues)
            ->when($userId !== null, fn ($q) => $q->where('user_id', $userId))
            ->when($productId !== null, fn ($q) => $q->where('product_id', $productId))
            ->when($shopId !== null, fn ($q) => $q->whereHas('product', fn ($pq) => $pq->where('shop_id', $shopId)))
            ->where(function ($query) use ($now, $tenMinutesAgo, $twoHoursAgo) {
                $query->where('expires_at', '<=', $now)
                    ->orWhere(function ($legacyQuery) use ($tenMinutesAgo, $twoHoursAgo) {
                        $legacyQuery->whereNull('expires_at')
                            ->where(function ($statusQuery) use ($tenMinutesAgo, $twoHoursAgo) {
                                $statusQuery->where(function ($q) use ($tenMinutesAgo) {
                                    $q->whereIn('status', [
                                        TransactionStatusEnum::PENDING_SELLER_CONFIRMATION->value,
                                        TransactionStatusEnum::PENDING_PAYMENT->value,
                                    ])->where('created_at', '<=', $tenMinutesAgo);
                                })->orWhere(function ($q) use ($tenMinutesAgo) {
                                    $q->where('status', TransactionStatusEnum::SELLER_CONFIRMED->value)
                                        ->where(function ($ts) use ($tenMinutesAgo) {
                                            $ts->where('seller_confirmed_at', '<=', $tenMinutesAgo)
                                                ->orWhere(function ($fallback) use ($tenMinutesAgo) {
                                                    $fallback->whereNull('seller_confirmed_at')
                                                        ->where(function ($inner) use ($tenMinutesAgo) {
                                                            $inner->where('updated_at', '<=', $tenMinutesAgo)
                                                                ->orWhere(function ($created) use ($tenMinutesAgo) {
                                                                    $created->whereNull('updated_at')
                                                                        ->where('created_at', '<=', $tenMinutesAgo);
                                                                });
                                                        });
                                                });
                                        });
                                })->orWhere(function ($q) use ($twoHoursAgo) {
                                    $q->where('status', TransactionStatusEnum::PAID_TO_ADMIN->value)
                                        ->where(function ($ts) use ($twoHoursAgo) {
                                            $ts->where('paid_to_admin_at', '<=', $twoHoursAgo)
                                                ->orWhere(function ($fallback) use ($twoHoursAgo) {
                                                    $fallback->whereNull('paid_to_admin_at')
                                                        ->where(function ($inner) use ($twoHoursAgo) {
                                                            $inner->where('updated_at', '<=', $twoHoursAgo)
                                                                ->orWhere(function ($created) use ($twoHoursAgo) {
                                                                    $created->whereNull('updated_at')
                                                                        ->where('created_at', '<=', $twoHoursAgo);
                                                                });
                                                        });
                                                });
                                        });
                                });
                            });
                    });
            })
            ->get();

        $expiredCount = 0;

        foreach ($candidates as $tx) {
            $previousStatus = $tx->status;
            $this->check10MinTimeouts($tx);

            if ($tx->status !== $previousStatus) {
                $expiredCount++;
            }
        }

        return $expiredCount;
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
                    TransactionStatusEnum::REFUND_PENDING,
                    TransactionStatusEnum::REFUNDED_TO_BUYER,
                ], true);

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
