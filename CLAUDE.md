# CLAUDE.md — Vue Blueprint Web

This file is read by Claude Code at the start of every session.
**Read this fully before writing any code.**

---

## 1. Project Purpose

This is a **Vue 3 frontend blueprint** for building web apps that connect to a REST backend.
The backend API contract follows `ApiResponse<T>` / `PageResponse<T>` from `src/types/common.ts`.
Auth is SSO/PKCE (OneID or any OAuth2 server) + optional dev login.

---

## 2. Tech Stack (do NOT change core libs without asking)

| Layer      | Library              | Version  |
|------------|----------------------|----------|
| Framework  | Vue 3 Composition API| ^3.5     |
| Build      | Vite                 | ^5.4     |
| Language   | TypeScript (strict)  | ~5.5     |
| State      | Pinia                | ^2.2     |
| Routing    | Vue Router 4         | ^4.4     |
| HTTP       | Axios                | ^1.7     |
| Styling    | Tailwind CSS v3      | ^3.4     |
| Icons      | Material Symbols (Google Fonts CDN) | — |

---

## 3. File Structure

```
src/
├── api/
│   ├── client.ts        # Axios instance + token storage + 401 auto-refresh
│   └── auth.ts          # Auth API (SSO login-url, token exchange, me, logout)
│   └── *.ts             # One file per domain (e.g. users.ts, products.ts)
├── stores/
│   └── auth.ts          # Pinia auth store (isLoggedIn, role, hasRole, logout)
│   └── *.ts             # One Pinia store per domain if needed
├── types/
│   ├── common.ts        # ApiResponse<T>, PageResponse<T>, ErrorDetail
│   └── auth.ts          # Role, UserDto, AuthResponse
│   └── *.ts             # Domain types (mirror backend DTOs)
├── router/
│   └── index.ts         # Routes + beforeEach guard (requiresAuth, roles)
├── layouts/
│   ├── AppLayout.vue    # Sidebar + topbar — used for authenticated pages
│   └── AuthLayout.vue   # Centered card — used for /login, /auth/callback
├── components/ui/       # Generic reusable components
│   └── SidebarItem.vue  # Active-aware nav link
├── components/          # Domain-specific components (subdirs per domain)
├── views/
│   ├── auth/
│   │   ├── LoginView.vue    # SSO button, PKCE generation
│   │   └── CallbackView.vue # Code exchange after SSO redirect
│   └── *.vue            # One view per route
├── assets/
│   └── main.css         # Tailwind directives + global component classes
└── main.ts              # App bootstrap, Pinia, Router, nav guard
```

---

## 4. Coding Standards (MANDATORY)

### 4.1 Composition API only — no Options API

```typescript
// CORRECT
const count = ref(0)
const double = computed(() => count.value * 2)

// WRONG
export default { data() { return { count: 0 } } }
```

### 4.2 `<script setup>` on every component

```vue
<script setup lang="ts">
// always lang="ts", always setup
</script>
```

### 4.3 Types — always explicit, never `any`

```typescript
// CORRECT
const users = ref<UserDto[]>([])
async function fetchUser(id: string): Promise<UserDto> { ... }

// WRONG
const users = ref([])
async function fetchUser(id: any) { ... }
```

### 4.4 API calls — always through `src/api/*.ts`, never raw axios in components

```typescript
// CORRECT — in a component or store
const res = await usersApi.list({ page: 0, size: 20 })

// WRONG — raw axios in a component
const res = await axios.get('/api/v1/users')
```

### 4.5 API file pattern — one file per domain

```typescript
// src/api/users.ts
import client from './client'
import type { ApiResponse, PageResponse } from '@/types/common'
import type { UserDto } from '@/types/user'

export const usersApi = {
  list: (params: { page?: number; size?: number }) =>
    client.get<ApiResponse<PageResponse<UserDto>>>('/users', { params }),
  getById: (id: string) =>
    client.get<ApiResponse<UserDto>>(`/users/${id}`),
  create: (body: CreateUserDto) =>
    client.post<ApiResponse<UserDto>>('/users', body),
  update: (id: string, body: UpdateUserDto) =>
    client.patch<ApiResponse<UserDto>>(`/users/${id}`, body),
  delete: (id: string) =>
    client.delete<ApiResponse<null>>(`/users/${id}`),
}
```

### 4.6 Error handling — use `error.response?.data?.error?.message`

```typescript
try {
  await someApi.doThing()
} catch (err: any) {
  errorMsg.value = err?.response?.data?.error?.message ?? 'Unexpected error'
}
```

### 4.7 Pagination pattern

```typescript
const page    = ref(0)
const total   = ref(0)
const items   = ref<ItemDto[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res  = await itemsApi.list({ page: page.value, size: 20 })
    items.value = res.data.data!.content
    total.value = res.data.data!.totalElements
  } finally {
    loading.value = false
  }
}
```

### 4.8 Route meta — always declare `requiresAuth` and `roles`

```typescript
{
  path: '/users',
  component: () => import('@/views/UsersView.vue'),
  meta: { requiresAuth: true, roles: ['ADMIN'], layout: 'app' },
}
```

### 4.9 Styling — Tailwind utility classes only, use defined component classes

Defined in `src/assets/main.css`:
- Buttons: `btn-primary`, `btn-secondary`, `btn-danger`, `btn-success`, `btn-icon`
- Forms: `form-label`, `form-input`, `form-select`, `form-textarea`, `form-error`
- Layout: `card`, `data-table`, `page-header`, `page-title`, `filter-bar`
- Status: `chip-pending`, `chip-approved`, `chip-rejected`, `chip-info`

Do NOT add inline `style=""` attributes.
Do NOT create new CSS files — add new component classes to `main.css` `@layer components`.

### 4.10 No magic strings for roles — use the `Role` type

```typescript
// CORRECT
if (auth.hasRole(['ADMIN'])) { ... }

// WRONG
if (auth.user?.role === 'admin') { ... }
```

---

## 5. Auth Flow (do NOT change the pattern)

```
1. User clicks "Sign in" in LoginView
2. Frontend generates PKCE verifier + challenge
3. Saves verifier + redirectUri to localStorage
4. Calls GET /auth/login-url?codeChallenge=...&redirectUri=...
5. Redirects browser to SSO login URL
6. SSO redirects back to /auth/callback?code=...
7. CallbackView reads code, gets verifier from localStorage
8. Calls POST /auth/token → gets accessToken + refreshToken
9. Saves tokens via tokenStorage → router.push to home
```

Token refresh is automatic in `src/api/client.ts` — do NOT add manual refresh logic anywhere else.

---

## 6. Adding a New Feature — Checklist

When asked to add a new feature/page:

- [ ] Create `src/types/{domain}.ts` — mirror the backend DTO exactly
- [ ] Create `src/api/{domain}.ts` — typed API calls
- [ ] Add route in `src/router/index.ts` with correct `meta.roles`
- [ ] Add `<SidebarItem>` in `AppLayout.vue` if it needs a nav link
- [ ] Create `src/views/{Domain}View.vue`
- [ ] Use `loading` + `error` refs, never leave error states silent
- [ ] Paginated lists: use `page` + `totalElements` from `PageResponse<T>`

---

## 7. What NOT to do

- No `Options API` (`data()`, `methods:`, `computed:`)
- No raw `axios` calls outside `src/api/`
- No `any` type
- No inline styles
- No direct `localStorage` access outside `src/api/client.ts` (except PKCE in LoginView)
- No Vuex (use Pinia)
- No `console.log` in committed code (use `console.warn` for real warnings)
- No hardcoded API base URLs — always use `import.meta.env.VITE_API_BASE_URL`

---

## 8. Environment Variables

| Variable             | Description                         | Example               |
|----------------------|-------------------------------------|-----------------------|
| `VITE_API_BASE_URL`  | Backend API base path               | `/api/v1`             |

Copy `.env.example` → `.env` before running.

---

## 9. Customisation Checklist (start of every new project)

1. `src/types/auth.ts` — update `Role` union type to match backend
2. `src/main.ts` — update `roleHomeMap` (role → home route)
3. `src/router/index.ts` — replace placeholder routes with real ones
4. `src/layouts/AppLayout.vue` — add `<SidebarItem>` entries
5. `src/layouts/AuthLayout.vue` — set `appName` and `appSubtitle`
6. `index.html` — set `<title>`
7. `tailwind.config.js` — update brand colors if needed
8. `vite.config.ts` — update proxy target if backend port differs from 8080
9. `package.json` — rename `"name"` field
