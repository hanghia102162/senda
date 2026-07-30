<template>
  <div class="min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Hero Stepper Header -->
    <section class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto relative z-10 space-y-6">
        <nav class="flex items-center gap-2 text-xs text-emerald-200/80 font-medium">
          <router-link to="/" class="hover:text-white transition">Trang chủ</router-link>
          <span>/</span>
          <span class="text-white font-semibold">Xác nhận đơn hàng</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400 text-emerald-950 text-xs font-extrabold backdrop-blur-md">
              <CheckCircle2 class="w-4 h-4 text-emerald-950" />
              <span>Hoàn tất thành công</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Cảm Ơn Đơn Hàng Của Bạn!
            </h1>
            <p class="text-xs sm:text-sm text-emerald-100/85 font-normal leading-relaxed">
              Mã đơn hàng <strong>#{{ orderId }}</strong> đã được hệ thống ghi nhận. Chúng tôi đang đóng gói cẩn thận.
            </p>
          </div>

          <!-- Checkout Stepper Progress -->
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 text-xs">
            <div class="flex items-center gap-2 text-white/60 font-medium">
              <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">1</span>
              <span>Giỏ hàng</span>
            </div>
            <span class="text-white/30">➔</span>
            <div class="flex items-center gap-2 text-white/60 font-medium">
              <span class="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">2</span>
              <span>Thanh toán</span>
            </div>
            <span class="text-white/30">➔</span>
            <div class="flex items-center gap-2 text-emerald-300 font-bold">
              <span class="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-xs">3</span>
              <span>Hoàn tất</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Order Success Content -->
    <main class="py-8 sm:py-14 px-4 sm:px-6 lg:px-12 max-w-4xl mx-auto space-y-8">
      <!-- Order Status Summary Card -->
      <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-10 text-center space-y-6 shadow-md relative overflow-hidden">
        <div class="w-20 h-20 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner ring-8 ring-emerald-50">
          <CheckCircle2 class="w-10 h-10 animate-bounce" />
        </div>

        <div class="space-y-2 max-w-lg mx-auto">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Đặt Hàng Thành Công 🎉</h2>
          <p class="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
            Nhà vườn Sen Đá Garden đang tiến hành kiểm tra độ ẩm bầu đất, bọc chống sốc từng chậu cây và bàn giao cho đơn vị vận chuyển.
          </p>
        </div>

        <!-- Order Metadata Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/60 text-left text-xs">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block">Mã Đơn Hàng</span>
            <span class="font-extrabold text-slate-900 text-sm">#{{ orderId }}</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block">Ngày Đặt</span>
            <span class="font-bold text-slate-800">{{ orderDate }}</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block">Thanh Toán</span>
            <span class="font-bold text-emerald-800 uppercase">{{ paymentMethodText }}</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block">Tổng Tiền</span>
            <span class="font-extrabold text-emerald-950 text-sm">{{ formatPrice(totalAmount) }}đ</span>
          </div>
        </div>
      </div>

      <!-- QR Code Transfer Box (If Method is QR) -->
      <div v-if="paymentMethod === 'QR'" class="bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        <div class="flex items-center gap-3 border-b border-white/10 pb-4">
          <div class="p-2 bg-emerald-400 text-emerald-950 rounded-xl">
            <QrCode class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-base font-extrabold text-white">Quét Mã QR Chuyển Khoản Ngân Hàng</h3>
            <p class="text-xs text-emerald-100/80 font-normal">Hệ thống sẽ tự động xác nhận đơn hàng ngay khi nhận được tiền.</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-6 justify-between bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15">
          <!-- VietQR Mock Image -->
          <div class="w-44 h-44 bg-white p-2 rounded-2xl shadow-lg shrink-0 flex items-center justify-center">
            <img
              :src="`https://api.vietqr.io/image/970422-0901234567-compact2.png?amount=${totalAmount}&addInfo=${orderId}&accountName=SEN%20DA%20GARDEN`"
              alt="VietQR Chuyển khoản"
              class="w-full h-full object-contain"
            />
          </div>

          <!-- Transfer Info -->
          <div class="space-y-3 flex-1 text-xs w-full">
            <div class="flex justify-between border-b border-white/10 pb-2">
              <span class="text-emerald-200">Ngân hàng:</span>
              <span class="font-bold text-white">MBBank (Ngân Hàng Quân Đội)</span>
            </div>
            <div class="flex justify-between border-b border-white/10 pb-2">
              <span class="text-emerald-200">Số tài khoản:</span>
              <span class="font-extrabold text-amber-300 text-sm">0901234567</span>
            </div>
            <div class="flex justify-between border-b border-white/10 pb-2">
              <span class="text-emerald-200">Chủ tài khoản:</span>
              <span class="font-bold text-white">SEN DA GARDEN</span>
            </div>
            <div class="flex justify-between border-b border-white/10 pb-2">
              <span class="text-emerald-200">Nội dung chuyển khoản:</span>
              <span class="font-extrabold text-amber-300 bg-white/10 px-2 py-0.5 rounded">{{ orderId }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-emerald-200">Số tiền:</span>
              <span class="font-extrabold text-emerald-300 text-sm">{{ formatPrice(totalAmount) }}đ</span>
            </div>
          </div>
        </div>

        <div class="flex justify-center">
          <button
            type="button"
            @click="confirmTransferred"
            class="bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-extrabold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition shadow-md cursor-pointer"
          >
            {{ confirmed ? '✓ Đã Xác Nhận Đã Chuyển Khoản' : 'Tôi Đã Chuyển Khoản Thành Công' }}
          </button>
        </div>
      </div>

      <!-- Action Navigation Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
        <router-link
          to="/profile"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md transition cursor-pointer"
        >
          <Package class="w-4 h-4" />
          <span>Xem Lịch Sử Đơn Hàng</span>
        </router-link>

        <router-link
          to="/store"
          class="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-emerald-800 text-slate-800 font-bold text-xs px-6 py-3.5 rounded-xl shadow-xs transition cursor-pointer"
        >
          <ShoppingBag class="w-4 h-4 text-emerald-800" />
          <span>Tiếp Tục Mua Sắm Sen Đá</span>
        </router-link>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2, QrCode, Package, ShoppingBag } from '@lucide/vue'

const route = useRoute()

const orderId = computed(() => String(route.query.orderId || 'SD-99482'))
const paymentMethod = computed(() => String(route.query.method || 'QR'))
const totalAmount = computed(() => Number(route.query.total) || 425000)
const orderDate = new Date().toLocaleDateString('vi-VN')

const confirmed = ref(false)

const paymentMethodText = computed(() => {
  if (paymentMethod.value === 'QR') return 'VietQR Chuyển Khoản'
  if (paymentMethod.value === 'COD') return 'COD Khi Nhận Hàng'
  return 'Thẻ Ngân Hàng'
})

const confirmTransferred = () => {
  confirmed.value = true
  alert('Cảm ơn bạn! Chúng tôi đã ghi nhận thông báo chuyển khoản và sẽ duyệt đơn trong vài phút.')
}

const formatPrice = (val: number) => new Intl.NumberFormat('vi-VN').format(val)
</script>
