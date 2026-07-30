<template>
  <section class="grid grid-cols-1 lg:grid-cols-12 min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Cột 1: Banner nghệ thuật (Bên trái) -->
    <div class="hidden lg:block lg:col-span-5 xl:col-span-6 relative">
      <LoginHero />
    </div>

    <!-- Cột 2: Khối Form đăng ký chính (Bên phải) -->
    <div class="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-4 sm:p-8 lg:p-12 relative overflow-hidden bg-white lg:bg-[#f8faf7]">
      <!-- Background Decorative Blur Glows -->
      <div class="absolute -top-32 -right-32 w-96 h-96 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-100/60 rounded-full blur-3xl pointer-events-none"></div>

      <div class="w-full max-w-md relative z-10">
        <RegisterForm @register-submit="handleRegister" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import LoginHero from '../../common/auth/login/LoginHero.vue'
import RegisterForm from '../../common/auth/register/RegisterForm.vue'
import { AuthService } from '@/modules/auth/api/auth.api'
import { useRouter } from 'vue-router'
import type { RegisterSchema } from '@/modules/auth/schemas/register.schema'

const router = useRouter()

const handleRegister = async (credentials: RegisterSchema) => {
  try {
    const payload = await AuthService.register(credentials)
    console.log('Đăng ký thành công:', payload)
    router.push('/auth/login')
  } catch (error) {
    console.error('Lỗi khi đăng ký:', error)
  }
}
</script>

