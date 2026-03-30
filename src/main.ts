import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import { useAuthStore } from './stores/auth'

const app   = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

app.config.errorHandler = (err, _instance, info) => {
  console.error('[Global Error]', info, err)
}

// Role → home page mapping — adjust per your app
const roleHomeMap: Record<string, string> = {
  ADMIN: '/dashboard',
  USER:  '/dashboard',
}
function roleHome(role?: string | null): string {
  return role ? (roleHomeMap[role] ?? '/dashboard') : '/login'
}

// Navigation guard
router.beforeEach(async (to, _from, next) => {
  const auth = useAuthStore()

  if (!to.meta.requiresAuth) {
    if (to.path === '/login' && auth.isLoggedIn) {
      return next(roleHome(auth.role))
    }
    return next()
  }

  if (!auth.accessToken) {
    return next('/login')
  }

  if (!auth.user) {
    try {
      await auth.fetchCurrentUser()
    } catch {
      auth.clearAuth()
      return next('/login')
    }
  }

  const requiredRoles = to.meta.roles
  if (requiredRoles && requiredRoles.length > 0 && !auth.hasRole(requiredRoles)) {
    return next(roleHome(auth.role))
  }

  next()
})

app.mount('#app')
