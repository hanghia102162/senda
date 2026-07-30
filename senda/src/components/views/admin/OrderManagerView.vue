<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Quản lý đơn hàng</h2>
        <p class="text-sm text-gray-500 mt-1">Theo dõi và xử lý các đơn đặt hàng của khách hàng.</p>
      </div>
      <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span>⬇️</span> Xuất Excel
      </button>
    </div>

    <!-- Filter & Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <!-- Toolbar -->
      <div class="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
        <div class="flex flex-wrap gap-2">
          <!-- Các nút tab lọc nhanh -->
          <button class="px-4 py-2 text-sm font-medium rounded-lg bg-[#0f4c3a] text-white">Tất cả</button>
          <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50">Chờ xác nhận</button>
          <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50">Đang giao</button>
          <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50">Đã hoàn thành</button>
          <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50">Đã Hủy</button>
        </div>
        <div class="relative min-w-[250px]">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input type="text" placeholder="Tìm mã đơn, SĐT..." class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#0f4c3a] w-full" />
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
              <th class="p-4 font-semibold w-12"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></th>
              <th class="p-4 font-semibold">Mã Đơn</th>
              <th class="p-4 font-semibold">Khách Hàng</th>
              <th class="p-4 font-semibold">Ngày Đặt</th>
              <th class="p-4 font-semibold text-right">Tổng Tiền</th>
              <th class="p-4 font-semibold">Thanh Toán</th>
              <th class="p-4 font-semibold">Trạng Thái</th>
              <th class="p-4 font-semibold text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="order in orders" :key="order.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></td>
              <td class="p-4 font-bold text-[#0f4c3a]">#{{ order.id }}</td>
              <td class="p-4">
                <p class="font-medium text-gray-800">{{ order.customer }}</p>
                <p class="text-xs text-gray-500">{{ order.phone }}</p>
              </td>
              <td class="p-4 text-gray-600">{{ order.date }}</td>
              <td class="p-4 font-bold text-gray-800 text-right">{{ order.total }}</td>
              <td class="p-4">
                <div class="flex items-center gap-1.5">
                  <span :class="order.paymentStatus === 'Đã thanh toán' ? 'text-emerald-500' : 'text-gray-400'">●</span>
                  <span class="text-xs font-medium">{{ order.paymentStatus }}</span>
                </div>
              </td>
              <td class="p-4">
                <!-- Dropdown thay đổi trạng thái -->
                <select 
                  v-model="order.status"
                  :class="[
                    'border-none text-xs font-bold uppercase tracking-wider rounded-md px-2 py-1 outline-none cursor-pointer',
                    getStatusClass(order.status)
                  ]"
                >
                  <option value="Chờ xác nhận">Chờ xác nhận</option>
                  <option value="Đang chuẩn bị">Đang chuẩn bị</option>
                  <option value="Đang giao">Đang giao</option>
                  <option value="Đã giao">Đã giao</option>
                  <option value="Đã hủy">Đã hủy</option>
                </select>
              </td>
              <td class="p-4 text-center">
                <button class="text-gray-400 hover:text-[#0f4c3a] transition-colors font-medium">Chi tiết</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Pagination (Tương tự sản phẩm) -->
      <div class="p-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
        <p>Hiển thị 1 đến 5 của 45 đơn hàng</p>
        <div class="flex gap-1">
          <button class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-50" disabled>‹</button>
          <button class="w-8 h-8 rounded-lg bg-[#0f4c3a] text-white font-medium flex items-center justify-center">1</button>
          <button class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center">2</button>
          <button class="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center">›</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const orders = ref([
  { id: 'ORD-1029', customer: 'Nguyễn Văn A', phone: '0901234567', date: '22/07/2026', total: '250.000đ', paymentStatus: 'Đã thanh toán', status: 'Chờ xác nhận' },
  { id: 'ORD-1028', customer: 'Trần Thị B', phone: '0912345678', date: '21/07/2026', total: '450.000đ', paymentStatus: 'Chưa thanh toán', status: 'Đang chuẩn bị' },
  { id: 'ORD-1027', customer: 'Lê Văn C', phone: '0987654321', date: '20/07/2026', total: '1.120.000đ', paymentStatus: 'Đã thanh toán', status: 'Đang giao' },
  { id: 'ORD-1026', customer: 'Phạm Thị D', phone: '0934567890', date: '19/07/2026', total: '85.000đ', paymentStatus: 'Đã thanh toán', status: 'Đã giao' },
  { id: 'ORD-1025', customer: 'Hoàng Văn E', phone: '0945678901', date: '19/07/2026', total: '320.000đ', paymentStatus: 'Chưa thanh toán', status: 'Đã hủy' },
])

const getStatusClass = (status) => {
  switch (status) {
    case 'Chờ xác nhận': return 'bg-orange-100 text-orange-600'
    case 'Đang chuẩn bị': return 'bg-blue-100 text-blue-600'
    case 'Đang giao': return 'bg-purple-100 text-purple-600'
    case 'Đã giao': return 'bg-emerald-100 text-emerald-700'
    case 'Đã hủy': return 'bg-red-100 text-red-600'
    default: return 'bg-gray-100 text-gray-600'
  }
}
</script>
