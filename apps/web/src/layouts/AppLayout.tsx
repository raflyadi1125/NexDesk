import { NavLink, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import { NAV_ITEMS } from '../routes/config'
import type { Session } from '../types/auth'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 transition ${isActive ? 'gloss-mint font-semibold' : 'hover:bg-brand-800/60'}`

export default function AppLayout({ session }: { session: Session }) {
  const { logout } = useAuth()

  return (
    <div className="app-bg min-h-screen text-brand-50 md:flex">
      <aside className="gloss m-3 rounded-3xl p-4 text-brand-100 md:w-60">
        <p className="mb-4 text-xl font-bold text-brand-300">NexDesk</p>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {NAV_ITEMS[session.role].map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between gap-2 gloss m-3 rounded-full px-6 py-3 text-sm">
          <span className="text-brand-100">{session.email} ({session.role})</span>
          <button onClick={logout} className="font-semibold text-brand-300 hover:underline">Keluar</button>
        </header>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}