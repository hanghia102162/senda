<template>
  <div class="text-[#0f4c3a] space-y-6">
    <div class="border-b border-gray-100 pb-2">
      <h2 class="text-base font-bold tracking-wide">Tùy chỉnh thông báo & Giao diện</h2>
      <p class="text-xs text-gray-500 mt-1">Quản lý cách chúng tôi liên lạc với bạn và giao diện hiển thị.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Cột trái: Thông báo -->
      <div class="bg-white border border-gray-200/80 rounded-2xl p-5 space-y-5">
        <h3 class="text-sm font-bold border-b border-gray-50 pb-2">Thông báo qua Email</h3>
        
        <div class="space-y-4">
          <label class="flex items-center justify-between cursor-pointer group">
            <div>
              <span class="text-sm font-medium text-gray-700 group-hover:text-[#0f4c3a] transition">Đơn hàng</span>
              <p class="text-[11px] text-gray-400">Cập nhật trạng thái đơn hàng</p>
            </div>
            <div class="relative">
              <input type="checkbox" v-model="prefs.orderEmails" class="sr-only peer">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0f4c3a]"></div>
            </div>
          </label>
          
          <label class="flex items-center justify-between cursor-pointer group">
            <div>
              <span class="text-sm font-medium text-gray-700 group-hover:text-[#0f4c3a] transition">Khuyến mãi</span>
              <p class="text-[11px] text-gray-400">Voucher và ưu đãi đặc biệt</p>
            </div>
            <div class="relative">
              <input type="checkbox" v-model="prefs.promoEmails" class="sr-only peer">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0f4c3a]"></div>
            </div>
          </label>

          <label class="flex items-center justify-between cursor-pointer group">
            <div>
              <span class="text-sm font-medium text-gray-700 group-hover:text-[#0f4c3a] transition">Sản phẩm mới</span>
              <p class="text-[11px] text-gray-400">Sen đá vừa cập bến</p>
            </div>
            <div class="relative">
              <input type="checkbox" v-model="prefs.newProducts" class="sr-only peer">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0f4c3a]"></div>
            </div>
          </label>
          
          <label class="flex items-center justify-between cursor-pointer group">
            <div>
              <span class="text-sm font-medium text-gray-700 group-hover:text-[#0f4c3a] transition">Nhắc nhở chăm sóc</span>
              <p class="text-[11px] text-gray-400">Mẹo tưới nước & bón phân</p>
            </div>
            <div class="relative">
              <input type="checkbox" v-model="prefs.careReminders" class="sr-only peer">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0f4c3a]"></div>
            </div>
          </label>
        </div>
      </div>

      <!-- Cột phải: Ngôn ngữ & Giao diện -->
      <div class="bg-white border border-gray-200/80 rounded-2xl p-5 space-y-5">
        <h3 class="text-sm font-bold border-b border-gray-50 pb-2">Tùy chọn khác</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Ngôn ngữ (Language)</label>
            <div class="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
              <button @click="prefs.language = 'vi'" :class="['flex-1 py-1.5 text-xs font-semibold rounded-lg transition', prefs.language === 'vi' ? 'bg-white text-[#0f4c3a] shadow-sm' : 'text-gray-500 hover:text-gray-700']">Tiếng Việt</button>
              <button @click="prefs.language = 'en'" :class="['flex-1 py-1.5 text-xs font-semibold rounded-lg transition', prefs.language === 'en' ? 'bg-white text-[#0f4c3a] shadow-sm' : 'text-gray-500 hover:text-gray-700']">English</button>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Giao diện (Theme)</label>
            <div class="flex bg-gray-50 p-1 rounded-xl border border-gray-200">
              <button @click="prefs.theme = 'light'" :class="['flex-1 py-1.5 text-xs font-semibold rounded-lg transition flex justify-center items-center gap-1', prefs.theme === 'light' ? 'bg-white text-[#0f4c3a] shadow-sm' : 'text-gray-500 hover:text-gray-700']">
                <span>☀️</span> Sáng
              </button>
              <button @click="prefs.theme = 'dark'" :class="['flex-1 py-1.5 text-xs font-semibold rounded-lg transition flex justify-center items-center gap-1', prefs.theme === 'dark' ? 'bg-[#1a1a1a] text-white shadow-sm' : 'text-gray-500 hover:text-gray-700']">
                <span>🌙</span> Tối
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const prefs = reactive({
  orderEmails: true,
  promoEmails: false,
  newProducts: true,
  careReminders: true,
  language: 'vi',
  theme: 'light'
})
</script>
