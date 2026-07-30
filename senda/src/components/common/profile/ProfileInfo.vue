<template>
  <div class="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 text-slate-800 shadow-xs space-y-6">
    <!-- Header with Avatar -->
    <div class="flex flex-col sm:flex-row items-center sm:items-start gap-4 pb-6 border-b border-slate-100">
      <div class="relative w-20 h-20 rounded-full bg-slate-100 ring-4 ring-emerald-100 shadow-sm shrink-0">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80"
          alt="Avatar"
          class="w-full h-full object-cover rounded-full"
        />
        <button
          type="button"
          class="absolute bottom-0 right-0 p-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-full shadow-md transition cursor-pointer"
          title="Đổi ảnh đại diện"
        >
          <Camera class="w-3.5 h-3.5" />
        </button>
      </div>

      <div class="text-center sm:text-left space-y-1">
        <h3 class="text-lg font-extrabold text-slate-900">Thông Tin Cá Nhân</h3>
        <p class="text-xs text-slate-500 font-normal leading-relaxed">
          Cập nhật ảnh đại diện, thông tin cá nhân và ghi chú yêu thích chăm sóc sen đá.
        </p>
      </div>
    </div>

    <!-- Form Nhập Liệu -->
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <!-- Họ và tên -->
        <div class="space-y-1.5">
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Họ và tên
          </label>
          <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
            <User class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              v-model="profileData.fullName"
              required
              class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
            />
          </div>
        </div>

        <!-- Email -->
        <div class="space-y-1.5">
          <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Địa chỉ Email
          </label>
          <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
            <Mail class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              v-model="profileData.email"
              required
              class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
            />
          </div>
        </div>
      </div>

      <!-- Số điện thoại -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Số điện thoại
        </label>
        <div class="relative flex items-center rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition max-w-md">
          <Phone class="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            v-model="profileData.phone"
            required
            class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl"
          />
        </div>
      </div>

      <!-- Bio / Ghi chú -->
      <div class="space-y-1.5">
        <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Giới thiệu bản thân & Nhu cầu cây cảnh
        </label>
        <div class="relative flex items-start rounded-xl border border-slate-200 bg-slate-50/60 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 focus-within:bg-white transition">
          <FileText class="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
          <textarea
            rows="3"
            v-model="profileData.bio"
            placeholder="Mô tả về sở thích trồng sen đá, không gian sân vườn hoặc góc ban công của bạn..."
            class="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none rounded-xl resize-none leading-relaxed"
          ></textarea>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end pt-3 border-t border-slate-100">
        <button
          type="submit"
          class="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl shadow-md shadow-emerald-900/20 transition duration-200 active:scale-[0.99] flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 class="w-4 h-4" />
          <span>{{ saved ? 'Đã lưu thay đổi!' : 'Lưu Thay Đổi' }}</span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { User, Mail, Phone, FileText, Camera, CheckCircle2 } from '@lucide/vue'

const props = defineProps({
  initialData: { type: Object, required: true },
})

const emit = defineEmits(['save-profile'])

const profileData = ref({ ...props.initialData })
const saved = ref(false)

const handleSubmit = () => {
  saved.value = true
  emit('save-profile', profileData.value)
  setTimeout(() => {
    saved.value = false
  }, 2000)
}
</script>

