<template>
  <!-- Đồng bộ khoảng cách lề px-6 md:px-12 lg:px-24 chuẩn với các phần trước -->
  <section class="bg-[#f7f7ef] py-12 lg:py-16 px-4 md:px-12 lg:px-24">
    <div class="max-w-5xl mx-auto">
      <!-- Khung bo góc với nền Gradient mờ nhẹ theo thiết kế -->
      <div
        class="bg-gradient-to-br from-[#e8efe9] via-[#f1f6f2] to-[#eaebe4] rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 text-center shadow-sm border border-[#e1e6e2]/40"
      >
        <!-- Tiêu đề chính -->
        <h2 class="text-2xl md:text-3xl font-bold text-[#0f4c3a] tracking-wide mb-4">
          Gia nhập cộng đồng người yêu sen
        </h2>

        <!-- Đoạn mô tả ngắn -->
        <p
          class="text-sm md:text-base text-gray-600 font-light max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Đăng ký nhận tin để nhận ưu đãi 10% cho đơn hàng đầu tiên và cập nhật những bí quyết chăm
          sóc cây mới nhất.
        </p>

        <!-- Form đăng ký email -->
        <form
          @submit.prevent="handleSubmit"
          class="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto items-stretch justify-center mb-6"
        >
          <input
            v-model="email"
            type="email"
            placeholder="Địa chỉ email của bạn"
            required
            class="flex-1 px-5 py-3.5 bg-white text-gray-800 rounded-xl text-sm border border-transparent focus:border-[#0f4c3a] focus:outline-none transition placeholder-gray-400 shadow-sm"
          />
          <button
            type="submit"
            class="px-6 py-3.5 bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition duration-300 shadow-sm whitespace-nowrap"
          >
            Đăng ký ngay
          </button>
        </form>

        <!-- Cam kết bảo mật -->
        <p class="text-xs text-gray-500 font-light">
          Chúng tôi cam kết bảo mật thông tin và không gửi spam.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')

const handleSubmit = () => {
  if (!email.value) return

  // Xử lý logic gọi API gửi email của bạn ở đây
  alert(`Cảm ơn bạn đã đăng ký với email: ${email.value}`)

  // Reset input sau khi gửi thành công
  email.value = ''
}
</script>
