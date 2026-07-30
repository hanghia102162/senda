<template>
  <div class="flex flex-col h-full">
    <!-- Header Controls & Search Bar -->
    <div
      class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-6"
    >
      <div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Danh Sách Sản Phẩm
        </h2>
        <p class="text-xs text-slate-500 font-medium mt-1">
          Hiển thị <span class="font-bold text-emerald-800">{{ filteredProducts.length }}</span> trong tổng số {{ allProducts.length }} mẫu cây
        </p>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <!-- Search Input -->
        <div class="relative flex items-center min-w-[240px] sm:min-w-[280px]">
          <Search class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            :value="searchQuery"
            @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
            placeholder="Tìm kiếm sen đá, xương rồng..."
            class="w-full bg-white border border-slate-200 text-xs sm:text-sm pl-10 pr-9 py-2.5 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-500/10 transition duration-200 shadow-xs"
          />
          <button
            v-if="searchQuery"
            type="button"
            @click="$emit('update:searchQuery', '')"
            class="absolute right-3 p-1 text-slate-400 hover:text-slate-600 transition"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>

        <!-- Sort Dropdown -->
        <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold shadow-xs">
          <ArrowUpDown class="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span class="text-slate-400 uppercase text-[10px] tracking-wider shrink-0">Sắp xếp:</span>
          <select
            :value="sortBy"
            @change="$emit('update:sortBy', ($event.target as HTMLSelectElement).value)"
            class="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer text-xs"
          >
            <option value="newest">Mới nhất</option>
            <option value="price-asc">Giá: Thấp đến Cao</option>
            <option value="price-desc">Giá: Cao đến Thấp</option>
            <option value="name-asc">Tên: A - Z</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Active Filter Badges Pill Bar -->
    <div v-if="hasActiveFilterBadges" class="flex flex-wrap items-center gap-2 mb-6">
      <span class="text-xs font-medium text-slate-500">Đang lọc:</span>
      <span v-if="searchQuery" class="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-900/10 text-xs px-2.5 py-1 rounded-full">
        Từ khóa: "{{ searchQuery }}"
        <button type="button" @click="$emit('update:searchQuery', '')" class="hover:text-rose-600 cursor-pointer ml-0.5">×</button>
      </span>
      <span v-if="selectedLight" class="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-900/10 text-xs px-2.5 py-1 rounded-full">
        Ánh sáng: {{ selectedLight }}
        <button type="button" @click="$emit('update:selectedLight', '')" class="hover:text-rose-600 cursor-pointer ml-0.5">×</button>
      </span>
      <span v-if="isBestSeller" class="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-900/20 text-xs px-2.5 py-1 rounded-full">
        Sản phẩm Hot
        <button type="button" @click="$emit('update:isBestSeller', false)" class="hover:text-rose-600 cursor-pointer ml-0.5">×</button>
      </span>
      <button
        type="button"
        @click="$emit('reset')"
        class="text-xs font-semibold text-rose-600 hover:underline ml-2 cursor-pointer"
      >
        Xóa tất cả
      </button>
    </div>

    <!-- Product Grid Content -->
    <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 flex-1">
      <div v-for="item in filteredProducts" :key="item.id">
        <ProductCard :product="item" />
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="flex flex-col items-center justify-center text-center py-16 px-4 bg-white rounded-2xl border border-slate-200/80 my-4 space-y-4">
      <div class="p-4 bg-slate-100 text-slate-400 rounded-full">
        <PackageSearch class="w-10 h-10" />
      </div>
      <div class="space-y-1.5 max-w-sm">
        <h3 class="text-base sm:text-lg font-bold text-slate-900">Không tìm thấy sản phẩm phù hợp</h3>
        <p class="text-xs text-slate-500 leading-relaxed">
          Hãy thử điều chỉnh từ khóa tìm kiếm hoặc bỏ bớt các bộ lọc danh mục/mức giá.
        </p>
      </div>
      <button
        type="button"
        @click="$emit('reset')"
        class="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
      >
        Xem Tất Cả Sản Phẩm
      </button>
    </div>

    <!-- Pagination controls -->
    <div v-if="filteredProducts.length > 0" class="flex justify-center items-center gap-3 mt-10 mb-4">
      <button class="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-emerald-800 hover:text-white transition shadow-xs disabled:opacity-40 disabled:cursor-not-allowed font-bold text-xs cursor-pointer">
        &larr;
      </button>
      <div class="flex gap-1.5">
        <button class="w-9 h-9 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold text-xs shadow-xs">1</button>
        <button class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs hover:bg-slate-50 transition shadow-xs cursor-pointer">2</button>
        <button class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs hover:bg-slate-50 transition shadow-xs cursor-pointer">3</button>
      </div>
      <button class="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-emerald-800 hover:text-white transition shadow-xs font-bold text-xs cursor-pointer">
        &rarr;
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ProductCard from '../ProductCard.vue'
import { PRODUCTS_DATA } from '@/data/products'
import { Search, X, ArrowUpDown, PackageSearch } from '@lucide/vue'

const props = defineProps({
  searchQuery: { type: String, default: '' },
  selectedCategories: { type: Array as () => number[], default: () => [] },
  priceRange: { type: Number, default: 500000 },
  selectedLight: { type: String, default: '' },
  isBestSeller: { type: Boolean, default: false },
  sortBy: { type: String, default: 'newest' },
})

const emit = defineEmits([
  'update:searchQuery',
  'update:sortBy',
  'update:selectedLight',
  'update:isBestSeller',
  'reset',
])

const allProducts = PRODUCTS_DATA

const hasActiveFilterBadges = computed(() => {
  return props.searchQuery || props.selectedLight || props.isBestSeller
})

const filteredProducts = computed(() => {
  let list = [...allProducts]

  // Filter Search
  if (props.searchQuery.trim()) {
    const query = props.searchQuery.toLowerCase()
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        (p.scientificName && p.scientificName.toLowerCase().includes(query))
    )
  }

  // Filter Categories
  if (props.selectedCategories.length > 0) {
    list = list.filter((p) => props.selectedCategories.includes(p.categoryId))
  }

  // Filter Price Range
  list = list.filter((p) => p.price <= props.priceRange)

  // Filter Light
  if (props.selectedLight && props.selectedLight !== 'Tất cả') {
    list = list.filter((p) => p.lightRequirement === props.selectedLight)
  }

  // Filter Best Seller
  if (props.isBestSeller) {
    list = list.filter((p) => p.isBestSeller)
  }

  // Sort
  if (props.sortBy === 'price-asc') {
    list.sort((a, b) => a.price - b.price)
  } else if (props.sortBy === 'price-desc') {
    list.sort((a, b) => b.price - a.price)
  } else if (props.sortBy === 'name-asc') {
    list.sort((a, b) => a.name.localeCompare(b.name, 'vi'))
  } else {
    // Newest
    list.sort((a, b) => b.id - a.id)
  }

  return list
})
</script>


