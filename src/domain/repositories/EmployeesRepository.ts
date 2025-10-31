import type { EmployeeRead, EmployeeUpdate } from '../../types/api'

export interface EmployeesRepository {
  list(): Promise<EmployeeRead[]>
  update(payload: EmployeeUpdate): Promise<EmployeeRead>
}


