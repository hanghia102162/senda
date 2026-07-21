<script setup>
defineProps({
  label: String,
  type: { type: String, default: 'text' },
  modelValue: String,
  placeholder: String,
  icon: String, // Bạn có thể truyền tên icon hoặc class icon vào đây (ví dụ: FontAwesome hoặc Heroicons)
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-col gap-1 w-full mb-4">
    <label class="text-xs font-bold text-gray-500 uppercase tracking-wide">{{ label }}</label>
    <div class="relative flex items-center">
      <input
        :type="type"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="placeholder"
        class="w-full px-4 py-3 bg-[#f3f6f2] border border-gray-200 rounded-xl focus:outline-none focus:border-green-600 pr-10 text-gray-700 placeholder-gray-400"
      />
      <!-- Khu vực hiển thị icon bên phải input -->
      <span class="absolute right-3 text-gray-400 cursor-pointer">
        <i :class="icon"></i>
      </span>
    </div>
  </div>
</template>
