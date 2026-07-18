<template>
  <div class="bg-white rounded-2xl p-4 md:p-5 border border-gray-100 flex gap-4 items-center">
    <!-- Ảnh sản phẩm -->
    <div class="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
      <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
    </div>

    <!-- Thông tin & Số lượng -->
    <div class="flex-1 min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div>
        <h3 class="text-sm md:text-base font-semibold text-[#0f4c3a] truncate">{{ item.name }}</h3>
        <p class="text-xs text-gray-400 mt-0.5 font-light">{{ item.description }}</p>

        <!-- Bộ tăng giảm số lượng -->
        <div
          class="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1.5 w-max mt-3 border border-gray-100"
        >
          <button
            @click="$emit('update-quantity', item.id, item.quantity - 1)"
            :disabled="item.quantity <= 1"
            class="text-gray-400 hover:text-[#0f4c3a] text-sm font-bold disabled:opacity-30 transition px-1"
          >
            —
          </button>
          <span class="text-xs md:text-sm font-semibold text-[#0f4c3a] min-w-[16px] text-center">
            {{ item.quantity }}
          </span>
          <button
            @click="$emit('update-quantity', item.id, item.quantity + 1)"
            class="text-gray-400 hover:text-[#0f4c3a] text-sm font-bold transition px-1"
          >
            +
          </button>
        </div>
      </div>

      <!-- Giá tiền & Nút xóa -->
      <div
        class="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-2"
      >
        <button
          @click="$emit('remove-item', item.id)"
          class="text-gray-300 hover:text-red-500 transition text-sm md:order-last"
        >
          🗑️
        </button>
        <span class="text-sm font-semibold text-[#0f4c3a]">
          {{ formatPrice(item.price * item.quantity) }}đ
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
})

defineEmits(['update-quantity', 'remove-item'])

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
