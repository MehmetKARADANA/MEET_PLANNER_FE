import type { MeetingCreate, MeetingDelete, MeetingRead, MeetingUpdate, ParticipantUpdate, AvailabilityRequest } from '../../types/api'

export interface MeetingsRepository {
  create(payload: MeetingCreate): Promise<MeetingRead>
  list(): Promise<MeetingRead[]>
  update(payload: MeetingUpdate): Promise<MeetingRead>
  delete(payload: MeetingDelete): Promise<void>
  addParticipant(payload: ParticipantUpdate): Promise<void>
  removeParticipant(payload: ParticipantUpdate): Promise<void>
  checkAvailability(payload: AvailabilityRequest): Promise<any>
}


