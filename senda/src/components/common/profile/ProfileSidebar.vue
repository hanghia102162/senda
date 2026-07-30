<template>
  <div class="bg-white rounded-3xl p-5 lg:p-6 border border-slate-200/80 shadow-xs flex flex-col items-center text-slate-800 space-y-6">
    <!-- User Avatar & VIP Status -->
    <div class="flex flex-col items-center text-center w-full pb-4 border-b border-slate-100">
      <div class="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-emerald-600 to-teal-800 shadow-md">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80"
          alt="Lê Minh Anh"
          class="w-full h-full object-cover rounded-full border-2 border-white"
        />
        <div class="absolute bottom-0 right-0 p-1 bg-amber-500 text-white rounded-full shadow-sm border-2 border-white" title="Thành Viên Vàng">
          <Crown class="w-3.5 h-3.5" />
        </div>
      </div>

      <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mt-3">Lê Minh Anh</h3>
      <div class="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold uppercase tracking-wider">
        <span>Thành Viên Vàng (VIP)</span>
      </div>
    </div>

    <!-- Navigation Menu Items -->
    <div class="w-full flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-1 lg:pb-0 hide-scrollbar">
      <button
        v-for="item in menuItems"
        :key="item.id"
        type="button"
        @click="changeTab(item.id)"
        :class="[
          'flex-shrink-0 lg:w-full flex items-center justify-center lg:justify-start gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border lg:border-none',
          modelValue === item.id
            ? 'bg-emerald-800 text-white shadow-md shadow-emerald-900/10'
            : 'text-slate-600 bg-slate-50 lg:bg-transparent border-slate-200/80 hover:bg-slate-100 hover:text-slate-900',
        ]"
      >
        <component :is="item.icon" class="w-4 h-4 shrink-0" />
        <span class="whitespace-nowrap">{{ item.label }}</span>
      </button>
    </div>

    <!-- Logout Button -->
    <div class="w-full pt-4 border-t border-slate-100">
      <button
        type="button"
        @click="handleLogout"
        class="w-full border border-rose-200/80 text-rose-600 hover:bg-rose-50 font-bold text-xs uppercase tracking-wider py-3 rounded-xl flex items-center justify-center gap-2 transition duration-200 cursor-pointer active:scale-[0.98]"
      >
        <LogOut class="w-4 h-4" />
        <span>Đăng xuất</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { User, ShoppingBag, Heart, Settings, LogOut, Crown } from '@lucide/vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: 'profile',
  },
})

const emit = defineEmits(['logout', 'update:modelValue', 'tab-change'])

const handleLogout = () => {
  emit('logout')
}

const changeTab = (id: string) => {
  emit('update:modelValue', id)
  emit('tab-change', id)
}

const menuItems = [
  { id: 'profile', label: 'Hồ sơ cá nhân', icon: User },
  { id: 'orders', label: 'Lịch sử đơn hàng', icon: ShoppingBag },
  { id: 'favorites', label: 'Cây yêu thích', icon: Heart },
  { id: 'settings', label: 'Thiết lập tài khoản', icon: Settings },
]
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>

