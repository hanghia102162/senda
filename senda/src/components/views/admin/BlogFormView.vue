<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <RouterLink to="/admin/blog" class="text-sm font-medium text-gray-500 hover:text-[#0f4c3a]">Bài viết</RouterLink>
          <span class="text-gray-400 text-sm">/</span>
          <span class="text-sm font-medium text-[#0f4c3a]">Viết bài mới</span>
        </div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Soạn thảo bài viết</h2>
      </div>
      <div class="flex gap-3">
        <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Lưu bản nháp
        </button>
        <button class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Đăng bài
        </button>
      </div>
    </div>

    <!-- Layout chia cột -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Cột Trái: Trình soạn thảo -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tiêu đề bài viết *</label>
            <input type="text" placeholder="Nhập tiêu đề hấp dẫn..." class="w-full border border-gray-200 rounded-lg px-4 py-2 text-lg outline-none focus:border-[#0f4c3a]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Đường dẫn (Slug)</label>
            <input type="text" placeholder="VD: bi-quyet-cham-soc-sen-da" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-500 outline-none focus:border-[#0f4c3a]" />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nội dung</label>
            <!-- Giả lập Rich Text Editor cỡ lớn -->
            <div class="border border-gray-200 rounded-lg overflow-hidden">
              <div class="bg-gray-50 border-b border-gray-200 p-2 flex flex-wrap gap-2">
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm font-bold">B</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm italic">I</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm underline">U</button>
                <span class="w-px h-6 bg-gray-300"></span>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm">H1</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm">H2</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm text-gray-600">¶</button>
                <span class="w-px h-6 bg-gray-300"></span>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm">Tải ảnh 🖼️</button>
              </div>
              <textarea rows="15" class="w-full px-4 py-3 text-sm outline-none focus:border-[#0f4c3a] resize-y leading-relaxed" placeholder="Bắt đầu viết những kiến thức tuyệt vời..."></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- Cột Phải: Ảnh đại diện & Phân loại -->
      <div class="space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Ảnh đại diện (Thumbnail)</h3>
          <div class="aspect-video bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors cursor-pointer">
            <span class="text-3xl mb-2">📸</span>
            <span class="text-sm font-medium text-[#0f4c3a]">Tải ảnh lên</span>
          </div>
        </div>
        
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Cài đặt bài viết</h3>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Chuyên mục</label>
            <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
              <option>Kinh nghiệm chăm sóc</option>
              <option>Câu chuyện cây xanh</option>
              <option>Tin tức & Khuyến mãi</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
            <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
              <option>Bản nháp</option>
              <option>Xuất bản ngay</option>
              <option>Lên lịch đăng</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
