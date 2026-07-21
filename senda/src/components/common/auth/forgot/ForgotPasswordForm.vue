<script setup>
import { ref } from 'vue'
import BaseInput from '../BaseInput.vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { ForgotSchema } from '@/modules/auth/schemas/forgot.schema.ts'

const emit = defineEmits(['forgot-submit'])
const { handleSubmit, defineField, errors, isSubmitting, resetForm } = useForm({
  validationSchema: toTypedSchema(ForgotSchema),
})
const [email] = defineField('email')
const onSubmit = handleSubmit((values) => {
  console.log('Trước emit', values)
  emit('forgot-submit', values)
  console.log('Sau emit')
})
</script>

<template>
  <div
    class="max-w-md w-full mx-auto px-6 py-6 flex flex-col items-center md:items-stretch justify-center h-full relative"
  >
    <!-- Nút mũi tên Back (Chỉ hiện trên Mobile) -->
    <button
      class="absolute top-0 left-6 text-green-800 text-2xl hover:opacity-70 transition block md:hidden"
    >
      <i class="ri-arrow-left-s-line"></i>
    </button>

    <!-- Ảnh minh họa cây Sen Đá tròn nhỏ (Chỉ hiện trên Mobile) -->
    <div class="block md:hidden relative mb-8">
      <div class="w-32 h-32 bg-green-100/40 rounded-[2.5rem] flex items-center justify-center p-2">
        <img
          src="https://images.unsplash.com/photo-1515462277126-270d878326e5?q=80&w=300"
          alt="Sen đá mobile"
          class="w-full h-full object-cover rounded-[2rem]"
        />
      </div>
      <div
        class="absolute -bottom-1 -right-1 bg-[#034628] text-white w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
      >
        <i class="ri-restart-line text-lg"></i>
      </div>
    </div>

    <!-- Tiêu đề (Mobile: Căn giữa | Desktop: Căn trái) -->
    <h2 class="text-3xl font-bold text-gray-800 mb-2 text-center md:text-left">Quên mật khẩu?</h2>

    <!-- Đoạn mô tả ngắn (Thay đổi nội dung text theo từng thiết bị) -->
    <p
      class="text-gray-500 text-sm mb-8 leading-relaxed text-center md:text-left max-w-[320px] md:max-w-none"
    >
      <span class="block md:hidden">Nhập email của bạn để bắt đầu quá trình khôi phục.</span>
      <span class="hidden md:block"
        >Đừng lo lắng, hãy nhập email của bạn và chúng tôi sẽ gửi liên kết khôi phục.</span
      >
    </p>

    <!-- Form chính thức -->
    <form @submit.prevent="onSubmit" class="w-full">
      <!-- Ô Input Bản Desktop (variant="normal" - xám xanh) -->
      <div class="hidden md:block">
        <BaseInput
          label="Địa chỉ Email"
          type="email"
          placeholder="yourname@example.com"
          v-model="email"
          icon="ri-mail-line"
          variant="normal"
        />
      </div>

      <!-- Ô Input Bản Mobile (variant="outline" - đè viền) -->
      <div class="block md:hidden">
        <BaseInput
          label="Email"
          type="email"
          placeholder="example@garden.com"
          v-model="email"
          icon="ri-mail-line"
          variant="outline"
        />
      </div>

      <!-- Nút hành động Bản Desktop -->
      <button
        type="submit"
        class="hidden md:flex w-full bg-[#034628] text-white py-3 rounded-full font-semibold hover:bg-green-900 transition mt-4 mb-8 items-center justify-center gap-2 shadow-md"
      >
        Gửi liên kết khôi phục
        <i class="ri-arrow-right-line text-lg"></i>
      </button>

      <!-- Nút hành động Bản Mobile -->
      <button
        type="submit"
        class="flex md:hidden w-full bg-[#034628] text-white py-3.5 rounded-full font-semibold hover:bg-green-950 transition mt-4 mb-8 items-center justify-center gap-2 shadow-sm text-sm tracking-wide"
      >
        Gửi liên kết
        <i class="ri-send-plane-fill text-base transform rotate-45"></i>
      </button>
    </form>

    <!-- Khối điều hướng dưới cùng -->
    <div class="flex flex-col items-center md:items-stretch gap-4 text-sm w-full">
      <!-- Link Desktop -->
      <router-link
        to="/auth/login"
        class="hidden md:flex items-center gap-2 text-gray-600 hover:text-green-800 transition"
      >
        <i class="ri-arrow-left-line"></i> Quay lại trang Đăng nhập
      </router-link>

      <!-- Link Mobile -->
      <router-link
        to="/auth/login"
        class="flex md:hidden items-center justify-center gap-2 text-xs font-bold text-[#b17a4a] hover:underline transition uppercase tracking-wider"
      >
        <i class="ri-arrow-left-line text-sm"></i> Quay lại Đăng nhập
      </router-link>

      <p class="hidden md:block text-gray-500 mt-4 text-left">
        Bạn gặp khó khăn?
        <a href="#" class="text-[#b17a4a] font-bold hover:underline">Liên hệ hỗ trợ</a>
      </p>
    </div>

    <!-- Vòng tròn trang trí mờ ở góc dưới cho riêng bản Mobile -->
    <div
      class="absolute -bottom-10 left-1/4 w-40 h-40 border border-green-200/30 rounded-full md:hidden -z-10 pointer-events-none"
    ></div>
  </div>
</template>
