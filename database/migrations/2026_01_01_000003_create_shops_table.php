<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\PokjaTypeEnum;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shops', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('name');
            $table->string('owner_name');
            $table->string('pokja_category')->default(PokjaTypeEnum::POKJA_2->value);
            $table->text('address');
            $table->string('phone_number');
            $table->string('shop_image')->nullable();
            $table->boolean('is_verified')->default(true);
            $table->boolean('is_online')->default(true);
            $table->timestamp('last_active_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('shops');
    }
};
