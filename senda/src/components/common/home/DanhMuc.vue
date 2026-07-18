<template>
  <section class="bg-[#f7f7ef] py-16 px-6 md:px-12 lg:px-24">
    <div class="max-w-7xl mx-auto">
      <h2 class="text-3xl font-bold text-center mb-10">Danh mục nổi bật</h2>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <!-- Ảnh lớn -->
        <div class="relative overflow-hidden rounded-2xl group cursor-pointer">
          <img
            src="../../../assets/img/anh-mo-ta.jpg"
            class="w-full h-[550px] object-cover transition duration-700 group-hover:scale-110"
          />

          <div
            class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
          ></div>

          <div class="absolute bottom-6 left-6 text-white">
            <p class="text-sm uppercase tracking-widest">Cây Kiểng & Sen Đá</p>

            <h3 class="text-4xl font-bold mt-2">Sen Đá Đột Biến</h3>
          </div>
        </div>

        <!-- Bên phải -->
        <div class="grid grid-rows-2 gap-5">
          <!-- Hai ảnh trên -->
          <div class="grid md:grid-cols-2 gap-5">
            <div class="relative overflow-hidden rounded-2xl group cursor-pointer">
              <img
                src="../../../assets/img/anh-mo-ta.jpg"
                class="w-full h-[265px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div class="absolute inset-0 bg-black/25"></div>

              <div class="absolute bottom-5 left-5 text-white">
                <h4 class="text-xl font-semibold">Trang trí văn phòng</h4>
              </div>
            </div>

            <div class="relative overflow-hidden rounded-2xl group cursor-pointer">
              <img
                src="../../../assets/img/anh-mo-ta.jpg"
                class="w-full h-[265px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div class="absolute inset-0 bg-black/25"></div>

              <div class="absolute bottom-5 left-5 text-white">
                <h4 class="text-xl font-semibold">Gói Khởi Đầu</h4>
              </div>
            </div>
          </div>

          <!-- Ảnh dưới -->
          <div class="relative overflow-hidden rounded-2xl group cursor-pointer">
            <img
              src="../../../assets/img/anh-mo-ta.jpg"
              class="w-full h-[260px] object-cover transition duration-700 group-hover:scale-110"
            />

            <div
              class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
            ></div>

            <div class="absolute bottom-5 left-5 text-white">
              <h4 class="text-2xl font-semibold">Phụ Kiện Chăm Sóc</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const categories = [
  {
    title: 'Sen Đá Đột Biến',
    sub: 'Cây Kiểng & Sen Đá',
    image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=1200',
  },
  {
    title: 'Trang trí văn phòng',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
  },
  {
    title: 'Gói Khởi Đầu',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800',
  },
  {
    title: 'Phụ Kiện Chăm Sóc',
    image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=1200',
  },
]
</script>
