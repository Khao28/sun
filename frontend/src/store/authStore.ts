import { create } from 'zustand'
import { UserProfile } from '@/types/auth.types'
import { tokenStorage } from '@/lib/auth'

interface AuthState {
  user: UserProfile | null
  isAuthenticated: boolean
  setAuth: (user: UserProfile, token: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setAuth: (user: UserProfile, token: string) => {
    tokenStorage.set(token)
    set({ user, isAuthenticated: true })
  },

  clearAuth: () => {
    tokenStorage.remove()
    set({ user: null, isAuthenticated: false })
  },
}))
