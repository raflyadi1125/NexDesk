import { Route } from 'react-router'
import MyTicketsPage from '../pages/employee/MyTicketsPage'
import RequireRole from './RequireRole'

export const employeeRoute = (
  <Route path="employee" element={<RequireRole role="EMPLOYEE" />}>
    <Route path="tickets" element={<MyTicketsPage />} />
  </Route>
)