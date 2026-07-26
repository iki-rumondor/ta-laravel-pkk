<?php

namespace App\Enums;

enum TransactionStatusEnum: string {
    // Streamlined 3-Step Flow Cases
    case PENDING_PAYMENT = 'pending_payment';                         // Step 1: Warga checkout, 15 min timer to upload payment proof
    case PAYMENT_SUBMITTED = 'payment_submitted';                     // Step 1: Warga uploaded payment proof, waiting for Admin verification
    case PAID_TO_ADMIN = 'paid_to_admin';                             // Step 2: Admin verified payment, ready for seller delivery
    case DELIVERY_IN_PROGRESS = 'delivery_in_progress';               // Step 2: Seller is delivering the product
    case DELIVERED = 'delivered';                                     // Step 3: Order delivered & received by buyer, waiting for disbursement
    case DISBURSED_TO_SELLER = 'disbursed_to_seller';                 // Step 3: Admin disbursed funds to seller
    case COMPLETED = 'completed';                                     // Transaction Completed
    case REFUND_PENDING = 'refund_pending';                           // Seller SLA timeout / Cancelled after payment, Admin needs to refund buyer
    case REFUNDED_TO_BUYER = 'refunded_to_buyer';                     // Admin refunded buyer
    case CANCELLED_TIMEOUT = 'cancelled_timeout';                     // Cancelled due to 15 min payment timeout
    case CANCELLED = 'cancelled';                                     // Cancelled manually

    // Backward-compatible legacy cases for old seed data
    case PENDING_SELLER_CONFIRMATION = 'pending_seller_confirmation';
    case SELLER_CONFIRMED = 'seller_confirmed';

    /**
     * Return Indonesian human-readable label for transaction status.
     */
    public function getLabel(): string {
        return match ($this) {
            self::PENDING_PAYMENT, self::SELLER_CONFIRMED => 'Menunggu Pembayaran Warga',
            self::PAYMENT_SUBMITTED => 'Menunggu Verifikasi Admin',
            self::PAID_TO_ADMIN => 'Pesanan Diproses / Siap Diantar',
            self::DELIVERY_IN_PROGRESS => 'Sedang Diantar Penjual',
            self::DELIVERED => 'Diterima (Perlu Pencairan)',
            self::DISBURSED_TO_SELLER => 'Dana Dicairkan ke Penjual',
            self::COMPLETED => 'Transaksi Selesai',
            self::REFUND_PENDING => 'Perlu Refund Admin Desa',
            self::REFUNDED_TO_BUYER => 'Dana Dikembalikan (Refund)',
            self::CANCELLED_TIMEOUT => 'Dibatalkan Otomatis (Timeout)',
            self::CANCELLED => 'Dibatalkan',
            self::PENDING_SELLER_CONFIRMATION => 'Menunggu Konfirmasi Stok Penjual',
        };
    }

    public function label(): string {
        return $this->getLabel();
    }
}
