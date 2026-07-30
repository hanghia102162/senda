<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <RouterLink to="/admin/products" class="text-sm font-medium text-gray-500 hover:text-[#0f4c3a]">Sản phẩm</RouterLink>
          <span class="text-gray-400 text-sm">/</span>
          <span class="text-sm font-medium text-[#0f4c3a]">Thêm mới</span>
        </div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Thêm sản phẩm mới</h2>
      </div>
      <div class="flex gap-3">
        <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Lưu bản nháp
        </button>
        <button class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Lưu & Xuất bản
        </button>
      </div>
    </div>

    <!-- Layout chia cột -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Cột Trái: Thông tin chính -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Thông tin cơ bản -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Thông tin cơ bản</h3>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
            <input type="text" placeholder="VD: Sen Đá Kim Cương Đỏ" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mã sản phẩm (SKU)</label>
              <input type="text" placeholder="VD: SD-KCD-01" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tên khoa học (Tùy chọn)</label>
              <input type="text" placeholder="VD: Echeveria purpusorum" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô tả chi tiết</label>
            <!-- Giả lập Rich Text Editor -->
            <div class="border border-gray-200 rounded-lg overflow-hidden">
              <div class="bg-gray-50 border-b border-gray-200 p-2 flex gap-2">
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm font-bold">B</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm italic">I</button>
                <button class="px-2 py-1 hover:bg-gray-200 rounded text-sm underline">U</button>
              </div>
              <textarea rows="5" class="w-full px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] resize-y" placeholder="Nhập mô tả sản phẩm..."></textarea>
            </div>
          </div>
        </div>

        <!-- Hướng dẫn chăm sóc (Đặc thù cây trồng) -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Đặc tính & Chăm sóc</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ánh sáng yêu cầu</label>
              <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
                <option>Nắng trực tiếp</option>
                <option>Nắng bán phần / Bóng râm</option>
                <option>Trong nhà</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ghi chú chăm sóc ngắn</label>
              <input type="text" placeholder="VD: Tưới 1 lần/tuần, đất thoát nước tốt" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
          </div>
        </div>

        <!-- Giá & Kho -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Giá bán & Kho hàng</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giá bán *</label>
              <input type="number" placeholder="0" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giá cũ (Khuyến mãi)</label>
              <input type="number" placeholder="0" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Số lượng tồn kho</label>
              <input type="number" placeholder="0" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
          </div>
        </div>
      </div>

      <!-- Cột Phải: Ảnh, Danh mục, Trạng thái -->
      <div class="space-y-6">
        <!-- Phân loại -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Phân loại</h3>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
            <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
              <option>Đang bán</option>
              <option>Bản nháp</option>
              <option>Hết hàng</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Danh mục sản phẩm *</label>
            <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
              <option value="Echeveria">Echeveria</option>
              <option value="Haworthia">Haworthia</option>
              <option value="Xương rồng mini">Xương rồng mini</option>
              <option value="Sen đá Hàn Quốc">Sen đá Hàn Quốc</option>
              <option value="Phụ kiện & Đất trồng">Phụ kiện & Đất trồng</option>
            </select>
          </div>
          <div class="flex items-center gap-2 mt-4">
            <input type="checkbox" id="featured" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" />
            <label for="featured" class="text-sm text-gray-700 cursor-pointer">Nổi bật (Hiển thị trang chủ)</label>
          </div>
        </div>

        <!-- Hình ảnh -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Hình ảnh</h3>
          
          <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <div class="text-3xl mb-2">📸</div>
            <p class="text-sm font-medium text-[#0f4c3a]">Nhấp để tải ảnh lên</p>
            <p class="text-xs text-gray-400 mt-1">PNG, JPG, WEBP lên đến 2MB</p>
          </div>

          <!-- Danh sách ảnh demo -->
          <div class="grid grid-cols-3 gap-2">
            <div class="aspect-square rounded-lg bg-gray-100 overflow-hidden relative group border-2 border-[#0f4c3a]">
              <img src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=150" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button class="text-white text-sm hover:text-red-400">🗑️</button>
              </div>
              <span class="absolute top-1 left-1 bg-[#0f4c3a] text-white text-[8px] font-bold px-1 rounded">CHÍNH</span>
            </div>
            <div class="aspect-square rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 cursor-pointer">
              + Thêm
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
