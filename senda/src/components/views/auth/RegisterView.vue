<script setup lang="ts">
import RegisterForm from '../../common/auth/register/RegisterForm.vue'
import { AuthService } from '@/modules/auth/api/auth.api'
import { useRouter } from 'vue-router'
import type { RegisterSchema } from '@/modules/auth/schemas/register.schema'

const router = useRouter()

const handleRegister = async (credentials: RegisterSchema) => {
  try {
    console.log('Đã vào handleRegister', credentials)

    const payload = await AuthService.register(credentials)

    console.log(payload)

    router.push('/auth/login')
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <div class="min-h-screen w-full flex flex-col md:flex-row bg-[#fafcfa]">
    <!-- Phần bên TRÁI: Banner Ảnh nền Sen Đá -->
    <div
      class="w-full md:w-[45%] lg:w-[40%] bg-cover bg-center relative hidden md:block min-h-screen"
      style="
        background-image: url('https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=1000');
      "
    >
      <!-- Lớp phủ mờ (Overlay) nếu cần text đè lên -->
      <div class="absolute inset-0 bg-black/10 flex flex-col justify-end p-12 text-white">
        <h1 class="text-4xl font-bold mb-4 drop-shadow-md">Sen Đá Garden</h1>
        <p class="text-sm opacity-90 drop-shadow-sm">
          Create your own sanctuary of stillness. Join our community of plant lovers.
        </p>
      </div>
    </div>

    <!-- Phần bên PHẢI: Khối điền Form -->
    <div
      class="w-full md:w-[55%] lg:w-[60%] flex items-center justify-center overflow-y-auto py-10"
    >
      <RegisterForm @register-submit="handleRegister" />
    </div>
  </div>
</template>
