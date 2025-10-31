import type { MeetingsRepository } from '../../domain/repositories/MeetingsRepository'
import type { MeetingCreate, MeetingDelete, MeetingRead, MeetingUpdate, ParticipantUpdate, AvailabilityRequest } from '../../types/api'
import { createMeeting, listMeetings, updateMeeting as svcUpdateMeeting, deleteMeeting, addParticipant, removeParticipant, checkAvailability } from '../../services/meetings'

export class MeetingsRepositoryHttp implements MeetingsRepository {
  async create(payload: MeetingCreate): Promise<MeetingRead> {
    return await createMeeting(payload)
  }
  async list(): Promise<MeetingRead[]> {
    return await listMeetings()
  }
  async update(payload: MeetingUpdate): Promise<MeetingRead> {
    const data: MeetingRead = await svcUpdateMeeting(payload)
    return data
  }
  async delete(payload: MeetingDelete): Promise<void> {
    await deleteMeeting(payload)
  }
  async addParticipant(payload: ParticipantUpdate): Promise<void> {
    await addParticipant(payload)
  }
  async removeParticipant(payload: ParticipantUpdate): Promise<void> {
    await removeParticipant(payload)
  }
  async checkAvailability(payload: AvailabilityRequest): Promise<any> {
    return await checkAvailability(payload)
  }
}


