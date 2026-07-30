<template>
  <div class="text-[#0f4c3a] space-y-4">
    <div class="flex justify-between items-center border-b border-gray-100 pb-2">
      <h2 class="text-base font-bold tracking-wide">Sổ địa chỉ</h2>
      <button
        class="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition"
      >
        <span>+</span> Thêm địa chỉ mới
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="addr in addresses"
        :key="addr.id"
        class="border rounded-2xl p-5 flex flex-col justify-between space-y-4 transition"
        :class="
          addr.is_default ? 'bg-[#f4f7f4] border-emerald-700/30' : 'bg-white border-gray-200/80'
        "
      >
        <div>
          <div class="flex justify-between items-start">
            <div class="flex items-center gap-2">
              <span class="text-sm">{{ addr.type === 'home' ? '🏠' : '💼' }}</span>
              <span
                v-if="addr.is_default"
                class="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-wide"
              >
                MẶC ĐỊNH
              </span>
            </div>
            <div class="flex gap-3 text-xs text-gray-400">
              <button class="hover:text-emerald-700 transition">✏️</button>
              <button class="hover:text-red-500 transition">🗑️</button>
            </div>
          </div>

          <div class="mt-3 space-y-1">
            <h4 class="text-xs md:text-sm font-bold">{{ addr.title || addr.recipient_name }}</h4>
            <p class="text-xs text-slate-700 font-medium">{{ addr.recipient_name }} - {{ addr.phone }}</p>
            <p class="text-xs text-slate-500 font-light leading-relaxed">
              {{ addr.specific_address }}<br />
              {{ addr.ward }}, {{ addr.district }}
            </p>
          </div>
        </div>

        <div v-if="!addr.is_default" class="pt-2">
          <button class="text-[11px] font-bold text-emerald-700 hover:underline">
            Thiết lập mặc định
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  addresses: { type: Array, required: true },
})
</script>
