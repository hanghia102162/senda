<template>
  <div class="space-y-8 lg:sticky lg:top-6 text-[#0f4c3a]">
    <!-- Khối bài viết liên quan -->
    <div class="bg-white/60 rounded-3xl p-6 border border-gray-100">
      <h3 class="text-sm font-bold uppercase tracking-wider text-gray-400 mb-5">
        Bài viết liên quan
      </h3>

      <div class="space-y-5">
        <a v-for="(post, index) in relatedPosts" :key="index" href="#" class="flex gap-3.5 group">
          <div class="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
          <div class="flex flex-col justify-center min-w-0">
            <h4
              class="text-xs md:text-sm font-semibold leading-snug line-clamp-2 group-hover:text-emerald-700 transition"
            >
              {{ post.title }}
            </h4>
            <span class="text-[10px] text-gray-400 mt-1 font-light">{{ post.date }}</span>
          </div>
        </a>
      </div>
    </div>

    <!-- Khối đăng ký nhận tin (Join the Greenhouse) -->
    <div class="bg-[#1c5c44] text-white rounded-3xl p-6 shadow-sm">
      <h3 class="text-lg font-bold tracking-wide mb-2">Join the Greenhouse</h3>
      <p class="text-xs text-emerald-100/80 leading-relaxed font-light mb-5">
        Nhận những mẹo chăm sóc độc quyền và thông báo về các đợt sưu tầm hiếm nhất.
      </p>

      <form @submit.prevent="handleSubscribe" class="space-y-3">
        <input
          type="email"
          placeholder="Email của bạn..."
          class="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-xs placeholder-white/40 focus:outline-none focus:border-emerald-300 transition"
          required
        />
        <button
          type="submit"
          class="w-full bg-[#a3e635] hover:bg-[#92d42d] text-[#0f4c3a] font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition shadow-sm"
        >
          Đăng ký ngay
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
const relatedPosts = [
  {
    title: 'Lựa chọn ánh sáng hoàn hảo cho ban công nhỏ...',
    date: '19 Tháng 10, 2024',
    image: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=150',
  },
  {
    title: 'Bí mật của hỗn hợp đất thoát nước nhanh',
    date: '15 Tháng 10, 2024',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=150',
  },
  {
    title: 'Hướng dẫn nhân giống sen đá từ lá cho người mới',
    date: '08 Tháng 10, 2024',
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=150',
  },
]

const handleSubscribe = () => {
  alert('Cảm ơn bạn đã đăng ký nhận tin!')
}
</script>
