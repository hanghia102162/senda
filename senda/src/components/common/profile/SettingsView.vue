<template>
  <div class="space-y-10">
    <!-- Cấu hình thông báo -->
    <UserPreferences />

    <!-- Danh sách địa chỉ nhận hàng -->
    <AddressBook :addresses="userAddresses" />

    <!-- Đổi mật khẩu & Xóa tài khoản -->
    <SecuritySettings />
  </div>
</template>

<script setup>
import { defineProps } from 'vue'
import AddressBook from '@/components/common/profile/AddressBook.vue'
import UserPreferences from '@/components/common/profile/UserPreferences.vue'
import SecuritySettings from '@/components/common/profile/SecuritySettings.vue'

defineProps({
  userAddresses: {
    type: Array,
    required: true
  }
})
</script>
