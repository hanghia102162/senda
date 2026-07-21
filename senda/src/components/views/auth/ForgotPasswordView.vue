<script setup lang="ts">
import ForgotPasswordForm from '@/components/common/auth/forgot/ForgotPasswordForm.vue'
import { AuthService } from '@/modules/auth/api/auth.api'
import type { ForgotSchema } from '@/modules/auth/schemas/forgot.schema'
import { useRouter } from 'vue-router'

const router = useRouter()

const handleForgot = async (data: ForgotSchema) => {
  try {
    console.log('Đã vào handle', data)

    const payload = await AuthService.forgotPassword(data)

    console.log(payload)

    // Ví dụ chuyển sang trang nhập OTP
    await router.push({
      path: '/auth/reset-password',
      query: {
        email: data.email,
      },
    })
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <div class="min-h-screen w-full flex bg-[#fbfdfa]">
    <!-- BANNER TRÁI (Ẩn trên mobile, hiện trên desktop từ mức `md:block`) -->
    <div
      class="hidden md:block md:w-[45%] lg:w-[42%] bg-cover bg-center relative min-h-screen"
      style="
        background-image: url('https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=1000');
      "
    >
      <div class="absolute inset-0 bg-black/15 flex flex-col justify-between p-10 text-white">
        <!-- Logo -->
        <div class="flex items-center gap-2 text-xl font-bold tracking-wide">
          <i class="ri-plant-line text-2xl"></i>
          <span>Sen Đá Garden</span>
        </div>

        <!-- Hộp nội dung kính mờ -->
        <div
          class="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl max-w-md my-auto text-left"
        >
          <h2 class="text-3xl font-bold mb-3 tracking-wide">Nuôi dưỡng sự tĩnh lặng</h2>
          <p class="text-sm opacity-95 leading-relaxed font-light">
            Mỗi loài sen đá mang một câu chuyện riêng về sự kiên cường và vẻ đẹp tối giản. Chúng tôi
            giúp bạn tìm thấy sự an yên ngay trong không gian sống của mình.
          </p>
        </div>

        <!-- Chỉ số góc dưới -->
        <div
          class="flex items-center gap-3 bg-black/20 backdrop-blur-sm w-fit px-4 py-2 rounded-full border border-white/10"
        >
          <div class="flex -space-x-2">
            <img
              class="w-6 h-6 rounded-full border-2 border-white object-cover"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
            />
            <img
              class="w-6 h-6 rounded-full border-2 border-white object-cover"
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
            />
            <img
              class="w-6 h-6 rounded-full border-2 border-white object-cover"
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
            />
          </div>
          <span class="text-xs font-medium text-gray-200">+2,500 người yêu cây đã tham gia</span>
        </div>
      </div>
    </div>

    <!-- KHỐI CHỨA FORM BÊN PHẢI (Trên Mobile chiếm trọn 100% chiều rộng) -->
    <div
      class="w-full md:w-[55%] lg:w-[58%] flex items-center justify-center p-6 bg-[#fbfdfa] min-h-screen"
    >
      <ForgotPasswordForm @forgot-submit="handleForgot" />
    </div>
  </div>
</template>
