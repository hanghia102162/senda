<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h2 class="text-2xl font-bold text-[#0f4c3a]">Tổng quan</h2>
      <p class="text-sm text-gray-500 mt-1">Chào mừng bạn quay trở lại, đây là những gì đang diễn ra hôm nay.</p>
    </div>

    <!-- Thẻ thống kê -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Tổng doanh thu"
        value="45.200.000đ"
        trend="12%"
        :isPositive="true"
        icon="💰"
      />
      <StatCard
        title="Đơn hàng mới"
        value="128"
        trend="5%"
        :isPositive="true"
        icon="📦"
      />
      <StatCard
        title="Khách hàng"
        value="1,204"
        trend="2%"
        :isPositive="true"
        icon="👥"
      />
      <StatCard
        title="Đơn bị hủy"
        value="12"
        trend="1%"
        :isPositive="false"
        icon="📉"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Đơn hàng gần đây -->
      <div class="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-lg font-bold text-[#0f4c3a]">Đơn hàng mới nhất</h3>
          <RouterLink to="/admin/orders" class="text-xs font-semibold text-[#fca34d] hover:text-[#d98b40]">Xem tất cả</RouterLink>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="text-xs text-gray-400 border-b border-gray-100">
                <th class="pb-3 font-semibold">Mã ĐH</th>
                <th class="pb-3 font-semibold">Khách hàng</th>
                <th class="pb-3 font-semibold">Tổng tiền</th>
                <th class="pb-3 font-semibold">Trạng thái</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr v-for="order in recentOrders" :key="order.id" class="hover:bg-gray-50/50 transition-colors">
                <td class="py-3 font-medium text-[#0f4c3a]">#{{ order.id }}</td>
                <td class="py-3 text-gray-600">{{ order.customer }}</td>
                <td class="py-3 font-bold text-gray-800">{{ order.total }}</td>
                <td class="py-3">
                  <span :class="[
                    'px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider',
                    order.status === 'Chờ xử lý' ? 'bg-orange-100 text-orange-600' : 'bg-emerald-100 text-emerald-600'
                  ]">
                    {{ order.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Sản phẩm sắp hết -->
      <div class="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 class="text-lg font-bold text-[#0f4c3a] mb-6">Sắp hết hàng</h3>
        <div class="space-y-4">
          <div v-for="product in lowStockProducts" :key="product.id" class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
              <img :src="product.image" alt="" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-semibold text-gray-800 truncate">{{ product.name }}</h4>
              <p class="text-xs text-red-500 font-medium mt-0.5">Còn {{ product.stock }} sản phẩm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import StatCard from '@/components/common/admin/StatCard.vue'

const recentOrders = [
  { id: 'ORD-001', customer: 'Nguyễn Văn A', total: '250.000đ', status: 'Chờ xử lý' },
  { id: 'ORD-002', customer: 'Trần Thị B', total: '450.000đ', status: 'Đang giao' },
  { id: 'ORD-003', customer: 'Lê Văn C', total: '120.000đ', status: 'Chờ xử lý' },
  { id: 'ORD-004', customer: 'Phạm Thị D', total: '890.000đ', status: 'Đang giao' },
]

const lowStockProducts = [
  { id: 1, name: 'Sen Đá Kim Cương Đỏ', stock: 2, image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=100' },
  { id: 2, name: 'Chậu Đất Nung Vẽ Tay', stock: 5, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=100' },
  { id: 3, name: 'Xương Rồng Tai Thỏ', stock: 1, image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=100' },
]
</script>
