<script setup lang="ts">
import ResetPasswordForm from '../../common/auth/resetPassword/ResetPasswordForm.vue'
import { AuthService } from '@/modules/auth/api/auth.api'
import { useRouter } from 'vue-router'
import type { ResetPasswordSchema } from '@/modules/auth/schemas/resetPassword.schema'

const router = useRouter()

const handleResetPassword = async (data: ResetPasswordSchema) => {
  try {
    console.log('Đã vào handleResetPassword', data)

    const payload = await AuthService.resetPassword(data)

    console.log(payload)

    await router.push('/auth/login')
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <div class="min-h-screen w-full flex flex-col md:flex-row bg-[#fbfdfa]">
    <!-- PHẦN BÊN TRÁI: BANNER ẢNH (Ẩn trên Mobile, hiện trên Desktop) -->
    <div
      class="w-full md:w-[45%] lg:w-[45%] bg-cover bg-center relative hidden md:block min-h-screen"
      style="
        background-image: url('https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=1000');
      "
    >
      <div class="absolute inset-0 bg-black/20 flex flex-col justify-center items-center p-8">
        <!-- Khối nội dung chèn mờ trung tâm (Frosted Glass Effect) -->
        <div
          class="bg-black/25 backdrop-blur-md border border-white/10 p-8 rounded-2xl max-w-sm text-center text-white shadow-xl"
        >
          <div class="flex items-center justify-center gap-2 text-lg font-bold mb-4 tracking-wide">
            <i class="ri-plant-fill text-xl text-emerald-400"></i>
            <span>Sen Đá Garden</span>
          </div>
          <h3 class="text-xl font-bold mb-3">Mọi khởi đầu mới</h3>
          <p class="text-xs opacity-90 leading-relaxed font-light italic">
            "Mọi khởi đầu mới đều bắt nguồn từ sự chăm sóc và kiên nhẫn. Hãy để tài khoản của bạn
            được làm mới như một mầm non vừa được tưới nước."
          </p>
          <div class="w-8 h-[2px] bg-emerald-400 mx-auto mt-4 rounded-full"></div>
        </div>
      </div>
    </div>

    <!-- PHẦN BÊN PHẢI: FORM TƯƠNG TÁC (Chiếm full màn hình trên mobile) -->
    <div class="w-full md:w-[55%] lg:w-[55%] flex items-center justify-center py-6 bg-[#fbfdfa]">
      <ResetPasswordForm @reset-emit="handleResetPassword" />
    </div>
  </div>
</template>
