import { Link } from 'react-router-dom'

export default function Intro() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary/10 via-white to-slate-100">
      <div className="max-w-xl w-full bg-white rounded-lg shadow-sm border p-8 text-center">
        <h1 className="text-3xl font-bold mb-3 text-primary">Meet Planner'a Hoşgeldiniz!</h1>
        <p className="mb-6 text-gray-700">Çalışanlarınızı, departmanları ve toplantıları kolayca yönetin. Kolayca davet oluşturun, paylaşın ve takip edin!</p>
        <ul className="text-left text-gray-600 mb-8">
          <li>✔️ Toplantı oluşturma & yönetme</li>
          <li>✔️ Katılımcı takibi ve bildirimler</li>
          <li>✔️ Departman bazlı filtreleme</li>
          <li>✔️ Kolay kayıt ve giriş</li>
        </ul>
        <div className="flex gap-4 justify-center">
          <Link to="/login" className="px-5 py-2 bg-primary text-white rounded hover:bg-primary-light transition">Giriş Yap</Link>
          <Link to="/register" className="px-5 py-2 bg-white text-primary border border-primary rounded hover:bg-primary/5 transition">Kayıt Ol</Link>
        </div>
      </div>
    </div>
  )
}
