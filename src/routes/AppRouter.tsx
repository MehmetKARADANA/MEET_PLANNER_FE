import { BrowserRouter, Routes, Route, Navigate, Outlet, Link, NavLink } from 'react-router-dom'
import Login from '../pages/Login'
import Register from '../pages/Register'
import { useAuthStore } from '../store/auth'
import Employees from '../pages/Employees'
import Departments from '../pages/Departments'
import Meetings from '../pages/Meetings'
import Home from '../pages/Home'
import Avatar from '../components/ui/Avatar'
import Intro from '../pages/Intro'

function ProtectedLayout() {
  const { token, user } = useAuthStore();
  if (!token || !localStorage.getItem('auth_token')) return <Navigate to="/" replace />;
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-40 border-b bg-primary-dark text-white shadow">
        <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-primary-light" aria-label="Toggle menu" onClick={() => {
              const el = document.getElementById('app-sidebar')
              if (el) el.classList.toggle('-translate-x-full')
            }}>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            <Link to="/app" className="font-bold text-lg tracking-tight text-white hover:text-primary-light">Meet Planner</Link>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-100">
            <span className="hidden sm:inline">{user?.first_name} {user?.last_name}</span>
            <Avatar name={`${user?.first_name ?? ''} ${user?.last_name ?? ''}`} size={28} />
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-6xl px-4 py-4 grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-4">
        <aside id="app-sidebar" className="static top-14 left-0 h-full w-56 sm:w-auto z-30">
          <div className="rounded-xl border bg-primary text-white p-3 sm:p-4 text-sm shadow">
            <NavLink to="/app" end className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-primary-light text-white font-semibold' : 'hover:bg-primary-dark/60 hover:text-white'}`}>Anasayfa</NavLink>
            <NavLink to="/employees" className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-primary-light text-white font-semibold' : 'hover:bg-primary-dark/60 hover:text-white'}`}>Çalışanlar</NavLink>
            <NavLink to="/departments" className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-primary-light text-white font-semibold' : 'hover:bg-primary-dark/60 hover:text-white'}`}>Departmanlar</NavLink>
            <NavLink to="/meetings" className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-primary-light text-white font-semibold' : 'hover:bg-primary-dark/60 hover:text-white'}`}>Toplantılar</NavLink>
          </div>
          {/* Eğer menü hiç render edilmiyorsa buraya mesaj bırak */}
          <noscript><div className='text-red-600 p-2'>Menü yüklenmedi. JavaScript ve CSS'nin çalıştığından emin olun.</div></noscript>
        </aside>
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}


function GuestOnly() {
  const { token } = useAuthStore()
  if (token) return <Navigate to="/app" replace />
  return <Outlet />
}

export default function AppRouter() {
  const { token } = useAuthStore();
  return (
    <BrowserRouter>
      <Routes>
        {/* Tanıtım sayfası root'ta, login olmamışsa gösterilir */}
        <Route path="/" element={token ? <Navigate to="/app" replace /> : <Intro />} />
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        {/* Protected Routes */}
        <Route element={<ProtectedLayout />}>
          <Route path="/app" element={<Home />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/meetings" element={<Meetings />} />
        </Route>
        {/* Kötü/yanlış url'ler için fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}


