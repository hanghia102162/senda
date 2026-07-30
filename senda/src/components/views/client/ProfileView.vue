<template>
  <div class="min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Hero Profile Header Banner -->
    <section class="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <!-- Ambient Glow Background Effects -->
      <div class="absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"></div>

      <div class="max-w-7xl mx-auto relative z-10 space-y-4">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-xs text-emerald-200/80 font-medium">
          <router-link to="/" class="hover:text-white transition">Trang chủ</router-link>
          <span>/</span>
          <span class="text-white font-semibold">Tài khoản cá nhân</span>
        </nav>

        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-2">
          <div class="space-y-2 max-w-2xl">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-semibold backdrop-blur-md border border-white/15">
              <Sparkles class="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Xin chào, {{ userProfile.fullName }}!</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Khu Vườn & Hồ Sơ Cá Nhân
            </h1>
            <p class="text-xs sm:text-sm text-emerald-100/85 font-normal leading-relaxed">
              Quản lý đơn hàng, bộ sưu tập sen đá yêu thích, điểm thưởng VIP và thiết lập tài khoản của bạn.
            </p>
          </div>

          <div class="flex items-center gap-3">
            <router-link
              to="/store"
              class="inline-flex items-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-xs px-5 py-3 rounded-xl transition shadow-md cursor-pointer"
            >
              <ShoppingBag class="w-4 h-4" />
              <span>Mua Sắm Cây Mới</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content Grid -->
    <section class="py-8 sm:py-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Sidebar (3 cols) -->
        <div class="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-8">
          <ProfileSidebar v-model="activeTab" @logout="handleLogout" />
        </div>

        <!-- Main Content (9 cols) -->
        <div class="lg:col-span-8 xl:col-span-9">
          <transition name="fade" mode="out-in">
            <!-- TAB 1: PROFILE -->
            <div v-if="activeTab === 'profile'" key="profile" class="space-y-8">
              <AccountStats />
              <ProfileInfo :initialData="userProfile" @save-profile="handleSaveProfile" />
            </div>

            <!-- TAB 2: ORDERS -->
            <div v-else-if="activeTab === 'orders'" key="orders" class="space-y-8">
              <RecentOrders />
            </div>

            <!-- TAB 3: FAVORITES -->
            <div v-else-if="activeTab === 'favorites'" key="favorites" class="space-y-6">
              <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6">
                <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 class="text-lg font-extrabold text-slate-900">Sen Đá & Cây Yêu Thích</h3>
                    <p class="text-xs text-slate-500 font-normal mt-0.5">Danh sách các mẫu cây bạn đã lưu vào wishlist.</p>
                  </div>
                  <span class="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    {{ favoriteItems.length }} sản phẩm
                  </span>
                </div>

                <div v-if="favoriteItems.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div
                    v-for="item in favoriteItems"
                    :key="item.id"
                    class="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition duration-300 group flex flex-col justify-between"
                  >
                    <div class="relative aspect-square overflow-hidden bg-slate-100">
                      <img :src="item.image" :alt="item.name" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <button
                        type="button"
                        @click="removeFavorite(item.id)"
                        class="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-md text-rose-500 hover:bg-rose-500 hover:text-white transition cursor-pointer"
                        title="Bỏ khỏi yêu thích"
                      >
                        <Heart class="w-4 h-4 fill-rose-500 group-hover:fill-white" />
                      </button>
                    </div>

                    <div class="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div class="space-y-1">
                        <span class="text-[10px] uppercase font-bold text-emerald-700 tracking-wider">{{ item.category }}</span>
                        <h4 class="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-emerald-800 transition">{{ item.name }}</h4>
                        <div class="text-sm font-extrabold text-emerald-950">{{ formatPrice(item.price) }}đ</div>
                      </div>

                      <button
                        type="button"
                        @click="addToCart(item)"
                        class="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <ShoppingCart class="w-3.5 h-3.5" />
                        <span>Thêm Vào Giỏ</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div v-else class="text-center py-12 space-y-3">
                  <Heart class="w-12 h-12 text-slate-300 mx-auto" />
                  <p class="text-xs text-slate-500">Chưa có cây nào trong danh sách yêu thích.</p>
                </div>
              </div>
            </div>

            <!-- TAB 4: SETTINGS -->
            <div v-else-if="activeTab === 'settings'" key="settings" class="space-y-8">
              <SettingsView :userAddresses="userAddresses" />
            </div>
          </transition>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProfileSidebar from '../../common/profile/ProfileSidebar.vue'
import AccountStats from '../../common/profile/AccountStat.vue'
import RecentOrders from '../../common/profile/RecentOrders.vue'
import ProfileInfo from '../../common/profile/ProfileInfo.vue'
import SettingsView from '../../common/profile/SettingsView.vue'

import { AuthService } from '@/modules/auth/api/auth.api.ts'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/auth.store.ts'
import { Sparkles, ShoppingBag, Heart, ShoppingCart } from '@lucide/vue'

const router = useRouter()
const authStore = useAuthStore()
const activeTab = ref('profile')

const userProfile = ref({
  fullName: 'Lê Minh Anh',
  email: 'minhanh@example.com',
  phone: '0901234567',
  bio: 'Đam mê sưu tầm các giống sen đá đột biến và chậu đất nung thủ công.',
})

const favoriteItems = ref([
  {
    id: 1,
    name: 'Sen Đá Kim Cương Đột Biến',
    category: 'Echeveria',
    price: 180000,
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=400',
  },
  {
    id: 2,
    name: 'Móng Rồng Sọc Bạc',
    category: 'Haworthia',
    price: 120000,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=400',
  },
  {
    id: 3,
    name: 'Xương Rồng Tai Thỏ Mini',
    category: 'Xương Rồng',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1519378013747-4499b6f45a1e?q=80&w=400',
  },
])

const userAddresses = ref([
  {
    id: 1,
    type: 'home',
    title: 'Nhà riêng',
    recipient_name: 'Lê Minh Anh',
    phone: '0901234567',
    district: 'Quận 1',
    ward: 'Phường Bến Nghé',
    specific_address: '123 Đường Lê Lợi',
    is_default: true,
  },
  {
    id: 2,
    type: 'work',
    title: 'Công ty',
    recipient_name: 'Lê Minh Anh',
    phone: '0901234567',
    district: 'Quận 3',
    ward: 'Phường 6',
    specific_address: '456 Đường Nguyễn Đình Chiểu',
    is_default: false,
  },
])

const handleSaveProfile = (updatedData: any) => {
  userProfile.value = updatedData
}

const removeFavorite = (id: number) => {
  favoriteItems.value = favoriteItems.value.filter((i) => i.id !== id)
}

const addToCart = (item: any) => {
  alert(`Đã thêm ${item.name} vào giỏ hàng!`)
}

const formatPrice = (val: number) => new Intl.NumberFormat('vi-VN').format(val)

const handleLogout = async () => {
  try {
    await AuthService.logout()
  } catch (err) {
    console.warn('Logout request warning:', err)
  } finally {
    authStore.clearSession()
    router.push('/auth/login')
  }
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>

