import type { DepartmentCreate, DepartmentDeleteRequest, DepartmentRead, DepartmentUpdateRequest } from '../../types/api'

export interface DepartmentsRepository {
  list(): Promise<DepartmentRead[]>
  create(payload: DepartmentCreate): Promise<DepartmentRead>
  update(payload: DepartmentUpdateRequest): Promise<DepartmentRead>
  delete(payload: DepartmentDeleteRequest): Promise<void>
}


