<template>
  <div
    class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-[#0f4c3a]"
  >
    <!-- Avatar & Tên -->
    <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-orange-200/60 mb-3">
      <img
        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200"
        alt="Avatar"
        class="w-full h-full object-cover"
      />
    </div>
    <h3 class="text-lg font-bold">Lê Minh Anh</h3>
    <p class="text-xs text-gray-400 font-medium mb-8">Thành viên Bạc</p>

    <!-- Danh sách Menu chức năng -->
    <div class="w-full space-y-2">
      <button
        v-for="item in menuItems"
        :key="item.id"
        @click="activeTab = item.id"
        :class="[
          'w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-medium transition duration-200',
          activeTab === item.id
            ? 'bg-[#fca34d]/20 text-[#a37c5c] font-semibold'
            : 'text-[#0f4c3a] hover:bg-gray-50',
        ]"
      >
        <span class="text-base">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </button>
    </div>

    <!-- Nút Đăng xuất -->
    <button
      @click="handleLogout"
      class="w-full mt-10 border border-red-200 text-red-600 hover:bg-red-50 font-medium text-xs uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 transition duration-200"
    >
      <span>🚪</span> Đăng xuất
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['logout'])
const handleLogout = () => {
  emit('logout')
}
const menuItems = [
  { id: 'profile', label: 'Hồ sơ cá nhân', icon: '👤' },
  { id: 'orders', label: 'Lịch sử đơn hàng', icon: '⏳' },
  { id: 'favorites', label: 'Cây yêu thích', icon: '💚' },
  { id: 'notifications', label: 'Thông báo', icon: '🔔' },
  { id: 'settings', label: 'Thiết lập tài khoản', icon: '⚙️' },
]
</script>
