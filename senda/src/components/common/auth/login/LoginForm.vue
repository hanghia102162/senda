<template>
  <div class="w-full max-w-md mx-auto flex flex-col justify-center h-full px-4 sm:px-6 py-6 sm:py-10 text-slate-800">
    <!-- Mobile Brand Header (Hiển thị khi màn hình nhỏ hero bị ẩn) -->
    <div class="lg:hidden flex items-center justify-center gap-2 mb-6">
      <div class="p-2 rounded-xl bg-emerald-800 text-white shadow-md">
        <Sprout class="w-6 h-6 text-emerald-300" />
      </div>
      <span class="text-xl font-bold tracking-tight text-emerald-950">Sen Đá Garden</span>
    </div>

    <!-- Header Chào mừng -->
    <div class="mb-6 sm:mb-8 text-center lg:text-left">
      <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
        Chào mừng quay trở lại
      </h2>
      <p class="text-xs sm:text-sm text-slate-500 font-normal mt-2 leading-relaxed">
        Nhập thông tin đăng nhập của bạn để tiếp tục khám phá vườn sen đá.
      </p>
    </div>

    <!-- Form Đăng nhập chính -->
    <form @submit.prevent="onSubmit" class="space-y-5">
      <!-- Trường Email -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Địa chỉ Email
        </label>
        <div
          class="relative flex items-center rounded-xl border bg-slate-50/60 transition-all duration-200"
          :class="[
            errors.email 
              ? 'border-rose-300 focus-within:border-rose-500 focus-within:ring-4 focus-within:ring-rose-500/10' 
              : 'border-slate-200 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white hover:border-slate-300'
          ]"
        >
          <Mail class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="email"
            v-model="email"
            placeholder="nguyenvana@example.com"
            required
            class="w-full bg-transparent pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none rounded-xl"
          />
        </div>
        <p v-if="errors.email" class="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.email }}</span>
        </p>
      </div>

      <!-- Trường Mật khẩu -->
      <div class="space-y-1.5">
        <div class="flex justify-between items-center">
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Mật khẩu
          </label>
          <router-link
            to="/auth/forgot-password"
            class="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline transition"
          >
            Quên mật khẩu?
          </router-link>
        </div>
        <div
          class="relative flex items-center rounded-xl border bg-slate-50/60 transition-all duration-200"
          :class="[
            errors.password 
              ? 'border-rose-300 focus-within:border-rose-500 focus-within:ring-4 focus-within:ring-rose-500/10' 
              : 'border-slate-200 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white hover:border-slate-300'
          ]"
        >
          <Lock class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            placeholder="••••••••"
            required
            class="w-full bg-transparent pl-10 pr-10 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none rounded-xl"
          />
          <!-- Nút Ẩn/Hiện mật khẩu -->
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-3.5 p-1 text-slate-400 hover:text-emerald-800 transition focus:outline-none"
            title="Ẩn/Hiện mật khẩu"
          >
            <Eye v-if="!showPassword" class="w-4 h-4" />
            <EyeOff v-else class="w-4 h-4" />
          </button>
        </div>
        <p v-if="errors.password" class="text-xs text-rose-500 font-medium mt-1.5 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.password }}</span>
        </p>
      </div>

      <!-- Ghi nhớ đăng nhập -->
      <div class="flex items-center gap-2.5 pt-1">
        <input
          type="checkbox"
          id="remember"
          v-model="rememberMe"
          class="w-4 h-4 rounded border-slate-300 text-emerald-800 focus:ring-emerald-600 accent-emerald-800 cursor-pointer"
        />
        <label for="remember" class="text-xs text-slate-600 font-medium cursor-pointer select-none">
          Duy trì đăng nhập trong 30 ngày
        </label>
      </div>

      <!-- Nút Đăng nhập -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 hover:from-emerald-900 hover:to-teal-950 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/30 transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
      >
        <template v-if="isSubmitting">
          <Loader2 class="w-4 h-4 animate-spin text-white" />
          <span>Đang xử lý...</span>
        </template>
        <template v-else>
          <span>Đăng Nhập</span>
          <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </template>
      </button>
    </form>

    <!-- Đường chia cách (OR) -->
    <div class="relative flex py-6 items-center">
      <div class="flex-grow border-t border-slate-200"></div>
      <span class="flex-shrink mx-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">
        Hoặc tiếp tục với
      </span>
      <div class="flex-grow border-t border-slate-200"></div>
    </div>

    <!-- Nút đăng nhập bằng Mạng xã hội -->
    <div class="grid grid-cols-2 gap-3">
      <button
        type="button"
        class="flex items-center justify-center gap-2.5 border border-slate-200 hover:border-slate-300 rounded-xl py-2.5 px-4 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition duration-200 shadow-xs cursor-pointer active:scale-[0.98]"
      >
        <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
        </svg>
        <span>Google</span>
      </button>

      <button
        type="button"
        class="flex items-center justify-center gap-2.5 border border-slate-200 hover:border-slate-300 rounded-xl py-2.5 px-4 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition duration-200 shadow-xs cursor-pointer active:scale-[0.98]"
      >
        <svg class="w-4 h-4 text-[#1877F2] fill-current shrink-0" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
        <span>Facebook</span>
      </button>
    </div>

    <!-- Đăng ký tài khoản mới -->
    <p class="text-xs text-center text-slate-600 font-normal mt-8">
      Chưa có tài khoản?
      <router-link to="/auth/register" class="font-bold text-emerald-800 hover:text-emerald-900 hover:underline ml-1">
        Tạo tài khoản mới
      </router-link>
    </p>

    <!-- Footer chính sách pháp lý -->
    <div class="flex justify-center items-center gap-4 text-[11px] font-medium text-slate-400 mt-10 pt-6 border-t border-slate-100">
      <a href="#" class="hover:text-emerald-800 transition">Bảo mật</a>
      <span>•</span>
      <a href="#" class="hover:text-emerald-800 transition">Điều khoản</a>
      <span>•</span>
      <a href="#" class="hover:text-emerald-800 transition">Trợ giúp</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { loginSchema } from '@/modules/auth/schemas/login.schema'
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle, Sprout } from '@lucide/vue'

const showPassword = ref(false)

const emit = defineEmits(['login-submit'])

const { handleSubmit, defineField, errors, isSubmitting } = useForm({
  validationSchema: toTypedSchema(loginSchema),
})

const rememberMe = ref(false)
const [email] = defineField('email')
const [password] = defineField('password')

const onSubmit = handleSubmit((values) => {
  emit('login-submit', { ...values, rememberMe: rememberMe.value })
})
</script>

