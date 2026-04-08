'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { api } from '@/lib/api'
import { tokenStorage } from '@/lib/auth'
import { UserProfile } from '@/types/auth.types'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setAuth, clearAuth } = useAuthStore()

  useEffect(() => {
    const token = tokenStorage.get()
    if (!token) return

    api
      .get<UserProfile>('/auth/me')
      .then((user) => setAuth(user, token))
      .catch(() => clearAuth())
  }, [setAuth, clearAuth])

  return <>{children}</>
}
