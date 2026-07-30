<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Quản lý khách hàng</h2>
        <p class="text-sm text-gray-500 mt-1">Quản lý danh sách thành viên và người dùng hệ thống.</p>
      </div>
      <button class="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span>⬇️</span> Xuất dữ liệu
      </button>
    </div>

    <!-- Filter & Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <!-- Toolbar -->
      <div class="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4">
        <div class="flex gap-2">
          <select class="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#0f4c3a] bg-white">
            <option>Tất cả trạng thái</option>
            <option>Đang hoạt động</option>
            <option>Đã khóa</option>
          </select>
        </div>
        <div class="relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input type="text" placeholder="Tìm tên, email, sđt..." class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#0f4c3a] w-full sm:w-64" />
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
              <th class="p-4 font-semibold w-12"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></th>
              <th class="p-4 font-semibold">Khách Hàng</th>
              <th class="p-4 font-semibold">Số ĐT</th>
              <th class="p-4 font-semibold text-center">Số Đơn Hàng</th>
              <th class="p-4 font-semibold text-right">Tổng Chi Tiêu</th>
              <th class="p-4 font-semibold text-center">Trạng Thái</th>
              <th class="p-4 font-semibold text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></td>
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-emerald-100 overflow-hidden flex-shrink-0 flex items-center justify-center font-bold text-emerald-700">
                    {{ user.name.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-bold text-[#0f4c3a]">{{ user.name }}</p>
                    <p class="text-xs text-gray-500">{{ user.email }}</p>
                  </div>
                </div>
              </td>
              <td class="p-4 text-gray-600">{{ user.phone }}</td>
              <td class="p-4 text-center font-bold text-gray-800">{{ user.orderCount }}</td>
              <td class="p-4 text-right font-bold text-[#fca34d]">{{ user.totalSpent }}</td>
              <td class="p-4 text-center">
                <span :class="[
                  'px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider',
                  user.status === 'Đang hoạt động' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
                ]">
                  {{ user.status }}
                </span>
              </td>
              <td class="p-4 text-center space-x-2">
                <button class="text-gray-400 hover:text-red-500 transition-colors" title="Khóa tài khoản">🔒</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const users = [
  { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@gmail.com', phone: '0901234567', orderCount: 12, totalSpent: '4.500.000đ', status: 'Đang hoạt động' },
  { id: 2, name: 'Trần Thị B', email: 'tranthib@gmail.com', phone: '0912345678', orderCount: 3, totalSpent: '850.000đ', status: 'Đang hoạt động' },
  { id: 3, name: 'Lê Văn C', email: 'levanc@spam.com', phone: '0987654321', orderCount: 0, totalSpent: '0đ', status: 'Đã khóa' },
]
</script>
