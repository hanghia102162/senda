<template>
  <div
    class="relative hidden lg:flex flex-col justify-between h-full p-12 text-white bg-cover bg-center overflow-hidden"
    style="
      background-image: url('https://images.unsplash.com/photo-1463320726281-696a485928c7?w=1200');
    "
  >
    <!-- Lớp phủ tối (Overlay) giúp text hiển thị rõ ràng trên nền ảnh -->
    <div class="absolute inset-0 bg-[#0f4c3a]/40 backdrop-blur-xs"></div>

    <!-- Phần nội dung phía trên -->
    <div class="relative z-10 space-y-4">
      <h1 class="text-4xl font-extrabold tracking-tight">Sen Đá Garden</h1>
      <p class="text-sm text-emerald-100/90 font-light max-w-sm leading-relaxed">
        Step into our digital sanctuary. Cultivate your collection with the world's rarest
        succulents and expert care.
      </p>
    </div>

    <!-- Phần câu nói trích dẫn (Quote) phía dưới cùng -->
    <div
      class="relative z-10 max-w-md bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10"
    >
      <p class="text-xs md:text-sm font-serif italic text-white/95 leading-relaxed">
        "In every walk with nature, one receives far more than he seeks."
      </p>
      <span class="block text-[11px] font-bold tracking-wider uppercase text-emerald-200 mt-2">
        — John Muir
      </span>
    </div>
  </div>
</template>

<script setup>
// Component tĩnh phục vụ hiển thị banner bên trái
</script>
