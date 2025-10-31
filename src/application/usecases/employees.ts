import type { EmployeeRead, EmployeeUpdate } from '../../types/api'
import { getEmployeesRepository } from '../container'

export async function ucListEmployees(): Promise<EmployeeRead[]> {
  return await getEmployeesRepository().list()
}
export async function ucUpdateEmployee(payload: EmployeeUpdate): Promise<EmployeeRead> {
  return await getEmployeesRepository().update(payload)
}


