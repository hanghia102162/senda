<template>
  <div
    class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 group cursor-pointer flex flex-col h-full border border-gray-100"
  >
    <!-- Khu vực ảnh sản phẩm -->
    <div class="relative overflow-hidden aspect-square bg-[#f4f6f4]">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
      />
      <!-- Badge Nhãn đính kèm (Mới / Giảm giá) -->
      <span
        v-if="product.isNew"
        class="absolute top-3 left-3 bg-[#a37c5c] text-white text-[10px] uppercase font-bold px-2.5 py-1 rounded-md tracking-wider"
      >
        Mới
      </span>
      <span
        v-if="product.discount"
        class="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md"
      >
        -{{ product.discount }}%
      </span>
    </div>

    <!-- Thông tin sản phẩm bên dưới -->
    <div class="p-4 flex flex-col flex-1 justify-between">
      <div>
        <div class="flex justify-between items-start gap-2 mb-2">
          <h3
            class="text-base font-semibold text-[#0f4c3a] group-hover:text-orange-600 transition line-clamp-2"
          >
            {{ product.name }}
          </h3>
          <div class="text-right whitespace-nowrap">
            <span class="text-sm font-bold text-[#a37c5c]">{{ formatPrice(product.price) }}đ</span>
            <p v-if="product.oldPrice" class="text-xs text-gray-400 line-through mt-0.5">
              {{ formatPrice(product.oldPrice) }}đ
            </p>
          </div>
        </div>
      </div>

      <!-- Đặc tính phụ (Ví dụ: Ánh sáng) -->
      <div class="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
        <span class="opacity-70">☀️</span>
        <span>{{ product.light }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const formatPrice = (value) => {
  return new Intl.NumberFormat('vi-VN').format(value)
}
</script>
