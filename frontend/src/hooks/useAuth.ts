import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { useAuthStore } from '@/store/authStore'
import { LoginPayload, RegisterPayload, AuthResponse } from '@/types/auth.types'

export function useLogin() {
  const { setAuth } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: (payload: LoginPayload) => api.post<AuthResponse>('/auth/login', payload),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken)
      router.push('/books')
    },
  })
}

export function useRegister() {
  const { setAuth } = useAuthStore()
  const router = useRouter()

  return useMutation({
    mutationFn: (payload: RegisterPayload) => api.post<AuthResponse>('/auth/register', payload),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken)
      router.push('/books')
    },
  })
}

export function useLogout() {
  const { clearAuth } = useAuthStore()
  const router = useRouter()

  return () => {
    clearAuth()
    router.push('/login')
  }
}
