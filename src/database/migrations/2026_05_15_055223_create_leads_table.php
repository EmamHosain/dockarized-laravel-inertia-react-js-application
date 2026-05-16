<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->foreignId('search_id')->nullable();

            // Core info
            $table->string('business_name');
            $table->text('address')->nullable();
            $table->string('phone')->nullable();
            $table->string('website')->nullable();

            // Ratings
            $table->decimal('rating', 2, 1)->nullable();
            $table->integer('reviews_count')->nullable();

            // Location
            $table->string('latitude')->nullable();
            $table->string('longitude')->nullable();

            // Business type
            $table->string('type')->nullable();

            // Unique IDs (VERY IMPORTANT)
            $table->string('place_id')->nullable();
            $table->string('provider_id')->nullable();

            // Media
            $table->text('thumbnail')->nullable();
            $table->text('thumbnail_large')->nullable();

            // Metadata
            $table->integer('position')->nullable();
            $table->string('source')->default('serpapi');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
