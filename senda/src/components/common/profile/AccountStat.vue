<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-slate-800">
    <div
      v-for="(stat, index) in stats"
      :key="index"
      class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between hover:shadow-md transition duration-200 group"
    >
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">{{ stat.label }}</span>
        <div :class="['p-2 rounded-xl transition-colors', stat.bgColor, stat.textColor]">
          <component :is="stat.icon" class="w-5 h-5" />
        </div>
      </div>

      <div class="mt-4 space-y-1">
        <div class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {{ stat.value }}
        </div>
        <p class="text-[11px] text-slate-400 font-medium">{{ stat.subtext }}</p>
      </div>

      <!-- VIP Progress bar for Points -->
      <div v-if="stat.hasProgress" class="mt-3 pt-2 border-t border-slate-100 space-y-1">
        <div class="flex justify-between text-[10px] font-semibold text-slate-500">
          <span>Hạng Vàng</span>
          <span>850 / 1000 điểm</span>
        </div>
        <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
          <div class="bg-gradient-to-r from-amber-400 to-amber-500 h-full rounded-full w-[85%]"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sprout, Award, Truck, Heart } from '@lucide/vue'

const stats = [
  {
    label: 'Cây đã mua',
    value: '12',
    subtext: 'Đã hoàn thành 8 đơn',
    icon: Sprout,
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-700',
  },
  {
    label: 'Điểm Sen Đá',
    value: '850',
    subtext: 'Tích điểm VIP',
    icon: Award,
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600',
    hasProgress: true,
  },
  {
    label: 'Đơn đang giao',
    value: '02',
    subtext: 'Dự kiến hôm nay & mai',
    icon: Truck,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    label: 'Yêu thích',
    value: '08',
    subtext: 'Mẫu cây lưu giữ',
    icon: Heart,
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-600',
  },
]
</script>

