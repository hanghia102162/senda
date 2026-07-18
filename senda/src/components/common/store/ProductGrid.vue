<template>
  <div>
    <!-- Khung tiêu đề hiển thị & Sắp xếp phía trên -->
    <div
      class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-200/60 pb-5 mb-8"
    >
      <div>
        <h1 class="text-3xl font-bold text-[#0f4c3a] tracking-wide">Cửa hàng</h1>
        <p class="text-xs text-gray-500 font-medium mt-1">Hiển thị 12 sản phẩm trong số 48</p>
      </div>

      <input
        type="text"
        placeholder="Tìm kiếm..."
        class="w-full max-w-md bg-white border border-gray-200 text-sm px-4 py-2.5 rounded-xl text-[#0f4c3a] placeholder-gray-400/70 shadow-xs focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 transition duration-200"
      />

      <!-- Dropdown chọn kiểu sắp xếp -->
      <div class="flex items-center gap-3 text-sm self-end sm:self-auto">
        <span class="text-gray-400 font-light uppercase text-xs tracking-wider">Sắp xếp:</span>
        <select
          v-model="sortBy"
          class="bg-transparent text-[#0f4c3a] font-semibold focus:outline-none cursor-pointer pr-2 py-1 text-sm border-b border-transparent focus:border-[#0f4c3a]"
        >
          <option value="newest">Mới nhất</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
        </select>
      </div>
    </div>

    <!-- Grid danh sách chứa các ProductCard -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="item in products" :key="item.id">
        <ProductCard :product="item" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductCard from '../ProductCard.vue'

const sortBy = ref('newest')

// Dữ liệu mẫu (Mock data) khớp hoàn toàn theo hình ảnh minh họa của bạn
const products = ref([
  {
    id: 1,
    name: 'Echeveria Pink',
    price: 85000,
    light: 'Ánh sáng vừa',
    isNew: true,
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500',
  },
  {
    id: 2,
    name: 'Móng Rồng Vằn',
    price: 65000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
  },
  {
    id: 3,
    name: 'Thạch Lan Mix',
    price: 120000,
    oldPrice: 145000,
    discount: 15,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500',
  },
  {
    id: 4,
    name: 'Sen Mắt Nai',
    price: 95000,
    light: 'Bán râm',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500',
  },
  {
    id: 5,
    name: 'Sen Đá Đỏ',
    price: 55000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
  },
  {
    id: 6,
    name: 'Xương Rồng Tròn',
    price: 150000,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=500',
  },
  {
    id: 2,
    name: 'Móng Rồng Vằn',
    price: 65000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
  },
  {
    id: 3,
    name: 'Thạch Lan Mix',
    price: 120000,
    oldPrice: 145000,
    discount: 15,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500',
  },
  {
    id: 4,
    name: 'Sen Mắt Nai',
    price: 95000,
    light: 'Bán râm',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500',
  },
  {
    id: 5,
    name: 'Sen Đá Đỏ',
    price: 55000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
  },
  {
    id: 6,
    name: 'Xương Rồng Tròn',
    price: 150000,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=500',
  },
  {
    id: 2,
    name: 'Móng Rồng Vằn',
    price: 65000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500',
  },
  {
    id: 3,
    name: 'Thạch Lan Mix',
    price: 120000,
    oldPrice: 145000,
    discount: 15,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=500',
  },
  {
    id: 4,
    name: 'Sen Mắt Nai',
    price: 95000,
    light: 'Bán râm',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=500',
  },
  {
    id: 5,
    name: 'Sen Đá Đỏ',
    price: 55000,
    light: 'Cần nắng nhiều',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
  },
  {
    id: 6,
    name: 'Xương Rồng Tròn',
    price: 150000,
    light: 'Trong nhà',
    isNew: false,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=500',
  },
])
</script>
