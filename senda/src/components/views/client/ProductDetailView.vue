<template>
  <div class="bg-[#f8faf7] min-h-screen text-slate-800 selection:bg-emerald-600 selection:text-white py-8 sm:py-14 px-4 sm:px-6 lg:px-12">
    <div class="max-w-6xl mx-auto space-y-12 sm:space-y-16">
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <router-link to="/" class="hover:text-emerald-800 transition">Trang chủ</router-link>
        <span>/</span>
        <router-link to="/store" class="hover:text-emerald-800 transition">Cửa hàng</router-link>
        <span>/</span>
        <span class="text-slate-800 font-semibold line-clamp-1">{{ currentProduct.name }}</span>
      </nav>

      <!-- Grid 2 Cột Chi Tiết -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Cột Trái: Thư viện hình ảnh (5 cols) -->
        <div class="lg:col-span-5">
          <ProductGallery :images="currentProduct.galleryImages" />
        </div>

        <!-- Cột Phải: Thông tin & Đặt hàng (7 cols) -->
        <div class="lg:col-span-7">
          <ProductInfo :product="currentProduct" />
        </div>
      </div>

      <!-- Sản phẩm liên quan -->
      <RelatedProducts :items="relatedProducts" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProductGallery from '@/components/common/product/ProductGallery.vue'
import ProductInfo from '@/components/common/product/ProductInfo.vue'
import RelatedProducts from '@/components/common/product/RelatedProducts.vue'
import { PRODUCTS_DATA, type Product } from '@/data/products'

const route = useRoute()

const currentProduct = computed<Product>(() => {
  const param = String(route.params.slug)
  const found = PRODUCTS_DATA.find(
    (p) => p.slug === param || String(p.id) === param
  )
  return found || PRODUCTS_DATA[0]
})

const relatedProducts = computed(() => {
  return PRODUCTS_DATA.filter((p) => p.id !== currentProduct.value.id).slice(0, 4)
})
</script>

