<template>
  <!-- Đồng bộ khoảng cách lề px-6 md:px-12 lg:px-24 chuẩn với toàn website -->
  <section class="bg-[#f7f7ef] py-16 px-6 md:px-12 lg:px-24">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
        <!-- Cột trái: Chiếm 1 phần trên Desktop (Sidebar bộ lọc) -->
        <div class="lg:col-span-1">
          <ProductSidebar />
        </div>

        <!-- Cột phải: Chiếm 3 phần trên Desktop (Danh sách sản phẩm) -->
        <div class="lg:col-span-3">
          <ProductGrid />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import ProductGrid from '../../common/store/ProductGrid.vue'
import ProductSidebar from '../../common/store/ProductSidebar.vue'
</script>
