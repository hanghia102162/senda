import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { UserInterface, AuthPayload } from '../types/auth'

export const useAuthStore = defineStore(
  'auth',
  () => {
    const user = ref<UserInterface | null>(null)
    const access_token = ref('')

    function setSession(payload: AuthPayload) {
      access_token.value = payload.access_token
      user.value = payload.user
    }

    function clearSession() {
      access_token.value = ''
      user.value = null
    }

    const isAuthenticated = computed(() => access_token.value !== '')

    return {
      access_token,
      user,
      setSession,
      clearSession,
      isAuthenticated,
    }
  },
  {
    persist: true,
  },
)
