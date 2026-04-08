import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { tokenStorage } from './auth'
import { ApiResponse } from '@/types/api.types'

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.get()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      tokenStorage.remove()
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  },
)

async function get<T>(url: string, params?: object): Promise<T> {
  const res = await apiClient.get<ApiResponse<T>>(url, { params })
  return res.data.data
}

async function post<T>(url: string, body?: object): Promise<T> {
  const res = await apiClient.post<ApiResponse<T>>(url, body)
  return res.data.data
}

async function patch<T>(url: string, body?: object): Promise<T> {
  const res = await apiClient.patch<ApiResponse<T>>(url, body)
  return res.data.data
}

async function del<T>(url: string): Promise<T> {
  const res = await apiClient.delete<ApiResponse<T>>(url)
  return res.data.data
}

export const api = { get, post, patch, delete: del }
export default apiClient
