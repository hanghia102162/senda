<template>
  <div class="font-sans antialiased text-[#0f4c3a]">
    <!-- 1. NÚT BẤM TRÒN (FLOATING BUTTON) -->
    <!-- Nút này luôn cố định ở góc dưới cùng bên phải màn hình -->
    <button
      @click="isChatOpen = !isChatOpen"
      class="fixed bottom-6 right-6 w-14 h-14 bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white rounded-full shadow-lg flex items-center justify-center text-xl transition-all duration-300 hover:scale-110 active:scale-95 z-50 focus:outline-none"
    >
      <!-- Icon tin nhắn (hoặc dấu X nếu đang mở hộp thoại) -->
      <span v-if="!isChatOpen">💬</span>
      <span v-else class="text-sm">✕</span>

      <!-- Chấm đỏ thông báo giả lập -->
      <span
        v-if="!isChatOpen"
        class="absolute top-0 right-0 w-3.5 h-3.5 bg-orange-500 border-2 border-[#fcfcf9] rounded-full animate-pulse"
      ></span>
    </button>

    <!-- 2. HỘP THOẠI CHAT (CHAT BOX) -->
    <!-- Khối này sẽ ẩn/hiện dựa trên biến isChatOpen -->
    <div
      v-if="isChatOpen"
      class="fixed bottom-24 right-6 w-[340px] max-w-[calc(100vw-2rem)] bg-white border border-gray-100 rounded-2xl shadow-xl z-50 flex flex-col overflow-hidden transition-all duration-300"
    >
      <!-- Header của hộp thoại -->
      <div class="bg-[#0f4c3a] text-white p-4 flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center text-sm">
          🌱
        </div>
        <div>
          <h3 class="text-xs md:text-sm font-bold">Greenhouse Support</h3>
          <p class="text-[10px] text-emerald-200/80 font-light">
            Chúng mình thường trả lời trong vài phút
          </p>
        </div>
      </div>

      <!-- Khu vực nội dung tin nhắn -->
      <div class="p-4 flex-1 h-64 bg-gray-50/50 overflow-y-auto space-y-3 text-xs md:text-sm">
        <!-- Tin nhắn từ hệ thống -->
        <div class="flex gap-2 items-start max-w-[85%]">
          <div
            class="w-6 h-6 rounded-full bg-emerald-100 flex-shrink-0 flex items-center justify-center text-[10px]"
          >
            🌵
          </div>
          <div
            class="bg-white border border-gray-100 rounded-2xl p-3 text-slate-600 leading-relaxed shadow-2xs"
          >
            Xin chào! Bạn cần hỗ trợ gì về cách chăm sóc hoặc đặt mua sen đá không ạ? 😊
          </div>
        </div>
      </div>

      <!-- Ô nhập nội dung tin nhắn -->
      <div class="p-3 border-t border-gray-100 bg-white flex gap-2 items-center">
        <input
          type="text"
          placeholder="Nhập tin nhắn..."
          class="flex-1 bg-gray-50 border border-gray-200 text-xs px-4 py-2.5 rounded-xl text-[#0f4c3a] placeholder-gray-400 focus:outline-none focus:border-emerald-700 transition"
        />
        <button
          class="w-8 h-8 bg-emerald-50 hover:bg-emerald-100 text-[#0f4c3a] rounded-xl flex items-center justify-center text-xs transition"
        >
          ➤
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Biến trạng thái ẩn/hiện hộp thoại chat
const isChatOpen = ref(false)
</script>
