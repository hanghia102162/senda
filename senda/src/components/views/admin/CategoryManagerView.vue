<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-[#0f4c3a]">Quản lý danh mục</h2>
        <p class="text-sm text-gray-500 mt-1">Sắp xếp và phân loại sản phẩm của bạn.</p>
      </div>
      <button class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-sm">
        <span>+</span> Thêm danh mục
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Form Thêm/Sửa nhanh bên trái -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 class="text-lg font-bold text-[#0f4c3a] mb-4">Thêm danh mục mới</h3>
        <form class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tên danh mục</label>
            <input type="text" placeholder="VD: Sen đá đột biến" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Đường dẫn (Slug)</label>
            <input type="text" placeholder="VD: sen-da-dot-bien" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Danh mục cha</label>
            <select class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a] bg-white">
              <option>Không có</option>
              <option>Sen Đá</option>
              <option>Phụ Kiện</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
            <textarea rows="3" class="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0f4c3a]"></textarea>
          </div>
          <button type="button" class="w-full bg-[#fca34d] hover:bg-[#e08b3b] text-white font-bold py-2 rounded-lg transition-colors shadow-sm">
            Lưu danh mục
          </button>
        </form>
      </div>

      <!-- Danh sách danh mục bên phải -->
      <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="p-4 border-b border-gray-100 relative">
          <span class="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input type="text" placeholder="Tìm kiếm danh mục..." class="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#0f4c3a] w-full" />
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr class="bg-gray-50 text-gray-500 border-b border-gray-100">
                <th class="p-4 font-semibold w-12"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a]" /></th>
                <th class="p-4 font-semibold">Tên danh mục</th>
                <th class="p-4 font-semibold">Mô tả</th>
                <th class="p-4 font-semibold text-center">Số SP</th>
                <th class="p-4 font-semibold text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="cat in categories" :key="cat.id" class="hover:bg-gray-50/50 transition-colors">
                <td class="p-4"><input type="checkbox" class="rounded border-gray-300 text-[#0f4c3a]" /></td>
                <td class="p-4 font-bold text-[#0f4c3a]">{{ cat.name }}</td>
                <td class="p-4 text-gray-500 text-xs truncate max-w-[150px]">{{ cat.desc }}</td>
                <td class="p-4 text-center font-medium">{{ cat.count }}</td>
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
  </div>
</template>

<script setup>
const categories = [
  { id: 1, name: 'Echeveria', desc: 'Các dòng sen đá hoa hồng, đột biến cánh xòe đẹp mắt...', count: 48 },
  { id: 2, name: 'Haworthia', desc: 'Móng rồng, bánh bao, sen đá kim trong suốt...', count: 32 },
  { id: 3, name: 'Xương rồng mini', desc: 'Xương rồng tai thỏ, xương rồng bánh sinh nhật...', count: 25 },
  { id: 4, name: 'Sen đá Hàn Quốc', desc: 'Giống sen đá nhập khẩu Hàn Quốc màu sắc rực rỡ...', count: 18 },
  { id: 5, name: 'Phụ kiện & Đất trồng', desc: 'Chậu gốm thủ công, đất trộn Pumice, bình tưới...', count: 65 },
]
</script>
