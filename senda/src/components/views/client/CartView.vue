<template>
  <section class="bg-[#f7f7ef] py-16 px-6 md:px-12 lg:px-24 min-h-screen">
    <div class="max-w-7xl mx-auto space-y-16">
      <!-- Khối chính: Tiêu đề & Giỏ hàng + Tổng tiền -->
      <div class="space-y-8">
        <div>
          <h1 class="text-3xl font-bold text-[#0f4c3a] tracking-wide">Your Greenhouse Cart</h1>
          <p class="text-xs text-gray-400 font-light mt-1">
            Nurturing your collection, one leaf at a time.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <!-- Cột trái: Chiếm 2/3 (Danh sách các món hàng) -->
          <div class="lg:col-span-2 space-y-4">
            <template v-if="cartItems.length > 0">
              <CartItem
                v-for="item in cartItems"
                :key="item.id"
                :item="item"
                @update-quantity="handleUpdateQuantity"
                @remove-item="handleRemoveItem"
              />
            </template>
            <div
              v-else
              class="text-center py-12 bg-white rounded-2xl text-gray-400 text-sm font-light border border-dashed"
            >
              Giỏ hàng của bạn đang trống.
            </div>
          </div>

          <!-- Cột phải: Chiếm 1/3 (Bảng tính tiền hóa đơn) -->
          <div class="lg:col-span-1 lg:sticky lg:top-6">
            <CartSummary :subtotal="cartSubtotal" :envFee="15000" />
          </div>
        </div>
      </div>

      <!-- Khối phụ phía dưới: Sản phẩm gợi ý mua kèm -->
      <CartSuggestions :suggestions="suggestedProducts" />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import CartItem from '@/components/common/cart/CartItem.vue'
import CartSummary from '@/components/common/cart/CartSummary.vue'
import CartSuggestions from '@/components/common/cart/CartSuggestions.vue'

// 1. Khởi tạo danh sách sản phẩm hiện đang có trong giỏ hàng
const cartItems = ref([
  {
    id: 1,
    name: 'Sen Đá Kim Cương',
    description: 'Haworthia Cooperi • 4" Terracotta Pot',
    price: 185000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=300',
  },
  {
    id: 2,
    name: 'Sen Đá Hoa Hồng',
    description: 'Greenovia Dodrentalis • Gift Wrapped',
    price: 120000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=300',
  },
])

// 2. Danh sách sản phẩm gợi ý đính kèm phía dưới
const suggestedProducts = ref([
  {
    id: 101,
    name: 'Sage Glass Mister',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400',
  },
  {
    id: 102,
    name: 'Premium Pumice Mix',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
  },
  {
    id: 103,
    name: 'Artisan Terra Mini',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
  },
  {
    id: 104,
    name: 'Care Kit Pro',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=400',
  },
])

// 3. Sử dụng computed để tự động tính tổng tiền tạm tính khi số lượng thay đổi
const cartSubtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

// 4. Các hàm xử lý cập nhật trạng thái dữ liệu
const handleUpdateQuantity = (id, newQty) => {
  const item = cartItems.value.find((p) => p.id === id)
  if (item && newQty >= 1) {
    item.quantity = newQty
  }
}

const handleRemoveItem = (id) => {
  cartItems.value = cartItems.value.filter((p) => p.id !== id)
}
</script>
