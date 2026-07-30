<template>
  <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between hover:border-emerald-800/30 hover:shadow-md transition duration-300">
    <!-- Ảnh & Thông tin sản phẩm -->
    <div class="flex items-center gap-4 w-full sm:w-auto min-w-0">
      <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60 relative group">
        <img :src="item.image" :alt="item.name" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      </div>

      <div class="space-y-1 min-w-0 flex-1">
        <span class="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
          <Sparkles class="w-3 h-3 text-emerald-600" /> Cây Đã Chọn
        </span>
        <h3 class="text-sm sm:text-base font-bold text-slate-900 truncate">{{ item.name }}</h3>
        <p class="text-xs text-slate-500 font-normal leading-relaxed line-clamp-1">{{ item.description }}</p>
        <div class="text-xs font-bold text-emerald-950 sm:hidden pt-1">
          {{ formatPrice(item.price) }}đ / cây
        </div>
      </div>
    </div>

    <!-- Tăng giảm số lượng & Đơn giá & Nút xóa -->
    <div class="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
      <!-- Bộ tăng giảm số lượng -->
      <div class="flex items-center gap-2 bg-slate-100 rounded-full px-2.5 py-1 border border-slate-200/80">
        <button
          type="button"
          @click="$emit('update-quantity', item.id, item.quantity - 1)"
          :disabled="item.quantity <= 1"
          class="w-6 h-6 rounded-full bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center disabled:opacity-30 disabled:hover:bg-white transition cursor-pointer"
          title="Giảm số lượng"
        >
          <Minus class="w-3.5 h-3.5" />
        </button>

        <span class="text-xs sm:text-sm font-extrabold text-slate-900 min-w-[20px] text-center">
          {{ item.quantity }}
        </span>

        <button
          type="button"
          @click="$emit('update-quantity', item.id, item.quantity + 1)"
          class="w-6 h-6 rounded-full bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center transition cursor-pointer"
          title="Tăng số lượng"
        >
          <Plus class="w-3.5 h-3.5" />
        </button>
      </div>

      <!-- Thành tiền -->
      <div class="text-right">
        <div class="text-[10px] uppercase font-bold text-slate-400 hidden sm:block">Thành tiền</div>
        <div class="text-sm sm:text-base font-extrabold text-emerald-950">
          {{ formatPrice(item.price * item.quantity) }}đ
        </div>
      </div>

      <!-- Nút Xóa -->
      <button
        type="button"
        @click="$emit('remove-item', item.id)"
        class="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
        title="Xóa khỏi giỏ hàng"
      >
        <Trash2 class="w-4 h-4" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Minus, Plus, Trash2, Sparkles } from '@lucide/vue'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})

defineEmits(['update-quantity', 'remove-item'])

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)
</script>

