export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] as const

export type Priority = (typeof PRIORITIES)[number]

export type NewTicket = {
  title: string
  description: string
  category: string
  priority: Priority
  reporterEmail: string
}

export type Ticket = NewTicket & {
  id: string
  ticketNumber: string
  status: string
  technicianEmail: string | null
  createdAt: string
}