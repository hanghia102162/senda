<template>
  <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 text-slate-800 shadow-xs space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between pb-4 border-b border-slate-100">
      <div>
        <h3 class="text-lg font-extrabold text-slate-900">Lịch Sử Đơn Hàng</h3>
        <p class="text-xs text-slate-500 font-normal mt-0.5">Theo dõi trạng thái giao hàng và chi tiết các đơn mua gần đây.</p>
      </div>

      <router-link to="/store" class="text-xs font-bold text-emerald-800 hover:text-emerald-900 transition flex items-center gap-1">
        <span>Mua thêm cây</span>
        <ArrowRight class="w-3.5 h-3.5" />
      </router-link>
    </div>

    <!-- Orders Cards / Table -->
    <div class="space-y-4">
      <div
        v-for="order in orders"
        :key="order.id"
        class="border border-slate-200/80 rounded-2xl p-5 hover:border-emerald-800/40 transition duration-200 space-y-4"
      >
        <!-- Top Bar -->
        <div class="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-100 pb-3">
          <div class="flex items-center gap-2">
            <span class="font-bold text-slate-900 text-sm">{{ order.id }}</span>
            <span class="text-slate-400">•</span>
            <span class="text-slate-500 font-medium flex items-center gap-1">
              <Calendar class="w-3.5 h-3.5 text-slate-400" />
              {{ order.date }}
            </span>
          </div>

          <span
            :class="[
              'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider',
              order.status === 'DELIVERING'
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            ]"
          >
            <component :is="order.status === 'DELIVERING' ? Truck : CheckCircle2" class="w-3.5 h-3.5" />
            {{ order.status === 'DELIVERING' ? 'Đang giao hàng' : 'Đã hoàn thành' }}
          </span>
        </div>

        <!-- Order Products & Summary -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200/60">
              <img :src="order.image" :alt="order.products" class="w-full h-full object-cover" />
            </div>
            <div class="space-y-0.5">
              <h4 class="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1">{{ order.products }}</h4>
              <p class="text-[11px] text-slate-500 font-normal">Thanh toán qua: {{ order.paymentMethod }}</p>
            </div>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
            <div class="text-left sm:text-right">
              <div class="text-[10px] uppercase font-bold text-slate-400">Tổng tiền</div>
              <div class="text-sm font-extrabold text-emerald-900">{{ formatPrice(order.total) }}đ</div>
            </div>

            <button
              type="button"
              class="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-800 text-slate-700 hover:text-emerald-900 font-bold text-xs transition cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <span>Chi tiết</span>
              <ChevronRight class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Truck, CheckCircle2, Calendar, ArrowRight, ChevronRight } from '@lucide/vue'

const orders = [
  {
    id: '#SD-99231',
    date: '26/07/2026',
    products: 'Sen Đá Kim Cương Đột Biến (x2) + Chậu Đất Nung Handmade',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=200',
    total: 450000,
    paymentMethod: 'Chuyển khoản QR',
    status: 'DELIVERING',
  },
  {
    id: '#SD-98110',
    date: '14/07/2026',
    products: 'Móng Rồng Sọc Bạc (x1) + Xương Rồng Mini Chậu Sứ',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=200',
    total: 280000,
    paymentMethod: 'Thanh toán COD',
    status: 'COMPLETED',
  },
  {
    id: '#SD-97405',
    date: '02/06/2026',
    products: 'Combo 5 Sen Đá Đẻ Nhánh + Đất Trộn Pumice 5kg',
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?q=80&w=200',
    total: 520000,
    paymentMethod: 'Thanh toán COD',
    status: 'COMPLETED',
  },
]

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)
</script>

