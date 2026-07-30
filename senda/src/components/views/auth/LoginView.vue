<template>
  <!-- Toàn màn hình chia làm 2 cột đối xứng lý tưởng trên màn lớn (lg) -->
  <section class="grid grid-cols-1 lg:grid-cols-12 min-h-screen bg-[#f8faf7] text-slate-800 selection:bg-emerald-600 selection:text-white">
    <!-- Cột 1: Giao diện banner nghệ thuật (Bên trái: 5 cols lg / 6 cols xl) -->
    <div class="hidden lg:block lg:col-span-5 xl:col-span-6 relative">
      <LoginHero />
    </div>

    <!-- Cột 2: Khối Form đăng nhập chính (Bên phải: 7 cols lg / 6 cols xl) -->
    <div class="lg:col-span-7 xl:col-span-6 flex items-center justify-center p-4 sm:p-8 lg:p-12 relative overflow-hidden bg-white lg:bg-[#f8faf7]">
      <!-- Background Decorative Blur Glows -->
      <div class="absolute -top-32 -right-32 w-96 h-96 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -left-32 w-96 h-96 bg-teal-100/60 rounded-full blur-3xl pointer-events-none"></div>

      <div class="w-full max-w-md relative z-10">
        <LoginForm @login-submit="handleLogin" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import LoginHero from '../../common/auth/login/LoginHero.vue'
import LoginForm from '../../common/auth/login/LoginForm.vue'
import { AuthService } from '@/modules/auth/api/auth.api.ts'
import { useAuthStore } from '@/modules/auth/stores/auth.store.ts'
import { useRouter } from 'vue-router'
import type { LoginSchema } from '@/modules/auth/schemas/login.schema.ts'

const router = useRouter()
const authStore = useAuthStore()

const handleLogin = async (credentials: LoginSchema) => {
  try {
    const payload = await AuthService.Login(credentials)
    authStore.setSession(payload)
    router.push('/')
  } catch (error: any) {
    console.error('Lỗi khi đăng nhập:', error)
    const message = error?.response?.data?.message || 'Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại!'
    alert(message)
  }
}
</script>


