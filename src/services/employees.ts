import { http } from '../lib/http'
import type { EmployeeRead, EmployeeUpdate } from '../types/api'

export async function listEmployees() {
  const { data } = await http.get<EmployeeRead[]>('/employees/')
  return data
}

export async function updateEmployee(payload: EmployeeUpdate) {
  const { data } = await http.put<EmployeeRead>('/employees/', payload)
  return data
}

export async function deleteEmployee() {
  const { data } = await http.delete<EmployeeRead>('/employees/')
  return data
}


