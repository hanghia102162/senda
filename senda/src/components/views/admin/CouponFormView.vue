<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <RouterLink to="/admin/coupons" class="text-sm font-medium text-gray-500 hover:text-[#0f4c3a]">Khuyến mãi</RouterLink>
          <span class="text-gray-400 text-sm">/</span>
          <span class="text-sm font-medium text-[#0f4c3a]">Thêm mã mới</span>
        </div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Tạo mã giảm giá</h2>
      </div>
      <div class="flex gap-3">
        <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Hủy bỏ
        </button>
        <button class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Lưu & Kích hoạt
        </button>
      </div>
    </div>

    <!-- Form layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Cột trái: Thông tin cơ bản & Thiết lập giảm giá -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Thông tin mã giảm giá</h3>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mã Coupon (Code) *</label>
            <input type="text" placeholder="VD: SUMMER2026" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] uppercase font-bold" />
            <p class="text-xs text-gray-500 mt-1">Khách hàng sẽ nhập mã này lúc thanh toán.</p>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô tả chương trình</label>
            <textarea rows="3" placeholder="Khuyến mãi hè dành cho khách hàng mới..." class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]"></textarea>
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Giá trị giảm</h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Loại giảm giá</label>
              <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
                <option>Giảm theo số tiền (VNĐ)</option>
                <option>Giảm theo phần trăm (%)</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mức giảm *</label>
              <input type="number" placeholder="0" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giảm tối đa (Nếu chọn %)</label>
              <input type="number" placeholder="Ví dụ: 50000" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Đơn hàng tối thiểu để áp dụng</label>
              <input type="number" placeholder="Ví dụ: 200000" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
            </div>
          </div>
        </div>
      </div>

      <!-- Cột phải: Cài đặt giới hạn & Thời gian -->
      <div class="space-y-6">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Thời gian áp dụng</h3>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ngày bắt đầu</label>
            <input type="date" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ngày kết thúc</label>
            <input type="date" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Giới hạn sử dụng</h3>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tổng lượt dùng tối đa</label>
            <input type="number" placeholder="Để trống nếu không giới hạn" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
          
          <div class="flex items-center gap-2 mt-4">
            <input type="checkbox" id="limit-user" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" />
            <label for="limit-user" class="text-sm text-gray-700 cursor-pointer">Chỉ dùng 1 lần cho mỗi khách hàng</label>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
</script>
