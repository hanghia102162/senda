<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Đánh giá sản phẩm</h2>
        <p class="text-sm text-gray-500 mt-1">Kiểm duyệt bình luận và đánh giá từ khách hàng.</p>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead>
            <tr class="bg-gray-50 text-gray-500 border-b border-gray-100 whitespace-nowrap">
              <th class="p-4 font-semibold w-12"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></th>
              <th class="p-4 font-semibold">Khách hàng</th>
              <th class="p-4 font-semibold">Sản phẩm</th>
              <th class="p-4 font-semibold text-center w-32">Đánh giá</th>
              <th class="p-4 font-semibold w-1/3">Nội dung</th>
              <th class="p-4 font-semibold text-center">Trạng Thái</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="review in reviews" :key="review.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a] focus:ring-[#0f4c3a]" /></td>
              <td class="p-4">
                <p class="font-bold text-[#0f4c3a]">{{ review.user }}</p>
                <p class="text-xs text-gray-400">{{ review.date }}</p>
              </td>
              <td class="p-4 text-gray-800 font-medium whitespace-nowrap">{{ review.product }}</td>
              <td class="p-4 text-center">
                <span class="text-yellow-400 text-lg">
                  {{ '★'.repeat(review.rating) }}{{ '☆'.repeat(5 - review.rating) }}
                </span>
              </td>
              <td class="p-4 text-gray-600 text-sm">
                {{ review.content }}
              </td>
              <td class="p-4 text-center whitespace-nowrap">
                <select class="text-xs border border-gray-200 rounded-md px-2 py-1 bg-white outline-none">
                  <option :selected="review.status === 'Đã duyệt'">Đã duyệt</option>
                  <option :selected="review.status === 'Chờ duyệt'">Chờ duyệt</option>
                  <option :selected="review.status === 'Đã ẩn'">Ẩn</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const reviews = [
  { id: 1, user: 'Nguyễn Văn A', product: 'Sen Đá Kim Cương', rating: 5, content: 'Cây đẹp, gói hàng cẩn thận, shipper thân thiện. Rất đáng tiền mua!', date: '22/07/2026', status: 'Đã duyệt' },
  { id: 2, user: 'Trần Thị B', product: 'Chậu Đất Nung', rating: 4, content: 'Chậu hơi xước tí ở mép nhưng không sao, dùng vẫn ổn.', date: '20/07/2026', status: 'Chờ duyệt' },
  { id: 3, user: 'Lê Văn C', product: 'Đất trồng sen', rating: 1, content: 'Link bậy bạ spam quảng cáo xyz...', date: '19/07/2026', status: 'Đã ẩn' },
]
</script>
