import { MeetingsRepositoryHttp } from '../infrastructure/repositories/MeetingsRepositoryHttp'
import type { MeetingsRepository } from '../domain/repositories/MeetingsRepository'
import { DepartmentsRepositoryHttp } from '../infrastructure/repositories/DepartmentsRepositoryHttp'
import type { DepartmentsRepository } from '../domain/repositories/DepartmentsRepository'
import { EmployeesRepositoryHttp } from '../infrastructure/repositories/EmployeesRepositoryHttp'
import type { EmployeesRepository } from '../domain/repositories/EmployeesRepository'

let meetingsRepo: MeetingsRepository | null = null
let departmentsRepo: DepartmentsRepository | null = null
let employeesRepo: EmployeesRepository | null = null

export function getMeetingsRepository(): MeetingsRepository {
  if (!meetingsRepo) meetingsRepo = new MeetingsRepositoryHttp()
  return meetingsRepo
}

export function getDepartmentsRepository(): DepartmentsRepository {
  if (!departmentsRepo) departmentsRepo = new DepartmentsRepositoryHttp()
  return departmentsRepo
}

export function getEmployeesRepository(): EmployeesRepository {
  if (!employeesRepo) employeesRepo = new EmployeesRepositoryHttp()
  return employeesRepo
}


