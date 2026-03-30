import client from './client'
import type { ApiResponse } from '@/types/common'
import type { AuthResponse, UserDto } from '@/types/auth'

export const authApi = {
  // SSO / OneID PKCE flow
  getLoginUrl: (codeChallenge: string, redirectUri: string) =>
    client.get<ApiResponse<{ loginUrl: string }>>('/auth/login-url', {
      params: { codeChallenge, redirectUri },
    }),

  token: (body: { code: string; codeVerifier: string; redirectUri: string }) =>
    client.post<ApiResponse<AuthResponse>>('/auth/token', body),

  refresh: (refreshToken: string) =>
    client.post<ApiResponse<AuthResponse>>('/auth/refresh', { refreshToken }),

  logout: (refreshToken: string) =>
    client.post<ApiResponse<null>>('/auth/logout', { refreshToken }),

  me: () =>
    client.get<ApiResponse<UserDto>>('/auth/me'),
}
