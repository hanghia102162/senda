<template>
  <div class="space-y-6 lg:sticky lg:top-8 text-slate-800">
    <!-- Khối Bài Viết Nổi Bật / Khác -->
    <div class="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
      <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-3 flex items-center gap-1.5">
        <BookOpen class="w-4 h-4 text-emerald-800" />
        <span>Bài Viết Liên Quan</span>
      </h3>

      <div class="space-y-4">
        <router-link
          v-for="post in relatedPosts"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="flex items-center gap-3.5 group cursor-pointer"
        >
          <div class="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 relative">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
          <div class="flex flex-col justify-center min-w-0 flex-1">
            <h4
              class="text-xs font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-800 transition"
            >
              {{ post.title }}
            </h4>
            <span class="text-[10px] text-slate-400 mt-1 font-medium">{{ post.published_at }}</span>
          </div>
        </router-link>
      </div>
    </div>

    <!-- Khối Nhận Bản Tin (Newsletter Greenhouse) -->
    <div class="bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-950 text-white rounded-3xl p-6 shadow-md relative overflow-hidden space-y-4">
      <div class="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none"></div>

      <div class="relative z-10 space-y-2">
        <div class="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 bg-white/10 px-2 py-0.5 rounded-md backdrop-blur-xs">
          <Sprout class="w-3 h-3 text-emerald-300" /> Mẹo Nhận Hàng Tuần
        </div>
        <h3 class="text-base sm:text-lg font-extrabold text-white">Gia Nhập Cộng Đồng</h3>
        <p class="text-xs text-emerald-100/80 leading-relaxed font-normal">
          Nhận cẩm nang tưới nước, lịch thuần nắng và các đợt sưu tầm sen đá hiếm sớm nhất.
        </p>

        <form @submit.prevent="handleSubscribe" class="space-y-3 pt-2">
          <input
            type="email"
            v-model="email"
            placeholder="Nhập email của bạn..."
            class="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/50 focus:outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/20 transition"
            required
          />
          <button
            type="submit"
            class="w-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition shadow-sm cursor-pointer"
          >
            Đăng Ký Nhận Tin
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { BLOG_POSTS } from '@/data/blogs'
import { BookOpen, Sprout } from '@lucide/vue'

const props = defineProps({
  currentSlug: { type: String, default: '' },
})

const email = ref('')

const relatedPosts = computed(() => {
  return BLOG_POSTS.filter((p) => p.slug !== props.currentSlug).slice(0, 4)
})

const handleSubscribe = () => {
  if (email.value) {
    alert(`Cảm ơn bạn! Email ${email.value} đã được đăng ký nhận bản tin thành công.`)
    email.value = ''
  }
}
</script>
