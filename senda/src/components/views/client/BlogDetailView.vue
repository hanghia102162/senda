<template>
  <div class="bg-[#f8faf7] min-h-screen text-slate-800 selection:bg-emerald-600 selection:text-white">
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-14">
      <BlogHeader :post="currentPost" />
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
        <div class="lg:col-span-8">
          <BlogContent :post="currentPost" />
        </div>
        <div class="lg:col-span-4">
          <BlogSidebar :currentSlug="currentPost.slug" />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { BLOG_POSTS, type BlogPost } from '@/data/blogs'
import BlogHeader from '@/components/common/blog/BlogHeader.vue'
import BlogContent from '@/components/common/blog/BlogContent.vue'
import BlogSidebar from '@/components/common/blog/BlogSidebar.vue'

const route = useRoute()

const currentPost = computed<BlogPost>(() => {
  const slug = String(route.params.slug)
  const found = BLOG_POSTS.find((p) => p.slug === slug)
  return found || BLOG_POSTS[0]
})
</script>

