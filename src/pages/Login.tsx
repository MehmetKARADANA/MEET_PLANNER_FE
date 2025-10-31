import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { login as apiLogin } from '../services/auth'
import ErrorAlert from '../components/ui/ErrorAlert'
import Loader from '../components/ui/Loader'
import { useState } from 'react'
import { useAuthStore } from '../store/auth'
import { useNavigate, Link } from 'react-router-dom'
import TextButton from '../components/ui/TextButton'
import { ButtonsPolicyProvider } from '../components/ui/ButtonsPolicy'

const schema = z.object({
  email: z.string().email('Geçerli bir email giriniz'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
})

type FormValues = z.infer<typeof schema>

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [error, setError] = useState<string | undefined>()
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    setError(undefined)
    setLoading(true)
    try {
      const res = await apiLogin(values)
      localStorage.setItem('auth_token', res.access_token)
      login(res.access_token, res.employee)
      navigate('/')
    } catch (e: any) {
      setError(e?.message || 'Giriş başarısız')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ButtonsPolicyProvider mode="text">
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4 bg-white p-6 rounded-lg border shadow-sm">
        <h2 className="text-xl font-semibold text-center">Giriş Yap</h2>
        <ErrorAlert message={error} />
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" className="w-full rounded border px-3 py-2 focus:outline-none focus:ring focus:ring-primary-light/40" {...register('email')} />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Şifre</label>
          <input type="password" className="w-full rounded border px-3 py-2 focus:outline-none focus:ring focus:ring-primary-light/40" {...register('password')} />
          {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
        </div>
        <TextButton type="submit" className="w-full" disabled={loading}>
          {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
        </TextButton>
        {loading && <Loader />}
        <p className="text-sm text-center">
          Hesabın yok mu? <Link className="text-primary hover:underline" to="/register">Kayıt ol</Link>
        </p>
      </form>
    </div>
    </ButtonsPolicyProvider>
  )
}


