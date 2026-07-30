<template>
  <!-- Đồng bộ padding px-6 md:px-12 lg:px-24 giống hệt component cẩm nang -->
  <section class="bg-[#f7f7ef] py-12 lg:py-16 px-4 md:px-12 lg:px-24">
    <div class="max-w-7xl mx-auto">
      <!-- Header: Tối ưu responsive tự động xuống hàng trên mobile -->
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
        <div>
          <p class="text-xs uppercase tracking-widest font-semibold text-[#874f0c]">
            Sản phẩm nổi bật
          </p>
          <h2 class="text-3xl md:text-4xl font-semibold text-[#1d3b2f] mt-2">Sản phẩm đang hot</h2>
          <p class="text-[#556b5c] text-sm mt-2">Những lựa chọn được yêu thích nhất tuần này</p>
        </div>

        <RouterLink
          to="/products"
          class="text-sm font-semibold text-[#874f0c] hover:text-[#6b3e09] transition flex items-center gap-1 self-start sm:self-auto"
        >
          Xem tất cả &rarr;
        </RouterLink>
      </div>

      <!-- Danh sách sản phẩm -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="product in products"
          :key="product.id"
          class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col"
        >
          <!-- Khung ảnh cố định tỉ lệ, tránh méo hình trên desktop -->
          <div class="overflow-hidden aspect-[4/3] w-full bg-gray-100">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <!-- Nội dung card -->
          <div class="p-5 flex flex-col flex-1 justify-between">
            <div>
              <h3
                class="text-lg font-bold text-[#1d3b2f] group-hover:text-emerald-800 transition-colors line-clamp-1"
              >
                {{ product.name }}
              </h3>
              <p class="text-xs text-[#6e8274] mt-2 line-clamp-2 leading-relaxed">
                {{ product.desc }}
              </p>
            </div>

            <!-- Giá & Nút mua -->
            <div class="flex items-center justify-between mt-5 pt-3 border-t border-gray-100">
              <span class="text-lg font-bold text-[#874f0c]">
                {{ product.price }}
              </span>

              <button
                class="bg-[#1d3b2f] text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-[#2d4d3c] transition-all active:scale-95"
              >
                Mua ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import productImage from '../../../assets/img/anh-mo-ta.jpg'

const products = [
  {
    id: 1,
    name: 'Echeveria Lola',
    desc: 'Dễ chăm sóc • Ánh sáng vừa',
    price: '120.000đ',
    image: productImage,
  },
  {
    id: 2,
    name: 'Sen Đá Kim Cương',
    desc: 'Ưa nắng • Ít tưới nước',
    price: '150.000đ',
    image: productImage,
  },
  {
    id: 3,
    name: 'Xương Rồng Mini',
    desc: 'Trang trí bàn làm việc',
    price: '90.000đ',
    image: productImage,
  },
  {
    id: 4,
    name: 'Cây Lưỡi Hổ',
    desc: 'Lọc không khí • Dễ chăm',
    price: '180.000đ',
    image: productImage,
  },
]
</script>
