<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('subtitle')->nullable();
            $table->string('category'); // Tưới nước, Trộn đất, Nhân giống, Trừ bệnh
            $table->text('excerpt')->nullable();
            $table->string('image')->nullable();
            $table->integer('read_time')->default(5);
            $table->string('author_name')->default('Sen Đá Garden');
            $table->string('author_avatar')->nullable();
            $table->string('author_role')->default('Chuyên gia Sen Đá');
            $table->json('content_blocks')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};
