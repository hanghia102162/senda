<template>
  <div class="w-full max-w-md mx-auto flex flex-col justify-center h-full px-4 sm:px-6 py-6 sm:py-10 text-slate-800">
    <!-- Mobile Brand Header (Hiển thị khi màn hình nhỏ hero bị ẩn) -->
    <div class="lg:hidden flex items-center justify-center gap-2 mb-6">
      <div class="p-2 rounded-xl bg-emerald-800 text-white shadow-md">
        <Sprout class="w-6 h-6 text-emerald-300" />
      </div>
      <span class="text-xl font-bold tracking-tight text-emerald-950">Sen Đá Garden</span>
    </div>

    <!-- Header Tiêu Đề -->
    <div class="mb-6 text-center lg:text-left">
      <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
        Tạo tài khoản mới
      </h2>
      <p class="text-xs sm:text-sm text-slate-500 font-normal mt-2 leading-relaxed">
        Gia nhập cộng đồng yêu sen đá và sở hữu bộ sưu tập cây cảnh của riêng bạn.
      </p>
    </div>

    <!-- Form Đăng Ký -->
    <form @submit.prevent="onSubmit" class="space-y-4">
      <!-- Họ và tên -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Họ và tên
        </label>
        <div
          class="relative flex items-center rounded-xl border bg-slate-50/60 transition-all duration-200"
          :class="[
            errors.fullname 
              ? 'border-rose-300 focus-within:border-rose-500 focus-within:ring-4 focus-within:ring-rose-500/10' 
              : 'border-slate-200 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white hover:border-slate-300'
          ]"
        >
          <User class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            v-model="fullname"
            placeholder="Nguyễn Văn A"
            required
            class="w-full bg-transparent pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none rounded-xl"
          />
        </div>
        <p v-if="errors.fullname" class="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.fullname }}</span>
        </p>
      </div>

      <!-- Địa chỉ Email -->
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
        <p v-if="errors.email" class="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.email }}</span>
        </p>
      </div>

      <!-- Mật khẩu -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Mật khẩu
        </label>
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
            placeholder="Từ 6 ký tự trở lên"
            required
            class="w-full bg-transparent pl-10 pr-10 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none rounded-xl"
          />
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
        <p v-if="errors.password" class="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.password }}</span>
        </p>
      </div>

      <!-- Xác nhận mật khẩu -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Xác nhận mật khẩu
        </label>
        <div
          class="relative flex items-center rounded-xl border bg-slate-50/60 transition-all duration-200"
          :class="[
            errors.confirmPassword 
              ? 'border-rose-300 focus-within:border-rose-500 focus-within:ring-4 focus-within:ring-rose-500/10' 
              : 'border-slate-200 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white hover:border-slate-300'
          ]"
        >
          <Lock class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            :type="showConfirmPassword ? 'text' : 'password'"
            v-model="confirmPassword"
            placeholder="Nhập lại mật khẩu"
            required
            class="w-full bg-transparent pl-10 pr-10 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none rounded-xl"
          />
          <button
            type="button"
            @click="showConfirmPassword = !showConfirmPassword"
            class="absolute right-3.5 p-1 text-slate-400 hover:text-emerald-800 transition focus:outline-none"
            title="Ẩn/Hiện mật khẩu"
          >
            <Eye v-if="!showConfirmPassword" class="w-4 h-4" />
            <EyeOff v-else class="w-4 h-4" />
          </button>
        </div>
        <p v-if="errors.confirmPassword" class="text-xs text-rose-500 font-medium mt-1 flex items-center gap-1.5">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.confirmPassword }}</span>
        </p>
      </div>

      <!-- Đồng ý điều khoản -->
      <div class="space-y-1 pt-1">
        <div class="flex items-start gap-2.5">
          <input
            type="checkbox"
            id="agree"
            v-model="agree"
            class="w-4 h-4 mt-0.5 rounded border-slate-300 text-emerald-800 focus:ring-emerald-600 accent-emerald-800 cursor-pointer shrink-0"
          />
          <label for="agree" class="text-xs text-slate-600 leading-relaxed cursor-pointer select-none">
            Tôi đồng ý với 
            <a href="#" class="font-semibold text-emerald-800 hover:underline">Điều khoản dịch vụ</a> 
            và 
            <a href="#" class="font-semibold text-emerald-800 hover:underline">Chính sách bảo mật</a>.
          </label>
        </div>
        <p v-if="errors.agree" class="text-xs text-rose-500 font-medium flex items-center gap-1.5 pl-6">
          <AlertCircle class="w-3.5 h-3.5 shrink-0" />
          <span>{{ errors.agree }}</span>
        </p>
      </div>

      <!-- Nút Đăng ký -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 hover:from-emerald-900 hover:to-teal-950 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/30 transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed mt-2"
      >
        <template v-if="isSubmitting">
          <Loader2 class="w-4 h-4 animate-spin text-white" />
          <span>Đang tạo tài khoản...</span>
        </template>
        <template v-else>
          <span>Tạo Tài Khoản</span>
          <ArrowRight class="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </template>
      </button>
    </form>

    <!-- Đường chia cách (OR) -->
    <div class="relative flex py-5 items-center">
      <div class="flex-grow border-t border-slate-200"></div>
      <span class="flex-shrink mx-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">
        Hoặc đăng ký bằng
      </span>
      <div class="flex-grow border-t border-slate-200"></div>
    </div>

    <!-- Nút đăng ký bằng Mạng xã hội -->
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

    <!-- Chuyển sang Đăng nhập -->
    <p class="text-xs text-center text-slate-600 font-normal mt-6">
      Đã có tài khoản?
      <router-link to="/auth/login" class="font-bold text-emerald-800 hover:text-emerald-900 hover:underline ml-1">
        Đăng nhập ngay
      </router-link>
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { registerSchema } from '@/modules/auth/schemas/register.schema'
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle, Sprout } from '@lucide/vue'

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const emit = defineEmits(['register-submit'])

const { handleSubmit, defineField, errors, isSubmitting } = useForm({
  validationSchema: toTypedSchema(registerSchema),
})

const [fullname] = defineField('fullname')
const [email] = defineField('email')
const [password] = defineField('password')
const [confirmPassword] = defineField('confirmPassword')
const [agree] = defineField('agree')

const onSubmit = handleSubmit((values) => {
  emit('register-submit', values)
})
</script>

