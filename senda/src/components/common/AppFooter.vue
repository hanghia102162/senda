<template>
  <footer class="bg-[#f0f4f1] text-[#2d4a3e]">
    <!-- SECTION 1: HỆ THỐNG VƯỜN ƯƠM ĐỐI TÁC -->
    <div class="border-b border-gray-300/60 py-12 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto text-center">
        <h3 class="text-xs md:text-sm font-semibold tracking-[0.2em] text-[#6b8278] uppercase mb-8">
          Hệ thống vườn ươm đối tác
        </h3>

        <!-- Khối lưới logo đối tác -->
        <div
          class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60"
        >
          <div
            v-for="(partner, i) in partners"
            :key="i"
            class="flex items-center gap-2 grayscale hover:grayscale-0 transition duration-300 cursor-pointer"
          >
            <component :is="partner.icon" class="w-6 h-6 text-[#2d4a3e]" />
            <span class="font-serif text-base font-medium tracking-wide whitespace-nowrap">{{
              partner.name
            }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- SECTION 2: NỘI DUNG FOOTER CHÍNH -->
    <div class="py-16 px-6 md:px-12 lg:px-24">
      <div
        class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start"
      >
        <!-- Cột 1: Giới thiệu ngắn & Mạng xã hội -->
        <div class="space-y-5">
          <h4 class="text-base font-bold text-[#0f4c3a]">Sen Đá Garden</h4>
          <p class="text-sm font-light leading-relaxed text-[#556e63] max-w-xs">
            Nơi nuôi dưỡng đam mê và mang không gian xanh đến mọi nhà qua những cây mọng nước tuyệt
            vời nhất.
          </p>
          <!-- Mạng xã hội (Các nút tròn màu đục nhẹ) -->
          <div class="flex items-center gap-3 pt-2">
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-[#d6dfd7] hover:bg-[#c4cfc5] flex items-center justify-center transition text-[#0f4c3a]"
            >
              <span class="text-xs font-bold">f</span>
            </a>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-[#d6dfd7] hover:bg-[#c4cfc5] flex items-center justify-center transition text-[#0f4c3a]"
            >
              <span class="text-xs font-bold">ig</span>
            </a>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-[#d6dfd7] hover:bg-[#c4cfc5] flex items-center justify-center transition text-[#0f4c3a]"
            >
              <span class="text-xs font-bold">yt</span>
            </a>
          </div>
        </div>

        <!-- Cột 2: Danh mục Cửa hàng -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-[#0f4c3a] mb-5">Cửa hàng</h4>
          <ul class="space-y-3 text-sm font-light text-[#556e63]">
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Tất cả sản phẩm</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Sen đá quý hiếm</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Combo quà tặng</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Dụng cụ & Phụ kiện</a></li>
          </ul>
        </div>

        <!-- Cột 3: Danh mục Thông tin -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-[#0f4c3a] mb-5">Thông tin</h4>
          <ul class="space-y-3 text-sm font-light text-[#556e63]">
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Về chúng tôi</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Chính sách vận chuyển</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Hướng dẫn thanh toán</a></li>
            <li><a href="#" class="hover:text-[#0f4c3a] transition">Liên hệ</a></li>
          </ul>
        </div>

        <!-- Cột 4: Thông tin Liên hệ -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-[#0f4c3a] mb-5">Liên hệ</h4>
          <ul class="space-y-3.5 text-sm font-light text-[#556e63]">
            <li class="flex items-start gap-2.5">
              <span class="text-gray-400 mt-0.5">📍</span>
              <span>20/29/292 Hào Khê</span>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="text-gray-400">📞</span>
              <a href="tel:0347584418" class="hover:text-[#0f4c3a] transition">0347584418</a>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="text-gray-400">✉️</span>
              <a href="mailto:hello@sendagarden.com" class="hover:text-[#0f4c3a] transition"
                >hanghia102162@gmail.com</a
              >
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- SECTION 3: BẢN QUYỀN & CHÍNH SÁCH -->
    <div
      class="bg-[#e7ede8] py-5 px-6 md:px-12 lg:px-24 border-t border-gray-300/40 text-xs text-[#6b8278]"
    >
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
        <p>© 2026 SEN ĐÁ GARDEN. TẤT CẢ QUYỀN ĐƯỢC BẢO LƯU.</p>
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-[#0f4c3a] transition">ĐIỀU KHOẢN SỬ DỤNG</a>
          <a href="#" class="hover:text-[#0f4c3a] transition">CHÍNH SÁCH BẢO MẬT</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { h } from 'vue'

// Định nghĩa nhanh các icon bằng SVG đơn giản đại diện cho các vườn ươm
const LeafIcon = () =>
  h(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    },
    [
      h('path', {
        d: 'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z',
      }),
      h('path', { d: 'M19 2c-2.26 4.33-5.27 7.14-8 10' }),
    ],
  )
const PlantIcon = () =>
  h(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    },
    [
      h('path', { d: 'M10 22v-6.5' }),
      h('path', { d: 'M14 22v-4' }),
      h('path', {
        d: 'M4.5 10.5C3.5 8.5 4 5.5 6 4.5s5 0 6 2c1-2 4-3 6-2s2.5 4 1.5 6c-1 2-4 3.5-7 3.5s-6-1.5-8-3.5Z',
      }),
    ],
  )
const FlowerIcon = () =>
  h(
    'svg',
    {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '2',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    },
    [
      h('circle', { cx: '12', cy: '12', r: '3' }),
      h('path', {
        d: 'M12 2a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM12 15a3 3 0 0 0-3 3v1a3 3 0 0 0 6 0v-1a3 3 0 0 0-3-3ZM2 12a3 3 0 0 0 3 3h1a3 3 0 0 0 0-6H5a3 3 0 0 0-3 3ZM15 12a3 3 0 0 0 3 3h1a3 3 0 0 0 0-6h-1a3 3 0 0 0-3 3Z',
      }),
    ],
  )

const partners = [
  { name: 'Dalat Farm', icon: LeafIcon },
  { name: 'Green Hub', icon: PlantIcon },
  { name: 'Zen Garden', icon: LeafIcon },
  { name: 'Eco Nursery', icon: FlowerIcon },
]
</script>
