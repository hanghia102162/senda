<template>
  <div class="text-[#0f4c3a] pt-12 border-t border-gray-100">
    <div class="flex justify-between items-end mb-8">
      <div>
        <span class="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1"
          >Complete the Aesthetic</span
        >
        <h2 class="text-xl md:text-2xl font-extrabold tracking-tight">Related Specimens</h2>
      </div>
      <a
        href="#"
        class="text-xs font-semibold hover:text-emerald-700 underline underline-offset-4 transition"
      >
        View All
      </a>
    </div>

    <!-- Grid danh sách -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div v-for="item in items" :key="item.id" class="group cursor-pointer space-y-3">
        <div
          class="aspect-square rounded-[2rem] overflow-hidden bg-gray-50 border border-gray-100 p-3 flex items-center justify-center"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover rounded-[1.5rem] transition duration-500 group-hover:scale-103"
          />
        </div>
        <div class="px-1">
          <h4 class="text-sm font-bold truncate group-hover:text-emerald-700 transition">
            {{ item.name }}
          </h4>
          <p class="text-xs font-medium text-gray-400 mt-0.5">{{ formatPrice(item.price) }}đ</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
})

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
