export const ROLES = ['SUPER_ADMIN', 'ADMIN', 'TECHNICIAN', 'EMPLOYEE'] as const

export type Role = (typeof ROLES)[number]
export type Session = { email: string; role: Role }
export type Credentials = Session & { password: string }