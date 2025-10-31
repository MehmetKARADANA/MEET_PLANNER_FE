import { useEffect, useState } from 'react'
import Loader from '../components/ui/Loader'
import ErrorAlert from '../components/ui/ErrorAlert'
import { ucAddParticipant, ucRemoveParticipant, ucUpdateMeeting, ucListMeetings, ucCreateMeeting } from '../application/usecases/meetings'
import type { MeetingRead, EmployeeRead } from '../types/api'
import { listEmployees } from '../services/employees'
import Modal from '../components/ui/Modal'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'
import { useAuthStore } from '../store/auth'

export default function Meetings() {
  const { user } = useAuthStore()
  const [data, setData] = useState<MeetingRead[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | undefined>()
  const [employees, setEmployees] = useState<EmployeeRead[]>([])

  // create/update form states (minimal)
  const [title, setTitle] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  // organizer aktif kullanıcı olacak
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingRead | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [isCreate, setIsCreate] = useState(false)
  const [createParticipantIds, setCreateParticipantIds] = useState<number[]>([])

  const openModal = (meeting: MeetingRead) => {
    setSelectedMeeting(meeting)
    setTitle(meeting.title)
    setStart(meeting.start_time)
    setEnd(meeting.end_time)
    setAddParticipantEmpId('' as any)
    setRemoveParticipantEmpId('' as any)
    setIsCreate(false)
    setModalOpen(true)
  }
  const openCreate = () => {
    setSelectedMeeting(null)
    setTitle('')
    setStart('')
    setEnd('')
    setAddParticipantEmpId('' as any)
    setRemoveParticipantEmpId('' as any)
    setCreateParticipantIds([])
    setIsCreate(true)
    setModalOpen(true)
  }
  const closeModal = () => {
    setModalOpen(false)
    setSelectedMeeting(null)
    setIsCreate(false)
  }

  // --- Temizlenmiş ve doğru state ---
  const [addParticipantEmpId, setAddParticipantEmpId] = useState<number | ''>('');
  const [removeParticipantEmpId, setRemoveParticipantEmpId] = useState<number | ''>('');
  // --- GEREKSİZ STATE/FONKSİYONLAR SİLİNDİ ---
  // eski participantEmpId, participantMeetingId, checkAvailability, onCreate, onUpdate, onAddParticipant, onRemoveParticipant, availability... hepsi KALDIRILDI

  // ID'yi isme çeviren yardımcı fonksiyonlar
  const getEmployeeName = (id: number) => {
    const employee = employees.find(e => e.id === id)
    return employee ? `${employee.first_name} ${employee.last_name}` : `ID: ${id}`
  }

  const getParticipantNames = (participantIds: number[] | undefined) => {
    if (!participantIds || participantIds.length === 0) return '-'
    return participantIds.map(id => getEmployeeName(id)).join(', ')
  }

  const refresh = () => {
    setLoading(true)
    setError(undefined)
    Promise.all([ucListMeetings(), listEmployees()])
      .then(([meetings, emps]) => { setData(meetings); setEmployees(emps) })
      .catch((e) => setError(e?.message || 'Liste alınamadı'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { refresh() }, [])

  // (availabilityEmpId, availability, onCheckAvailability ve uygunluk kontrolleri ile ilgili tüm state, fonksiyon ve JSX bölümleri kaldırıldı)

  // onDelete fonksiyonu tekrar ekle:
  const onDelete = async (id: number) => {
    try { await ucUpdateMeeting({ id }); refresh(); } catch (e: any) { setError(e?.message || 'Silinemedi'); }
  };

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Toplantılar</h2>
      {error && <ErrorAlert message={error} />}

      <div className="flex justify-between items-center">
        <div className="mb-2 text-sm text-gray-600 flex items-center gap-2">
        <span>Bir toplantıyı <b>düzenlemek</b> için tablodaki satıra tıklayın.</span>
        <span className="text-xs text-gray-400 flex items-center gap-1 bg-gray-50 rounded px-2 py-1 border border-gray-200"><span aria-hidden>✏️</span>Düzenle</span>
        </div>
        <TextButton onClick={openCreate}>Yeni Toplantı</TextButton>
      </div>

      {loading && <Loader />}

      {/* Toplantılar tablosu ve modal burada olacak */}
      {!loading && data && (
        <div className="overflow-x-auto rounded border bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Başlık</th>
                <th className="px-4 py-2">Başlangıç</th>
                <th className="px-4 py-2">Bitiş</th>
                <th className="px-4 py-2">Organizer</th>
                <th className="px-4 py-2">Katılımcılar</th>
                <th className="px-4 py-2">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {data.map((m) => (
                <tr key={m.id} className="border-t hover:bg-primary-light/10 cursor-pointer transition group"
                    onClick={() => openModal(m)}>
                  <td className="px-4 py-2">{m.id}</td>
                  <td className="px-4 py-2">{m.title}</td>
                  <td className="px-4 py-2">{m.start_time}</td>
                  <td className="px-4 py-2">{m.end_time}</td>
                  <td className="px-4 py-2">{getEmployeeName(m.organizer_id)}</td>
                  <td className="px-4 py-2">{getParticipantNames(m.participant_ids)}</td>
                  <td className="px-4 py-2 flex gap-2 items-center">
                    <TextButton variant="danger" onClick={e => {e.stopPropagation(); onDelete(m.id)}}>Sil</TextButton>
                    <span className="text-gray-400 text-lg group-hover:text-primary-dark select-none" title="Düzenle">✏️</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

<Modal open={modalOpen} onClose={closeModal} title={isCreate ? 'Yeni Toplantı' : 'Toplantı Detayları'}>
  {selectedMeeting && (
    <div className="space-y-6">
      {/* Toplantı bilgileri */}
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Başlık</label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Başlangıç</label>
            <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Bitiş</label>
            <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
        </div>
        <div className="flex justify-between gap-4 mt-3">
          <TextButton type="button" variant="secondary" onClick={closeModal}>İptal</TextButton>
          <TextButton type="button" onClick={async () => {
            try {
              await ucUpdateMeeting({ id: selectedMeeting.id, title, start_time: start, end_time: end })
              refresh(); closeModal()
            } catch (e: any) {
              if (e?.status === 409) {
                setError('Zaman çakışması: Seçilen tarih/saat başka bir toplantıyla çakışıyor.')
              } else {
                setError(e?.message || 'Güncellenemedi')
              }
            }
          }}>Güncelle</TextButton>
        </div>
      </div>

      <div className="border-b border-gray-200 my-1"></div>

      {/* Katılımcı ekle alanı */}
      <div>
        <div className="font-medium mb-1">Katılımcı Ekle</div>
        <div className="flex gap-2 mb-4">
          <select
            value={addParticipantEmpId as any}
            onChange={e => setAddParticipantEmpId(e.target.value ? Number(e.target.value) : ('' as any))}
            className="w-full rounded border px-3 py-2"
          >
            <option value="">Çalışan Seç</option>
            {employees
              .filter(e => e.id !== selectedMeeting.organizer_id)
              .filter(e => !selectedMeeting.participant_ids?.includes(e.id))
              .map(emp => (
              <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name} ({emp.email})</option>
            ))}
          </select>
          <TextButton type="button" onClick={async () => {
            if (!addParticipantEmpId) return
            try {
              await ucAddParticipant({ meeting_id: selectedMeeting.id, emp_id: addParticipantEmpId })
              setAddParticipantEmpId('' as any); refresh();
            } catch (e: any) {
              if (e?.status === 409) {
                setError('Zaten katılımcı veya zaman çakışması.')
              } else {
                setError(e?.message || 'Katılımcı eklenemedi')
              }
            }
          }}>Ekle</TextButton>
        </div>
        <div className="font-medium mb-1">Katılımcı Çıkar</div>
        <div className="flex gap-2">
          <select
            value={removeParticipantEmpId as any}
            onChange={e => setRemoveParticipantEmpId(e.target.value ? Number(e.target.value) : ('' as any))}
            className="w-full rounded border px-3 py-2"
          >
            <option value="">Katılımcı Seç</option>
            {employees.filter(e => selectedMeeting.participant_ids?.includes(e.id)).map(emp => (
              <option key={emp.id} value={emp.id}>{emp.first_name} {emp.last_name} ({emp.email})</option>
            ))}
          </select>
          <TextButton type="button" onClick={async () => {
            if (!removeParticipantEmpId) return
            try {
              await ucRemoveParticipant({ meeting_id: selectedMeeting.id, emp_id: removeParticipantEmpId });
              setRemoveParticipantEmpId('' as any); refresh();
            } catch (e: any) {
              setError(e?.message || 'Katılımcı çıkarılamadı')
            }
          }}>Çıkar</TextButton>
        </div>
      </div>
    </div>
  )}
  {isCreate && (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="block text-sm font-medium mb-1">Başlık</label>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Başlangıç</label>
            <input type="datetime-local" value={start} onChange={e => setStart(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1">Bitiş</label>
            <input type="datetime-local" value={end} onChange={e => setEnd(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
        </div>
        <div>
          <div className="font-medium mb-1">Katılımcılar</div>
          <div className="rounded border max-h-60 overflow-auto divide-y">
            {employees.filter(emp => emp.id !== (user?.id ?? -1)).map(emp => {
              const checked = createParticipantIds.includes(emp.id)
              return (
                <label key={emp.id} className="flex items-center gap-2 px-3 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setCreateParticipantIds(prev => prev.includes(emp.id) ? prev : [...prev, emp.id])
                      } else {
                        setCreateParticipantIds(prev => prev.filter(id => id !== emp.id))
                      }
                    }}
                  />
                  <span>{emp.first_name} {emp.last_name} ({emp.email})</span>
                </label>
              )
            })}
          </div>
        </div>
        <div className="flex justify-between gap-4 mt-3">
          <TextButton type="button" variant="secondary" onClick={closeModal}>İptal</TextButton>
          <TextButton type="button" onClick={async () => {
            if (!user?.id) return
            try {
              await ucCreateMeeting({ title, start_time: start, end_time: end, organizer_id: user.id, participant_ids: createParticipantIds })
              refresh(); closeModal()
            } catch (e: any) {
              if (e?.status === 409) {
                setError('Zaman çakışması: Seçilen tarih/saat başka bir toplantıyla çakışıyor.')
              } else {
                setError(e?.message || 'Oluşturulamadı')
              }
            }
          }}>Oluştur</TextButton>
        </div>
      </div>
    </div>
  )}
</Modal>
    </div>
    </ButtonsPolicyProvider>
  )
}


