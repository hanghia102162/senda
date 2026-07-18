<template>
  <header
    class="w-full bg-[#F7F8F2] border border-gray-200 rounded-2xl shadow-sm px-8 py-4 z-100 sticky top-0"
  >
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Logo -->
      <div class="flex items-center gap-4">
        <button @click="toggleMenu">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-7 h-7 text-[#156B4D]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <RouterLink to="/" class="text-4xl font-semibold text-[#156B4D]">
          Sen Đá Hải Phòng
        </RouterLink>
      </div>

      <!-- Menu -->
      <nav class="hidden md:flex items-center gap-8">
        <RouterLink
          to="/"
          class="px-2 py-2 rounded-full transition-all"
          :class="
            route.path === '/' ? 'bg-[#2D7B57] text-white' : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Trang chủ
        </RouterLink>

        <RouterLink
          to="/store"
          class="font-medium text-gray-700 px-2 py-2 rounded-full transition-all"
          :class="
            route.path === '/store'
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cửa hàng
        </RouterLink>

        <RouterLink
          to="/blog"
          class="font-medium text-gray-700 px-2 py-2 rounded-full transition-all"
          :class="
            route.path === '/blog'
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cẩm nang
        </RouterLink>

        <RouterLink
          to="/ProfileView"
          class="font-medium text-gray-700 px-2 py-2 rounded-full transition-all"
          :class="
            route.path === '/ProfileView'
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cá nhân
        </RouterLink>
      </nav>

      <!-- Cart -->
      <RouterLink to="/CartView">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-7 h-7 text-[#156B4D]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2 4h13"
          />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
      </RouterLink>
    </div>
  </header>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const toggleMenu = () => {
  console.log('Menu')
}
</script>
