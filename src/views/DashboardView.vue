<template>
  <div>
    <div class="page-header">
      <h1 class="page-title">Dashboard</h1>
    </div>

    <div class="card">
      <p class="text-on-surface-variant text-sm">Welcome, <strong>{{ auth.user?.fullName }}</strong>.</p>
      <p class="text-on-surface-variant text-sm mt-1">Replace this with your app content.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>
