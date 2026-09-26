<?php

namespace App\Models;

use App\Enums\TransactionStatusEnum;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ProductTransaction extends Model
{
    use HasFactory, HasUuid;

    protected $fillable = [
        'user_id',
        'product_id',
        'quantity',
        'unit_price',
        'total_revenue',
        'status',
        'proof_file',
        'refund_proof',
        'delivery_proof',
        'disbursement_proof',
        'seller_confirmed_at',
        'paid_to_admin_at',
        'refund_requested_at',
        'refunded_at',
        'delivery_started_at',
        'delivered_at',
        'disbursed_at',
        'completed_at',
        'admin_notes',
    ];

    protected $appends = [
        'status_label',
        'payment_proof',
    ];

    public function getPaymentProofAttribute(): ?string
    {
        return $this->proof_file;
    }

    public function getStatusLabelAttribute(): string
    {
        if ($this->status instanceof TransactionStatusEnum) {
            return $this->status->getLabel();
        }

        return TransactionStatusEnum::tryFrom($this->status)?->getLabel() ?? (string) $this->status;
    }

    protected function casts(): array
    {
        return [
            'quantity' => 'integer',
            'unit_price' => 'integer',
            'total_revenue' => 'integer',
            'expires_at' => 'datetime',
            'seller_confirmed_at' => 'datetime',
            'paid_to_admin_at' => 'datetime',
            'refund_requested_at' => 'datetime',
            'refunded_at' => 'datetime',
            'delivery_started_at' => 'datetime',
            'delivered_at' => 'datetime',
            'disbursed_at' => 'datetime',
            'completed_at' => 'datetime',
            'status' => TransactionStatusEnum::class,
        ];
    }

    public function isExpired(): bool
    {
        if (!$this->expires_at) {
            return false;
        }
        return $this->expires_at->isPast();
    }

    public function isExpired10MinSellerConfirmation(): bool
    {
        return $this->isExpired();
    }

    public function isExpired10MinWargaPayment(): bool
    {
        return $this->isExpired();
    }

    public function isExpired2HourDelivery(): bool
    {
        return $this->isExpired();
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class)->withTrashed();
    }
}
