import type { Role } from '../types/auth'
import type { NavItem } from './types'

const dashboard: NavItem = { path: '/', label: 'Dashboard' }

export const NAV_ITEMS: Record<Role, NavItem[]> = {
  SUPER_ADMIN: [dashboard, { path: '/super-admin/organization', label: 'Organisasi' }],
  ADMIN: [
    dashboard,
    { path: '/admin/tickets', label: 'Tiket' },
    { path: '/admin/users', label: 'Pengguna' },
    { path: '/admin/reports', label: 'Laporan' },
  ],
  TECHNICIAN: [dashboard, { path: '/technician/tickets', label: 'Tiket' }],
  EMPLOYEE: [dashboard, { path: '/employee/tickets', label: 'Tiket Saya' }],
}