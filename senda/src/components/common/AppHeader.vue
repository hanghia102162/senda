<template>
  <header
    class="w-full bg-[#F7F8F2] border-b md:border border-gray-200 md:rounded-2xl shadow-sm px-4 md:px-8 py-4 z-50 sticky top-0 md:mt-2"
  >
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <!-- Hamburger Menu (Mobile) & Logo -->
      <div class="flex items-center gap-4">
        <button @click="toggleMenu" class="md:hidden">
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

        <RouterLink to="/" class="text-2xl md:text-4xl font-semibold text-[#156B4D]">
          Sen Đá Hải Phòng
        </RouterLink>
      </div>

      <!-- Menu Desktop -->
      <nav class="hidden md:flex items-center gap-8">
        <RouterLink
          to="/"
          class="px-3 py-2 rounded-full transition-all text-sm font-semibold"
          :class="
            route.path === '/' ? 'bg-[#2D7B57] text-white' : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Trang chủ
        </RouterLink>

        <RouterLink
          to="/store"
          class="px-3 py-2 rounded-full transition-all text-sm font-semibold"
          :class="
            route.path.startsWith('/store')
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cửa hàng
        </RouterLink>

        <RouterLink
          to="/blog"
          class="px-3 py-2 rounded-full transition-all text-sm font-semibold"
          :class="
            route.path.startsWith('/blog')
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cẩm nang
        </RouterLink>

        <RouterLink
          to="/profile"
          class="px-3 py-2 rounded-full transition-all text-sm font-semibold"
          :class="
            route.path.startsWith('/profile')
              ? 'bg-[#2D7B57] text-white'
              : 'text-gray-700 hover:text-[#2D7B57]'
          "
        >
          Cá nhân
        </RouterLink>
      </nav>

      <!-- Cart -->
      <RouterLink to="/cart" class="relative group">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-7 h-7 text-[#156B4D] group-hover:text-[#2D7B57] transition"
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

    <!-- Mobile Menu Overlay -->
    <div
      v-if="isMenuOpen"
      class="fixed inset-0 bg-[#F7F8F2] z-40 flex flex-col md:hidden pt-20 px-6 space-y-6"
    >
      <button @click="toggleMenu" class="absolute top-6 right-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-[#156B4D]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <RouterLink
        to="/"
        @click="isMenuOpen = false"
        class="text-xl font-bold text-gray-800 border-b border-gray-200 pb-4"
        :class="route.path === '/' ? 'text-[#2D7B57]' : ''"
      >
        Trang chủ
      </RouterLink>

      <RouterLink
        to="/store"
        @click="isMenuOpen = false"
        class="text-xl font-bold text-gray-800 border-b border-gray-200 pb-4"
        :class="route.path.startsWith('/store') ? 'text-[#2D7B57]' : ''"
      >
        Cửa hàng
      </RouterLink>

      <RouterLink
        to="/blog"
        @click="isMenuOpen = false"
        class="text-xl font-bold text-gray-800 border-b border-gray-200 pb-4"
        :class="route.path.startsWith('/blog') ? 'text-[#2D7B57]' : ''"
      >
        Cẩm nang
      </RouterLink>

      <RouterLink
        to="/profile"
        @click="isMenuOpen = false"
        class="text-xl font-bold text-gray-800 border-b border-gray-200 pb-4"
        :class="route.path.startsWith('/profile') ? 'text-[#2D7B57]' : ''"
      >
        Cá nhân
      </RouterLink>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>
