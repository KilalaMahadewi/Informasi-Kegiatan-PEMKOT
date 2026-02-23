<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->date('date');
            $table->string('time', 20)->nullable();
            $table->string('location')->nullable();
            $table->decimal('lat', 10, 8)->nullable();
            $table->decimal('lng', 11, 8)->nullable();
            $table->string('category', 50)->default('Umum');
            $table->string('image')->nullable();
            $table->enum('target_role', ['public', 'walikota', 'sekda'])->default('public');
            $table->enum('priority_level', ['umum', 'penting', 'strategis'])->default('umum');
            $table->boolean('send_notification')->default(false);
            $table->boolean('sync_calendar')->default(false);
            $table->enum('status', ['pending', 'verified'])->default('pending');
            $table->string('opd')->nullable();
            $table->boolean('is_official')->default(false);
            $table->timestamps();

            // Indexes for common queries
            $table->index('date');
            $table->index('target_role');
            $table->index('priority_level');
            $table->index('status');
            $table->index('category');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
