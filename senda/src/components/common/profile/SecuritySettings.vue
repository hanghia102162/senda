<template>
  <div class="border border-gray-200/80 rounded-[2rem] p-6 md:p-8 text-[#0f4c3a] space-y-6">
    <!-- Đổi mật khẩu -->
    <div class="space-y-4">
      <div class="flex items-center gap-2">
        <span class="text-base">🔒</span>
        <h2 class="text-base font-bold tracking-wide">Security</h2>
      </div>

      <form @submit.prevent class="space-y-3 max-w-md">
        <div class="space-y-1">
          <label class="text-[10px] font-bold uppercase tracking-wider text-gray-400"
            >Current Password</label
          >
          <input
            type="password"
            value="••••••"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs md:text-sm focus:outline-none focus:border-emerald-700"
          />
        </div>
        <div class="space-y-1">
          <label class="text-[10px] font-bold uppercase tracking-wider text-gray-400"
            >New Password</label
          >
          <input
            type="password"
            value="••••••"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs md:text-sm focus:outline-none focus:border-emerald-700"
          />
        </div>
        <div class="space-y-1">
          <label class="text-[10px] font-bold uppercase tracking-wider text-gray-400"
            >Confirm New Password</label
          >
          <input
            type="password"
            value="••••••"
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-2 text-xs md:text-sm focus:outline-none focus:border-emerald-700"
          />
        </div>
        <div class="pt-2">
          <button
            class="bg-[#8c5212] hover:bg-[#73430e] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-xs transition"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>

    <!-- Khu vực Danger Zone xóa tài khoản -->
    <div
      class="border-t border-gray-100 pt-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4"
    >
      <div class="space-y-0.5">
        <h4 class="text-xs md:text-sm font-bold text-red-700">🛑 Danger Zone</h4>
        <p class="text-xs text-gray-400 font-light">
          Once you delete your account, there is no going back. Please be certain.
        </p>
      </div>
      <button
        class="w-full sm:w-auto bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 text-xs font-bold px-5 py-2.5 rounded-xl transition"
      >
        Delete Account
      </button>
    </div>
  </div>
</template>

<script setup>
// Xử lý các logic thay đổi mật khẩu và xóa tài khoản tại đây
</script>
