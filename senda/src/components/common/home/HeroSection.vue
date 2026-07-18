<template>
  <section
    class="relative h-screen bg-cover bg-center"
    :style="{ backgroundImage: `url(${banner})` }"
  >
    <!-- Overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/10"></div>

    <!-- Content -->
    <div class="relative z-10 flex h-full items-center max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
      <div class="max-w-2xl">
        <p class="text-green-200 font-semibold uppercase tracking-[4px] text-sm mb-5">
          Nghệ Thuật Cây Mọng Nước
        </p>

        <h1 class="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          Mang hơi thở thiên nhiên
          <br />
          vào không gian sống
        </h1>

        <p class="mt-6 text-lg md:text-xl text-gray-200 leading-8 max-w-xl">
          Khám phá bộ sưu tập sen đá tuyển chọn, mang lại sự bình yên và vẻ đẹp tinh khiết cho ngôi
          nhà hiện đại của bạn.
        </p>

        <div class="mt-10 flex flex-wrap gap-5">
          <button
            class="rounded-full bg-[#0B7A57] px-8 py-4 text-white font-semibold shadow-lg hover:bg-[#085E43] transition-all duration-300 hover:-translate-y-1"
          >
            MUA NGAY
          </button>

          <button
            class="rounded-full border border-white px-8 py-4 text-white font-semibold hover:bg-white hover:text-[#0B7A57] transition-all duration-300"
          >
            TÌM HIỂU THÊM
          </button>
        </div>
      </div>
    </div>

    <!-- Scroll Down -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-8 h-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </section>
</template>

<script setup>
import banner from '@/assets/img/snapedit_1783678557682.jpeg'
import Button from '../../ui/button/Button.vue'
</script>
