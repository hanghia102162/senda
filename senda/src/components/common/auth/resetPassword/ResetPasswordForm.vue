<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import BaseInput from '../BaseInput.vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { resetPassword } from '@/modules/auth/schemas/resetPassword.schema'
import { useRoute } from 'vue-router'

const showToast = ref(false)

// ==================== Countdown ====================

const countdown = ref(60)
const isTimerRunning = ref(false)

let timer: ReturnType<typeof setInterval> | null = null

const startCountdown = () => {
  if (isTimerRunning.value) return

  isTimerRunning.value = true
  countdown.value = 60

  timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--
    } else {
      if (timer) clearInterval(timer)
      timer = null
      isTimerRunning.value = false
    }
  }, 1000)
}

const handleResendOtp = () => {
  console.log('Đã gửi lại OTP')

  startCountdown()

  // TODO:
  // gọi API gửi lại OTP
}

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

// ==================== Password Strength ====================

const passwordStrength = computed(() => {
  if (!password.value)
    return {
      text: 'CHƯA NHẬP',
      score: 0,
      color: 'bg-gray-200',
    }

  if (password.value.length < 6)
    return {
      text: 'YẾU',
      score: 1,
      color: 'bg-red-500',
    }

  if (password.value.length < 10)
    return {
      text: 'TRUNG BÌNH',
      score: 2,
      color: 'bg-yellow-500',
    }

  return {
    text: 'MẠNH',
    score: 3,
    color: 'bg-green-600',
  }
})

// ==================== Submit ====================
const { handleSubmit, defineField, errors, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(resetPassword),
})
const route = useRoute()
const [otp] = defineField('otp')
const [password] = defineField('password')
const [confirmPassword] = defineField('confirmPassword')
const email = route.query.email as string
const emit = defineEmits<{
  (
    e: 'reset-emit',
    values: {
      otp: string
      password: string
      confirmPassword: string
      email: string
    },
  ): void
}>()
const onsubmit = handleSubmit((values) => {
  showToast.value = true
  console.log('Trước emit', values)
  const data = {
    ...values,
    email,
  }
  emit('reset-emit', data)

  setTimeout(() => {
    showToast.value = false
    resetForm()
  }, 3000)
})
</script>

<template>
  <div class="max-w-md w-full mx-auto px-6 py-6 flex flex-col justify-center relative min-h-full">
    <!-- HEADER MOBILE -->
    <div class="md:hidden w-full flex items-center justify-between mb-6">
      <button class="text-green-800 text-xl hover:opacity-70">
        <i class="ri-arrow-left-line"></i>
      </button>
      <span class="font-bold text-green-900 tracking-wide">Sen Đá Garden</span>
      <div class="w-5"></div>
    </div>

    <!-- AVATAR MINH HỌA MOBILE -->
    <div class="md:hidden relative mx-auto mb-6">
      <div
        class="w-28 h-28 bg-green-50 rounded-full flex items-center justify-center p-1.5 border border-green-100"
      >
        <img
          src="https://images.unsplash.com/photo-1515462277126-270d878326e5?q=80&w=300"
          class="w-full h-full object-cover rounded-full"
        />
      </div>
      <i class="ri-leaf-line absolute top-1 right-1 text-green-700 text-lg"></i>
      <i class="ri-plant-line absolute bottom-2 -left-1 text-green-700 text-base"></i>
    </div>

    <!-- TIÊU ĐỀ -->
    <h2 class="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center md:text-left">
      {{ $viewport?.isMobile ? 'Mật khẩu mới' : 'Đặt lại mật khẩu' }}
    </h2>
    <p class="text-gray-500 text-sm mb-6 leading-relaxed text-center md:text-left">
      {{
        $viewport?.isMobile
          ? 'Nhập mã OTP và mật khẩu mới của bạn bên dưới.'
          : 'Nhập mã OTP gồm 6 chữ số đã được gửi đến email của bạn và tạo mật khẩu mới.'
      }}
    </p>

    <!-- FORM NHẬP LIỆU -->
    <form @submit.prevent="onsubmit" class="w-full">
      <!-- Ô NHẬP MÃ OTP -->
      <div class="mb-4">
        <div class="flex items-center justify-between mb-1">
          <label class="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Mã xác nhận OTP
          </label>
          <button
            type="button"
            @click="handleResendOtp"
            :disabled="isTimerRunning"
            class="text-xs text-green-800 hover:underline font-medium disabled:text-gray-400 disabled:no-underline"
          >
            {{ isTimerRunning ? `Gửi lại sau (${countdown}s)` : 'Gửi lại mã' }}
          </button>
        </div>

        <div class="relative flex items-center">
          <input
            v-model="otp"
            type="text"
            maxlength="6"
            placeholder="• • • • • •"
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pl-11 text-center font-mono text-lg tracking-[0.4em] font-bold text-gray-800 focus:bg-white focus:border-green-800 focus:ring-2 focus:ring-green-800/10 outline-none transition placeholder:tracking-widest"
          />
          <i class="ri-shield-keyhole-line absolute left-4 text-gray-400 text-lg"></i>
        </div>
      </div>

      <!-- Ô Nhập Mật Khẩu Mới -->
      <BaseInput
        label="Mật khẩu mới"
        type="password"
        placeholder="Nhập ít nhất 8 ký tự"
        v-model="password"
        icon="ri-lock-password-line"
      />

      <!-- ĐO ĐỘ MẠNH MẬT KHẨU (Desktop) -->
      <div class="hidden md:block mb-4">
        <div class="flex justify-between text-[11px] font-bold text-gray-400 mb-1.5 uppercase">
          <span>Độ mạnh: {{ passwordStrength.text }}</span>
        </div>
        <div class="grid grid-cols-3 gap-1.5">
          <div
            :class="[
              'h-1 rounded-full transition-colors duration-300',
              passwordStrength.score >= 1 ? passwordStrength.color : 'bg-gray-200',
            ]"
          ></div>
          <div
            :class="[
              'h-1 rounded-full transition-colors duration-300',
              passwordStrength.score >= 2 ? passwordStrength.color : 'bg-gray-200',
            ]"
          ></div>
          <div
            :class="[
              'h-1 rounded-full transition-colors duration-300',
              passwordStrength.score >= 3 ? passwordStrength.color : 'bg-gray-200',
            ]"
          ></div>
        </div>
      </div>

      <!-- Ô Xác Nhận Mật Khẩu -->
      <BaseInput
        label="Xác nhận mật khẩu mới"
        type="password"
        placeholder="Nhập lại mật khẩu"
        v-model="confirmPassword"
        icon="ri-lock-check-line"
      />

      <!-- NÚT SUBMIT -->
      <button
        type="submit"
        class="w-full bg-[#034628] text-white py-3.5 rounded-full font-semibold hover:bg-green-950 transition mt-4 mb-6 flex items-center justify-center gap-2 text-sm uppercase md:normal-case tracking-wider shadow-md"
      >
        <span>{{ $viewport?.isMobile ? 'Cập nhật mật khẩu' : 'Cập nhật mật khẩu' }}</span>
        <i v-if="!$viewport?.isMobile" class="ri-arrow-right-line"></i>
        <i v-else class="ri-checkbox-circle-line text-base"></i>
      </button>
    </form>

    <!-- FOOTER ĐIỀU HƯỚNG -->
    <div class="text-center mt-2">
      <router-link
        v-if="!$viewport?.isMobile"
        to="/auth/login"
        class="text-sm text-gray-500 hover:text-green-800 transition flex items-center justify-center gap-2"
      >
        <i class="ri-arrow-left-line"></i> Quay lại Đăng nhập
      </router-link>
      <a v-else href="#" class="text-xs text-gray-400 font-medium underline hover:text-green-800">
        Bạn cần hỗ trợ thêm?
      </a>
    </div>

    <!-- TOAST THÔNG BÁO THÀNH CÔNG -->
    <Transition name="fade-slide">
      <div
        v-if="showToast"
        class="fixed bottom-6 right-6 bg-[#034628] border border-green-700/30 text-white p-4 rounded-xl shadow-2xl max-w-xs flex items-start gap-3 z-50"
      >
        <div class="bg-white/20 p-1.5 rounded-lg mt-0.5">
          <i class="ri-checkbox-circle-fill text-xl text-emerald-400"></i>
        </div>
        <div>
          <h4 class="font-bold text-sm text-white">Thành công!</h4>
          <p class="text-xs text-gray-200 mt-0.5 leading-relaxed">
            Mật khẩu của bạn đã được thay đổi. Đang chuyển hướng...
          </p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.4s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>
