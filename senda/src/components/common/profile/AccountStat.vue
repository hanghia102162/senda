<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-5 text-[#0f4c3a]">
    <div
      v-for="(stat, index) in stats"
      :key="index"
      class="bg-[#f0f4f1] p-6 rounded-2xl border border-gray-200/20 flex flex-col justify-between min-h-[140px]"
    >
      <div class="text-xl opacity-80">{{ stat.icon }}</div>
      <div class="mt-4">
        <div class="text-3xl font-bold tracking-tight mb-0.5">{{ stat.value }}</div>
        <div class="text-xs text-gray-500 font-medium">{{ stat.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const stats = [
  { label: 'Cây đã mua', value: '12', icon: '🍃' },
  { label: 'Điểm Sen Đá', value: '850', icon: '🏷️' },
  { label: 'Đơn đang giao', value: '02', icon: '🚛' },
]
</script>
