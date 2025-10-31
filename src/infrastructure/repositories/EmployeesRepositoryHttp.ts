import type { EmployeesRepository } from '../../domain/repositories/EmployeesRepository'
import type { EmployeeRead, EmployeeUpdate } from '../../types/api'
import { listEmployees, updateEmployee } from '../../services/employees'

export class EmployeesRepositoryHttp implements EmployeesRepository {
  async list(): Promise<EmployeeRead[]> { return await listEmployees() }
  async update(payload: EmployeeUpdate): Promise<EmployeeRead> { return await updateEmployee(payload) }
}


