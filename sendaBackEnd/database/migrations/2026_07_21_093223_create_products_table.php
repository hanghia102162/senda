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
        Schema::create('products', function (Blueprint $table) {
            $table->id();

            $table->foreignId('category_id')
                ->nullable()
                ->constrained('categories')
                ->nullOnDelete();

            $table->string('name');
            $table->string('slug')->unique();

            $table->string('scientific_name')->nullable();
            $table->string('sku', 50)->unique()->nullable();

            $table->decimal('price', 12, 2);
            $table->decimal('old_price', 12, 2)->nullable();

            $table->integer('stock')->default(0);

            $table->enum('light_requirement', [
                'Nắng gắt',
                'Bán râm',
                'Trong nhà'
            ])->nullable();

            $table->text('description')->nullable();
            $table->text('care_note')->nullable();
            $table->text('care_guide')->nullable();
            $table->text('shipping_policy')->nullable();

            $table->boolean('is_best_seller')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);

            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
