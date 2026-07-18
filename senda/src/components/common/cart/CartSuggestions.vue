<template>
  <div class="text-[#0f4c3a]">
    <div class="flex justify-between items-end mb-6 border-b border-gray-200/60 pb-4">
      <div>
        <h3 class="text-sm font-semibold tracking-wide text-gray-400 uppercase">
          Complete the Garden
        </h3>
        <p class="text-xs text-gray-500 font-light mt-0.5">
          Curated essentials for your new companions.
        </p>
      </div>
      <a
        href="#"
        class="text-xs font-semibold text-[#0f4c3a] hover:text-orange-600 transition underline underline-offset-4 whitespace-nowrap"
      >
        Shop All Accessories
      </a>
    </div>

    <!-- Danh sách lưới sản phẩm gợi ý -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-5">
      <div v-for="item in suggestions" :key="item.id" class="group cursor-pointer">
        <!-- Khung ảnh có nút thêm nhanh vào giỏ -->
        <div class="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-3">
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
          <button
            class="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white shadow-sm flex items-center justify-center text-sm transition transform active:scale-95"
          >
            🛒
          </button>
        </div>
        <!-- Tên và giá -->
        <h4 class="text-sm font-semibold truncate group-hover:text-orange-600 transition">
          {{ item.name }}
        </h4>
        <p class="text-xs font-bold text-gray-500 mt-0.5">{{ formatPrice(item.price) }}đ</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  suggestions: {
    type: Array,
    required: true,
  },
})

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
