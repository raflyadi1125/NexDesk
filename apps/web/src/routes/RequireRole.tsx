import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import type { Role } from '../types/auth'

export default function RequireRole({ role }: { role: Role }) {
  const { session } = useAuth()
  return session?.role === role ? <Outlet /> : <Navigate to="/" replace />
}