import { Route } from 'react-router'
import TicketsPage from '../pages/admin/TicketsPage'
import UsersPage from '../pages/admin/UsersPage'
import ReportsPage from '../pages/admin/ReportsPage'
import RequireRole from './RequireRole'

export const adminRoute = (
  <Route path="admin" element={<RequireRole role="ADMIN" />}>
    <Route path="tickets" element={<TicketsPage />} />
    <Route path="users" element={<UsersPage />} />
    <Route path="reports" element={<ReportsPage />} />
  </Route>
)