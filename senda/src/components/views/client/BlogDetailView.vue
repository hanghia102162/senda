<template>
  <div class="bg-[#fdfdfa] min-h-screen font-sans">
    <!-- Thanh điều hướng Header mẫu (Giữ đúng cấu trúc ảnh) -->
    <header
      class="max-w-7xl mx-auto px-6 md:px-12 py-5 flex justify-between items-center text-[#0f4c3a] border-b border-gray-100/60"
    >
      <div class="flex items-center gap-6">
        <span class="font-bold tracking-wider text-sm md:text-base">Sen Đá Garden</span>
        <input
          type="text"
          placeholder="Search..."
          class="hidden md:block bg-gray-50 border border-gray-100 text-xs px-3 py-1.5 rounded-lg w-48 focus:outline-none"
        />
      </div>
      <nav class="flex items-center gap-5 text-xs font-medium">
        <a href="#" class="text-gray-400 hover:text-[#0f4c3a]">Trang chủ</a>
        <a href="#" class="text-[#0f4c3a] font-bold border-b border-[#0f4c3a] pb-1">Cẩm nang</a>
        <a href="#" class="text-gray-400 hover:text-[#0f4c3a]">Cửa hàng</a>
      </nav>
    </header>

    <!-- Khối Nội Dung Bài Viết Chính -->
    <main class="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
      <!-- 1. Header Tiêu đề bài viết -->
      <BlogHeader />

      <!-- 2. Giao diện Grid hai cột (Thân bài viết & Sidebar) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mt-8">
        <!-- Cột bên trái: Nội dung (Chiếm 2 phần) -->
        <div class="lg:col-span-2">
          <BlogContent />
        </div>

        <!-- Cột bên phải: Thanh bên (Chiếm 1 phần) -->
        <div class="lg:col-span-1">
          <BlogSidebar />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import BlogHeader from '@/components/common/blog/BlogHeader.vue'
import BlogContent from '@/components/common/blog/BlogContent.vue'
import BlogSidebar from '@/components/common/blog/BlogSidebar.vue'
</script>
