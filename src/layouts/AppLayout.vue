<template>
  <div class="flex h-screen overflow-hidden bg-surface">
    <!-- Sidebar -->
    <aside class="flex flex-col w-64 flex-shrink-0 bg-sidebar-bg shadow-lg">
      <!-- Logo -->
      <div class="flex items-center gap-3 px-5 h-[68px] border-b border-white/10">
        <span class="material-symbols-outlined text-white text-2xl">grid_view</span>
        <span class="text-white font-bold text-base">App</span>
      </div>

      <!-- Nav links — fill in per project -->
      <nav class="flex-1 py-4 overflow-y-auto">
        <SidebarItem icon="dashboard" label="Dashboard" to="/dashboard" />
        <!-- Add more SidebarItem entries here -->
      </nav>

      <!-- User info at bottom -->
      <div class="mx-3 mb-3 rounded-xl bg-white/10 px-3 py-2.5">
        <div class="flex items-center gap-2 text-white/80 text-sm">
          <span class="material-symbols-outlined text-base">person</span>
          <span class="truncate font-medium">{{ user?.fullName }}</span>
        </div>
        <p class="text-white/50 text-xs mt-0.5 pl-6">{{ roleLabel }}</p>
      </div>
    </aside>

    <!-- Main area -->
    <div class="flex flex-col flex-1 min-w-0">
      <!-- Topbar -->
      <header class="flex items-center justify-between h-[68px] px-8 bg-surface/80 backdrop-blur-md border-b border-surface-container-high flex-shrink-0">
        <div />
        <div class="flex items-center gap-3">
          <!-- Avatar -->
          <div class="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold">
            {{ userInitial }}
          </div>
          <!-- Logout -->
          <button class="btn-icon" title="Logout" @click="handleLogout">
            <span class="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import SidebarItem from '@/components/ui/SidebarItem.vue'

const router = useRouter()
const auth   = useAuthStore()

const user        = computed(() => auth.user)
const userInitial = computed(() => auth.user?.fullName?.[0]?.toUpperCase() ?? '?')
const roleLabel   = computed(() => auth.user?.role ?? '')

async function handleLogout() {
  await auth.logout()
  router.push('/login')
}
</script>
