<template>
  <section class="bg-[#f7f7ef] py-16 px-6 md:px-12 lg:px-24">
    <div class="max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <!-- Cột trái: Chiếm 1 phần (Sidebar) -->
        <div class="lg:col-span-1 lg:sticky lg:top-6">
          <ProfileSidebar @logout="handleLogout" />
        </div>

        <!-- Cột phải: Chiếm 3 phần (Nội dung chi tiết) -->
        <div class="lg:col-span-3 space-y-10">
          <!-- Lời chào & Nút Mua sắm -->
          <div
            class="flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-[#0f4c3a]"
          >
            <div>
              <h1 class="text-3xl font-bold tracking-wide">Chào Anh,</h1>
              <p class="text-sm font-light text-gray-600 mt-1 max-w-xl leading-relaxed">
                Hôm nay khu vườn của bạn thế nào? Chúng tôi đã cập nhật 3 loại sen đá mới phù hợp
                với điều kiện ánh sáng của bạn.
              </p>
            </div>
            <button
              class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-sm transition self-start sm:self-auto whitespace-nowrap"
            >
              Mua sắm ngay
            </button>
          </div>

          <!-- Các khối dữ liệu -->
          <AccountStats />
          <RecentOrders />

          <!-- Phần: Cây bạn đang quan tâm -->
          <div>
            <div class="flex justify-between items-center mb-6 text-[#0f4c3a]">
              <h3 class="text-lg font-bold tracking-wide">Cây bạn đang quan tâm</h3>
              <div class="flex gap-2">
                <button
                  class="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-xs hover:border-[#0f4c3a] transition"
                >
                  ‹
                </button>
                <button
                  class="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-xs hover:border-[#0f4c3a] transition"
                >
                  ›
                </button>
              </div>
            </div>

            <!-- List sản phẩm quan tâm mẫu -->
            <div class="grid grid-cols-2 md:grid-cols-3 gap-5">
              <div
                v-for="i in 3"
                :key="i"
                class="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group cursor-pointer relative aspect-[4/5]"
              >
                <img
                  src="https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400"
                  class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />
                <button
                  class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm text-red-500 text-sm"
                >
                  ❤️
                </button>
              </div>
            </div>
          </div>
          <SettingsView />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import ProfileSidebar from '../../common/profile/ProfileSidebar.vue'
import AccountStats from '../../common/profile/AccountStat.vue'
import RecentOrders from '../../common/profile/RecentOrders.vue'
import SettingsView from '../../common/profile/SettingsView.vue'

import { AuthService } from '@/modules/auth/api/auth.api.ts'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/auth.store.ts'
const router = useRouter()
const authStore = useAuthStore()
const handleLogout = async () => {
  console.log(authStore.access_token)
  await AuthService.logout()
  authStore.clearSession()
  router.push('/login')
}
</script>
