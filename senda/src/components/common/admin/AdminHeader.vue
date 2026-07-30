<template>
  <header class="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-30">
    <!-- Nút mở menu trên mobile -->
    <div class="flex items-center gap-4">
      <button @click="$emit('open-menu')" class="md:hidden text-gray-500 hover:text-[#0f4c3a] transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <!-- Thanh tìm kiếm -->
      <div class="hidden sm:flex items-center bg-[#f7f7ef] rounded-full px-4 py-2 border border-gray-200 focus-within:border-[#0f4c3a] transition-colors w-64 lg:w-96">
        <span class="text-gray-400 mr-2">🔍</span>
        <input
          type="text"
          placeholder="Tìm kiếm đơn hàng, sản phẩm..."
          class="bg-transparent border-none outline-none text-sm w-full text-[#0f4c3a] placeholder-gray-400"
        />
      </div>
    </div>

    <!-- Công cụ bên phải -->
    <div class="flex items-center gap-4 sm:gap-6">
      <!-- Thông báo -->
      <button class="relative text-gray-400 hover:text-[#0f4c3a] transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
      </button>

      <!-- Nút xem trang chủ -->
      <RouterLink to="/" target="_blank" class="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#0f4c3a] bg-[#f7f7ef] px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
        <span>🌐</span> Xem Website
      </RouterLink>

      <div class="w-px h-6 bg-gray-200 hidden sm:block"></div>

      <!-- Đăng xuất -->
      <button class="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors flex items-center gap-2">
        <span class="hidden sm:inline">Đăng xuất</span>
        <span>🚪</span>
      </button>
    </div>
  </header>
</template>

<script setup>
defineEmits(['open-menu'])
</script>
