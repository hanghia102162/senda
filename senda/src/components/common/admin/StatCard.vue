<template>
  <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <p class="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">{{ title }}</p>
      <h3 class="text-2xl font-extrabold text-[#0f4c3a]">{{ value }}</h3>
      <p class="text-[11px] font-medium mt-1 flex items-center gap-1" :class="isPositive ? 'text-emerald-600' : 'text-red-500'">
        <span>{{ isPositive ? '↗' : '↘' }}</span>
        {{ trend }} so với tháng trước
      </p>
    </div>
    <div class="w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-[#0f4c3a]/5 text-[#0f4c3a]">
      {{ icon }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: String,
  trend: String,
  isPositive: Boolean,
  icon: String,
})
</script>
