<template>
  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 w-64 bg-[#0f4c3a] text-white transition-transform duration-300 md:relative md:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full'
    ]"
  >
    <!-- Logo -->
    <div class="flex h-20 items-center justify-between px-6 border-b border-white/10">
      <RouterLink to="/admin/dashboard" class="flex items-center gap-3">
        <span class="text-2xl font-bold tracking-wider">SEN ĐÁ <span class="text-[#fca34d]">PRO</span></span>
      </RouterLink>
      <button @click="$emit('close')" class="md:hidden text-gray-300 hover:text-white">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- User Profile -->
    <div class="px-6 py-6 border-b border-white/10 flex items-center gap-4">
      <div class="w-12 h-12 rounded-full overflow-hidden border-2 border-[#fca34d]">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" alt="Admin" class="w-full h-full object-cover" />
      </div>
      <div>
        <h3 class="font-bold text-sm">Lê Minh Anh</h3>
        <p class="text-xs text-emerald-200">Quản trị viên</p>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="p-4 space-y-1.5">
      <p class="px-3 text-[10px] font-bold uppercase tracking-widest text-emerald-300/60 mb-2 mt-4">Quản lý chung</p>
      <RouterLink
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
        :class="
          route.path.startsWith(item.path)
            ? 'bg-white/10 text-[#fca34d]'
            : 'text-emerald-100 hover:bg-white/5 hover:text-white'
        "
      >
        <span class="text-lg">{{ item.icon }}</span>
        {{ item.name }}
      </RouterLink>
    </nav>
  </aside>

  <!-- Overlay cho mobile -->
  <div
    v-if="isOpen"
    @click="$emit('close')"
    class="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
  ></div>
</template>

<script setup>
import { useRoute } from 'vue-router'

defineProps({
  isOpen: Boolean
})
defineEmits(['close'])

const route = useRoute()

const menuItems = [
  { name: 'Tổng quan', path: '/admin/dashboard', icon: '📊' },
  { name: 'Khách hàng', path: '/admin/users', icon: '👥' },
  { name: 'Đơn hàng', path: '/admin/orders', icon: '📦' },
  { name: 'Sản phẩm', path: '/admin/products', icon: '🪴' },
  { name: 'Danh mục', path: '/admin/categories', icon: '📁' },
  { name: 'Khuyến mãi', path: '/admin/coupons', icon: '🎟️' },
  { name: 'Đánh giá', path: '/admin/reviews', icon: '⭐' },
  { name: 'Bài viết', path: '/admin/blog', icon: '✍️' },
]
</script>
