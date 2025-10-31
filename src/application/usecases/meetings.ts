import type { MeetingCreate, MeetingDelete, MeetingRead, MeetingUpdate, ParticipantUpdate, AvailabilityRequest } from '../../types/api'
import { getMeetingsRepository } from '../container'

export async function ucCreateMeeting(payload: MeetingCreate): Promise<MeetingRead> {
  return await getMeetingsRepository().create(payload)
}

export async function ucListMeetings(): Promise<MeetingRead[]> {
  return await getMeetingsRepository().list()
}

export async function ucUpdateMeeting(payload: MeetingUpdate): Promise<MeetingRead> {
  return await getMeetingsRepository().update(payload)
}

export async function ucDeleteMeeting(payload: MeetingDelete): Promise<void> {
  return await getMeetingsRepository().delete(payload)
}

export async function ucAddParticipant(payload: ParticipantUpdate): Promise<void> {
  return await getMeetingsRepository().addParticipant(payload)
}

export async function ucRemoveParticipant(payload: ParticipantUpdate): Promise<void> {
  return await getMeetingsRepository().removeParticipant(payload)
}

export async function ucCheckAvailability(payload: AvailabilityRequest): Promise<any> {
  return await getMeetingsRepository().checkAvailability(payload)
}


