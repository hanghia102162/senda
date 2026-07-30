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
          <router-link to="/cart" class="hover:text-white transition">Giỏ hàng</router-link>
          <span>/</span>
          <span class="text-white font-semibold">Thanh toán</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-md border border-white/15">
              <CreditCard class="w-4 h-4 text-emerald-300 animate-pulse" />
              <span>Bước 2 trên 3</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Thanh Toán Đơn Hàng
            </h1>
            <p class="text-xs sm:text-sm text-emerald-100/85 font-normal leading-relaxed">
              Điền thông tin địa chỉ giao hàng và chọn phương thức thanh toán thuận tiện nhất.
            </p>
          </div>

          <!-- Checkout Stepper Progress -->
          <div class="flex items-center gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 text-xs">
            <router-link to="/cart" class="flex items-center gap-2 text-emerald-200/80 hover:text-white font-medium">
              <span class="w-6 h-6 rounded-full bg-emerald-400/30 flex items-center justify-center text-xs">1</span>
              <span>Giỏ hàng</span>
            </router-link>
            <span class="text-white/30">➔</span>
            <div class="flex items-center gap-2 text-emerald-300 font-bold">
              <span class="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center text-xs">2</span>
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

    <!-- Main Checkout Content -->
    <main class="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <form @submit.prevent="handlePlaceOrder" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Cột trái: 7 cols (Thông tin nhận hàng & Thanh toán) -->
        <div class="lg:col-span-7 space-y-8">
          <!-- Khối 1: Thông tin người nhận -->
          <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div class="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
                <MapPin class="w-5 h-5" />
              </div>
              <div>
                <h3 class="text-base font-extrabold text-slate-900">1. Thông Tin Nhận Hàng</h3>
                <p class="text-xs text-slate-500 font-normal">Địa chỉ giao cây sen đá tận tay cho bạn.</p>
              </div>
            </div>

            <div class="space-y-4">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Họ tên -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Họ và tên người nhận *</label>
                  <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
                    <User class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      v-model="form.recipientName"
                      required
                      placeholder="Lê Minh Anh"
                      class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
                    />
                  </div>
                </div>

                <!-- SĐT -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Số điện thoại *</label>
                  <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
                    <Phone class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="tel"
                      v-model="form.phone"
                      required
                      placeholder="0901234567"
                      class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <!-- Tỉnh / Thành - Quận / Huyện -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Tỉnh / Thành phố *</label>
                  <select
                    v-model="form.city"
                    required
                    class="w-full bg-slate-50/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-600 focus:bg-white transition cursor-pointer"
                  >
                    <option value="HCM">TP. Hồ Chí Minh</option>
                    <option value="HN">Hà Nội</option>
                    <option value="DN">Đà Nẵng</option>
                    <option value="BD">Bình Dương</option>
                    <option value="LD">Lâm Đồng (Đà Lạt)</option>
                  </select>
                </div>

                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Quận / Huyện *</label>
                  <input
                    type="text"
                    v-model="form.district"
                    required
                    placeholder="Quận 1"
                    class="w-full bg-slate-50/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                  />
                </div>

                <div class="space-y-1.5">
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Phường / Xã *</label>
                  <input
                    type="text"
                    v-model="form.ward"
                    required
                    placeholder="Phường Bến Nghé"
                    class="w-full bg-slate-50/60 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                  />
                </div>
              </div>

              <!-- Địa chỉ cụ thể -->
              <div class="space-y-1.5">
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Số nhà, Tên đường *</label>
                <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
                  <Building class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    v-model="form.street"
                    required
                    placeholder="123 Đường Lê Lợi"
                    class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
                  />
                </div>
              </div>

              <!-- Ghi chú giao hàng -->
              <div class="space-y-1.5">
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">Ghi chú cho shipper (Tùy chọn)</label>
                <textarea
                  rows="2"
                  v-model="form.notes"
                  placeholder="Ví dụ: Giao giờ hành chính, gọi trước 15 phút, đóng gói chống sốc kỹ..."
                  class="w-full bg-slate-50/60 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-emerald-600 focus:bg-white transition resize-none"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Khối 2: Phương thức thanh toán -->
          <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div class="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
                <CreditCard class="w-5 h-5" />
              </div>
              <div>
                <h3 class="text-base font-extrabold text-slate-900">2. Phương Thức Thanh Toán</h3>
                <p class="text-xs text-slate-500 font-normal">Chọn cách thức bạn muốn thanh toán đơn hàng.</p>
              </div>
            </div>

            <div class="space-y-3">
              <!-- Option 1: VietQR -->
              <label
                :class="[
                  'flex items-start gap-4 p-4 rounded-2xl border transition cursor-pointer',
                  form.paymentMethod === 'QR'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-2 ring-emerald-600/20'
                    : 'bg-slate-50/50 border-slate-200 hover:bg-slate-100'
                ]"
              >
                <input type="radio" v-model="form.paymentMethod" value="QR" class="mt-1 text-emerald-800 focus:ring-emerald-600" />
                <div class="space-y-1 flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <QrCode class="w-4 h-4 text-emerald-700" />
                      Chuyển Khoản Ngân Hàng / Quét Mã QR (VietQR)
                    </span>
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Khuyên Dùng
                    </span>
                  </div>
                  <p class="text-xs text-slate-500 font-normal leading-relaxed">
                    Tự động tạo mã QR chính xác số tiền. Hỗ trợ tất cả ứng dụng Ngân hàng & Ví MoMo, VNPay.
                  </p>
                </div>
              </label>

              <!-- Option 2: COD -->
              <label
                :class="[
                  'flex items-start gap-4 p-4 rounded-2xl border transition cursor-pointer',
                  form.paymentMethod === 'COD'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-2 ring-emerald-600/20'
                    : 'bg-slate-50/50 border-slate-200 hover:bg-slate-100'
                ]"
              >
                <input type="radio" v-model="form.paymentMethod" value="COD" class="mt-1 text-emerald-800 focus:ring-emerald-600" />
                <div class="space-y-1 flex-1">
                  <span class="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Banknote class="w-4 h-4 text-amber-600" />
                    Thanh Toán Khi Nhận Hàng (COD)
                  </span>
                  <p class="text-xs text-slate-500 font-normal leading-relaxed">
                    Nhận hàng, kiểm tra cây cảnh tươi xanh nguyên vẹn rồi mới đưa tiền cho nhân viên giao hàng.
                  </p>
                </div>
              </label>

              <!-- Option 3: Card -->
              <label
                :class="[
                  'flex items-start gap-4 p-4 rounded-2xl border transition cursor-pointer',
                  form.paymentMethod === 'CARD'
                    ? 'bg-emerald-50/70 border-emerald-600 ring-2 ring-emerald-600/20'
                    : 'bg-slate-50/50 border-slate-200 hover:bg-slate-100'
                ]"
              >
                <input type="radio" v-model="form.paymentMethod" value="CARD" class="mt-1 text-emerald-800 focus:ring-emerald-600" />
                <div class="space-y-1 flex-1">
                  <span class="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <CreditCard class="w-4 h-4 text-blue-600" />
                    Thẻ ATM Nội Địa / Visa / Mastercard
                  </span>
                  <p class="text-xs text-slate-500 font-normal leading-relaxed">
                    Thanh toán qua cổng bảo mật OnePay / VNPay với các loại thẻ ngân hàng.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        <!-- Cột phải: 5 cols (Tóm tắt & Nút xác nhận đặt hàng) -->
        <div class="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
          <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-3 flex items-center justify-between">
              <span>Đơn Hàng Của Bạn ({{ orderItems.length }} sản phẩm)</span>
              <ShoppingBag class="w-4 h-4 text-emerald-800" />
            </h3>

            <!-- Item Mini List -->
            <div class="space-y-3.5 max-h-72 overflow-y-auto pr-1">
              <div
                v-for="item in orderItems"
                :key="item.id"
                class="flex items-center justify-between gap-3 text-xs border-b border-slate-100 pb-3"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <img :src="item.image" :alt="item.name" class="w-12 h-12 rounded-xl object-cover border border-slate-200/60 shrink-0" />
                  <div class="min-w-0 space-y-0.5">
                    <h4 class="font-bold text-slate-900 truncate">{{ item.name }}</h4>
                    <p class="text-[11px] text-slate-500">Số lượng: x{{ item.quantity }}</p>
                  </div>
                </div>
                <div class="font-extrabold text-slate-900 shrink-0">
                  {{ formatPrice(item.price * item.quantity) }}đ
                </div>
              </div>
            </div>

            <!-- Price Breakdown -->
            <div class="space-y-2.5 text-xs sm:text-sm border-t border-slate-100 pt-4">
              <div class="flex justify-between items-center text-slate-600">
                <span>Tạm tính</span>
                <span class="font-bold text-slate-900">{{ formatPrice(subtotal) }}đ</span>
              </div>
              <div class="flex justify-between items-center text-slate-600">
                <span>Phí vận chuyển toàn quốc</span>
                <span class="font-bold text-emerald-700">Miễn Phí (Freeship)</span>
              </div>
              <div class="flex justify-between items-center text-slate-600">
                <span>Phí bảo vệ môi trường</span>
                <span class="font-medium text-slate-700">15.000đ</span>
              </div>
              <div class="flex justify-between items-center text-emerald-700 font-bold">
                <span>Voucher giảm giá (SENDA10)</span>
                <span>-{{ formatPrice(discount) }}đ</span>
              </div>
            </div>

            <!-- Final Price -->
            <div class="flex justify-between items-center border-t border-slate-200 pt-4">
              <span class="text-sm font-bold text-slate-700">Tổng thanh toán</span>
              <span class="text-xl font-extrabold text-emerald-950">
                {{ formatPrice(finalTotal) }}đ
              </span>
            </div>

            <!-- Terms Agreement -->
            <label class="flex items-start gap-2.5 cursor-pointer text-xs text-slate-600">
              <input type="checkbox" v-model="agreeTerms" required class="mt-0.5 text-emerald-800 rounded focus:ring-emerald-600" />
              <span>
                Tôi đồng ý với <a href="#" class="font-bold text-emerald-800 underline">Điều khoản dịch vụ</a> và chính sách bảo hành cây tươi 7 ngày.
              </span>
            </label>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="!agreeTerms"
              class="w-full bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-bold text-sm py-4 rounded-xl shadow-md shadow-emerald-900/20 transition duration-300 flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.99]"
            >
              <CheckCircle2 class="w-5 h-5" />
              <span>Xác Nhận Đặt Hàng Ngay</span>
              <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <!-- SSL Trust Badge -->
            <div class="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-normal border-t border-slate-100 pt-3">
              <ShieldCheck class="w-4 h-4 text-emerald-600" />
              <span>Bảo mật giao dịch SSL 256-bit chuẩn ngân hàng</span>
            </div>
          </div>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  CreditCard,
  MapPin,
  User,
  Phone,
  Building,
  QrCode,
  Banknote,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from '@lucide/vue'

const router = useRouter()

const form = ref({
  recipientName: 'Lê Minh Anh',
  phone: '0901234567',
  city: 'HCM',
  district: 'Quận 1',
  ward: 'Phường Bến Nghé',
  street: '123 Đường Lê Lợi',
  notes: '',
  paymentMethod: 'QR',
})

const agreeTerms = ref(true)

const orderItems = ref([
  {
    id: 1,
    name: 'Sen Đá Kim Cương Đột Biến',
    price: 185000,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200',
  },
  {
    id: 2,
    name: 'Sen Đá Hoa Hồng Hàn Quốc',
    price: 120000,
    quantity: 2,
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=200',
  },
])

const subtotal = computed(() => {
  return orderItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const discount = computed(() => Math.round(subtotal.value * 0.1))
const envFee = 15000

const finalTotal = computed(() => {
  return subtotal.value + envFee - discount.value
})

const handlePlaceOrder = () => {
  const orderId = 'SD' + Math.floor(100000 + Math.random() * 900000)
  router.push({
    path: '/order-success',
    query: {
      orderId: orderId,
      method: form.value.paymentMethod,
      total: finalTotal.value,
      name: form.value.recipientName,
    },
  })
}

const formatPrice = (val: number) => new Intl.NumberFormat('vi-VN').format(val)
</script>
