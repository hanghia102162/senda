<template>
  <div class="bg-[#fcfcf9] min-h-screen py-12 px-6 md:px-12 lg:px-24">
    <div class="max-w-6xl mx-auto space-y-16">
      <!-- Bố cục 2 cột chính ở trên -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Cột trái: Thư viện hình ảnh (chiếm 5/12 cột trên màn hình lớn) -->
        <div class="lg:col-span-5">
          <ProductGallery :images="productData.images" />
        </div>

        <!-- Cột phải: Thông tin sản phẩm & Đặt hàng (chiếm 7/12 cột) -->
        <div class="lg:col-span-7">
          <ProductInfo :product="productData" />
        </div>
      </div>

      <!-- Khối dưới: Sản phẩm liên quan -->
      <RelatedProducts :items="relatedProducts" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductGallery from '@/components/common/product/ProductGallery.vue'
import ProductInfo from '@/components/common/product/ProductInfo.vue'
import RelatedProducts from '@/components/common/product/RelatedProducts.vue'

// Dữ liệu fix cứng cấu trúc chuẩn cho sản phẩm chính
const productData = ref({
  name: 'Sen Đá Kim Cương',
  scientificName: 'Haworthia cooperi',
  price: 150000,
  oldPrice: 185000,
  description:
    'Known as the "Diamond Succulent" for its translucent, crystalline leaves, this Haworthia is a masterpiece of nature. Perfect for urban indoor spaces, it thrives in low-maintenance environments while adding a touch of ethereal elegance to your collection.',
  careNote:
    'Avoid direct afternoon sun to prevent the delicate "windows" of the leaves from scorching.',
  stock: 12,
  essentials: [
    { icon: '☀️', label: 'Bright Indirect' },
    { icon: '💧', label: 'Low Water' },
    { icon: '🐾', label: 'Pet Friendly' },
  ],
  images: [
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600',
    'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600',
  ],
})

// Dữ liệu danh sách sản phẩm liên quan phía dưới
const relatedProducts = ref([
  {
    id: 201,
    name: 'Sen Đá Đô La Hồng',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400',
  },
  {
    id: 202,
    name: 'Sen Đá Móng Rồng',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  },
  {
    id: 203,
    name: 'Sen Gấm Var',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?w=400',
  },
  {
    id: 204,
    name: 'Sen Đá Phật Bà',
    price: 95000,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
  },
])
</script>
