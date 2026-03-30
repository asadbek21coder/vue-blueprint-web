// Extend Role with your app's roles
export type Role = 'ADMIN' | 'USER'

export interface UserDto {
  id: string
  fullName: string
  email: string | null
  role: Role
  isActive: boolean
  createdAt: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  user: UserDto
}
