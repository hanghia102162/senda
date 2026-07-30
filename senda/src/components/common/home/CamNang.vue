<template>
  <section class="bg-[#f7f7ef] py-12 lg:py-16 px-4 md:px-12 lg:px-24 overflow-hidden">
    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
      <!-- KHỐI BÊN TRÁI: Nội dung chữ & Các bài viết -->
      <div class="lg:col-span-5 flex flex-col justify-center">
        <h2 class="text-3xl md:text-4xl font-semibold text-[#1d3b2f] mb-4">
          Cẩm nang người trồng sen
        </h2>
        <p class="text-[#556b5c] text-base leading-relaxed mb-10">
          Chúng tôi tin rằng việc chăm sóc cây xanh không chỉ là một công việc, mà là một hành trình
          tìm về chốn bình yên trong tâm hồn.
        </p>

        <!-- Danh sách bài viết bài blog -->
        <div class="space-y-6 mb-10">
          <div
            v-for="(post, index) in blogPosts"
            :key="index"
            class="flex gap-4 items-start group cursor-pointer"
          >
            <!-- Khung ảnh bài viết nhỏ -->
            <div class="w-24 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-200">
              <img
                :src="post.image"
                :alt="post.title"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <!-- Nội dung bài viết nhỏ -->
            <div class="flex-1">
              <h4
                class="text-sm font-semibold text-[#1d3b2f] mb-1 group-hover:text-emerald-700 transition-colors"
              >
                {{ post.title }}
              </h4>
              <p class="text-xs text-[#6e8274] line-clamp-2 leading-relaxed">
                {{ post.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Nút Khám Phá -->
        <div>
          <button
            class="bg-[#874f0c] hover:bg-[#6b3e09] text-white font-medium text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-all shadow-sm active:scale-95"
          >
            Khám phá blog
          </button>
        </div>
      </div>

      <!-- KHỐI BÊN PHẢI: Khung ảnh lớn & Hộp thoại trích dẫn (Quote) -->
      <div class="lg:col-span-7 relative flex justify-center lg:justify-end">
        <!-- Khung viền đổ bóng xanh nhạt phía sau ảnh lớn -->
        <div class="relative p-3 bg-[#e6ece7] rounded-[2rem] max-w-[560px] w-full shadow-sm">
          <div class="rounded-[1.5rem] overflow-hidden aspect-[4/3] w-full">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1000"
              alt="Nhà kính trồng sen đá"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Khối text quote hiệu ứng kính mờ (Glassmorphism) đè lên ảnh -->
          <div
            class="absolute bottom-4 left-4 right-4 md:bottom-[-20px] md:left-[-40px] md:right-auto md:max-w-[280px] bg-white/80 md:bg-white/70 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-white/40"
          >
            <p class="text-sm italic font-medium text-[#2d4d3c] leading-relaxed mb-2">
              "Cây cối là những người bạn lặng lẽ, mang lại sự chữa lành diệu kỳ."
            </p>
            <span class="text-[10px] font-bold tracking-wider text-[#6e8274] uppercase block">
              – Chuyên gia làm vườn
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Khai báo mảng dữ liệu cho các bài viết bên trái
const blogPosts = [
  {
    title: 'Tưới nước đúng cách vào mùa hè',
    description: 'Làm sao để sen đá không bị úng rễ khi thời tiết nắng nóng kéo dài...',
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=300',
  },
  {
    title: 'Ánh sáng: Chìa khóa cho màu sắc rực rỡ',
    description: 'Bí quyết để sen đá của bạn giữ được những gam màu pastel tuyệt đẹp...',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300',
  },
]
</script>
