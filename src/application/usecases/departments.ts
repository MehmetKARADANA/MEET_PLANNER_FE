import type { DepartmentCreate, DepartmentDeleteRequest, DepartmentRead, DepartmentUpdateRequest } from '../../types/api'
import { getDepartmentsRepository } from '../container'

export async function ucListDepartments(): Promise<DepartmentRead[]> {
  return await getDepartmentsRepository().list()
}
export async function ucCreateDepartment(payload: DepartmentCreate): Promise<DepartmentRead> {
  return await getDepartmentsRepository().create(payload)
}
export async function ucUpdateDepartment(payload: DepartmentUpdateRequest): Promise<DepartmentRead> {
  return await getDepartmentsRepository().update(payload)
}
export async function ucDeleteDepartment(payload: DepartmentDeleteRequest): Promise<void> {
  return await getDepartmentsRepository().delete(payload)
}


