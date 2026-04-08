export type UserRole = 'USER' | 'ADMIN'

export interface UserProfile {
  id: string
  email: string
  name: string
  role: UserRole
  phone?: string
  createdAt: string
  updatedAt?: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  name: string
  phone?: string
}

export interface AuthResponse {
  accessToken: string
  user: UserProfile
}
