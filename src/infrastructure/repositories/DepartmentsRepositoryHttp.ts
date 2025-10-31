import type { DepartmentsRepository } from '../../domain/repositories/DepartmentsRepository'
import type { DepartmentCreate, DepartmentDeleteRequest, DepartmentRead, DepartmentUpdateRequest } from '../../types/api'
import { listDepartments, createDepartment, updateDepartment, deleteDepartment } from '../../services/departments'

export class DepartmentsRepositoryHttp implements DepartmentsRepository {
  async list(): Promise<DepartmentRead[]> { return await listDepartments() }
  async create(payload: DepartmentCreate): Promise<DepartmentRead> { return await createDepartment(payload) }
  async update(payload: DepartmentUpdateRequest): Promise<DepartmentRead> { return await updateDepartment(payload) }
  async delete(payload: DepartmentDeleteRequest): Promise<void> { await deleteDepartment(payload) }
}


