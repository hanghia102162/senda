<template>
  <div class="text-[#0f4c3a] space-y-6">
    <!-- Nhãn Best Seller -->
    <div class="flex items-center gap-1.5">
      <span
        class="bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1"
      >
        ★ BEST SELLER
      </span>
    </div>

    <!-- Tiêu đề & Tên khoa học -->
    <div>
      <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight">{{ product.name }}</h1>
      <p class="text-xs md:text-sm text-gray-400 italic mt-1 font-serif">
        {{ product.scientificName }}
      </p>
    </div>

    <!-- Giá cả -->
    <div class="flex items-baseline gap-3">
      <span class="text-2xl font-bold text-emerald-800">{{ formatPrice(product.price) }}đ</span>
      <span v-if="product.oldPrice" class="text-sm text-gray-300 line-through font-light">
        {{ formatPrice(product.oldPrice) }}đ
      </span>
    </div>

    <!-- Khối Đặc Tính Thực Vật (The Botanical Essentials) -->
    <div class="space-y-2.5 pt-2">
      <h3 class="text-[11px] font-bold uppercase tracking-widest text-gray-400">
        The Botanical Essentials
      </h3>
      <div class="grid grid-cols-3 gap-2.5">
        <div
          v-for="(ess, i) in product.essentials"
          :key="i"
          class="bg-gray-50/60 border border-gray-100 rounded-xl p-3 text-center space-y-1"
        >
          <div class="text-base">{{ ess.icon }}</div>
          <p class="text-[10px] font-bold uppercase tracking-wide text-gray-400">{{ ess.label }}</p>
        </div>
      </div>
    </div>

    <!-- Mô tả ngắn -->
    <p class="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
      {{ product.description }}
    </p>

    <!-- Khối Lưu ý (Care Note) -->
    <div
      class="bg-emerald-50/40 border-l-4 border-emerald-700 p-4 rounded-r-xl text-xs text-slate-600 leading-relaxed"
    >
      <strong>Care Note:</strong> {{ product.careNote }}
    </div>

    <!-- Bộ tăng giảm số lượng & Số lượng kho -->
    <div class="flex items-center gap-4 pt-2">
      <div class="flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5">
        <button
          @click="quantity > 1 ? quantity-- : null"
          class="text-gray-400 hover:text-[#0f4c3a] px-2 font-bold text-sm"
        >
          —
        </button>
        <span class="text-xs font-semibold px-2 min-w-[24px] text-center">{{ quantity }}</span>
        <button
          @click="quantity++"
          class="text-gray-400 hover:text-[#0f4c3a] px-2 font-bold text-sm"
        >
          +
        </button>
      </div>
      <span class="text-[11px] text-gray-400 font-light">{{ product.stock }} items in stock</span>
    </div>

    <!-- Các nút hành động mua hàng -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      <button
        class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl shadow-xs transition flex items-center justify-center gap-2"
      >
        🛒 Add To Cart
      </button>
      <button
        class="bg-[#8c5212] hover:bg-[#73430e] text-white text-xs font-bold uppercase tracking-wider py-4 rounded-xl shadow-xs transition"
      >
        Buy Now
      </button>
    </div>

    <!-- Khối Accordion Dropdowns thông tin thêm -->
    <div class="border-t border-gray-100 pt-4 space-y-3">
      <div v-for="(tab, idx) in tabs" :key="idx" class="border-b border-gray-100 pb-3">
        <button
          @click="tab.open = !tab.open"
          class="w-full flex justify-between items-center text-xs md:text-sm font-semibold py-1 text-left hover:text-emerald-700 transition"
        >
          <span>{{ tab.title }}</span>
          <span>{{ tab.open ? '▴' : '▾' }}</span>
        </button>
        <div v-show="tab.open" class="pt-2 text-xs text-slate-500 font-light leading-relaxed">
          {{ tab.content }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  product: { type: Object, required: true },
})

const quantity = ref(1)

const tabs = ref([
  {
    title: 'Detailed Care Guide',
    open: false,
    content:
      'Tưới nước thấm ngược khi đất khô hoàn toàn. Cung cấp ánh sáng tán xạ tối thiểu 4-6 tiếng mỗi ngày để giữ phom dáng căng mọng.',
  },
  {
    title: 'Shipping & Returns',
    open: false,
    content:
      'Đóng gói chuyên dụng bọc rễ chống va đập. Giao hàng toàn quốc từ 2-4 ngày. Hỗ trợ hoàn tiền hoặc đổi cây mới nếu xảy ra dập nát do vận chuyển.',
  },
])

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
