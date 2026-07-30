<template>
  <div class="min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Hero Banner with Order Stepper -->
    <section class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <!-- Ambient Glow Effects -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto relative z-10 space-y-6">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-emerald-200/80 font-medium">
          <router-link to="/" class="hover:text-white transition">Trang chủ</router-link>
          <span>/</span>
          <span class="text-white font-semibold">Giỏ hàng của bạn</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-md border border-white/15">
              <ShoppingBag class="w-4 h-4 text-emerald-300 animate-pulse" />
              <span>{{ cartItems.length }} sản phẩm đã chọn</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Giỏ Hàng Sen Đá
            </h1>
            <p class="text-xs sm:text-sm text-emerald-100/85 font-normal leading-relaxed">
              Kiểm tra số lượng, áp dụng mã giảm giá và hoàn tất đơn hàng chỉ với vài thao tác đơn giản.
            </p>
          </div>

          <!-- Checkout Stepper Progress -->
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 text-xs">
            <div class="flex items-center gap-2 text-emerald-300 font-bold">
              <span class="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-xs">1</span>
              <span>Giỏ hàng</span>
            </div>
            <span class="text-white/30">➔</span>
            <div class="flex items-center gap-2 text-white/60 font-medium">
              <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">2</span>
              <span>Thanh toán</span>
            </div>
            <span class="text-white/30">➔</span>
            <div class="flex items-center gap-2 text-white/60 font-medium">
              <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">3</span>
              <span>Hoàn tất</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <main class="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Cột trái: 8 cols (Danh sách món hàng) -->
        <div class="lg:col-span-8 space-y-4">
          <div class="flex items-center justify-between bg-white px-5 py-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
            <span class="text-xs font-bold text-slate-700 uppercase tracking-wider">Danh Sách Sản Phẩm</span>
            <button
              v-if="cartItems.length > 0"
              @click="clearAllCart"
              class="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer transition"
            >
              Xóa tất cả
            </button>
          </div>

          <template v-if="cartItems.length > 0">
            <CartItem
              v-for="item in cartItems"
              :key="item.id"
              :item="item"
              @update-quantity="handleUpdateQuantity"
              @remove-item="handleRemoveItem"
            />
          </template>

          <!-- Empty Cart Screen -->
          <div
            v-else
            class="text-center py-16 px-4 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-4"
          >
            <div class="w-16 h-16 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto">
              <ShoppingBag class="w-8 h-8" />
            </div>
            <div class="space-y-1">
              <h3 class="text-lg font-extrabold text-slate-900">Giỏ hàng của bạn đang trống!</h3>
              <p class="text-xs text-slate-500 max-w-md mx-auto">
                Hãy dạo quanh cửa hàng và chọn những mẫu sen đá xinh xắn nhất cho góc làm việc của bạn.
              </p>
            </div>
            <router-link
              to="/store"
              class="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-6 py-3 rounded-xl transition shadow-md cursor-pointer"
            >
              <ArrowRight class="w-4 h-4" />
              <span>Khám Phá Cửa Hàng Ngay</span>
            </router-link>
          </div>
        </div>

        <!-- Cột phải: 4 cols (Bảng tính hóa đơn) -->
        <div class="lg:col-span-4 lg:sticky lg:top-8">
          <CartSummary :subtotal="cartSubtotal" :envFee="15000" />
        </div>
      </div>

      <!-- Khối gợi ý mua kèm -->
      <CartSuggestions :suggestions="suggestedProducts" @add-suggestion="handleAddSuggestion" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CartItem from '@/components/common/cart/CartItem.vue'
import CartSummary from '@/components/common/cart/CartSummary.vue'
import CartSuggestions from '@/components/common/cart/CartSuggestions.vue'
import { ShoppingBag, ArrowRight } from '@lucide/vue'

const cartItems = ref([
  {
    id: 1,
    name: 'Sen Đá Kim Cương Đột Biến',
    description: 'Haworthia Cooperi • Chậu gốm 10cm',
    price: 185000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400',
  },
  {
    id: 2,
    name: 'Sen Đá Hoa Hồng Hàn Quốc',
    description: 'Greenovia Dodrentalis • Hộp quà tặng cao cấp',
    price: 120000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400',
  },
])

const suggestedProducts = ref([
  {
    id: 101,
    name: 'Bình Xịt Thủy Tinh Xanh',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400',
  },
  {
    id: 102,
    name: 'Đá Khoáng Trộn Đất Pumice',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
  },
  {
    id: 103,
    name: 'Chậu Đất Nung Thủ Công',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
  },
  {
    id: 104,
    name: 'Bộ Dụng Cụ Chăm Cây Mini',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=400',
  },
])

const cartSubtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

const handleUpdateQuantity = (id: number, newQty: number) => {
  const item = cartItems.value.find((p) => p.id === id)
  if (item && newQty >= 1) {
    item.quantity = newQty
  }
}

const handleRemoveItem = (id: number) => {
  cartItems.value = cartItems.value.filter((p) => p.id !== id)
}

const clearAllCart = () => {
  cartItems.value = []
}

const handleAddSuggestion = (suggestion: any) => {
  const existing = cartItems.value.find((p) => p.id === suggestion.id)
  if (existing) {
    existing.quantity++
  } else {
    cartItems.value.push({
      id: suggestion.id,
      name: suggestion.name,
      description: 'Phụ kiện chăm sóc sen đá',
      price: suggestion.price,
      quantity: 1,
      image: suggestion.image,
    })
  }
}
</script>

