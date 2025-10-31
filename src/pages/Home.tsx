import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/auth'
import ErrorAlert from '../components/ui/ErrorAlert'
import Loader from '../components/ui/Loader'
import { ucUpdateEmployee } from '../application/usecases/employees'
import { useNavigate } from 'react-router-dom'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'

export default function Home() {
  const { user, logout } = useAuthStore()
  const [firstName, setFirstName] = useState(user?.first_name ?? '')
  const [lastName, setLastName] = useState(user?.last_name ?? '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | undefined>()
  const [saved, setSaved] = useState(false)
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !localStorage.getItem('auth_token')) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const onSave = async () => {
    if (!user) return
    setLoading(true)
    setError(undefined)
    setSaved(false)
    try {
      await ucUpdateEmployee({ first_name: firstName, last_name: lastName })
      setSaved(true)
    } catch (e: any) {
      setError(e?.message || 'Güncellenemedi')
    } finally {
      setLoading(false)
    }
  }

  const onLogout = () => {
    localStorage.removeItem('auth_token')
    logout()
    location.href = '/login'
  }

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="max-w-xl space-y-6">
      <div className="rounded border bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">{user?.first_name} {user?.last_name}</div>
            <div className="text-sm text-gray-600">{user?.email}</div>
            <div className="text-sm mt-1"><span className="font-medium">Rol:</span> {user?.role}</div>
          </div>
          <TextButton variant="danger" onClick={onLogout}>Çıkış Yap</TextButton>
        </div>
      </div>

      <div className="rounded border bg-white p-4 space-y-3">
        <div className="font-medium">Profil Güncelle</div>
        <ErrorAlert message={error} />
        {loading && <Loader />}
        <div className="grid gap-3">
          <div>
            <label className="block text-sm mb-1">Ad</label>
            <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Soyad</label>
            <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full rounded border px-3 py-2" />
          </div>
          <TextButton onClick={onSave} className="w-full">Kaydet</TextButton>
          {saved && <div className="text-sm text-emerald-600">Kaydedildi.</div>}
        </div>
      </div>
    </div>
    </ButtonsPolicyProvider>
  )
}
