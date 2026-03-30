<template>
  <div class="min-h-screen bg-surface flex flex-col items-center justify-center gap-4">
    <div class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    <p class="text-on-surface-variant text-sm">Signing in...</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route  = useRoute()
const router = useRouter()
const auth   = useAuthStore()

onMounted(async () => {
  const code = route.query.code as string | undefined
  if (!code) { router.push('/login'); return }

  const codeVerifier = localStorage.getItem('pkce_code_verifier')
  const redirectUri  = localStorage.getItem('pkce_redirect_uri')
  if (!codeVerifier || !redirectUri) { router.push('/login'); return }

  localStorage.removeItem('pkce_code_verifier')
  localStorage.removeItem('pkce_redirect_uri')

  try {
    await auth.ssoLogin(code, codeVerifier, redirectUri)
    router.push('/dashboard')
  } catch {
    router.push('/login')
  }
})
</script>
