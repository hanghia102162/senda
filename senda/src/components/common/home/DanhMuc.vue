<template>
  <section class="bg-[#f8faf7] py-12 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-24">
    <div class="max-w-7xl mx-auto space-y-8">
      <!-- Section Header -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div class="space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            <Sparkles class="w-3.5 h-3.5" /> Bộ Sưu Tập Đặc Sắc
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Danh Mục Nổi Bật
          </h2>
        </div>
        <router-link
          to="/store"
          class="text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1 group transition"
        >
          <span>Xem tất cả cửa hàng</span>
          <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </router-link>
      </div>

      <!-- Category Banners Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Card 1: Ảnh lớn (Sen Đá Đột Biến / Echeveria) -->
        <router-link
          :to="{ path: '/store', query: { category: '1' } }"
          class="relative overflow-hidden rounded-3xl group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 min-h-[380px] lg:min-h-[520px] flex flex-col justify-end p-6 sm:p-10 text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=1200&auto=format&fit=crop"
            alt="Sen Đá Đột Biến"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/30 to-transparent"></div>

          <div class="relative z-10 space-y-3">
            <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-emerald-200 text-xs font-semibold">
              <Sprout class="w-3.5 h-3.5" /> Echeveria & Đột Biến
            </span>
            <h3 class="text-3xl sm:text-4xl font-extrabold text-white leading-tight drop-shadow-sm">
              Sen Đá Đột Biến Cao Cấp
            </h3>
            <p class="text-xs sm:text-sm text-emerald-100/90 max-w-md font-normal leading-relaxed line-clamp-2">
              Bộ sưu tập những mẫu sen đá đột biến màu sắc sặc sỡ, dáng hoa hồng độc đáo hiếm có trên thị trường.
            </p>
            <div class="pt-2">
              <span class="inline-flex items-center gap-2 bg-emerald-400 text-emerald-950 font-bold text-xs px-4 py-2.5 rounded-xl group-hover:bg-emerald-300 transition-colors shadow-sm">
                Khám Phá Danh Mục
                <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </router-link>

        <!-- Bên phải: Grid 3 cards -->
        <div class="grid grid-rows-2 gap-6">
          <!-- 2 Cards Trên -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <!-- Card 2: Trang Trí Văn Phòng -->
            <router-link
              :to="{ path: '/store', query: { category: '2' } }"
              class="relative overflow-hidden rounded-3xl group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[220px] sm:min-h-[245px] flex flex-col justify-end p-5 text-white"
            >
              <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=800&auto=format&fit=crop"
                alt="Trang trí văn phòng"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"></div>

              <div class="relative z-10 space-y-1.5">
                <span class="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">Để bàn & Phong thủy</span>
                <h4 class="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Trang Trí Văn Phòng
                </h4>
                <span class="inline-flex items-center gap-1 text-xs font-semibold text-white/90 group-hover:underline">
                  Xem ngay <ArrowRight class="w-3.5 h-3.5" />
                </span>
              </div>
            </router-link>

            <!-- Card 3: Xương Rồng Mini -->
            <router-link
              :to="{ path: '/store', query: { category: '3' } }"
              class="relative overflow-hidden rounded-3xl group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[220px] sm:min-h-[245px] flex flex-col justify-end p-5 text-white"
            >
              <img
                src="https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?q=80&w=800&auto=format&fit=crop"
                alt="Xương Rồng Mini"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"></div>

              <div class="relative z-10 space-y-1.5">
                <span class="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">Dễ chăm & Đa dạng</span>
                <h4 class="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                  Xương Rồng Mini
                </h4>
                <span class="inline-flex items-center gap-1 text-xs font-semibold text-white/90 group-hover:underline">
                  Xem ngay <ArrowRight class="w-3.5 h-3.5" />
                </span>
              </div>
            </router-link>
          </div>

          <!-- Card 4: Dưới (Phụ Kiện Chăm Sóc) -->
          <router-link
            :to="{ path: '/store', query: { category: '5' } }"
            class="relative overflow-hidden rounded-3xl group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 min-h-[220px] sm:min-h-[245px] flex flex-col justify-end p-6 text-white"
          >
            <img
              src="https://images.unsplash.com/photo-1459156212016-c812468e2115?q=80&w=1200&auto=format&fit=crop"
              alt="Phụ Kiện Chăm Sóc"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/40 to-transparent"></div>

            <div class="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <span class="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">Chậu Gốm & Đất Nung</span>
                <h4 class="text-xl sm:text-2xl font-bold text-white">
                  Phụ Kiện Chăm Sóc & Đất Trồng
                </h4>
              </div>
              <span class="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs px-4 py-2 rounded-xl group-hover:bg-white group-hover:text-emerald-950 transition-all shadow-sm w-fit">
                Mua Phụ Kiện <ArrowRight class="w-4 h-4" />
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Sparkles, Sprout, ArrowRight } from '@lucide/vue'
</script>

