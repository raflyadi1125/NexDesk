import { Navigate, Route, Routes } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import AppLayout from '../layouts/AppLayout'
import LoginPage from '../pages/auth/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import { adminRoute } from './AdminRoute'
import { employeeRoute } from './EmployeeRoute'
import { superAdminRoute } from './SuperAdminRoute'
import { technicianRoute } from './TechnicianRoute'

export default function AppRoute() {
  const { session } = useAuth()

  if (!session) return <LoginPage />

  return (
    <Routes>
      <Route element={<AppLayout session={session} />}>
        <Route index element={<DashboardPage />} />
        {superAdminRoute}
        {adminRoute}
        {technicianRoute}
        {employeeRoute}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}