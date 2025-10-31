export type RoleEnum = 'ADMIN' | 'EMPLOYEE'

export interface EmployeeRead {
  first_name: string
  last_name: string
  email: string
  department_id: number | null
  id: number
  role: RoleEnum
}

export interface EmployeeCreate {
  first_name: string
  last_name: string
  email: string
  department_id: number | null
  password: string
  role?: RoleEnum
}

export interface EmployeeUpdate {
  first_name?: string | null
  last_name?: string | null
  department_id?: number | null
  role?: string | null
}

export interface EmployeeWithToken {
  employee: EmployeeRead
  access_token: string
  token_type: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface DepartmentRead {
  id: number
  name: string
  employees?: EmployeeRead[] | null
}

export interface DepartmentCreate { name: string }
export interface DepartmentUpdateRequest { id: number; name: string }
export interface DepartmentDeleteRequest { id: number }

export interface MeetingRead {
  id: number
  title: string
  start_time: string
  end_time: string
  organizer_id: number
  participant_ids?: number[]
}

export interface MeetingCreate {
  title: string
  start_time: string
  end_time: string
  organizer_id: number
  participant_ids?: number[]
}

export interface MeetingUpdate {
  id: number
  title?: string | null
  start_time?: string | null
  end_time?: string | null
  participant_ids?: number[] | null
}

export interface MeetingDelete { id: number }

export interface ParticipantUpdate { meeting_id: number; emp_id: number }

export interface AvailabilityRequest {
  employee_id: number
  start_time: string
  end_time: string
}


