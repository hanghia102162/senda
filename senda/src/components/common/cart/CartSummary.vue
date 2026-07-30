<template>
  <div class="bg-white rounded-3xl p-6 border border-slate-200/80 text-slate-800 shadow-xs space-y-6">
    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-3 flex items-center justify-between">
      <span>Tóm Tắt Đơn Hàng</span>
      <Tag class="w-4 h-4 text-emerald-700" />
    </h3>

    <!-- Free Shipping Meter -->
    <div class="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
      <div class="flex items-center justify-between text-xs font-bold text-emerald-900">
        <span class="flex items-center gap-1.5">
          <Truck class="w-4 h-4 text-emerald-700" />
          <span>{{ remainingForFreeShip <= 0 ? 'Đủ điều kiện Free Ship!' : 'Freeship đơn từ 500k' }}</span>
        </span>
        <span class="text-[11px] text-emerald-700">{{ Math.min(100, Math.round((subtotal / 500000) * 100)) }}%</span>
      </div>

      <div class="w-full bg-emerald-200/60 h-2 rounded-full overflow-hidden">
        <div
          class="bg-gradient-to-r from-emerald-600 to-teal-500 h-full rounded-full transition-all duration-500"
          :style="{ width: `${Math.min(100, (subtotal / 500000) * 100)}%` }"
        ></div>
      </div>

      <p v-if="remainingForFreeShip > 0" class="text-[11px] text-emerald-800 font-normal">
        Mua thêm <strong class="font-bold text-emerald-950">{{ formatPrice(remainingForFreeShip) }}đ</strong> để được Miễn Phí Vận Chuyển.
      </p>
      <p v-else class="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
        <Sparkles class="w-3.5 h-3.5 text-emerald-600" /> Bạn được miễn 100% phí giao hàng toàn quốc!
      </p>
    </div>

    <!-- Voucher / Promo Code Input -->
    <div class="space-y-2">
      <label class="block text-xs font-semibold text-slate-700">Mã giảm giá / Voucher</label>
      <div class="flex gap-2">
        <input
          type="text"
          v-model="couponCode"
          placeholder="Nhập SENDA10 hoặc FREESHIP"
          class="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs uppercase placeholder:normal-case focus:outline-none focus:border-emerald-600 focus:bg-white transition"
        />
        <button
          type="button"
          @click="applyCoupon"
          class="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
        >
          Áp dụng
        </button>
      </div>
      <p v-if="couponDiscount > 0" class="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
        <CheckCircle2 class="w-3.5 h-3.5" /> Đã giảm {{ formatPrice(couponDiscount) }}đ (Mã: {{ appliedCode }})
      </p>
    </div>

    <!-- Chi tiết giá -->
    <div class="space-y-3 text-xs sm:text-sm border-t border-slate-100 pt-4">
      <div class="flex justify-between items-center text-slate-600">
        <span>Tạm tính sản phẩm</span>
        <span class="font-bold text-slate-900">{{ formatPrice(subtotal) }}đ</span>
      </div>

      <div class="flex justify-between items-center text-slate-600">
        <span>Phí vận chuyển</span>
        <span :class="['font-bold', remainingForFreeShip <= 0 ? 'text-emerald-700 line-through' : 'text-slate-900']">
          {{ remainingForFreeShip <= 0 ? '30.000đ' : '30.000đ' }}
        </span>
      </div>

      <div class="flex justify-between items-center text-slate-600">
        <span>Phí bảo vệ môi trường</span>
        <span class="font-medium text-slate-700">{{ formatPrice(envFee) }}đ</span>
      </div>

      <div v-if="couponDiscount > 0" class="flex justify-between items-center text-emerald-700 font-bold">
        <span>Giảm giá Voucher</span>
        <span>-{{ formatPrice(couponDiscount) }}đ</span>
      </div>
    </div>

    <!-- Tổng cộng -->
    <div class="flex justify-between items-center border-t border-slate-200/80 pt-4">
      <span class="text-xs sm:text-sm font-bold text-slate-700">Tổng thanh toán</span>
      <span class="text-lg sm:text-xl font-extrabold text-emerald-950">
        {{ formatPrice(finalTotal) }}đ
      </span>
    </div>

    <!-- Nút tiến hành thanh toán -->
    <div class="space-y-3 pt-1">
      <button
        type="button"
        @click="proceedCheckout"
        class="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm py-3.5 rounded-xl shadow-md shadow-emerald-900/20 transition duration-300 flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.99]"
      >
        <span>Tiến Hành Thanh Toán</span>
        <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>

      <!-- Giao dịch bảo mật -->
      <p class="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-normal">
        <ShieldCheck class="w-3.5 h-3.5 text-emerald-600" />
        <span>Giao dịch an toàn & Bảo mật 100% SSL</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Tag, Truck, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from '@lucide/vue'

const router = useRouter()

const props = defineProps({
  subtotal: {
    type: Number,
    required: true,
  },
  envFee: {
    type: Number,
    default: 15000,
  },
})

const couponCode = ref('')
const appliedCode = ref('')
const couponDiscount = ref(0)

const remainingForFreeShip = computed(() => {
  return Math.max(0, 500000 - props.subtotal)
})

const shippingFee = computed(() => {
  return remainingForFreeShip.value <= 0 ? 0 : 30000
})

const finalTotal = computed(() => {
  return Math.max(0, props.subtotal + props.envFee + shippingFee.value - couponDiscount.value)
})

const applyCoupon = () => {
  const code = couponCode.value.trim().toUpperCase()
  if (code === 'SENDA10') {
    couponDiscount.value = Math.round(props.subtotal * 0.1)
    appliedCode.value = 'SENDA10'
  } else if (code === 'FREESHIP') {
    couponDiscount.value = 30000
    appliedCode.value = 'FREESHIP'
  } else if (code) {
    alert('Mã giảm giá không hợp lệ! Hãy thử SENDA10 hoặc FREESHIP.')
  }
}

const proceedCheckout = () => {
  router.push('/checkout')
}

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)
</script>


