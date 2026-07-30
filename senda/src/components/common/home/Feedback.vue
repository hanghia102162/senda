<template>
  <!-- Đồng bộ khoảng cách lề px-6 md:px-12 lg:px-24 chuẩn với các khối trên -->
  <section class="bg-[#0f4c3a] text-white py-12 lg:py-20 px-4 md:px-12 lg:px-24 text-center">
    <div class="max-w-7xl mx-auto">
      <!-- Biểu tượng dấu nháy kép (Dạng text font đặc biệt hoặc thẻ svg) -->
      <div class="text-4xl font-serif text-[#fca34d] opacity-80 leading-none mb-4">“”</div>

      <!-- Tiêu đề chính -->
      <h2 class="text-2xl md:text-4xl font-semibold mb-10 md:mb-16 tracking-wide">
        Khách hàng nói gì về chúng tôi
      </h2>

      <!-- Khối lưới danh sách đánh giá -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 items-start">
        <div v-for="(item, index) in testimonials" :key="index" class="flex flex-col items-center">
          <!-- Lời nhắn của khách hàng -->
          <p
            class="text-sm md:text-base italic font-light text-gray-200 leading-relaxed mb-6 text-center max-w-sm"
          >
            "{{ item.content }}"
          </p>

          <!-- Thông tin khách hàng (Avatar & Tên) -->
          <div class="flex items-center gap-3 text-left">
            <!-- Khung ảnh đại diện tròn có viền trắng mỏng -->
            <div
              class="w-12 h-12 rounded-full overflow-hidden border border-white/40 bg-emerald-900 flex-shrink-0"
            >
              <img :src="item.avatar" :alt="item.name" class="w-full h-full object-cover" />
            </div>

            <!-- Tên & Địa phương -->
            <div>
              <h4 class="text-sm font-semibold tracking-wide">
                {{ item.name }}
              </h4>
              <p class="text-xs text-gray-300 font-light mt-0.5">
                {{ item.location }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Mảng chứa toàn bộ dữ liệu nội dung, avatar và thông tin khách hàng
const testimonials = [
  {
    content:
      'Sen đá ở đây thực sự rất khỏe và đẹp. Đóng gói cực kỳ cẩn thận, mình nhận được cây vẫn còn nguyên vẹn và tươi rói dù ở xa.',
    name: 'Minh Anh',
    location: 'Hà Nội',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  },
  {
    content:
      'Mình là người mới chơi sen, nhờ sự tư vấn nhiệt tình của shop mà bộ sưu tập của mình đang phát triển rất tốt. Cảm ơn Sen Đá Garden!',
    name: 'Quốc Bảo',
    location: 'Đà Nẵng',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    content:
      'Dịch vụ chuyên nghiệp, sản phẩm chất lượng. Đây là địa chỉ tin cậy mỗi khi mình muốn mua quà tặng cho bạn bè và người thân.',
    name: 'Thanh Lam',
    location: 'TP. Hồ Chí Minh',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  },
]
</script>
