<template>
  <div
    @click="goToDetail"
    class="bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-emerald-950/10 group cursor-pointer flex flex-col h-full relative"
  >
    <!-- Image Container -->
    <div class="relative w-full aspect-[4/3] sm:aspect-square overflow-hidden bg-slate-100">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Badges -->
      <div class="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
        <span v-if="product.isNew" class="bg-emerald-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
          <Sparkles class="w-3 h-3" /> Mới
        </span>
        <span v-if="product.oldPrice" class="bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
          -{{ calculateDiscount(product.price, product.oldPrice) }}%
        </span>
        <span v-if="product.isBestSeller" class="bg-amber-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
          <Flame class="w-3 h-3" /> Hot
        </span>
      </div>

      <!-- Wishlist Button -->
      <button
        type="button"
        @click.stop="isLiked = !isLiked"
        class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-md text-slate-600 hover:text-rose-500 hover:bg-white hover:scale-110 transition-all z-10 cursor-pointer"
        :title="isLiked ? 'Đã yêu thích' : 'Thêm vào yêu thích'"
      >
        <Heart :class="['w-4 h-4 transition-colors', isLiked ? 'fill-rose-500 text-rose-500' : '']" />
      </button>

      <!-- Hover Quick Action Button -->
      <div class="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-emerald-950/80 via-emerald-950/40 to-transparent z-10 flex items-end justify-center">
        <button
          type="button"
          @click.stop="addToCart"
          class="w-full bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
        >
          <ShoppingCart class="w-4 h-4" />
          <span>{{ added ? 'Đã thêm vào giỏ!' : 'Thêm vào giỏ' }}</span>
        </button>
      </div>
    </div>

    <!-- Info Container -->
    <div class="p-4 flex flex-col flex-1 justify-between bg-white">
      <div class="space-y-1.5">
        <!-- Light Requirement & Stock Status -->
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-900/10 text-[10px] font-semibold px-2.5 py-0.5 rounded-full">
            <component :is="getLightIcon(product.lightRequirement)" class="w-3 h-3" />
            {{ product.lightRequirement }}
          </span>

          <span class="text-[11px] text-slate-500 font-medium">
            Còn {{ product.stock }} sp
          </span>
        </div>

        <!-- Product Name & Scientific Name -->
        <h3 class="text-slate-900 font-bold text-sm sm:text-base leading-snug group-hover:text-emerald-800 transition-colors line-clamp-1" :title="product.name">
          {{ product.name }}
        </h3>
        <p class="text-slate-600 italic text-xs line-clamp-1">
          {{ product.scientificName || product.name }}
        </p>
      </div>

      <!-- Price Container -->
      <div class="flex items-baseline gap-2 pt-3 mt-2 border-t border-slate-100">
        <span class="text-emerald-900 font-extrabold text-base sm:text-lg">
          {{ formatPrice(product.price) }}đ
        </span>
        <span v-if="product.oldPrice" class="text-slate-400 text-xs line-through font-medium">
          {{ formatPrice(product.oldPrice) }}đ
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Heart, ShoppingCart, Sun, CloudSun, Home, Sparkles, Flame } from '@lucide/vue'

const props = defineProps({
  product: { type: Object, required: true },
})

const router = useRouter()
const isLiked = ref(false)
const added = ref(false)

const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value)

const calculateDiscount = (price: number, oldPrice: number) => {
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

const getLightIcon = (light: string) => {
  switch (light) {
    case 'Nắng gắt': return Sun
    case 'Bán râm': return CloudSun
    case 'Trong nhà': return Home
    default: return Sun
  }
}

const goToDetail = () => {
  const target = props.product.slug || props.product.id
  router.push(`/product/${target}`)
}

const addToCart = () => {
  added.value = true
  setTimeout(() => {
    added.value = false
  }, 1500)
}
</script>


