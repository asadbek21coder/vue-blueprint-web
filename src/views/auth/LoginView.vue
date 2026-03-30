<template>
  <div>
    <button
      class="btn-primary w-full justify-center py-3 text-base"
      :disabled="loading"
      @click="loginWithSso"
    >
      <span v-if="loading" class="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
      <span v-else class="material-symbols-outlined text-xl">login</span>
      Sign in with SSO
    </button>

    <p v-if="error" class="mt-3 text-sm text-red-600 text-center">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { authApi } from '@/api/auth'

const loading = ref(false)
const error   = ref('')

async function loginWithSso() {
  loading.value = true
  error.value   = ''
  try {
    const codeVerifier  = generateCodeVerifier()
    const codeChallenge = await generateCodeChallenge(codeVerifier)
    const redirectUri   = `${globalThis.location.origin}/auth/callback`

    localStorage.setItem('pkce_code_verifier', codeVerifier)
    localStorage.setItem('pkce_redirect_uri', redirectUri)

    const res = await authApi.getLoginUrl(codeChallenge, redirectUri)
    globalThis.location.href = res.data.data!.loginUrl
  } catch {
    error.value = 'Failed to connect to SSO'
    loading.value = false
  }
}

function generateCodeVerifier(): string {
  const array = new Uint8Array(48)
  crypto.getRandomValues(array)
  return base64urlEncode(array)
}

async function generateCodeChallenge(verifier: string): Promise<string> {
  const encoded = new TextEncoder().encode(verifier)
  const digest  = await crypto.subtle.digest('SHA-256', encoded)
  return base64urlEncode(new Uint8Array(digest))
}

function base64urlEncode(buffer: Uint8Array): string {
  return btoa(String.fromCodePoint(...buffer))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '')
}
</script>
