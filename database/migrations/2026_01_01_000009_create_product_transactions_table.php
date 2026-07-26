<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\TransactionStatusEnum;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_transactions', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('product_id')->constrained('products')->cascadeOnDelete();
            $table->integer('quantity');
            $table->unsignedBigInteger('unit_price');
            $table->unsignedBigInteger('total_revenue');
            $table->string('status')->default(TransactionStatusEnum::PENDING_SELLER_CONFIRMATION->value);
            
            // Proof Files
            $table->string('proof_file')->nullable();          // Struk transfer Warga ke Rekber Admin
            $table->string('refund_proof')->nullable();        // Struk refund Admin ke Warga
            $table->string('delivery_proof')->nullable();      // Foto pengantaran/resi Penjual
            $table->string('disbursement_proof')->nullable();  // Struk transfer Admin ke Penjual

            // Timestamps Timeline & Deadlines
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('seller_confirmed_at')->nullable();
            $table->timestamp('paid_to_admin_at')->nullable();
            $table->timestamp('refund_requested_at')->nullable();
            $table->timestamp('refunded_at')->nullable();
            $table->timestamp('delivery_started_at')->nullable();
            $table->timestamp('delivered_at')->nullable();
            $table->timestamp('disbursed_at')->nullable();
            $table->timestamp('completed_at')->nullable();

            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_transactions');
    }
};
