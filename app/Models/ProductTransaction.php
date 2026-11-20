<?php

namespace App\Models;

use App\Enums\TransactionStatusEnum;
use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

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
        'expires_at',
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

    /**
     * Statuses that carry an automatic expiration / SLA deadline.
     *
     * @return array<TransactionStatusEnum>
     */
    public static function timedStatuses(): array
    {
        return [
            TransactionStatusEnum::PENDING_SELLER_CONFIRMATION,
            TransactionStatusEnum::PENDING_PAYMENT,
            TransactionStatusEnum::SELLER_CONFIRMED,
            TransactionStatusEnum::PAID_TO_ADMIN,
        ];
    }

    /**
     * Resolve the effective expiration timestamp, falling back to phase timestamps for legacy rows.
     */
    public function effectiveExpiresAt(): ?Carbon
    {
        $status = $this->status instanceof TransactionStatusEnum
            ? $this->status
            : TransactionStatusEnum::tryFrom((string) $this->status);

        if (!$status || !in_array($status, self::timedStatuses(), true)) {
            return null;
        }

        if ($this->expires_at !== null) {
            return $this->expires_at;
        }

        return match ($status) {
            TransactionStatusEnum::PENDING_SELLER_CONFIRMATION,
            TransactionStatusEnum::PENDING_PAYMENT => $this->created_at?->copy()->addMinutes(10),
            TransactionStatusEnum::SELLER_CONFIRMED => ($this->seller_confirmed_at ?? $this->updated_at ?? $this->created_at)?->copy()->addMinutes(10),
            TransactionStatusEnum::PAID_TO_ADMIN => ($this->paid_to_admin_at ?? $this->updated_at ?? $this->created_at)?->copy()->addHours(2),
            default => null,
        };
    }

    public function isExpired(): bool
    {
        $deadline = $this->effectiveExpiresAt();

        if ($deadline === null) {
            return false;
        }

        return $deadline->lessThanOrEqualTo(now());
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
