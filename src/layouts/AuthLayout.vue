<template>
  <div class="min-h-screen flex items-center justify-center bg-surface-container-low px-4">
    <div class="w-full max-w-md">
      <!-- Logo / branding -->
      <div class="text-center mb-6">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-3">
          <span class="material-symbols-outlined text-3xl text-primary">lock</span>
        </div>
        <h1 class="text-2xl font-bold text-on-surface">{{ appName }}</h1>
        <p class="text-sm text-on-surface-variant mt-1">{{ appSubtitle }}</p>
      </div>
      <!-- Card -->
      <div class="bg-surface-container-lowest rounded-2xl p-8 shadow-sm">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Customise these per project
const appName     = 'App'
const appSubtitle = 'Please sign in to continue'
</script>
