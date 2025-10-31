import { http } from '../lib/http'
import type {
  MeetingCreate,
  MeetingDelete,
  MeetingRead,
  MeetingUpdate,
  ParticipantUpdate,
  AvailabilityRequest,
} from '../types/api'

export async function createMeeting(payload: MeetingCreate) {
  const { data } = await http.post<MeetingRead>('/meetings/', payload)
  return data
}

export async function listMeetings() {
  const { data } = await http.get<MeetingRead[]>('/meetings/')
  return data
}

export async function updateMeeting(payload: MeetingUpdate) {
  const { data } = await http.put<MeetingRead>('/meetings/', payload)
  return data
}

export async function deleteMeeting(payload: MeetingDelete) {
  await http.delete<void>('/meetings/', { data: payload })
}

export async function addParticipant(payload: ParticipantUpdate) {
  await http.post<void>('/meetings/add-participant', payload)
}

export async function removeParticipant(payload: ParticipantUpdate) {
  await http.delete<void>('/meetings/remove-participant', { data: payload })
}

export async function checkAvailability(payload: AvailabilityRequest) {
  const { data } = await http.post('/meetings/availability/', payload);
  return data;
}


