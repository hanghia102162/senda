<template>
  <div
    class="w-full max-w-md mx-auto flex flex-col justify-center h-full px-6 py-12 text-[#0f4c3a]"
  >
    <!-- Header Chào mừng -->
    <div class="mb-8">
      <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight">Welcome Back</h2>
      <p class="text-xs md:text-sm text-gray-400 font-light mt-1.5">
        Please enter your details to access your garden.
      </p>
    </div>

    <!-- Form Đăng nhập bằng Email -->
    <form @submit.prevent="onSubmit" class="space-y-4">
      <!-- Trường Email -->
      <div class="space-y-1.5">
        <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
          >Email Address</label
        >
        <div class="relative flex items-center">
          <span class="absolute left-4 text-gray-400 text-sm">✉</span>
          <input
            type="email"
            v-model="email"
            placeholder="yourname@example.com"
            required
            class="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 transition duration-200 text-[#0f4c3a] placeholder-gray-300"
          />
        </div>
        <p>{{ errors.email }}</p>
      </div>

      <!-- Trường Password -->
      <div class="space-y-1.5">
        <div class="flex justify-between items-center">
          <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
            >Password</label
          >
          <router-link
            to="/auth/forgot-password"
            class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 transition"
            >Forgot Password?</router-link
          >
        </div>
        <div class="relative flex items-center">
          <span class="absolute left-4 text-gray-400 text-sm">🔒</span>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            placeholder="••••••••"
            required
            class="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-10 py-3 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 transition duration-200 text-[#0f4c3a] placeholder-gray-300"
          />
          <!-- Nút Ẩn/Hiện mật khẩu -->
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-4 text-gray-400 hover:text-[#0f4c3a] transition text-xs"
          >
            {{ showPassword ? '👁️' : '👁️‍🗨️' }}
          </button>
          <p>{{ errors.password }}</p>
        </div>
      </div>

      <!-- Ghi nhớ đăng nhập -->
      <div class="flex items-center gap-2 pt-1">
        <input
          type="checkbox"
          id="remember"
          v-model="rememberMe"
          class="w-4 h-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-500 accent-emerald-700 cursor-pointer"
        />
        <label for="remember" class="text-xs text-slate-500 font-light cursor-pointer select-none">
          Stay signed in for 30 days
        </label>
      </div>

      <!-- Nút Sign In -->
      <button
        type="submit"
        class="w-full bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-xs transition duration-300 active:scale-[0.99] mt-2"
        :disabled="isSubmitting"
      >
        {{ isSubmitting ? 'Signing in...' : 'Sign In' }}
      </button>
    </form>

    <!-- Đường chia cách (OR) -->
    <div class="relative flex py-6 items-center">
      <div class="flex-grow border-t border-gray-200/60"></div>
      <span class="flex-shrink mx-4 text-[10px] font-bold uppercase tracking-widest text-gray-400"
        >Or continue with</span
      >
      <div class="flex-grow border-t border-gray-200/60"></div>
    </div>

    <!-- Các nút đăng nhập bằng Mạng xã hội -->
    <div class="grid grid-cols-2 gap-3">
      <button
        class="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-xs font-semibold hover:bg-gray-50 transition"
      >
        <span class="text-sm">🌐</span> Google
      </button>
      <button
        class="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-xs font-semibold hover:bg-gray-50 transition"
      >
        <span class="text-sm text-blue-600">📘</span> Facebook
      </button>
    </div>

    <!-- Đăng ký tài khoản mới -->
    <p class="text-xs text-center text-slate-500 font-light mt-8">
      New to the garden?
      <router-link to="/auth/register" class="font-bold text-emerald-700 hover:underline"
        >Create an account</router-link
      >
    </p>

    <!-- Footer chính sách pháp lý -->
    <div
      class="flex justify-center gap-4 text-[10px] font-medium text-gray-400 mt-12 pt-6 border-t border-gray-100/60"
    >
      <a href="#" class="hover:text-[#0f4c3a] transition">Privacy Policy</a>
      <a href="#" class="hover:text-[#0f4c3a] transition">Terms of Service</a>
      <a href="#" class="hover:text-[#0f4c3a] transition">Contact Support</a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { loginSchema } from '@/modules/auth/schemas/login.schema'

const showPassword = ref(false)

const emit = defineEmits(['login-submit'])

const { handleSubmit, defineField, errors, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(loginSchema),
})
const [email] = defineField('email')
const [password] = defineField('password')
const [rememberMe] = defineField('rememberMe')
const onSubmit = handleSubmit((values) => {
  console.log('Trước emit', values)
  emit('login-submit', values)
  console.log('Sau emit')
})
</script>
