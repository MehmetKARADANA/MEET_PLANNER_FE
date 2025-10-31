import { useEffect, useState } from 'react'
import Loader from '../components/ui/Loader'
import ErrorAlert from '../components/ui/ErrorAlert'
import { ucListEmployees } from '../application/usecases/employees'
import { ucListDepartments } from '../application/usecases/departments'
import type { EmployeeRead } from '../types/api'
import Modal from '../components/ui/Modal'
import { ucCheckAvailability } from '../application/usecases/meetings'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'

export default function Employees() {
  const [data, setData] = useState<EmployeeRead[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | undefined>()
  const [deptNameById, setDeptNameById] = useState<Record<number, string>>({})
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedEmp, setSelectedEmp] = useState<EmployeeRead | null>(null)
  const [checkStart, setCheckStart] = useState('')
  const [checkEnd, setCheckEnd] = useState('')
  const [availability, setAvailability] = useState<any>(null)
  const [checking, setChecking] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | undefined>()

  const openAvailability = (emp: EmployeeRead) => {
    setSelectedEmp(emp);
    setModalOpen(true)
    setCheckStart(''); setCheckEnd(''); setAvailability(null); setErrorMsg(undefined)
  }
  const closeModal = () => {
    setModalOpen(false); setSelectedEmp(null); setAvailability(null); setCheckStart(''); setCheckEnd(''); setErrorMsg(undefined)
  }

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(undefined)
    Promise.all([ucListEmployees(), ucListDepartments()])
      .then(([emps, depts]) => {
        if (!mounted) return
        setData(emps)
        const map: Record<number, string> = {}
        depts.forEach((d) => { map[d.id] = d.name })
        setDeptNameById(map)
      })
      .catch((e) => {
        if (mounted) setError(e?.message || 'Liste alınamadı')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Çalışanlar</h2>
      {error && <ErrorAlert message={error} />}
      {loading && <Loader />}
      {!loading && data && (
        <div className="overflow-x-auto rounded border bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Ad</th>
                <th className="px-4 py-2">Soyad</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Departman</th>
                <th className="px-4 py-2">Rol</th>
              </tr>
            </thead>
            <tbody>
              {data.map((e) => (
                <tr key={e.id} className="border-t">
                  <td className="px-4 py-2">{e.id}</td>
                  <td className="px-4 py-2">{e.first_name}</td>
                  <td className="px-4 py-2">{e.last_name}</td>
                  <td className="px-4 py-2">{e.email}</td>
                  <td className="px-4 py-2">{e.department_id != null ? (deptNameById[e.department_id] || e.department_id) : '-'}</td>
                  <td className="px-4 py-2">{e.role}</td>
                  <td className="px-4 py-2 text-center">
                    <TextButton onClick={() => openAvailability(e)}>Uygunluk</TextButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal open={modalOpen} onClose={closeModal} title={selectedEmp ? `Uygunluk Kontrolü: ${selectedEmp.first_name} ${selectedEmp.last_name}` : ''}>
        {selectedEmp && (
          <div className="space-y-3">
            <div className="flex gap-2 items-center">
              <input type="datetime-local" value={checkStart} onChange={e => setCheckStart(e.target.value)} className="rounded border px-3 py-2 flex-1" />
              <input type="datetime-local" value={checkEnd} onChange={e => setCheckEnd(e.target.value)} className="rounded border px-3 py-2 flex-1" />
              <TextButton disabled={checking} onClick={async () => {
                setChecking(true); setErrorMsg(undefined); setAvailability(null);
                try {
                  if (!selectedEmp.id || !checkStart || !checkEnd) return;
                  const res = await ucCheckAvailability({ employee_id: selectedEmp.id, start_time: checkStart, end_time: checkEnd });
                  setAvailability(res)
                } catch (e: any) {
                  setErrorMsg(e?.message || 'Uygunluk kontrolü yapılamadı');
                } finally { setChecking(false); }
              }}>Kontrol Et</TextButton>
            </div>
            {errorMsg && (<div className="text-red-700 bg-red-100 border border-red-300 rounded p-2 text-sm">{errorMsg}</div>)}
            {availability && (
              <div className={`flex items-center gap-2 text-base font-semibold p-2 rounded border ${availability.available ? 'bg-green-100 border-green-300 text-green-800' : 'bg-red-100 border-red-300 text-red-800'}`}>
                {availability.available ? 'Uygun' : 'Uygun Değil'}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
    </ButtonsPolicyProvider>
  )
}
