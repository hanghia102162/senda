<template>
  <div class="text-[#0f4c3a] space-y-4">
    <div class="flex justify-between items-center border-b border-gray-100 pb-2">
      <h2 class="text-base font-bold tracking-wide">Address Book</h2>
      <button
        class="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition"
      >
        <span>+</span> Add New Address
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="addr in addresses"
        :key="addr.id"
        class="border rounded-2xl p-5 flex flex-col justify-between space-y-4 transition"
        :class="
          addr.isDefault ? 'bg-[#f4f7f4] border-emerald-700/30' : 'bg-white border-gray-200/80'
        "
      >
        <div>
          <div class="flex justify-between items-start">
            <div class="flex items-center gap-2">
              <span class="text-sm">{{ addr.type === 'home' ? '🏠' : '💼' }}</span>
              <span
                v-if="addr.isDefault"
                class="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-wide"
              >
                DEFAULT
              </span>
            </div>
            <div class="flex gap-3 text-xs text-gray-400">
              <button class="hover:text-emerald-700 transition">✏️</button>
              <button class="hover:text-red-500 transition">🗑️</button>
            </div>
          </div>

          <div class="mt-3 space-y-1">
            <h4 class="text-xs md:text-sm font-bold">{{ addr.title }}</h4>
            <p class="text-xs text-slate-500 font-light leading-relaxed">
              {{ addr.street }}<br />
              {{ addr.city }}, {{ addr.state }}<br />
              {{ addr.country }}
            </p>
          </div>
        </div>

        <div v-if="!addr.isDefault" class="pt-2">
          <button class="text-[11px] font-bold text-emerald-700 hover:underline">
            Set as Default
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
