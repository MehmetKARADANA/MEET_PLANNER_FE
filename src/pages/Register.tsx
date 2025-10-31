import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { register as apiRegister } from '../services/auth'
import ErrorAlert from '../components/ui/ErrorAlert'
import Loader from '../components/ui/Loader'
import { useState } from 'react'
import { useAuthStore } from '../store/auth'
import { useNavigate, Link } from 'react-router-dom'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'

const schema = z.object({
  first_name: z.string().min(1, 'Zorunlu'),
  last_name: z.string().min(1, 'Zorunlu'),
  email: z.string().email('Geçerli bir email giriniz'),
  password: z.string().min(6, 'En az 6 karakter'),
})

type FormValues = z.infer<typeof schema>

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [error, setError] = useState<string | undefined>()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    setError(undefined)
    setLoading(true)
    try {
      const res = await apiRegister({ ...values, department_id: null })
      localStorage.setItem('auth_token', res.access_token)
      login(res.access_token, res.employee)
      navigate('/')
    } catch (e: any) {
      setError(e?.message || 'Kayıt başarısız')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4 bg-white p-6 rounded-lg border">
        <h2 className="text-xl font-semibold text-center">Kayıt Ol</h2>
        <ErrorAlert message={error} />
        <div className="grid grid-cols-1 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Ad</label>
            <input className="w-full rounded border px-3 py-2" {...register('first_name')} />
            {errors.first_name && <p className="text-xs text-red-600 mt-1">{errors.first_name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Soyad</label>
            <input className="w-full rounded border px-3 py-2" {...register('last_name')} />
            {errors.last_name && <p className="text-xs text-red-600 mt-1">{errors.last_name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" className="w-full rounded border px-3 py-2" {...register('email')} />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Şifre</label>
            <input type="password" className="w-full rounded border px-3 py-2" {...register('password')} />
            {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
          </div>
        </div>
        <TextButton type="submit" className="w-full" disabled={loading}>
          {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
        </TextButton>
        {loading && <Loader />}
        <p className="text-sm text-center">
          Zaten hesabın var mı? <Link className="text-indigo-600 hover:underline" to="/login">Giriş yap</Link>
        </p>
      </form>
    </div>
    </ButtonsPolicyProvider>
  )
}


