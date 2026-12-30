import type { NewTicket, Ticket } from '../types/ticket'

// Diteruskan ke API NestJS lewat proxy Vite.
const TICKETS_URL = '/api/tickets'

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init)
  if (!response.ok) throw new Error(`Permintaan gagal (${response.status})`)
  return response.json() as Promise<T>
}

export const getTickets = () => request<Ticket[]>(TICKETS_URL)

export const createTicket = (ticket: NewTicket) =>
  request<Ticket>(TICKETS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(ticket),
  })

export const assignTicket = (id: string, technicianEmail: string) =>
  request<Ticket>(`${TICKETS_URL}/${id}/assign`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ technicianEmail }),
  })

export const changeStatus = (id: string, status: string) =>
  request<Ticket>(`${TICKETS_URL}/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })