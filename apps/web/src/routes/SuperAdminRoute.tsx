import { Route } from 'react-router'
import OrganizationPage from '../pages/super-admin/OrganizationPage'
import RequireRole from './RequireRole'

export const superAdminRoute = (
  <Route path="super-admin" element={<RequireRole role="SUPER_ADMIN" />}>
    <Route path="organization" element={<OrganizationPage />} />
  </Route>
)