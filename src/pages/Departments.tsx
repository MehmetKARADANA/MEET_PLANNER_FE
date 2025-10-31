import { useEffect, useState } from 'react'
import Loader from '../components/ui/Loader'
import ErrorAlert from '../components/ui/ErrorAlert'
import { ucCreateDepartment, ucDeleteDepartment, ucListDepartments, ucUpdateDepartment } from '../application/usecases/departments'
import type { DepartmentRead } from '../types/api'
import Modal from '../components/ui/Modal'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'

export default function Departments() {
  const [data, setData] = useState<DepartmentRead[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | undefined>()
  const [createOpen, setCreateOpen] = useState(false)
  const [createName, setCreateName] = useState('')

  // Modal state
  const [editOpen, setEditOpen] = useState(false)
  const [selectedDept, setSelectedDept] = useState<DepartmentRead | null>(null)
  const [editName, setEditName] = useState('')

  const refresh = () => {
    setLoading(true)
    setError(undefined)
    ucListDepartments()
      .then((res) => setData(res))
      .catch((e) => setError(e?.message || 'Liste alınamadı'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { refresh() }, [])

  const onCreate = async () => {
    if (!createName.trim()) return
    try {
      await ucCreateDepartment({ name: createName.trim() })
      setCreateName('')
      setCreateOpen(false)
      refresh()
    } catch (e: any) {
      setError(e?.message || 'Oluşturulamadı')
    }
  }

  const openEdit = (dept: DepartmentRead) => {
    setSelectedDept(dept)
    setEditName(dept.name)
    setEditOpen(true)
  }
  const closeEdit = () => { setEditOpen(false); setSelectedDept(null); setEditName('') }

  const onUpdate = async () => {
    if (!selectedDept || !editName.trim()) return
    try {
      await ucUpdateDepartment({ id: selectedDept.id, name: editName.trim() })
      closeEdit(); refresh()
    } catch (e: any) {
      setError(e?.message || 'Güncellenemedi')
    }
  }

  const onDelete = async (id: number) => {
    try {
      await ucDeleteDepartment({ id })
      refresh()
    } catch (e: any) {
      setError(e?.message || 'Silinemedi')
    }
  }

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Departmanlar</h2>
      {error && <ErrorAlert message={error} />}

      <div className="flex justify-end">
        <TextButton onClick={() => setCreateOpen(true)}>Yeni Departman</TextButton>
      </div>

      {loading && <Loader />}

      {!loading && data && (
        <div className="overflow-x-auto rounded border bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Ad</th>
                <th className="px-4 py-2">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.id} className="border-t hover:bg-primary-light/10 cursor-pointer" onClick={() => openEdit(d)}>
                  <td className="px-4 py-2">{d.id}</td>
                  <td className="px-4 py-2">{d.name}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <TextButton variant="secondary" onClick={(e) => { e.stopPropagation(); openEdit(d) }}>Düzenle</TextButton>
                      <TextButton variant="danger" onClick={(e) => { e.stopPropagation(); onDelete(d.id) }}>Sil</TextButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={editOpen} onClose={closeEdit} title={selectedDept ? `Departman Düzenle: ${selectedDept.name}` : 'Departman Düzenle'}>
        <div className="space-y-3">
          <label className="block text-sm font-medium">Ad</label>
          <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full rounded border px-3 py-2" />
          <div className="flex justify-end gap-2 pt-2">
            <TextButton variant="secondary" onClick={closeEdit}>İptal</TextButton>
            <TextButton onClick={onUpdate}>Güncelle</TextButton>
          </div>
        </div>
      </Modal>

      <Modal open={createOpen} onClose={() => { setCreateOpen(false); setCreateName('') }} title="Yeni Departman">
        <div className="space-y-3">
          <label className="block text-sm font-medium">Ad</label>
          <input value={createName} onChange={(e) => setCreateName(e.target.value)} className="w-full rounded border px-3 py-2" />
          <div className="flex justify-end gap-2 pt-2">
            <TextButton variant="secondary" onClick={() => { setCreateOpen(false); setCreateName('') }}>İptal</TextButton>
            <TextButton onClick={onCreate}>Oluştur</TextButton>
          </div>
        </div>
      </Modal>
    </div>
    </ButtonsPolicyProvider>
  )
}
