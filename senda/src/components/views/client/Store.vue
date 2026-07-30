<template>
  <div class="min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Store Hero Banner -->
    <div class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-12">
      <!-- Ambient Glow Decorative Background -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto relative z-10 space-y-4 text-center md:text-left">
        <!-- Breadcrumb -->
        <nav class="flex items-center justify-center md:justify-start gap-2 text-xs text-emerald-200/80 font-medium">
          <router-link to="/" class="hover:text-white transition">Trang chủ</router-link>
          <span>/</span>
          <span class="text-white font-semibold">Cửa hàng</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-2 max-w-2xl">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Sprout class="w-4 h-4 text-emerald-300 animate-pulse" />
              <span>Bộ Sưu Tập Mới Nhất</span>
            </span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Cửa Hàng Sen Đá & Cây Cảnh
            </h1>
            <p class="text-xs sm:text-sm text-emerald-100/85 font-normal leading-relaxed">
              Tuyển chọn hàng trăm giống sen đá độc lạ, chậu gốm thủ công và phụ kiện chăm sóc sân vườn chất lượng cao.
            </p>
          </div>

          <!-- Quick Category Tags -->
          <div class="flex flex-wrap items-center justify-center md:justify-end gap-2">
            <button
              v-for="tag in quickTags"
              :key="tag.id"
              @click="toggleCategoryTag(tag.id)"
              :class="[
                'px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer backdrop-blur-md border',
                selectedCategories.includes(tag.id)
                  ? 'bg-emerald-400 text-emerald-950 border-emerald-400 font-bold shadow-md'
                  : 'bg-white/10 text-emerald-100 border-white/15 hover:bg-white/20'
              ]"
            >
              {{ tag.name }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content Container -->
    <section class="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <!-- Mobile Filter Toggle Button -->
      <div class="lg:hidden mb-6 flex items-center justify-between bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <span class="text-xs font-bold text-slate-700">Bộ Lọc & Tìm Kiếm</span>
        <button
          type="button"
          @click="showMobileFilter = !showMobileFilter"
          class="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition cursor-pointer shadow-xs"
        >
          <SlidersHorizontal class="w-4 h-4" />
          <span>{{ showMobileFilter ? 'Ẩn bộ lọc' : 'Lọc sản phẩm' }}</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Sidebar (Desktop: 4 cols, Mobile: Collapsible / Drawer) -->
        <div
          :class="[
            'lg:col-span-4 xl:col-span-3 transition-all duration-300',
            showMobileFilter ? 'block' : 'hidden lg:block'
          ]"
        >
          <ProductSidebar
            v-model:selectedCategories="selectedCategories"
            v-model:priceRange="priceRange"
            v-model:selectedLight="selectedLight"
            v-model:isBestSeller="isBestSeller"
            @reset="resetFilters"
          />
        </div>

        <!-- Main Product Grid (Desktop: 8-9 cols) -->
        <div class="lg:col-span-8 xl:col-span-9">
          <ProductGrid
            v-model:searchQuery="searchQuery"
            v-model:sortBy="sortBy"
            v-model:selectedLight="selectedLight"
            v-model:isBestSeller="isBestSeller"
            :selectedCategories="selectedCategories"
            :priceRange="priceRange"
            @reset="resetFilters"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import ProductGrid from '../../common/store/ProductGrid.vue'
import ProductSidebar from '../../common/store/ProductSidebar.vue'
import { Sprout, SlidersHorizontal } from '@lucide/vue'

const route = useRoute()

const searchQuery = ref('')
const selectedCategories = ref<number[]>([])
const priceRange = ref(500000)
const selectedLight = ref('')
const isBestSeller = ref(false)
const sortBy = ref('newest')
const showMobileFilter = ref(false)

const quickTags = [
  { id: 1, name: 'Echeveria' },
  { id: 2, name: 'Haworthia' },
  { id: 3, name: 'Xương rồng' },
  { id: 4, name: 'Sen Hàn Quốc' },
]

const initFiltersFromRoute = () => {
  if (route.query.category) {
    const catId = Number(route.query.category)
    if (!isNaN(catId)) {
      selectedCategories.value = [catId]
    }
  } else {
    selectedCategories.value = []
  }

  if (route.query.search) {
    searchQuery.value = String(route.query.search)
  }
}

onMounted(() => {
  initFiltersFromRoute()
})

watch(
  () => route.query,
  () => {
    initFiltersFromRoute()
  }
)

const toggleCategoryTag = (catId: number) => {
  const index = selectedCategories.value.indexOf(catId)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(catId)
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategories.value = []
  priceRange.value = 500000
  selectedLight.value = ''
  isBestSeller.value = false
  sortBy.value = 'newest'
}
</script>


