<template>
  <div class="space-y-6 text-slate-800">
    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-xs text-slate-500 font-medium">
      <router-link to="/" class="hover:text-emerald-800 transition">Trang chủ</router-link>
      <span>/</span>
      <router-link to="/blog" class="hover:text-emerald-800 transition">Cẩm nang</router-link>
      <span>/</span>
      <span class="text-slate-800 font-semibold line-clamp-1">{{ post.title }}</span>
    </nav>

    <!-- Category Tag Badge -->
    <div>
      <span class="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 border border-emerald-900/10 text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
        <Sparkles class="w-3.5 h-3.5 text-emerald-700" />
        {{ post.category }}
      </span>
    </div>

    <!-- Main Title -->
    <h1 class="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
      {{ post.title }}
    </h1>

    <p v-if="post.subtitle" class="text-sm sm:text-base text-slate-600 font-normal leading-relaxed italic">
      {{ post.subtitle }}
    </p>

    <!-- Author & Metadata Row -->
    <div class="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 border-y border-slate-200/80 py-4">
      <div class="flex items-center gap-3">
        <img
          :src="post.author.avatar"
          :alt="post.author.name"
          class="w-10 h-10 rounded-full object-cover border border-emerald-100 shadow-xs"
        />
        <div>
          <p class="font-bold text-slate-900 text-xs sm:text-sm">{{ post.author.name }}</p>
          <p class="text-[11px] text-slate-500 font-normal">{{ post.author.role }}</p>
        </div>
      </div>

      <div class="flex items-center gap-4 text-xs font-medium">
        <span class="flex items-center gap-1.5">
          <Calendar class="w-3.5 h-3.5 text-slate-400" />
          {{ post.published_at }}
        </span>
        <span>•</span>
        <span class="flex items-center gap-1.5">
          <Clock class="w-3.5 h-3.5 text-slate-400" />
          {{ post.read_time }} phút đọc
        </span>
      </div>
    </div>

    <!-- Article Featured Image -->
    <div class="rounded-3xl overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-slate-100 shadow-md relative">
      <img
        :src="post.image"
        :alt="post.title"
        class="w-full h-full object-cover"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from '@/data/blogs'
import { Sparkles, Calendar, Clock } from '@lucide/vue'

defineProps({
  post: { type: Object as () => BlogPost, required: true },
})
</script>
