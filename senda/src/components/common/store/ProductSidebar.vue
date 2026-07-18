<template>
  <div class="space-y-8 text-[#0f4c3a] border-r shadow p-2 rounded-[15px]">
    <h2 class="text-xl font-bold tracking-wide border-b border-gray-200 pb-3">Bộ lọc</h2>

    <!-- 1. Bộ lọc Danh mục -->
    <div>
      <h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Danh mục</h3>
      <div class="space-y-3">
        <label
          v-for="cat in categories"
          :key="cat.id"
          class="flex items-center gap-3 text-sm font-medium cursor-pointer group"
        >
          <input
            type="checkbox"
            v-model="selectedCategories"
            :value="cat.id"
            class="w-4 h-4 rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a] cursor-pointer"
          />
          <span class="group-hover:text-orange-600 transition">{{ cat.name }}</span>
        </label>
      </div>
    </div>

    <!-- 2. Bộ lọc Khoảng giá -->
    <div>
      <h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Khoảng giá</h3>
      <input
        type="range"
        min="0"
        max="500000"
        step="10000"
        v-model="priceRange"
        class="w-full accent-[#0f4c3a] cursor-pointer"
      />
      <div class="flex justify-between items-center text-xs text-gray-500 mt-2 font-medium">
        <span>0đ</span>
        <span class="text-sm font-semibold text-[#0f4c3a]">{{ formatPrice(priceRange) }}đ</span>
      </div>
    </div>

    <!-- 3. Bộ lọc Ánh sáng -->
    <div>
      <h3 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Ánh sáng</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="light in lightOptions"
          :key="light"
          @click="selectedLight = light"
          :class="[
            'px-4 py-2 text-xs font-medium rounded-full border transition duration-200',
            selectedLight === light
              ? 'bg-[#0f4c3a] border-[#0f4c3a] text-white'
              : 'bg-white border-gray-200 text-[#0f4c3a] hover:border-[#0f4c3a]',
          ]"
        >
          {{ light }}
        </button>
      </div>
    </div>

    <!-- 4. Banner Khuyến mãi nhỏ phía dưới bộ lọc -->
    <div
      class="bg-[#f2f6f3] p-6 rounded-2xl border border-emerald-900/5 relative overflow-hidden mt-6"
    >
      <p class="text-xs font-bold text-[#a37c5c] uppercase tracking-wider mb-1">Ưu đãi tháng 10</p>
      <h4 class="text-lg font-bold text-[#0f4c3a] leading-snug mb-2">Combo Khởi Đầu</h4>
      <p class="text-xs text-gray-500 font-light leading-relaxed mb-5">
        Chỉ từ 199k cho 5 loại sen đá cơ bản.
      </p>
      <a
        href="#"
        class="text-xs font-bold text-[#0f4c3a] inline-flex items-center gap-2 group hover:text-orange-600 transition"
      >
        XEM NGAY
        <span class="transform group-hover:translate-x-1 transition duration-200">→</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const categories = [
  { id: 'vien-do', name: 'Sen đá viền đỏ' },
  { id: 'mong-rong', name: 'Sen đá móng rồng' },
  { id: 'xuong-rong', name: 'Xương rồng mini' },
  { id: 'thach-lan', name: 'Sen đá thạch lan' },
]
const lightOptions = ['Nắng gắt', 'Bán râm', 'Trong nhà']

const selectedCategories = ref(['mong-rong']) // Check mặc định như trong hình
const priceRange = ref(250000)
const selectedLight = ref('Bán râm')

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
