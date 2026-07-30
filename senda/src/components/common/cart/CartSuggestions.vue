<template>
  <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
    <div class="flex items-center justify-between border-b border-slate-100 pb-4">
      <div>
        <h3 class="text-xs font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
          <Sparkles class="w-4 h-4 text-amber-500" />
          <span>Sản Phẩm Gợi Ý Mua Kèm</span>
        </h3>
        <p class="text-xs text-slate-500 font-normal mt-0.5">
          Phụ kiện và chậu trồng chuyên dụng cho cây sen đá của bạn.
        </p>
      </div>
      <router-link
        to="/store"
        class="text-xs font-bold text-emerald-800 hover:text-emerald-900 transition flex items-center gap-1"
      >
        <span>Xem tất cả</span>
        <ArrowRight class="w-3.5 h-3.5" />
      </router-link>
    </div>

    <!-- Suggested Products Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <div
        v-for="item in suggestions"
        :key="item.id"
        class="bg-slate-50/60 border border-slate-200/60 rounded-2xl p-3 sm:p-4 hover:bg-white hover:border-emerald-800/40 hover:shadow-lg transition duration-300 group flex flex-col justify-between"
      >
        <!-- Product Thumbnail with Quick Add Button -->
        <div class="relative aspect-square rounded-xl overflow-hidden bg-slate-100 mb-3">
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <button
            type="button"
            @click="$emit('add-suggestion', item)"
            class="absolute bottom-2 right-2 p-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white shadow-md transition transform active:scale-95 cursor-pointer flex items-center gap-1 text-[11px] font-bold"
            title="Thêm nhanh vào giỏ"
          >
            <Plus class="w-3.5 h-3.5" />
            <span class="hidden sm:inline">Thêm</span>
          </button>
        </div>

        <!-- Name & Price -->
        <div class="space-y-1">
          <h4 class="text-xs sm:text-sm font-bold text-slate-900 truncate group-hover:text-emerald-800 transition">
            {{ item.name }}
          </h4>
          <p class="text-xs font-extrabold text-emerald-950">{{ formatPrice(item.price) }}đ</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sparkles, ArrowRight, Plus } from '@lucide/vue'

defineProps({
  suggestions: {
    type: Array as () => any[],
    required: true,
  },
})

defineEmits(['add-suggestion'])

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)
</script>

