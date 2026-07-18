<template>
  <div>
    <!-- Tiêu đề Header của mục đơn hàng -->
    <div class="flex justify-between items-center mb-4 text-[#0f4c3a]">
      <h3 class="text-lg font-bold tracking-wide">Đơn hàng gần đây</h3>
      <a href="#" class="text-xs font-semibold text-gray-500 hover:text-orange-600 transition"
        >Xem tất cả</a
      >
    </div>

    <!-- Bảng hiển thị dữ liệu -->
    <div class="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full text-left text-sm border-collapse">
        <thead>
          <tr class="bg-[#f7f9f7] text-[#0f4c3a] font-semibold text-xs border-b border-gray-100">
            <th class="p-4">Mã đơn</th>
            <th class="p-4">Ngày đặt</th>
            <th class="p-4">Sản phẩm</th>
            <th class="p-4">Tổng cộng</th>
            <th class="p-4 text-center">Trạng thái</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 text-[#0f4c3a]">
          <tr v-for="order in orders" :key="order.id" class="hover:bg-gray-50/60 transition">
            <td class="p-4 font-medium text-xs">{{ order.id }}</td>
            <td class="p-4 text-xs text-gray-500">{{ order.date }}</td>
            <td class="p-4 max-w-xs truncate font-light text-xs md:text-sm">
              {{ order.products }}
            </td>
            <td class="p-4 font-bold text-xs md:text-sm">{{ formatPrice(order.total) }}đ</td>
            <td class="p-4 text-center">
              <span
                :class="[
                  'inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase',
                  order.status === 'DELIVERING'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-500',
                ]"
              >
                {{ order.status === 'DELIVERING' ? 'Đang giao' : 'Hoàn thành' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
const orders = [
  {
    id: '#SD-99231',
    date: '12/10/2023',
    products: 'Sen Đá Kim Cương (x2)...',
    total: 450000,
    status: 'DELIVERING',
  },
  {
    id: '#SD-98110',
    date: '28/09/2023',
    products: 'Sen Đá Thạch Ngọc (x1)',
    total: 120000,
    status: 'COMPLETED',
  },
]

const formatPrice = (value) => new Intl.NumberFormat('vi-VN').format(value)
</script>
