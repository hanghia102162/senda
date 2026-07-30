<template>
  <div class="space-y-6 text-slate-800 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
    <!-- Filter Header -->
    <div class="flex items-center justify-between border-b border-slate-100 pb-4">
      <div class="flex items-center gap-2 text-slate-900">
        <Filter class="w-5 h-5 text-emerald-800" />
        <h2 class="text-lg font-extrabold tracking-tight">Bộ Lọc Tìm Kiếm</h2>
      </div>
      <button
        v-if="hasActiveFilters"
        type="button"
        @click="resetAllFilters"
        class="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 transition cursor-pointer"
        title="Xóa tất cả bộ lọc"
      >
        <RotateCcw class="w-3.5 h-3.5" />
        <span>Đặt lại</span>
      </button>
    </div>

    <!-- 1. Bộ lọc Danh mục -->
    <div>
      <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5 flex items-center gap-1.5">
        <Tag class="w-3.5 h-3.5" />
        <span>Danh mục sản phẩm</span>
      </h3>
      <div class="space-y-2.5">
        <label
          v-for="cat in categories"
          :key="cat.id"
          class="flex items-center gap-3 text-xs sm:text-sm font-medium cursor-pointer group text-slate-700 hover:text-emerald-800 transition"
        >
          <input
            type="checkbox"
            :value="cat.id"
            :checked="selectedCategories.includes(cat.id)"
            @change="toggleCategory(cat.id)"
            class="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-600 accent-emerald-800 cursor-pointer"
          />
          <span class="group-hover:translate-x-0.5 transition-transform">{{ cat.name }}</span>
        </label>
      </div>
    </div>

    <hr class="border-slate-100" />

    <!-- 2. Bộ lọc Khoảng giá -->
    <div>
      <div class="flex items-center justify-between mb-3.5">
        <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <SlidersHorizontal class="w-3.5 h-3.5" />
          <span>Mức giá tối đa</span>
        </h3>
        <span class="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-900/10 px-2.5 py-1 rounded-lg">
          {{ formatPrice(priceRange) }}đ
        </span>
      </div>
      <input
        type="range"
        min="30000"
        max="500000"
        step="10000"
        :value="priceRange"
        @input="$emit('update:priceRange', Number(($event.target as HTMLInputElement).value))"
        class="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-100 rounded-lg appearance-none"
      />
      <div class="flex justify-between items-center text-[11px] text-slate-400 mt-2 font-medium">
        <span>30.000đ</span>
        <span>500.000đ</span>
      </div>
    </div>

    <hr class="border-slate-100" />

    <!-- 3. Bộ lọc Ánh sáng -->
    <div>
      <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5 flex items-center gap-1.5">
        <Sun class="w-3.5 h-3.5" />
        <span>Nhu cầu ánh sáng</span>
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          v-for="light in lightOptions"
          :key="light"
          @click="toggleLight(light)"
          :class="[
            'px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all duration-200 cursor-pointer',
            selectedLight === light
              ? 'bg-emerald-800 border-emerald-800 text-white shadow-xs'
              : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-800/40 hover:bg-white',
          ]"
        >
          {{ light }}
        </button>
      </div>
    </div>

    <hr class="border-slate-100" />

    <!-- 4. Bộ lọc Bán chạy -->
    <div>
      <label class="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer group">
        <input
          type="checkbox"
          :checked="isBestSeller"
          @change="$emit('update:isBestSeller', ($event.target as HTMLInputElement).checked)"
          class="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-600 accent-emerald-800 cursor-pointer"
        />
        <span class="group-hover:text-emerald-800 transition flex items-center gap-1.5">
          <Flame class="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>Chỉ hiện sản phẩm Hot / Bán chạy</span>
        </span>
      </label>
    </div>

    <!-- 5. Banner Khuyến mãi -->
    <div
      class="bg-gradient-to-br from-emerald-900 to-teal-950 p-5 rounded-2xl text-white shadow-md relative overflow-hidden mt-6 group cursor-pointer"
    >
      <div class="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"></div>
      <div class="relative z-10 space-y-2">
        <span class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-xs">
          <Sparkles class="w-3 h-3" /> Combo Ưu Đãi
        </span>
        <h4 class="text-base font-extrabold text-white leading-snug">Bộ Khởi Đầu Yêu Sen Đá</h4>
        <p class="text-xs text-emerald-100/80 font-normal leading-relaxed">
          Sở hữu ngay 5 mẫu sen đá phổ biến dễ chăm kèm phân bón hữu cơ.
        </p>
        <button
          type="button"
          class="mt-3 text-xs font-bold text-emerald-950 bg-emerald-300 hover:bg-emerald-200 px-3.5 py-2 rounded-xl inline-flex items-center gap-2 transition cursor-pointer"
        >
          <span>Khám Phá ngay</span>
          <span class="transform group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Filter, RotateCcw, Tag, SlidersHorizontal, Sun, Flame, Sparkles } from '@lucide/vue'

const props = defineProps({
  selectedCategories: { type: Array as () => number[], default: () => [] },
  priceRange: { type: Number, default: 500000 },
  selectedLight: { type: String, default: '' },
  isBestSeller: { type: Boolean, default: false },
})

const emit = defineEmits([
  'update:selectedCategories',
  'update:priceRange',
  'update:selectedLight',
  'update:isBestSeller',
  'reset',
])

const categories = [
  { id: 1, name: 'Echeveria (Sen hoa hồng)', slug: 'echeveria' },
  { id: 2, name: 'Haworthia (Móng rồng, Bánh bao)', slug: 'haworthia' },
  { id: 3, name: 'Xương rồng mini', slug: 'xuong-rong-mini' },
  { id: 4, name: 'Sen đá Hàn Quốc', slug: 'sen-da-han-quoc' },
  { id: 5, name: 'Phụ kiện & Đất trồng', slug: 'phu-kien-cham-soc' },
]

const lightOptions = ['Tất cả', 'Nắng gắt', 'Bán râm', 'Trong nhà']

const hasActiveFilters = computed(() => {
  return (
    props.selectedCategories.length > 0 ||
    props.priceRange < 500000 ||
    (props.selectedLight && props.selectedLight !== 'Tất cả') ||
    props.isBestSeller
  )
})

const toggleCategory = (catId: number) => {
  const current = [...props.selectedCategories]
  const index = current.indexOf(catId)
  if (index > -1) {
    current.splice(index, 1)
  } else {
    current.push(catId)
  }
  emit('update:selectedCategories', current)
}

const toggleLight = (light: string) => {
  if (light === 'Tất cả' || props.selectedLight === light) {
    emit('update:selectedLight', '')
  } else {
    emit('update:selectedLight', light)
  }
}

const resetAllFilters = () => {
  emit('reset')
}

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)
</script>

