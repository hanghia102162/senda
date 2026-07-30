<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Mã giảm giá</h2>
        <p class="text-sm text-gray-500 mt-1">Tạo và quản lý các chương trình khuyến mãi.</p>
      </div>
      <RouterLink to="/admin/coupons/create" class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span>+</span> Tạo mã mới
      </RouterLink>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
              <th class="p-4 font-semibold">Mã Coupon</th>
              <th class="p-4 font-semibold">Giảm Giá</th>
              <th class="p-4 font-semibold text-center">Đã Dùng</th>
              <th class="p-4 font-semibold">Thời Gian</th>
              <th class="p-4 font-semibold text-center">Trạng Thái</th>
              <th class="p-4 font-semibold text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="coupon in coupons" :key="coupon.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4">
                <p class="font-bold text-[#0f4c3a]">{{ coupon.code }}</p>
                <p class="text-xs text-gray-500 max-w-[150px] truncate">{{ coupon.desc }}</p>
              </td>
              <td class="p-4">
                <span class="font-bold text-[#fca34d]">{{ coupon.discount }}</span>
              </td>
              <td class="p-4 text-center text-gray-600">{{ coupon.used }}/{{ coupon.limit }}</td>
              <td class="p-4 text-xs text-gray-600">
                Từ: {{ coupon.start }}<br/>Đến: {{ coupon.end }}
              </td>
              <td class="p-4 text-center">
                <span :class="[
                  'px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider',
                  coupon.status === 'Đang chạy' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                ]">
                  {{ coupon.status }}
                </span>
              </td>
              <td class="p-4 text-center space-x-2">
                <button class="text-gray-400 hover:text-[#0f4c3a] transition-colors">✏️</button>
                <button class="text-gray-400 hover:text-red-500 transition-colors">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const coupons = [
  { id: 1, code: 'SUMMER26', desc: 'Giảm 10% cho mùa hè (Tối đa 50k)', discount: '10%', used: 45, limit: 100, start: '01/06/2026', end: '31/07/2026', status: 'Đang chạy' },
  { id: 2, code: 'FREESHIP', desc: 'Miễn phí vận chuyển (Tối đa 30k)', discount: '30.000đ', used: 120, limit: '∞', start: '01/01/2026', end: '31/12/2026', status: 'Đang chạy' },
  { id: 3, code: 'NEWYEAR', desc: 'Mừng năm mới', discount: '50.000đ', used: 50, limit: 50, start: '01/01/2026', end: '10/01/2026', status: 'Đã hết hạn' },
]
</script>
