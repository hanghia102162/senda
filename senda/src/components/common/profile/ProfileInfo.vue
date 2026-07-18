<template>
  <div class="bg-[#f2f4f1]/50 border border-gray-100 rounded-[2rem] p-6 md:p-8 text-[#0f4c3a]">
    <!-- Avatar Header -->
    <div class="flex items-center gap-4 mb-6">
      <div class="relative w-16 h-16 rounded-full ring-2 ring-emerald-100 bg-gray-100 group">
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
          alt="Avatar"
          class="w-full h-full object-cover rounded-full"
        />
        <button
          class="absolute bottom-0 right-0 w-5 h-5 bg-[#0f4c3a] text-white rounded-full flex items-center justify-center text-[10px] hover:bg-emerald-800 transition"
        >
          ✎
        </button>
      </div>
      <div>
        <h2 class="text-base font-bold tracking-wide">Personal Profile</h2>
        <p class="text-xs text-gray-400 font-light mt-0.5">
          Update your photo and personal details.
        </p>
      </div>
    </div>

    <!-- Form nhập liệu -->
    <form @submit.prevent="$emit('save-profile', profileData)" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="space-y-1.5">
          <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
            >Full Name</label
          >
          <input
            type="text"
            v-model="profileData.fullName"
            class="w-full bg-white border border-gray-200/80 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100/60 transition"
          />
        </div>
        <div class="space-y-1.5">
          <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
            >Email Address</label
          >
          <input
            type="email"
            v-model="profileData.email"
            class="w-full bg-white border border-gray-200/80 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100/60 transition"
          />
        </div>
      </div>

      <div class="space-y-1.5">
        <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
          >Phone Number</label
        >
        <input
          type="text"
          v-model="profileData.phone"
          class="w-full md:w-1/2 bg-white border border-gray-200/80 rounded-xl px-4 py-2.5 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100/60 transition"
        />
      </div>

      <div class="space-y-1.5">
        <label class="text-[11px] font-bold uppercase tracking-wider text-gray-400"
          >Bio / Gardener Notes</label
        >
        <textarea
          rows="3"
          v-model="profileData.bio"
          class="w-full bg-white border border-gray-200/80 rounded-xl px-4 py-3 text-xs md:text-sm focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100/60 transition resize-none leading-relaxed"
        ></textarea>
      </div>

      <div class="flex justify-end pt-2">
        <button
          type="submit"
          class="bg-[#0f4c3a] hover:bg-[#0c3d2e] text-white text-xs font-bold px-6 py-3 rounded-full shadow-xs transition"
        >
          Save Changes
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  initialData: { type: Object, required: true },
})

defineEmits(['save-profile'])

const profileData = ref({ ...props.initialData })
</script>
