<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <RouterLink to="/admin/orders" class="text-sm font-medium text-gray-500 hover:text-[#0f4c3a]">Đơn hàng</RouterLink>
          <span class="text-gray-400 text-sm">/</span>
          <span class="text-sm font-medium text-[#0f4c3a]">Chi tiết #ORD-1029</span>
        </div>
        <div class="flex items-center gap-3">
          <h2 class="text-2xl font-bold text-[#0f4c3a]">Đơn hàng #ORD-1029</h2>
          <span class="bg-orange-100 text-orange-600 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
            Chờ xác nhận
          </span>
        </div>
        <p class="text-sm text-gray-500 mt-1">Đặt lúc: 14:30 - 22/07/2026</p>
      </div>
      <div class="flex gap-3">
        <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2 shadow-sm">
          <span>🖨️</span> In hóa đơn
        </button>
        <button class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Duyệt đơn hàng
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Cột trái: Chi tiết sản phẩm & Thanh toán -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Danh sách sản phẩm -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div class="p-6 border-b border-gray-100">
            <h3 class="text-lg font-bold text-[#0f4c3a]">Sản phẩm đã đặt (3)</h3>
          </div>
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
                <th class="p-4 font-semibold">Sản phẩm</th>
                <th class="p-4 font-semibold text-center">Đơn giá</th>
                <th class="p-4 font-semibold text-center">SL</th>
                <th class="p-4 font-semibold text-right">Thành tiền</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="i in 3" :key="i">
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=100" class="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p class="font-bold text-gray-800">Sen Đá Kim Cương</p>
                      <p class="text-xs text-gray-500">Mã: SD-KC-01</p>
                    </div>
                  </div>
                </td>
                <td class="p-4 text-center text-gray-600">85.000đ</td>
                <td class="p-4 text-center font-bold text-gray-800">1</td>
                <td class="p-4 text-right font-bold text-[#0f4c3a]">85.000đ</td>
              </tr>
            </tbody>
          </table>
          
          <!-- Tổng kết tiền -->
          <div class="p-6 bg-gray-50/50 flex flex-col items-end space-y-2">
            <div class="flex justify-between w-full sm:w-64 text-sm text-gray-600">
              <span>Tạm tính:</span>
              <span class="font-medium">255.000đ</span>
            </div>
            <div class="flex justify-between w-full sm:w-64 text-sm text-gray-600">
              <span>Phí vận chuyển:</span>
              <span class="font-medium">35.000đ</span>
            </div>
            <div class="flex justify-between w-full sm:w-64 text-sm text-emerald-600">
              <span>Giảm giá (Coupon):</span>
              <span class="font-medium">-15.000đ</span>
            </div>
            <div class="w-full sm:w-64 h-px bg-gray-200 my-2"></div>
            <div class="flex justify-between w-full sm:w-64 text-base">
              <span class="font-bold text-gray-800">Tổng cộng:</span>
              <span class="font-extrabold text-[#0f4c3a] text-lg">275.000đ</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Cột phải: Thông tin khách hàng & Giao hàng -->
      <div class="space-y-6">
        <!-- Khách hàng -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Khách hàng</h3>
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full overflow-hidden bg-emerald-100">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" class="w-full h-full object-cover" />
            </div>
            <div>
              <p class="font-bold text-gray-800">Nguyễn Văn A</p>
              <p class="text-xs text-gray-500">Thành viên từ 12/2025</p>
            </div>
          </div>
          <div class="pt-4 border-t border-gray-100 space-y-2 text-sm text-gray-600">
            <p class="flex items-center gap-2"><span class="text-gray-400">📧</span> nguyenvana@gmail.com</p>
            <p class="flex items-center gap-2"><span class="text-gray-400">📞</span> 0901 234 567</p>
          </div>
        </div>

        <!-- Thông tin giao hàng -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-[#0f4c3a]">Giao hàng</h3>
            <button class="text-[#fca34d] text-xs font-semibold hover:underline">Sửa</button>
          </div>
          <div class="space-y-2 text-sm text-gray-600">
            <p class="font-medium text-gray-800">Nguyễn Văn A</p>
            <p>123 Đường Nguyễn Trãi</p>
            <p>Phường Bến Thành, Quận 1</p>
            <p>TP. Hồ Chí Minh</p>
          </div>
          <div class="pt-4 border-t border-gray-100">
            <h4 class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Ghi chú của khách:</h4>
            <p class="text-sm text-gray-600 italic bg-gray-50 p-3 rounded-lg border border-gray-100">
              "Vui lòng giao ngoài giờ hành chính (sau 17h). Xin cảm ơn shop!"
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
