import { http } from '../lib/http'
import type { EmployeeCreate, EmployeeWithToken, LoginRequest } from '../types/api'

export async function login(payload: LoginRequest) {
  const { data } = await http.post<EmployeeWithToken>('/auth/login', payload)
  return data
}

export async function register(payload: EmployeeCreate) {
  const { data } = await http.post<EmployeeWithToken>('/auth/register', payload)
  return data
}


