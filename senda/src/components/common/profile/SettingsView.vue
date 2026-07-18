<template>
  <div class="bg-[#fcfcf9] min-h-screen py-12 px-6 md:px-12 lg:px-32">
    <div class="max-w-4xl mx-auto space-y-10">
      <!-- Component 1: Form thông tin cá nhân -->
      <ProfileInfo :initialData="userProfile" @save-profile="handleSaveProfile" />

      <!-- Component 2: Danh sách địa chỉ nhận hàng -->
      <AddressBook :addresses="userAddresses" />

      <!-- Component 3: Cấu hình thông báo -->
      <UserPreferences />

      <!-- Component 4: Đổi mật khẩu & Xóa tài khoản -->
      <SecuritySettings />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProfileInfo from '@/components/common/profile/ProfileInfo.vue'
import AddressBook from '@/components/common/profile/AddressBook.vue'
import UserPreferences from '@/components/common/profile/UserPreferences.vue'
import SecuritySettings from '@/components/common/profile/SecuritySettings.vue'

// Dữ liệu mock fix cứng cho trang cài đặt cá nhân
const userProfile = ref({
  fullName: 'Elena Thorne',
  email: 'elena.thorne@example.com',
  phone: '+1 (555) 832-9456',
  bio: 'Succulent enthusiast based in Portland. Current obsession: variegated Echeverias and unique terracotta pottery.',
})

const userAddresses = ref([
  {
    id: 1,
    type: 'home',
    title: 'Home (Elena Thorne)',
    street: '742 Evergreen Terrace',
    city: 'Portland',
    state: 'OR 97201',
    country: 'United States',
    isDefault: true,
  },
  {
    id: 2,
    type: 'work',
    title: 'Work (Studio E)',
    street: '1200 NW Naito Pkwy, Suite 400',
    city: 'Portland',
    state: 'OR 97209',
    country: 'United States',
    isDefault: false,
  },
])

const handleSaveProfile = (updatedData) => {
  userProfile.value = updatedData
  alert('Đã cập nhật thay đổi thông tin cá nhân!')
}
</script>
