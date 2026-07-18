<template>
  <div class="bg-[#f2f4f1] p-6 rounded-2xl border border-gray-200/20 text-[#0f4c3a] space-y-5">
    <h3
      class="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200/60 pb-3"
    >
      Order Summary
    </h3>

    <!-- Chi tiết giá -->
    <div class="space-y-3 text-sm">
      <div class="flex justify-between items-center">
        <span class="text-gray-500 font-light">Subtotal</span>
        <span class="font-bold">{{ formatPrice(subtotal) }}đ</span>
      </div>
      <div class="flex justify-between items-start gap-2">
        <span class="text-gray-500 font-light">Shipping Est.</span>
        <span class="text-xs text-emerald-700 font-medium text-right">Calculated at next step</span>
      </div>
      <div class="flex justify-between items-center">
        <span class="text-gray-500 font-light">Environmental Fee</span>
        <span class="font-medium text-xs">{{ formatPrice(envFee) }}đ</span>
      </div>
    </div>

    <!-- Tổng cộng -->
    <div class="flex justify-between items-center border-t border-gray-200/60 pt-4 text-sm">
      <span class="text-gray-500 font-light">Total</span>
      <span class="text-base font-bold text-emerald-800"
        >{{ formatPrice(subtotal + envFee) }}đ</span
      >
    </div>

    <!-- Nút tiến hành thanh toán -->
    <div class="pt-2 space-y-3">
      <button
        class="w-full bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white font-semibold text-xs md:text-sm py-4 rounded-xl shadow-sm transition duration-300 flex items-center justify-center gap-2 group"
      >
        <span>Proceed to Checkout</span>
        <span class="transform group-hover:translate-x-1 transition duration-200">→</span>
      </button>

      <!-- Giao dịch bảo mật -->
      <p class="text-[11px] text-gray-400 flex items-center justify-center gap-1.5 font-light">
        🔒 Secure Transaction
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  subtotal: {
    type: Number,
    required: true,
  },
  envFee: {
    type: Number,
    default: 15000,
  },
})

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
