<template>
  <div class="space-y-4">
    <!-- Ảnh lớn hiển thị chính -->
    <div
      class="bg-white rounded-[2rem] p-4 border border-gray-100 shadow-xs aspect-square flex items-center justify-center overflow-hidden"
    >
      <img
        :src="images[activeIndex]"
        alt="Product main image"
        class="w-full h-full object-cover rounded-[1.5rem] transition duration-300"
      />
    </div>

    <!-- Danh sách ảnh nhỏ (Thumbnails) -->
    <div class="grid grid-cols-4 gap-3">
      <button
        v-for="(img, idx) in images"
        :key="idx"
        @click="activeIndex = idx"
        class="aspect-square rounded-xl overflow-hidden border-2 p-0.5 bg-white transition"
        :class="
          activeIndex === idx ? 'border-emerald-700' : 'border-gray-200/60 hover:border-gray-300'
        "
      >
        <img :src="img" class="w-full h-full object-cover rounded-lg" />
      </button>

      <!-- Nút Video giả lập (như trong ảnh) -->
      <button
        class="aspect-square rounded-xl bg-gray-100 hover:bg-gray-200 flex flex-col items-center justify-center text-gray-500 transition border border-gray-200/60"
      >
        <span class="text-xl">▶</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  images: { type: Array, required: true },
})

const activeIndex = ref(0)
</script>
