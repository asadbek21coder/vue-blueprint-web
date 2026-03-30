import { createRouter, createWebHistory } from 'vue-router'
import type { Role } from '@/types/auth'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    roles?: Role[]
    layout?: 'auth' | 'app'
  }
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    // Auth
    {
      path: '/login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { layout: 'auth' },
    },
    {
      path: '/auth/callback',
      component: () => import('@/views/auth/CallbackView.vue'),
      meta: { layout: 'auth' },
    },

    // Root redirect — handled in navigation guard
    { path: '/', redirect: '/login' },

    // ── Add your app routes here ──────────────────────────────────────────────
    {
      path: '/dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true, layout: 'app' },
    },
    // ─────────────────────────────────────────────────────────────────────────

    // Catch-all → redirect home
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
