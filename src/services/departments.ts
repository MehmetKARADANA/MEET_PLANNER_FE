import { http } from '../lib/http'
import type { DepartmentCreate, DepartmentDeleteRequest, DepartmentRead, DepartmentUpdateRequest } from '../types/api'

export async function createDepartment(payload: DepartmentCreate) {
  const { data } = await http.post<DepartmentRead>('/departments/', payload)
  return data
}

export async function listDepartments() {
  const { data } = await http.get<DepartmentRead[]>('/departments/')
  return data
}

export async function updateDepartment(payload: DepartmentUpdateRequest) {
  const { data } = await http.put<DepartmentRead>('/departments/', payload)
  return data
}

export async function deleteDepartment(payload: DepartmentDeleteRequest) {
  await http.delete<void>('/departments/', { data: payload })
}


