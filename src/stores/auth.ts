import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'
import { tokenStorage } from '@/api/client'
import type { UserDto } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  const user         = ref<UserDto | null>(null)
  const accessToken  = ref<string | null>(tokenStorage.getAccess())
  const refreshToken = ref<string | null>(tokenStorage.getRefresh())

  const isLoggedIn = computed(() => !!accessToken.value && !!user.value)
  const role       = computed(() => user.value?.role ?? null)

  function hasRole(roles: string[]): boolean {
    return !!role.value && roles.includes(role.value)
  }

  function setTokens(access: string, refresh: string) {
    accessToken.value  = access
    refreshToken.value = refresh
    tokenStorage.set(access, refresh)
  }

  function clearAuth() {
    user.value         = null
    accessToken.value  = null
    refreshToken.value = null
    tokenStorage.clear()
  }

  async function ssoLogin(code: string, codeVerifier: string, redirectUri: string) {
    const res  = await authApi.token({ code, codeVerifier, redirectUri })
    const data = res.data.data!
    setTokens(data.accessToken, data.refreshToken)
    user.value = data.user
  }

  async function fetchCurrentUser() {
    const res  = await authApi.me()
    user.value = res.data.data!
  }

  async function logout() {
    if (refreshToken.value) {
      await authApi.logout(refreshToken.value).catch((err) => {
        console.warn('Token revocation failed:', err)
      })
    }
    clearAuth()
  }

  return {
    user,
    accessToken,
    refreshToken,
    isLoggedIn,
    role,
    hasRole,
    setTokens,
    clearAuth,
    ssoLogin,
    fetchCurrentUser,
    logout,
  }
})
