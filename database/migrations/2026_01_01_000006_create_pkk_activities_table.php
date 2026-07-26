<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Enums\PokjaTypeEnum;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pkk_activities', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('pokja_type')->default(PokjaTypeEnum::UMUM->value);
            $table->string('title');
            $table->text('description');
            $table->string('location');
            $table->string('dusun_rt_rw');
            $table->dateTime('start_time');
            $table->dateTime('end_time');
            $table->string('cover_image')->nullable();
            $table->foreignId('created_user_id')->constrained('users')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pkk_activities');
    }
};
