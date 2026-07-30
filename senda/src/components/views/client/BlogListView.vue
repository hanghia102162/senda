<template>
  <div class="bg-[#f8faf7] min-h-screen font-sans text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Hero Banner -->
    <section class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto relative z-10 text-center space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-md border border-white/15">
          <BookOpen class="w-4 h-4 text-emerald-300 animate-pulse" />
          <span>Kiến Thức Sen Đá A - Z</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Cẩm Nang Trồng & Chăm Sóc Sen Đá
        </h1>

        <p class="text-xs sm:text-sm md:text-base max-w-2xl mx-auto text-emerald-100/85 font-normal leading-relaxed">
          Tổng hợp bí quyết tưới nước, phối trộn đất thoát nước, trị rệp sáp và kỹ thuật nhân giống chuẩn nhà vườn dành cho người yêu cây.
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16">
      <!-- Category Filter Pills Bar -->
      <div class="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="activeCategory = cat"
          :class="[
            'px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border',
            activeCategory === cat
              ? 'bg-emerald-800 border-emerald-800 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-800/40 hover:bg-slate-50'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Featured Article (Bài viết nổi bật) -->
      <div
        v-if="featuredPost && (activeCategory === 'Tất cả' || activeCategory === featuredPost.category)"
        class="mb-12 group cursor-pointer"
        @click="goToPost(featuredPost.slug)"
      >
        <div class="relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col lg:flex-row">
          <div class="lg:w-3/5 h-64 sm:h-80 lg:h-[420px] overflow-hidden relative bg-slate-100">
            <img
              :src="featuredPost.image"
              :alt="featuredPost.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute top-4 left-4 bg-emerald-800/90 text-white backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold shadow-sm uppercase tracking-wider">
              {{ featuredPost.category }}
            </div>
          </div>

          <div class="lg:w-2/5 p-6 sm:p-10 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span class="flex items-center gap-1">
                  <Calendar class="w-3.5 h-3.5 text-slate-400" />
                  {{ featuredPost.published_at }}
                </span>
                <span>•</span>
                <span class="flex items-center gap-1">
                  <Clock class="w-3.5 h-3.5 text-slate-400" />
                  {{ featuredPost.read_time }} phút đọc
                </span>
              </div>

              <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight group-hover:text-emerald-800 transition-colors">
                {{ featuredPost.title }}
              </h2>

              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                {{ featuredPost.excerpt }}
              </p>
            </div>

            <div class="flex items-center justify-between pt-6 mt-6 border-t border-slate-100">
              <div class="flex items-center gap-3">
                <img :src="featuredPost.author.avatar" :alt="featuredPost.author.name" class="w-9 h-9 rounded-full object-cover border border-slate-200" />
                <div>
                  <div class="text-xs font-bold text-slate-900">{{ featuredPost.author.name }}</div>
                  <div class="text-[10px] text-slate-500">{{ featuredPost.author.role }}</div>
                </div>
              </div>

              <span class="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 group-hover:translate-x-1 transition-transform">
                Đọc tiếp <ArrowRight class="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Articles Grid -->
      <div v-if="gridPosts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <article
          v-for="post in gridPosts"
          :key="post.id"
          @click="goToPost(post.slug)"
          class="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col h-full"
        >
          <div class="h-52 overflow-hidden relative bg-slate-100">
            <img
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-emerald-900 border border-emerald-900/10 px-3 py-0.5 rounded-full text-[10px] font-bold shadow-xs uppercase tracking-wider">
              {{ post.category }}
            </div>
          </div>

          <div class="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
            <div class="space-y-2">
              <div class="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                <Calendar class="w-3 h-3 text-slate-400" />
                <span>{{ post.published_at }}</span>
                <span>•</span>
                <Clock class="w-3 h-3 text-slate-400" />
                <span>{{ post.read_time }} phút</span>
              </div>

              <h3 class="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-emerald-800 transition-colors line-clamp-2">
                {{ post.title }}
              </h3>

              <p class="text-xs text-slate-600 leading-relaxed line-clamp-3">
                {{ post.excerpt }}
              </p>
            </div>

            <div class="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
              <div class="flex items-center gap-2">
                <img :src="post.author.avatar" :alt="post.author.name" class="w-7 h-7 rounded-full object-cover" />
                <span class="text-xs font-semibold text-slate-700">{{ post.author.name }}</span>
              </div>
              <span class="text-xs font-bold text-emerald-800 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Xem bài <ArrowRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty State -->
      <div v-else-if="!featuredPost || (activeCategory !== 'Tất cả' && activeCategory !== featuredPost.category)" class="text-center py-16 px-4 bg-white rounded-2xl border border-slate-200 space-y-3">
        <div class="inline-flex p-3 bg-slate-100 text-slate-400 rounded-full">
          <BookOpen class="w-8 h-8" />
        </div>
        <h3 class="text-base font-bold text-slate-900">Không tìm thấy bài viết</h3>
        <p class="text-xs text-slate-500">Chưa có bài viết nào thuộc danh mục "{{ activeCategory }}".</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BLOG_POSTS } from '@/data/blogs'
import { BookOpen, Calendar, Clock, ArrowRight } from '@lucide/vue'

const router = useRouter()

const categories = ['Tất cả', 'Tưới nước', 'Trộn đất', 'Nhân giống', 'Trừ bệnh']
const activeCategory = ref('Tất cả')

const featuredPost = computed(() => BLOG_POSTS[0])

const gridPosts = computed(() => {
  if (activeCategory.value === 'Tất cả') {
    return BLOG_POSTS.slice(1)
  }
  return BLOG_POSTS.filter(p => p.category === activeCategory.value)
})

const goToPost = (slug: string) => {
  router.push(`/blog/${slug}`)
}
</script>

