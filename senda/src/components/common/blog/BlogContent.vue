<template>
  <article class="prose prose-emerald max-w-none text-slate-800 leading-relaxed font-normal text-sm sm:text-base space-y-8">
    <!-- Intro Paragraph -->
    <p
      class="text-base sm:text-lg text-slate-700 font-light leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-emerald-800"
    >
      {{ post.contentBlocks.intro }}
    </p>

    <!-- Sections -->
    <div
      v-for="(sec, idx) in post.contentBlocks.sections"
      :key="idx"
      class="space-y-4 pt-2"
    >
      <h2 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
        <CheckCircle2 class="w-5 h-5 text-emerald-700 shrink-0" />
        <span>{{ sec.title }}</span>
      </h2>

      <p class="text-slate-600 leading-relaxed">
        {{ sec.text }}
      </p>

      <!-- Section Image if present -->
      <div v-if="sec.image" class="rounded-2xl overflow-hidden aspect-[16/9] bg-slate-100 shadow-sm my-6">
        <img :src="sec.image" :alt="sec.title" class="w-full h-full object-cover" />
      </div>

      <!-- Tips Callout Box -->
      <div
        v-if="sec.tips && sec.tips.length > 0"
        class="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-5 sm:p-6 space-y-3"
      >
        <div class="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
          <Lightbulb class="w-4 h-4 text-emerald-700" />
          <span>Mẹo Hay Từ Sen Đá Garden</span>
        </div>
        <ul class="space-y-2 text-xs sm:text-sm text-slate-700 list-none pl-0">
          <li v-for="(tip, tIdx) in sec.tips" :key="tIdx" class="flex items-start gap-2.5">
            <Check class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span>{{ tip }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Warnings Box if present -->
    <div
      v-if="post.contentBlocks.warnings"
      class="bg-rose-50/70 border border-rose-200/80 rounded-2xl p-5 sm:p-6 space-y-3 my-6"
    >
      <div class="flex items-center gap-2 text-rose-900 font-bold text-xs sm:text-sm uppercase tracking-wider">
        <AlertTriangle class="w-4 h-4 text-rose-600 shrink-0" />
        <span>{{ post.contentBlocks.warnings.title }}</span>
      </div>
      <ul class="space-y-2 text-xs sm:text-sm text-slate-700 list-disc pl-5">
        <li v-for="(item, wIdx) in post.contentBlocks.warnings.items" :key="wIdx">
          {{ item }}
        </li>
      </ul>
    </div>

    <!-- Quote Block -->
    <blockquote
      v-if="post.contentBlocks.quote"
      class="border-l-4 border-emerald-800 bg-emerald-50/50 px-6 py-4 rounded-r-2xl italic font-serif text-emerald-950 text-base sm:text-lg font-medium my-8 shadow-xs"
    >
      {{ post.contentBlocks.quote }}
    </blockquote>

    <!-- Conclusion -->
    <p v-if="post.contentBlocks.conclusion" class="text-slate-700 font-normal leading-relaxed pt-2">
      {{ post.contentBlocks.conclusion }}
    </p>

    <!-- Footer Share & Back Button -->
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 pt-6 mt-12 text-xs sm:text-sm">
      <div class="flex items-center gap-3">
        <span class="text-slate-500 font-medium">Chia sẻ bài viết:</span>
        <button
          type="button"
          @click="sharePost"
          class="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-emerald-800 text-slate-700 px-3 py-1.5 rounded-xl font-medium transition cursor-pointer shadow-xs"
        >
          <Share2 class="w-3.5 h-3.5 text-emerald-800" />
          <span>Sao chép liên kết</span>
        </button>
      </div>

      <router-link
        to="/blog"
        class="font-bold text-emerald-800 hover:text-emerald-900 transition flex items-center gap-1.5"
      >
        <span>Quay lại danh sách bài viết</span>
        <ArrowRight class="w-4 h-4" />
      </router-link>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { BlogPost } from '@/data/blogs'
import { CheckCircle2, Lightbulb, Check, AlertTriangle, Share2, ArrowRight } from '@lucide/vue'

defineProps({
  post: { type: Object as () => BlogPost, required: true },
})

const sharePost = () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href)
    alert('Đã sao chép liên kết bài viết!')
  }
}
</script>
