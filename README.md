# vue-blueprint-web

Vue 3 + TypeScript + Vite + Pinia + Tailwind starter designed for **AI-assisted development** (Claude Code, GitHub Copilot).

## AI agent files

| File | Purpose |
|---|---|
| `CLAUDE.md` | Claude Code — read automatically at session start |
| `.github/copilot-instructions.md` | GitHub Copilot workspace instructions |

Both contain coding standards, file structure conventions, patterns, and what NOT to do — so agents work consistently without extra prompting.

## Stack
- Vue 3 (Composition API, `<script setup>` only)
- TypeScript strict
- Vite
- Pinia
- Vue Router 4
- Axios (auto token-refresh built-in)
- Tailwind CSS v3 + Material Design 3 color tokens
- Material Symbols (Google Fonts CDN)

## Structure

```
src/
├── api/
│   ├── client.ts        # Axios instance, token storage, 401 auto-refresh
│   └── auth.ts          # Auth API calls (SSO login, token, me, logout)
├── stores/
│   └── auth.ts          # Pinia auth store
├── types/
│   ├── common.ts        # ApiResponse, PageResponse
│   └── auth.ts          # Role, UserDto, AuthResponse
├── router/
│   └── index.ts         # Routes + navigation guard (requiresAuth, roles)
├── layouts/
│   ├── AppLayout.vue    # Sidebar + topbar shell
│   └── AuthLayout.vue   # Centered card for login page
├── components/ui/
│   └── SidebarItem.vue  # Active-aware nav link
└── views/
    ├── auth/
    │   ├── LoginView.vue    # SSO login button + PKCE generation
    │   └── CallbackView.vue # PKCE code exchange after SSO redirect
    └── DashboardView.vue    # Starter page (replace with your content)
```

## Getting started

```bash
cp .env.example .env        # set VITE_API_BASE_URL
npm install
npm run dev
```

## New project checklist

1. `src/types/auth.ts` — update `Role` type to match backend
2. `src/main.ts` — update `roleHomeMap` (role → home route)
3. `src/router/index.ts` — add routes
4. `src/layouts/AppLayout.vue` — add `<SidebarItem>` entries
5. `src/layouts/AuthLayout.vue` — set `appName` / `appSubtitle`
6. `index.html` — set `<title>`
7. `package.json` — set `"name"`
8. `tailwind.config.js` — adjust brand colors if needed
9. `vite.config.ts` — update proxy target if backend port differs from 8080
10. Update `CLAUDE.md` section 9 with project-specific context
# vue-blueprint-web
