<template>
  <div
    class="relative h-full min-h-screen flex flex-col justify-between p-8 xl:p-12 text-white bg-cover bg-center overflow-hidden select-none"
    style="
      background-image: url('https://images.unsplash.com/photo-1463320726281-696a485928c7?q=80&w=1600&auto=format&fit=crop');
    "
  >
    <!-- Dark & Emerald Gradient Overlay with Subtle Glass Blur -->
    <div class="absolute inset-0 bg-gradient-to-br from-emerald-950/90 via-emerald-900/75 to-teal-950/85 backdrop-blur-[2px]"></div>

    <!-- Decorative Subtle Radial Glows -->
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Top Brand Header -->
    <div class="relative z-10 space-y-6">
      <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-emerald-200 text-xs font-medium tracking-wide">
        <Sprout class="w-4 h-4 text-emerald-400 animate-pulse" />
        <span>Vườn Sen Đá Cao Cấp</span>
      </div>

      <div class="space-y-3">
        <h1 class="text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Sen Đá <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400">Garden</span>
        </h1>
        <p class="text-sm xl:text-base text-emerald-100/85 font-normal max-w-md leading-relaxed">
          Bước vào không gian xanh thư thái. Khám phá bộ sưu tập sen đá hiếm, độc đáo cùng hướng dẫn chăm sóc chuyên sâu.
        </p>
      </div>
    </div>

    <!-- Middle Highlights Cards -->
    <div class="relative z-10 grid grid-cols-2 gap-3 max-w-md my-8">
      <div class="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
        <div class="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
          <Sparkles class="w-5 h-5" />
        </div>
        <div>
          <p class="text-xs font-bold text-white">500+ Mẫu Sen Đá</p>
          <p class="text-[11px] text-emerald-200/80">Đa dạng & Rất hiếm</p>
        </div>
      </div>

      <div class="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
        <div class="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
          <ShieldCheck class="w-5 h-5" />
        </div>
        <div>
          <p class="text-xs font-bold text-white">Cam Kết Tươi Sống</p>
          <p class="text-[11px] text-emerald-200/80">Đổi trả trong 7 ngày</p>
        </div>
      </div>
    </div>

    <!-- Bottom Quote & Rating Card -->
    <div
      class="relative z-10 max-w-md bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-2xl space-y-3"
    >
      <div class="flex items-center gap-1 text-amber-300">
        <Star class="w-4 h-4 fill-amber-300" v-for="i in 5" :key="i" />
        <span class="text-xs font-bold text-white ml-2">4.9/5 (1,200+ Đánh giá)</span>
      </div>
      <p class="text-xs xl:text-sm font-serif italic text-emerald-50/95 leading-relaxed">
        "Nơi gửi gắm niềm yêu thích cây cảnh hoàn hảo. Sen đá nhận được siêu tươi, đóng gói cẩn thận và hướng dẫn rất chi tiết!"
      </p>
      <div class="flex items-center justify-between text-[11px] text-emerald-200 pt-1 border-t border-white/10">
        <span class="font-semibold text-white">— Minh Anh, Yêu Cây Cảnh</span>
        <span class="text-emerald-300/80">Khách hàng thân thiết</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sprout, Sparkles, ShieldCheck, Star } from '@lucide/vue'
</script>

