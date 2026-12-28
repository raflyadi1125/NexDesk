import { Route } from 'react-router'
import AssignedTicketsPage from '../pages/technician/AssignedTicketsPage'
import RequireRole from './RequireRole'

export const technicianRoute = (
  <Route path="technician" element={<RequireRole role="TECHNICIAN" />}>
    <Route path="tickets" element={<AssignedTicketsPage />} />
  </Route>
)