<template>
  <div class="flex h-screen overflow-hidden bg-[#f7f7ef] font-sans text-gray-800">
    <!-- Sidebar -->
    <AdminSidebar :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <!-- Header -->
      <AdminHeader @open-menu="isSidebarOpen = true" />

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scroll-smooth">
        <div class="max-w-7xl mx-auto">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AdminSidebar from '@/components/common/admin/AdminSidebar.vue'
import AdminHeader from '@/components/common/admin/AdminHeader.vue'

const isSidebarOpen = ref(false)
</script>
