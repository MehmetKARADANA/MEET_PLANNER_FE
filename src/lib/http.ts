import axios from 'axios'
import { useAuthStore } from '../store/auth'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const http = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
})

// Attach token if available
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Normalize errors
http.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status
    if (status === 401) {
      // Token geçersiz/expired -> store'u ve localStorage'ı temizle, splash'a yönlendir
      try { useAuthStore.getState().logout() } catch {}
      localStorage.removeItem('auth_token')
      localStorage.setItem('token_expired_info', 'Oturum süreniz doldu. Lütfen tekrar giriş yapınız.')
      window.location.href = '/'
    }
    const message = error?.response?.data?.detail || error?.message || 'Beklenmeyen bir hata oluştu'
    return Promise.reject({
      status: status,
      data: error?.response?.data,
      message,
    })
  },
)


