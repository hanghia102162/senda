<script setup>
import { ref } from 'vue'
import BaseInput from '@/components/common/auth/BaseInput.vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { registerSchema } from '@/modules/auth/schemas/register.schema'

const emit = defineEmits(['register-submit'])
const { handleSubmit, defineField, errors, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(registerSchema),
})
const [fullname] = defineField('fullname')
const [email] = defineField('email')
const [password] = defineField('password')
const [confirmPassword] = defineField('confirmPassword')
const [agree] = defineField('agree')
const onSubmit = handleSubmit((values) => {
  console.log('trc emit', values)
  emit('register-submit', values)
  console.log('sau khi emit', values)
})
</script>

<template>
  <div class="max-w-md w-full mx-auto px-6 py-8 flex flex-col justify-center h-full">
    <!-- Header Form -->
    <h2 class="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
    <p class="text-gray-500 mb-8">Welcome to the greenhouse. Let's get started.</p>

    <!-- Các trường nhập liệu -->
    <form @submit.prevent="onSubmit">
      <BaseInput label="Full Name" placeholder="John Doe" v-model="fullname" icon="ri-user-line" />
      <BaseInput
        label="Email Address"
        type="email"
        placeholder="hello@garden.com"
        v-model="email"
        icon="ri-mail-line"
      />
      <BaseInput
        label="Password"
        type="password"
        placeholder="********"
        v-model="password"
        icon="ri-eye-line"
      />
      <BaseInput
        label="Confirm Password"
        type="password"
        placeholder="********"
        v-model="confirmPassword"
        icon="ri-lock-line"
      />

      <!-- Điều khoản -->
      <div class="flex items-start gap-2 my-5">
        <input type="checkbox" id="terms" v-model="agree" class="mt-1 accent-green-800" />
        <label for="terms" class="text-sm text-gray-600">
          I agree to the
          <a href="#" class="text-green-800 font-semibold underline">Terms of Service</a> and
          <a href="#" class="text-green-800 font-semibold underline">Privacy Policy</a>.
        </label>
      </div>

      <!-- Nút Đăng ký chính -->
      <button
        type="submit"
        class="w-full bg-[#034628] text-white py-3 rounded-full font-semibold hover:bg-green-900 transition mb-6 shadow-md"
      >
        Join the Greenhouse
      </button>
    </form>

    <!-- Đường gạch ngang OR -->
    <div class="relative flex py-2 items-center mb-6">
      <div class="flex-grow border-t border-gray-300"></div>
      <span class="flex-shrink mx-4 text-xs text-gray-400 font-bold uppercase tracking-wider"
        >Or continue with</span
      >
      <div class="flex-grow border-t border-gray-300"></div>
    </div>

    <!-- Nút Mạng xã hội -->
    <div class="grid grid-cols-2 gap-4 mb-8">
      <button
        class="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl hover:bg-gray-50 transition font-medium text-gray-700"
      >
        <img src="#" class="w-5 h-5" alt="Google" />
        Google
      </button>
      <button
        class="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-xl hover:bg-gray-50 transition font-medium text-gray-700"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg"
          class="w-5 h-5"
          alt="Facebook"
        />
        Facebook
      </button>
    </div>

    <!-- Chuyển sang Đăng nhập -->
    <p class="text-center text-gray-600">
      Already in the garden?
      <router-link to="/auth/login" class="text-green-800 font-bold hover:underline"
        >Login here</router-link
      >
    </p>
  </div>
</template>
