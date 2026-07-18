<template>
  <!-- Toàn màn hình chia làm 2 cột đối xứng lý tưởng trên màn lớn (lg) -->
  <section class="grid grid-cols-1 lg:grid-cols-2 min-h-screen bg-[#fcfcf9]">
    <!-- Cột 1: Giao diện hình nền nghệ thuật (Bên trái) -->
    <LoginHero />

    <!-- Cột 2: Khối Form đăng nhập chính (Bên phải) -->
    <div class="flex items-center justify-center bg-white lg:bg-transparent">
      <LoginForm @login-submit="handleLogin" />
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
    console.log('Đã vào handleLogin')
    const payload = await AuthService.Login(credentials)
    console.log(payload)
    authStore.setSession(payload)
    router.push('/')
  } catch (error) {
    console.log(error)
  }
}
</script>
