import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { EmployeeRead } from '../types/api'

interface AuthState {
  token: string | null
  user: EmployeeRead | null
  login: (token: string, user: EmployeeRead) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
    }),
    {
      name: 'auth_store_v1',
      partialize: (state) => ({ token: state.token, user: state.user }),
      onRehydrateStorage: () => () => {
        const token = localStorage.getItem('auth_store_v1')
        // Keep axios header in sync (also handled by interceptor)
        const parsed = token ? JSON.parse(token) : null
        if (parsed?.state?.token) {
          localStorage.setItem('auth_token', parsed.state.token)
        }
      },
    },
  ),
)


