<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Quản lý Cẩm nang (Blog)</h2>
        <p class="text-sm text-gray-500 mt-1">Viết và chia sẻ kinh nghiệm chăm sóc cây cối.</p>
      </div>
      <RouterLink to="/admin/blog/create" class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span>✍️</span> Viết bài mới
      </RouterLink>
    </div>

    <!-- Filter & Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <!-- Toolbar -->
      <div class="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
        <div class="flex gap-2">
          <button class="px-4 py-2 text-sm font-medium rounded-lg bg-[#0f4c3a] text-white">Đã xuất bản (24)</button>
          <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50">Bản nháp (5)</button>
        </div>
        <div class="relative min-w-[250px]">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input type="text" placeholder="Tìm kiếm tiêu đề bài viết..." class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#0f4c3a] w-full" />
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
              <th class="p-4 font-semibold">Bài Viết</th>
              <th class="p-4 font-semibold">Tác Giả</th>
              <th class="p-4 font-semibold">Danh Mục</th>
              <th class="p-4 font-semibold text-center">Lượt Xem</th>
              <th class="p-4 font-semibold text-center">Trạng Thái</th>
              <th class="p-4 font-semibold text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="post in posts" :key="post.id" class="hover:bg-gray-50/50 transition-colors">
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-14 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                    <img :src="post.image" alt="" class="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p class="font-bold text-[#0f4c3a] truncate max-w-[200px]">{{ post.title }}</p>
                    <p class="text-[10px] text-gray-400">{{ post.date }}</p>
                  </div>
                </div>
              </td>
              <td class="p-4 text-gray-600 font-medium">{{ post.author }}</td>
              <td class="p-4 text-gray-600">{{ post.category }}</td>
              <td class="p-4 text-center font-bold text-gray-800">{{ post.views }}</td>
              <td class="p-4 text-center">
                <span :class="[
                  'px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider',
                  post.status === 'Xuất bản' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'
                ]">
                  {{ post.status }}
                </span>
              </td>
              <td class="p-4 text-center space-x-2">
                <button class="text-gray-400 hover:text-[#0f4c3a] transition-colors" title="Chỉnh sửa">✏️</button>
                <button class="text-gray-400 hover:text-red-500 transition-colors" title="Xóa">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const posts = [
  { id: 1, title: 'Bí quyết tưới nước đúng cách vào mùa hè', date: '22/07/2026', author: 'Lê Minh Anh', category: 'Kinh nghiệm chăm sóc', views: '1,204', status: 'Xuất bản', image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=100' },
  { id: 2, title: 'Ánh sáng và màu sắc của sen đá', date: '15/07/2026', author: 'Nguyễn Văn A', category: 'Kiến thức cơ bản', views: '850', status: 'Xuất bản', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=100' },
  { id: 3, title: 'Cách nhân giống sen đá từ lá cho người mới', date: '10/07/2026', author: 'Lê Minh Anh', category: 'Kinh nghiệm chăm sóc', views: '0', status: 'Bản nháp', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=100' },
]
</script>
