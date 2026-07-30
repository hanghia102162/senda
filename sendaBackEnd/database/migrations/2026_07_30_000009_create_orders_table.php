<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_code')->unique();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('recipient_name');
            $table->string('phone');
            $table->string('city');
            $table->string('district');
            $table->string('ward');
            $table->string('street');
            $table->text('notes')->nullable();
            $table->string('payment_method')->default('QR'); // QR, COD, CARD
            $table->string('payment_status')->default('pending'); // pending, paid
            $table->string('order_status')->default('pending'); // pending, processing, shipping, completed, cancelled
            $table->unsignedBigInteger('subtotal')->default(0);
            $table->unsignedBigInteger('shipping_fee')->default(0);
            $table->unsignedBigInteger('env_fee')->default(15000);
            $table->unsignedBigInteger('discount')->default(0);
            $table->unsignedBigInteger('final_total')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
