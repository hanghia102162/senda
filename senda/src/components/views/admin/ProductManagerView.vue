<template>
  <div class="space-y-6 text-slate-800">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-200/80 pb-5">
      <div>
        <div class="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-1">
          <span>Quản trị</span>
          <span>/</span>
          <span class="text-emerald-800 font-bold">Danh sách sản phẩm</span>
        </div>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Quản Lý Sản Phẩm Sen Đá
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
          Quản lý danh mục, giá bán, tồn kho và trạng thái hiển thị trên cửa hàng.
        </p>
      </div>

      <RouterLink
        to="/admin/products/create"
        class="bg-emerald-800 hover:bg-emerald-900 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-md flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
      >
        <Plus class="w-4 h-4" />
        <span>Thêm Sản Phẩm Mới</span>
      </RouterLink>
    </div>

    <!-- Filter & Table Container -->
    <div class="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden space-y-0">
      <!-- Toolbar Filters -->
      <div class="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <!-- Filter Categories -->
          <div class="relative">
            <select
              v-model="selectedCategory"
              class="border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-700 bg-white shadow-xs cursor-pointer"
            >
              <option value="ALL">Tất cả danh mục ({{ allCategoriesCount }})</option>
              <option v-for="cat in categoryList" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>

          <!-- Filter Status -->
          <div class="relative">
            <select
              v-model="selectedStatus"
              class="border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-700 bg-white shadow-xs cursor-pointer"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="Đang bán">Đang bán</option>
              <option value="Hết hàng">Hết hàng</option>
              <option value="Bản nháp">Bản nháp</option>
            </select>
          </div>

          <!-- Reset Filter -->
          <button
            v-if="selectedCategory !== 'ALL' || selectedStatus !== 'ALL' || searchQuery !== ''"
            @click="resetFilters"
            class="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
          >
            Xóa bộ lọc
          </button>
        </div>

        <!-- Search Input -->
        <div class="relative w-full md:w-72">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Tìm tên sản phẩm hoặc mã SKU..."
            class="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-normal outline-none focus:border-emerald-700 focus:bg-white w-full bg-white shadow-xs"
          />
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs sm:text-sm whitespace-nowrap">
          <thead>
            <tr class="bg-slate-100/70 text-slate-500 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200/80">
              <th class="p-4 w-12 text-center">
                <input type="checkbox" class="rounded border-slate-300 text-emerald-800 focus:ring-emerald-700 cursor-pointer" />
              </th>
              <th class="p-4">Sản Phẩm</th>
              <th class="p-4">Phân Loại Danh Mục</th>
              <th class="p-4 text-right">Giá Bán</th>
              <th class="p-4 text-center">Tồn Kho</th>
              <th class="p-4 text-center">Trạng Thái</th>
              <th class="p-4 text-center">Thao Tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="item in filteredProducts"
              :key="item.id"
              class="hover:bg-slate-50/80 transition-colors"
            >
              <td class="p-4 text-center">
                <input type="checkbox" class="rounded border-slate-300 text-emerald-800 focus:ring-emerald-700 cursor-pointer" />
              </td>
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200/60">
                    <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
                  </div>
                  <div class="space-y-0.5">
                    <p class="font-bold text-slate-900 hover:text-emerald-800 transition cursor-pointer">{{ item.name }}</p>
                    <span class="text-[11px] text-slate-400 font-medium bg-slate-100 px-2 py-0.5 rounded-md">
                      SKU: {{ item.sku }}
                    </span>
                  </div>
                </div>
              </td>

              <!-- Category Badge -->
              <td class="p-4 font-semibold text-slate-700">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs">
                  <Tag class="w-3 h-3 text-emerald-700" />
                  {{ item.category }}
                </span>
              </td>

              <!-- Price -->
              <td class="p-4 font-extrabold text-emerald-950 text-right">
                {{ formatPrice(item.price) }}đ
              </td>

              <!-- Stock -->
              <td class="p-4 text-center font-bold">
                <span :class="item.stock > 10 ? 'text-slate-800' : item.stock > 0 ? 'text-amber-600' : 'text-rose-600'">
                  {{ item.stock }} {{ item.stock === 0 ? '(Hết)' : '' }}
                </span>
              </td>

              <!-- Status -->
              <td class="p-4 text-center">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border',
                    item.status === 'Đang bán'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : item.status === 'Hết hàng'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  ]"
                >
                  {{ item.status }}
                </span>
              </td>

              <!-- Actions -->
              <td class="p-4 text-center">
                <div class="flex items-center justify-center gap-1.5">
                  <RouterLink
                    to="/admin/products/create"
                    class="p-1.5 text-slate-400 hover:text-emerald-800 hover:bg-slate-100 rounded-lg transition"
                    title="Chỉnh sửa sản phẩm"
                  >
                    <Edit3 class="w-4 h-4" />
                  </RouterLink>

                  <button
                    type="button"
                    @click="deleteProduct(item.id)"
                    class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                    title="Xóa sản phẩm"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>

            <!-- Empty List State -->
            <tr v-if="filteredProducts.length === 0">
              <td colspan="7" class="p-12 text-center text-slate-400 text-xs">
                Không tìm thấy sản phẩm nào khớp với tìm kiếm hoặc bộ lọc.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Footer -->
      <div class="p-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p class="font-medium">Hiển thị <strong>{{ filteredProducts.length }}</strong> trên tổng số <strong>{{ products.length }}</strong> sản phẩm</p>
        <div class="flex items-center gap-1.5">
          <button class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-40 cursor-pointer" disabled>
            <ChevronLeft class="w-4 h-4" />
          </button>
          <button class="w-8 h-8 rounded-lg bg-emerald-800 text-white font-bold">1</button>
          <button class="w-8 h-8 rounded-lg border border-slate-200 hover:bg-slate-100 font-semibold cursor-pointer">2</button>
          <button class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 cursor-pointer">
            <ChevronRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus, Search, Tag, Edit3, Trash2, ChevronLeft, ChevronRight } from '@lucide/vue'

const categoryList = [
  'Echeveria',
  'Haworthia',
  'Xương rồng mini',
  'Sen đá Hàn Quốc',
  'Phụ kiện & Đất trồng',
]

const selectedCategory = ref('ALL')
const selectedStatus = ref('ALL')
const searchQuery = ref('')

const products = ref([
  { id: 1, name: 'Sen Đá Kim Cương Đột Biến', sku: 'SD-KC-01', category: 'Haworthia', price: 185000, stock: 45, status: 'Đang bán', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200' },
  { id: 2, name: 'Sen Đá Hoa Hồng Đỏ', sku: 'SD-HH-02', category: 'Echeveria', price: 120000, stock: 8, status: 'Đang bán', image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=200' },
  { id: 3, name: 'Đất Nung Trộn Pumice 5kg', sku: 'PK-DN-01', category: 'Phụ kiện & Đất trồng', price: 45000, stock: 120, status: 'Đang bán', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200' },
  { id: 4, name: 'Chậu Xi Măng Mini Nghệ Thuật', sku: 'CH-XM-01', category: 'Phụ kiện & Đất trồng', price: 65000, stock: 0, status: 'Hết hàng', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200' },
  { id: 5, name: 'Bình Xịt Thủy Tinh Tưới Sen', sku: 'PK-BX-02', category: 'Phụ kiện & Đất trồng', price: 150000, stock: 24, status: 'Bản nháp', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=200' },
  { id: 6, name: 'Sen Đá Thạch Ngọc Hàn Quốc', sku: 'SD-HQ-03', category: 'Sen đá Hàn Quốc', price: 210000, stock: 15, status: 'Đang bán', image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=200' },
  { id: 7, name: 'Xương Rồng Tai Thỏ Vàng', sku: 'XR-TT-01', category: 'Xương rồng mini', price: 85000, stock: 30, status: 'Đang bán', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=200' },
])

const allCategoriesCount = computed(() => products.value.length)

const filteredProducts = computed(() => {
  return products.value.filter((item) => {
    const matchCat = selectedCategory.value === 'ALL' || item.category === selectedCategory.value
    const matchStatus = selectedStatus.value === 'ALL' || item.status === selectedStatus.value
    const matchSearch =
      searchQuery.value.trim() === '' ||
      item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.value.toLowerCase())

    return matchCat && matchStatus && matchSearch
  })
})

const resetFilters = () => {
  selectedCategory.value = 'ALL'
  selectedStatus.value = 'ALL'
  searchQuery.value = ''
}

const deleteProduct = (id: number) => {
  if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
    products.value = products.value.filter((p) => p.id !== id)
  }
}

const formatPrice = (val: number) => new Intl.NumberFormat('vi-VN').format(val)
</script>

